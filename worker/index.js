// The CV lives at cv.maxwilson.co.uk but is built as the /cv page. `run_worker_first` in
// wrangler.jsonc sends only `/`, `/cv` and `/cv/` here; every other file is served directly.
const isCv = (url) => url.hostname.startsWith('cv.');
const isCvPath = (url) => url.pathname === '/cv' || url.pathname === '/cv/';

export default {
	fetch(request, env) {
		const url = new URL(request.url);
		if (isCv(url)) {
			if (url.pathname === '/') return env.ASSETS.fetch(new Request(new URL('/cv', url), request));
			if (isCvPath(url)) return Response.redirect(new URL('/', url), 301);
		} else if (isCvPath(url)) {
			return Response.redirect(`${url.protocol}//cv.${url.host}/`, 301);
		}
		return env.ASSETS.fetch(request);
	},
	async scheduled(controller, env) {
		const response = await fetch(env.DEPLOY_HOOK_URL, { method: 'POST' });
		if (!response.ok) throw new Error(`Deploy hook responded ${response.status}`);
	}
};
