// Builds the site and prints the /cv page to an A4 PDF with headless Chrome (or Chromium,
// Helium, any Chromium-based browser). Adds the phone number from CV_PHONE in .env, which is
// never committed, so it only appears in the PDF.
//
//   npm run cv                  build, then write cv-pdf/Max Wilson CV.pdf
//   npm run cv -- --skip-build  reuse the last build
//   CHROME_PATH=/path/to/chrome npm run cv

import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { name } from '../src/lib/cv.ts';

const root = new URL('..', import.meta.url).pathname;
const buildDir = join(root, 'build');
const outDir = join(root, 'cv-pdf');
const outFile = join(outDir, `${name} CV.pdf`);
const maxPages = 2;

if (existsSync(join(root, '.env'))) process.loadEnvFile(join(root, '.env'));
const phone = process.env.CV_PHONE?.trim();

if (!process.argv.includes('--skip-build')) {
	console.log('Building the site…');
	const build = spawnSync('npm', ['run', 'build'], { cwd: root, stdio: 'inherit' });
	if (build.status !== 0) process.exit(build.status ?? 1);
}
if (!existsSync(join(buildDir, 'cv.html'))) {
	console.error('build/cv.html is missing. Run without --skip-build.');
	process.exit(1);
}

function findBrowser() {
	if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
	const candidates = [
		'google-chrome-stable',
		'google-chrome',
		'chromium',
		'chromium-browser',
		'helium-browser',
		'/opt/helium-browser-bin/chrome',
		'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
		'/Applications/Chromium.app/Contents/MacOS/Chromium'
	];
	for (const candidate of candidates) {
		if (candidate.startsWith('/')) {
			if (existsSync(candidate)) return candidate;
		} else if (spawnSync('which', [candidate]).status === 0) {
			return candidate;
		}
	}
	console.error('No Chromium-based browser found. Set CHROME_PATH to one.');
	process.exit(1);
}

const types = {
	'.html': 'text/html; charset=utf-8',
	'.css': 'text/css',
	'.js': 'text/javascript',
	'.svg': 'image/svg+xml',
	'.woff2': 'font/woff2',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.webp': 'image/webp',
	'.avif': 'image/avif',
	'.ico': 'image/x-icon'
};

// Serves the build the way Cloudflare does for these pages: /cv is cv.html.
const server = createServer((request, response) => {
	let path = normalize(decodeURIComponent(new URL(request.url, 'http://x').pathname));
	if (path.includes('..')) path = '/';
	if (path === '/cv' || path === '/cv/') path = '/cv.html';
	const file = join(buildDir, path);
	if (!existsSync(file) || !extname(file)) {
		response.writeHead(404).end();
		return;
	}
	response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
	response.end(readFileSync(file));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const pageUrl = `http://127.0.0.1:${server.address().port}/cv`;

const debugPort = await new Promise((resolve) => {
	const probe = createServer();
	probe.listen(0, '127.0.0.1', () => {
		const { port } = probe.address();
		probe.close(() => resolve(port));
	});
});
const profile = mkdtempSync(join(tmpdir(), 'cv-pdf-'));
const browser = spawn(
	findBrowser(),
	[
		'--headless=new',
		`--remote-debugging-port=${debugPort}`,
		`--user-data-dir=${profile}`,
		'--no-first-run',
		'--no-default-browser-check',
		'--disable-gpu',
		pageUrl
	],
	{ stdio: 'ignore' }
);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

try {
	let target;
	for (let attempt = 0; attempt < 100 && !target; attempt++) {
		await sleep(100);
		try {
			const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json`)).json();
			target = targets.find((t) => t.type === 'page' && t.url.startsWith(pageUrl));
		} catch {
			// The browser is still starting.
		}
	}
	if (!target) throw new Error('The browser did not open the CV page.');

	const socket = new WebSocket(target.webSocketDebuggerUrl);
	await new Promise((resolve, reject) => {
		socket.addEventListener('open', resolve);
		socket.addEventListener('error', reject);
	});
	let nextId = 0;
	const pending = new Map();
	socket.addEventListener('message', ({ data }) => {
		const message = JSON.parse(data);
		pending.get(message.id)?.(message);
		pending.delete(message.id);
	});
	const send = (method, params = {}) =>
		new Promise((resolve, reject) => {
			const id = ++nextId;
			pending.set(id, (message) =>
				message.error ? reject(new Error(message.error.message)) : resolve(message.result)
			);
			socket.send(JSON.stringify({ id, method, params }));
		});
	const evaluate = async (expression) =>
		(await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result
			.value;

	for (let attempt = 0; attempt < 100; attempt++) {
		// The tab starts on a blank page that is already "complete", so wait for the CV itself.
		const ready = `location.href.startsWith(${JSON.stringify(pageUrl)}) && document.readyState === 'complete' && !!document.querySelector('[data-contact]')`;
		if (await evaluate(ready)) break;
		await sleep(100);
	}
	if (!(await evaluate(`!!document.querySelector('[data-contact]')`))) {
		throw new Error('The CV page did not load.');
	}
	await evaluate('document.fonts.ready.then(() => true)');

	if (phone) {
		await evaluate(`(() => {
			const list = document.querySelector('[data-contact]');
			const item = document.createElement('li');
			item.textContent = ${JSON.stringify(phone)};
			const email = list.querySelector('a[href^="mailto:"]')?.closest('li');
			list.insertBefore(item, email?.nextElementSibling ?? null);
			return true;
		})()`);
	} else {
		console.warn('CV_PHONE is not set in .env, so the PDF has no phone number.');
	}

	const { data } = await send('Page.printToPDF', {
		preferCSSPageSize: true,
		printBackground: true
	});
	const pdf = Buffer.from(data, 'base64');
	mkdirSync(outDir, { recursive: true });
	writeFileSync(outFile, pdf);

	const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g)?.length ?? 0;
	console.log(`Wrote ${outFile} (${pages} ${pages === 1 ? 'page' : 'pages'}).`);
	if (pages > maxPages) console.warn(`The CV runs past ${maxPages} pages.`);
	socket.close();
} finally {
	browser.kill();
	server.close();
	await sleep(300);
	rmSync(profile, { recursive: true, force: true });
}
