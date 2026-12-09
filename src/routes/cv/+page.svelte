<script lang="ts">
	import inter from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url';
	import {
		contact,
		education,
		experience,
		headline,
		location,
		name,
		projects,
		skills,
		summary
	} from '#lib/cv.ts';
	import Icon from '#lib/components/Icon.svelte';
</script>

<svelte:head>
	<title>{name} CV</title>
	<meta name="description" content="CV of {name}, {headline.toLowerCase()} in {location}." />
	<meta property="og:title" content="{name} CV" />
	<meta property="og:url" content="https://cv.maxwilson.co.uk/" />
	<meta property="og:type" content="profile" />
	<link rel="canonical" href="https://cv.maxwilson.co.uk/" />
	<meta name="theme-color" content="#ffffff" />
	<link rel="preload" href={inter} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<!-- Keeps hyphenated words like "one-to-ones" on one line. -->
{#snippet words(text: string)}
	{#each text.split(/(\S+-\S+)/) as part, i (i)}{#if i % 2}<span class="nowrap">
				{part}
			</span>{:else}{part}{/if}{/each}
{/snippet}

{#snippet linked(text: string, link?: { text: string; url: string })}
	{#if link && text.includes(link.text)}
		{@const [before, ...after] = text.split(link.text)}
		{@render words(before)}<a href={link.url}>{link.text}</a>{@render words(after.join(link.text))}
	{:else}
		{@render words(text)}
	{/if}
{/snippet}

<div class="cv">
	<header>
		<h1>{name}</h1>
		<p class="headline">{headline}</p>
		<p class="place"><Icon name="pin" size={14} />{location}</p>
		<ul class="contact" data-contact>
			{#each contact as item (item.href)}<li><a href={item.href}>{item.label}</a></li>{/each}
		</ul>
	</header>

	<section>
		<h2>About</h2>
		<p>{@render words(summary)}</p>
	</section>

	<section>
		<h2>Experience</h2>
		{#each experience as role (role.company)}
			<article class="entry">
				<div class="row">
					<h3><a href={role.url}>{role.company}</a></h3>
					<p class="period">{role.period}</p>
				</div>
				<div class="row">
					<p class="title">{role.title}</p>
					<p class="where">{role.location}</p>
				</div>
				{#if role.note}<p class="note">{role.note}</p>{/if}
				<p class="lead">{@render linked(role.summary, role.summaryLink)}</p>
				<ul class="bullets">
					{#each role.highlights as highlight (highlight)}<li>{@render words(highlight)}</li>{/each}
				</ul>
				<p class="stack">{role.stack.join(', ')}</p>
			</article>
		{/each}
	</section>

	<section>
		<h2>Education</h2>
		<article class="entry">
			<div class="row">
				<h3>{education.school}</h3>
				<p class="period">{education.period}</p>
			</div>
			<div class="row">
				<p class="title">{education.degree}</p>
				<p class="where">{education.location}</p>
			</div>
			{#if education.notes.length}
				<ul class="bullets">
					{#each education.notes as note (note)}<li>{note}</li>{/each}
				</ul>
			{/if}
		</article>
	</section>

	<section>
		<h2>Skills</h2>
		<dl class="skills">
			{#each skills as { group, items } (group)}
				<div>
					<dt>{group}</dt>
					<dd>{items.join(', ')}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<section>
		<h2>Projects</h2>
		<div class="projects">
			{#each projects as project (project.name)}
				<article>
					<div class="row">
						<h3>{project.name}</h3>
						<a href={project.url} class="link">{project.linkText}</a>
					</div>
					<p class="lead">{@render words(project.summary)}</p>
					<p class="stack">{project.stack.join(', ')}</p>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	@font-face {
		font-family: 'Inter Variable';
		font-style: normal;
		font-display: swap;
		font-weight: 100 900;
		src: url('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')
			format('woff2-variations');
	}

	:global(html:has(.cv)),
	:global(body:has(.cv)) {
		color-scheme: light;
		background: #fff;
		color: #1c2128;
	}

	.cv {
		--ink: #1c2128;
		--soft: #424a53;
		--muted: #6e7781;
		--accent: #1a5c99;

		max-width: 760px;
		margin: 0 auto;
		padding: 64px 24px 96px;
		color: var(--ink);
		font-family: 'Inter Variable', ui-sans-serif, system-ui, sans-serif;
		font-size: 14px;
		line-height: 1.45;
	}

	.nowrap {
		white-space: nowrap;
	}

	a {
		color: var(--accent);
		text-decoration: none;
	}

	h1 {
		font-size: 32px;
		font-weight: 650;
		letter-spacing: -0.02em;
		line-height: 1.1;
	}

	.headline {
		margin-top: 4px;
		font-size: 16px;
		color: var(--soft);
	}

	.place {
		display: flex;
		align-items: center;
		gap: 4px;
		margin-top: 4px;
		font-size: 13px;
		color: var(--muted);
	}

	.place :global(svg) {
		flex: none;
		width: 1.15em;
		height: 1.15em;
	}

	.contact {
		display: flex;
		flex-wrap: wrap;
		gap: 2px 16px;
		margin-top: 4px;
		font-size: 13px;
	}

	section {
		margin-top: 20px;
	}

	h2 {
		margin-bottom: 6px;
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0.01em;
		color: var(--muted);
	}

	h3 {
		font-size: 15px;
		font-weight: 600;
	}

	h3 a {
		color: inherit;
	}

	.entry + .entry {
		margin-top: 12px;
	}

	.row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 16px;
	}

	.period {
		flex: none;
		font-family: var(--font-mono);
		font-size: 12px;
		color: var(--muted);
	}

	.title {
		color: var(--soft);
	}

	.where {
		flex: none;
		font-size: 13px;
		color: var(--muted);
	}

	.note {
		font-size: 13px;
		color: var(--muted);
	}

	.lead {
		margin-top: 4px;
	}

	.lead a {
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.2em;
	}

	.bullets {
		margin-top: 3px;
		padding-left: 16px;
		list-style: disc;
		color: var(--soft);
	}

	.bullets li + li {
		margin-top: 1px;
	}

	.bullets li::marker {
		color: var(--muted);
	}

	.stack {
		margin-top: 4px;
		font-size: 12px;
		color: var(--muted);
	}

	.skills {
		display: grid;
		gap: 2px;
	}

	.skills dt {
		display: inline;
		font-weight: 600;
	}

	.skills dt::after {
		content: ': ';
	}

	.skills dd {
		display: inline;
		color: var(--soft);
	}

	.projects {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px 32px;
	}

	.projects h3 {
		font-size: 14px;
	}

	.link {
		flex: none;
		font-size: 12px;
	}

	.projects .lead {
		margin-top: 2px;
		color: var(--soft);
	}

	article,
	.skills {
		break-inside: avoid;
	}

	h2 {
		break-after: avoid;
	}

	@media (hover: hover) {
		a:hover {
			text-decoration: underline;
			text-decoration-thickness: 1px;
			text-underline-offset: 0.2em;
		}
	}

	@media (max-width: 640px) {
		.cv {
			padding-top: 40px;
		}

		.row {
			flex-direction: column;
			gap: 0;
		}

		.projects {
			grid-template-columns: 1fr;
		}
	}

	@page {
		size: A4;
		margin: 8mm 12mm;
	}

	@media print {
		.cv {
			max-width: none;
			padding: 0;
			font-size: 11.75px;
			line-height: 1.27;
		}

		h1 {
			font-size: 26px;
		}

		.headline {
			font-size: 13.5px;
		}

		.place,
		.contact,
		.where,
		.note {
			font-size: 11.5px;
		}

		section {
			margin-top: 5px;
		}

		.bullets li + li {
			margin-top: 0;
		}

		.lead {
			margin-top: 2px;
		}

		h2 {
			margin-bottom: 2px;
			font-size: 12px;
		}

		h3 {
			font-size: 13.5px;
		}

		.projects h3 {
			font-size: 12.5px;
		}

		.period,
		.stack,
		.link {
			font-size: 11px;
		}

		.entry + .entry {
			margin-top: 5px;
		}

		.projects {
			gap: 4px 28px;
		}

		.headline,
		.place,
		.contact {
			margin-top: 2px;
		}

		.skills {
			gap: 1px;
		}

		.stack {
			margin-top: 3px;
		}
	}
</style>
