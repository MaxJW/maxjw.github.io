# Roadmap

The 2026 redesign of maxwilson.co.uk. Design reference: the "A1.2a" board on the
[design canvas](https://claude.ai/artifact/LdGkjzKYSzqLEPdvVRSi95).

## Phase 1: rebuild the page (done, on the `redesign` branch, not committed)

- [x] SvelteKit 3.1, Svelte 5.57, Vite 8, Tailwind 4.3, TypeScript 6.0 (newest that SvelteKit and svelte-check support), ESLint 10
- [x] Config moved from `svelte.config.js` into `vite.config.ts`, as SvelteKit 3 requires
- [x] Single prerendered page with `csr = false`: CSS inlined; the only script is `src/lib/client/reveal.js` (about 15 lines, inlined at build) that starts the odometer when the stats appear
- [x] Self-hosted Figtree and JetBrains Mono; images built to AVIF and WebP by `@sveltejs/enhanced-img`
- [x] Hero: two years of real contributions (`npm run contributions`), anchored on today so wide screens show more history; the newest weeks fill in on load; the photo, name and links animate in. The hero is sized to its content so the stats show on the first screen; on phones the grid runs edge to edge above the photo like a cover image
- [x] Docking header (pure CSS, follows the hero links out of view) with scroll progress; sticky company column and a reading line per role in Work
- [x] Content in `src/lib/content.ts`; Toolkit, Open source and the separate Skills section removed
- [x] Skills shown where they were used: each role's and project's stack has monochrome logos (Simple Icons sprite at `/brand-icons.svg`) that take their brand colour on hover; stats numbers roll like an odometer
- [x] Each project has its own accent colour on a short bar, the screenshot frame and the link; one static screenshot each
- [x] Lighthouse 13.5 against `wrangler dev`: 100 on all four categories, mobile and desktop

## Phase 1b: design review round (2026-10-27)

- [x] Contribution grid reaches the right edge on every screen; only older history fades out on the left
- [x] Fixes from the review: docked header lines up with the content, Also built dividers are straight, stats line up with Work, headings and paragraphs wrap without lone words
- [x] Projects: Monch leads on its own panel with its screenshot inside it; Fantasy Steam, Invites and paintnotnet (kept last on purpose) sit in a row of cards underneath (screenshot first on phones). Every screenshot has a hairline frame and soft shadow, no bezel
- [x] Hero: the grid (30px cells on a 35px step) runs to one cell-gap from the right edge, with the photo (240px) as a 7 x 7 block of it at the content's left edge, snapped with `round()`; a big left-aligned name; role and links on one row under a rule. The square under the pointer bubbles up (plain `<rect>`s, since `<use>` scales about the wrong origin; the SVG overflows and the fade mask has room above and below, so edge squares aren't clipped); no ping on today. The previous centred hero is backed up in scratch
- [x] Placeholder intro in `content.ts` for Max to rewrite; Adarma's two team-lead lines merged into one bullet; title and meta descriptions; Instagram and YouTube in the footer only; Monch's stack corrected to Cloudflare (no Firebase)
- [x] MW favicon set from `scripts/icons.mjs` (`npm run icons`): white lettering on ink, each letter's inner stroke running into the other so the mark reads as one; heavier strokes at tab sizes. `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, and manifest icons in `static/icons/` (any and maskable, 192 and 512)
- [x] Stack logos for every technology: wgpu and WGSL (WebGPU) from Simple Icons; D1, R2 and egui as plain glyphs (database, bucket, window) since Simple Icons has none
- [x] Optimisation pass: no comments; components in `src/lib/components`, imported via `#lib/*` (SvelteKit 3's replacement for `$lib`, mapped in package.json `imports`); shared tokens and `page`/`label` utilities in `app.css`; Tailwind scans only routes and components; Latin-only fonts; `hooks.server.ts` inlines the reveal script and strips hydration markers. Page 23.8 KB to 16.8 KB gzipped, visually identical
- [x] Stats: the third cell is a slow monochrome marquee of the main stack (`mainStack` in `content.ts`); it pauses on hover and stays still with reduced motion
- [x] Copy finished by Max; site email is `me@maxwilson.co.uk` (Email Routing route added). New photo from `~/Pictures/Profile.jpg`, cropped to 960px with metadata stripped, served at exact widths and quality 80; new share image from the hero
- [x] Hero photo: a blurred 375-byte placeholder is inlined so the tile never shows a black box; the grid has a CSS mask hole where the photo sits, and the photo rises and fades with the grid wave, and `src/lib/client/hero-entrance.js` measures the first on-screen week so the wave starts there, then copies the delay of the column behind the photo. Photo and project screenshots are served at exact widths and quality 80
- [x] Let Tech's summary links MyRentalCV (`summaryLink` on a role)
- [x] Contributions snapshot refreshed on 2026-10-27 (3,403 in the last year)

## Phase 2: move hosting to Cloudflare (done 2026-10-27)

- [x] Assets-only Worker `maxwilson` (`wrangler.jsonc`) on the custom domain `maxwilson.co.uk`; the workers.dev address is off
- [x] `static/_headers`: one-year immutable cache for `/_app/immutable/*`, security headers, shorter caches for icons and the logo sprite
- [x] Workers Builds connected to `main`: build `npm run build:fresh` (refreshes contributions, then builds), deploy `npx wrangler deploy`, build cache on, `GITHUB_TOKEN` build secret (classic token, `read:user`)
- [x] Daily rebuild: `.github/workflows/daily-rebuild.yml` calls the `main` deploy hook (`DEPLOY_HOOK_URL` repo secret) at 05:17 UTC. Being replaced by a Cloudflare Cron Trigger (Phase 4) because GitHub pauses scheduled workflows after 60 days without a commit
- [x] DNS: the four GitHub Pages A records on the apex were deleted and the Worker custom domain created its own record; `www` redirects to the apex with a Cloudflare redirect rule; subdomain sites (marvel, todo, photo, mpsheet, start, woodys) are untouched and still on GitHub Pages
- [x] GitHub Pages cannot be turned off for a `username.github.io` repo, so its custom domain was removed and `docs/` now only redirects `maxjw.github.io` to maxwilson.co.uk. Project sites without subdomains (mototek, NoContextQuotes, tfthelper) work again at `maxjw.github.io/<repo>`
- [x] Lighthouse on the live domain: performance 99 to 100, accessibility 100, SEO 100. Best practices is 96 because Cloudflare Web Analytics injects a beacon that logs a console error where it is blocked; Max chose to keep analytics for now

## Phase 3: tidy up

- [x] Removed the old components, config, images (about 15 MB), favicons, `bun.lock`, `tailwind.config.ts`, `repomix-output.xml`, `src/app.d.ts`, the `@tabler/icons-svelte` dependency and the old built site in `docs/`
- [x] Deleted the `redesign` branch after it was merged into `main`

## Phase 4: keep it current

- [x] Daily contributions refresh: `npm run build:fresh` refreshes the snapshot on every Cloudflare build; the script keeps the last snapshot if GitHub is unreachable, the token is missing, or the newest 21 days are empty
- [x] Max's intro (`intro` in `src/lib/content.ts`, hidden while empty)
- [x] Hertility entry rewritten by Max on 2026-12-08: new location, blurb, seven bullets with public figures, three.js added to the stack
- [x] Dependencies updated 2026-12-08 (SvelteKit 3.5.2, Svelte 5.60, Vite 8.4, Tailwind 4.3.5, Wrangler 4.172); npm audit clean. TypeScript stays on 6.0 until svelte-check and typescript-eslint support 7
- [x] Daily rebuild moved to Cloudflare: the `maxwilson` Worker now has a script, `worker/index.js`, with a Cron Trigger at 05:17 UTC that POSTs the deploy hook in its `DEPLOY_HOOK_URL` secret. Its fetch handler only returns `env.ASSETS.fetch(request)`: assets are still served without invoking it, browser navigations to missing pages get `404.html` directly (compatibility date after 2025-04-01), and other unmatched requests get the same 404 through the binding. Checked locally with `wrangler dev`: 404 page, status and `_headers` unchanged. A failed hook call throws, so it shows as an error in the Worker's logs
- [x] `DEPLOY_HOOK_URL` secret set on `maxwilson` (2026-12-08); deploys with the next push
- [x] Cron tested end to end on 2026-12-08: with the schedule set to every two minutes, the 22:08 UTC run called the deploy hook, the build deployed at 22:09 and reset the schedule to `17 5 * * *` from `wrangler.jsonc`
- [x] Deleted `.github/workflows/daily-rebuild.yml` (2026-12-08)
- [x] Removed the `DEPLOY_HOOK_URL` GitHub repo secret (2026-12-08)
- [x] Copy pass by Max (2026-12-08): shorter intro; Work headlines describe the products (Hertility in the present tense); Adarma bullets name the team size and the Splunk work; MMM renamed Max's Magic Mirror (Raspberry Pi 5, Rust); emojipop removed from Also Built
- [x] Second copy round by Max (2026-12-08): Hertility bullets trimmed and reordered (the subscription figure and the repo-size bullet removed); Let Tech entry rewritten from his LinkedIn, with verb-led bullets
- [x] Design pass against an "LLM UI smells" checklist (2026-12-08): section headings in Figtree instead of small monospace caps (monospace kept for dates, years and stat figures; locations moved to Figtree); per-role reading lines in Work removed; coloured bars above project names removed; hyphenated words in Work headlines and bullets no longer break across lines. Max kept the stack marquee and the gradient scroll bar in the dock. The parked ideas from the October review are dropped: Max considers the site finished
- [x] Design tokens (2026-12-08): one type scale in `app.css` (caption 13, meta 15, body 17, lead 20, title 28, headline 44, figure 52; no Tailwind default sizes in components), one section spacing (`pt-section`, 128px), 24px under every section heading, radii `--radius-panel` 20px and `--radius-media` 12px, spacing on a 4px grid. Monch panel padding 40px all round on desktop and 24px on phones
- [x] Hovers (2026-12-08): grid squares 31px with a 4px gap and 4px corners (step still 35px), brightening in place on hover with no movement; the photo's corners follow the grid (12px outside, 8px inside); social links fill a shade lighter with an accent icon and press in on click, no lift. Invites copy shortened and its photobooth line removed
- [x] Hover details (2026-12-08): project screenshots brighten slightly on hover; every hover effect only applies on devices that can hover, so nothing sticks after a tap on a phone; stack logos change to their brand colour without growing, with an arrow cursor (also on the marquee); two timing tokens (`--duration-fast` 150ms for colour and fill, `--duration-slow` 350ms for underline sweeps and fade-outs) replace seven ad hoc durations; Android's tap highlight is off
- [x] Grid hover brightens instantly again, and less (1.4× instead of 1.6×) (2026-12-08); the shared 150ms made it feel laggy. Fade-out stays at 350ms
- [x] Grid hover back to growing (2026-12-08), picked from a mockup: squares snap to 1.3× the moment the pointer arrives and spring back over 600ms (`--ease-spring`, `--duration-spring`). An invisible stroke as wide as the gap makes squares meet for hover, so the pointer is over a square 97% of the time instead of 81% (small holes remain where four rounded corners meet)
- [x] Monch panel's subtext line removed (2026-12-08); no project has a `detail` line now

## Phase 5: CV (started 2026-12-09, waiting on Max's review; not committed, pushed or deployed)

- [x] `src/lib/cv.ts`: the CV's own content, kept apart from `content.ts` on purpose. Experience, projects, summary and education copied word for word from the site (checked by script); the NCR prize from Max's old CV; skills grouped from the site's stacks and bullets. Software roles only (no Randstad or Esso); up to two pages
- [x] `src/routes/cv/+page.svelte`: a light, print-first page (A4 via `@page`), Figtree with monospace dates, accent `#1a5c99`
- [x] `npm run cv` (`scripts/cv-pdf.mjs`): builds, serves the build locally and prints `/cv` to `cv-pdf/Max Wilson CV.pdf` with any Chromium-based browser (`CHROME_PATH` to override). Adds the phone number from `CV_PHONE` in `.env`, which is never committed; warns past two pages. `cv-pdf/` is ignored
- [x] cv.maxwilson.co.uk: `run_worker_first` sends only `/`, `/cv` and `/cv/` to the Worker; on the `cv.` host `/` serves the CV page, and `/cv` on the main domain redirects there (301). Tested with `wrangler dev`, including `--host cv.maxwilson.co.uk`. The custom domain is added in `wrangler.jsonc`, so the DNS record appears on the next deploy
- [x] The homepage's title, description, social tags, canonical link and theme colour moved from `app.html` into `+page.svelte`, so the CV can set its own; the built homepage head is unchanged tag for tag. The homepage's inline scripts are skipped on `/cv`
- [x] Compacted after Max's review against Jarocki's PDF (2026-12-09): order About, Experience, Education, Skills, Projects; company with the role beneath it (dates and location on the right); real bullets; no separator dots anywhere (comma lists, "Edinburgh, hybrid"); smaller print type (11.5px, line height 1.3) so the PDF fits one A4 page with or without a phone number, measured at 1036px of 1047px
- [x] Second review (2026-12-09): Inter instead of Figtree, picked from a comparison of six fonts (`@fontsource-variable/inter`, loaded and preloaded only on the CV; the Figtree preload moved from the layout to the homepage); shorter role headlines on the CV only, picked by Max from options; location on its own line with a map-pin icon (Tabler `pin` added to `Icon.svelte`). Print text 11px; one page with or without a phone number (1040px of 1047px)
- [x] Larger print text (2026-12-09): 11.75px body (was 11px), headings and small text up about half a pixel; still one page with or without a phone number (1049px of 1062px) after narrower page margins (8mm top and bottom, 12mm sides) and slightly tighter gaps, with no content removed. Max dropped the idea of an interests section
- [x] Adarma on the CV (2026-12-09): the Socket Mission and team bullets merged into one, worded by Max's pick ("Built and led Socket Mission, managing a team of three developers…"); the headline no longer mentions the team
- [x] Site's Adarma entry matches the CV (2026-12-09): the Socket Mission and team bullets merged into one; the site's headline is unchanged
- [x] CV project summaries rewritten for recruiters (2026-12-09), picked by Max from options: what was built and how, rather than the site's user-facing pitch. Hyphenated words stay on one line on the CV, as on the site. Section gaps in print down to 6px to keep one page (1054px of 1062px)
- [x] Committed and deployed 2026-12-09 (`3945266`): cv.maxwilson.co.uk live (custom domain on the `maxwilson` Worker), `/cv` redirects there, security headers present, no phone number on the public page
- [x] Contact links reordered for recruiters: email, phone (PDF only, placed after the email by `npm run cv`), LinkedIn, GitHub, website
- [x] Headline is now "Full stack software engineer" on the CV, the hero, the homepage title and descriptions, and the ld+json jobTitle (2026-12-09). Job titles in the experience entries are unchanged. CV only: no full stops at the ends of the Hertility bullets, and GitHub Actions and Datadog added to the skills
- [x] Hertility bullets on the CV rewritten with public-safe figures from Max's work evidence (2026-12-09), wording approved by Max: API requests, the component library's reach, report views and error rate, the November launches. Confidential figures stay out; the site's bullets are unchanged. Print section gap 5px and h2 gap 2px to keep one page (1059px of 1062px)
- [ ] Maybe later: a link from the portfolio to the CV; a blog (separate phase, once there are two or three posts)
