<script lang="ts">
	import figtree from '@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2?url';
	import AlsoBuilt from '#lib/components/AlsoBuilt.svelte';
	import Dock from '#lib/components/Dock.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Intro from '#lib/components/Intro.svelte';
	import Projects from '#lib/components/Projects.svelte';
	import Stats from '#lib/components/Stats.svelte';
	import Work from '#lib/components/Work.svelte';
</script>

<svelte:head>
	<link rel="preload" href={figtree} as="font" type="font/woff2" crossorigin="anonymous" />
	<title>Max Wilson · Full stack software engineer</title>
	<meta
		name="description"
		content="Max Wilson is a full stack software engineer in Fife, Scotland, building for web, iOS, Android and Linux desktop. Currently at Hertility Health."
	/>

	<meta property="og:title" content="Max Wilson · Full stack software engineer" />
	<meta
		property="og:description"
		content="Full stack software engineer in Fife, Scotland, building for web, iOS, Android and Linux desktop. Currently at Hertility Health."
	/>
	<meta property="og:image" content="https://maxwilson.co.uk/meta-image.jpg" />
	<meta property="og:url" content="https://maxwilson.co.uk" />
	<meta property="og:type" content="website" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Max Wilson · Full stack software engineer" />
	<meta
		name="twitter:description"
		content="Full stack software engineer in Fife, Scotland, building for web, iOS, Android and Linux desktop. Currently at Hertility Health."
	/>
	<meta name="twitter:image" content="https://maxwilson.co.uk/meta-image.jpg" />

	<link rel="canonical" href="https://maxwilson.co.uk/" />
	<meta name="theme-color" content="#0e1012" />
</svelte:head>

<div id="top"></div>
<Dock />
<main>
	<Hero />
	<Stats />
	<Intro />
	<Work />
	<Projects />
	<AlsoBuilt />
</main>
<Footer />
