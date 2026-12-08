<script lang="ts">
	import { education, roles } from '#lib/content.ts';
	import Stack from './Stack.svelte';
</script>

{#snippet words(text: string)}
	{#each text.split(/(\S+-\S+)/) as part, i (i)}{#if i % 2}<span class="whitespace-nowrap">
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

<section id="work" class="page pt-section">
	<h2 class="label mb-6">Work</h2>

	{#each roles as role (role.company)}
		<article class="role">
			<div class="side">
				<h3 class="text-title font-semibold">
					<a href={role.url} class="text-text hover:text-white">{role.company}</a>
				</h3>
				<p class="text-soft text-body mt-1.5">{role.title}</p>
				<p class="text-muted text-caption mt-4 font-mono leading-relaxed">{role.period}</p>
				<p class="text-muted text-meta mt-1">{role.location}</p>
				{#if role.note}<p class="text-muted text-meta mt-3">{role.note}</p>{/if}
			</div>
			<div>
				<p class="text-lead leading-relaxed">{@render linked(role.summary, role.summaryLink)}</p>
				<ul>
					{#each role.highlights as highlight (highlight)}<li>{@render words(highlight)}</li>{/each}
				</ul>
				<div class="mt-7"><Stack items={role.stack} label="Technologies at {role.company}" /></div>
			</div>
		</article>
	{/each}

	<article class="role border-line border-b">
		<div class="side">
			<h3 class="text-title font-semibold">{education.school}</h3>
		</div>
		<div>
			<p class="text-lead">{education.degree}</p>
			<p class="text-muted text-caption mt-1.5 font-mono">{education.period}</p>
		</div>
	</article>
</section>

<style>
	.role {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 20px 64px;
		padding: 56px 0;
		border-top: 1px solid var(--color-line);
	}

	@media (min-width: 860px) {
		.role {
			grid-template-columns: minmax(0, 300px) minmax(0, 1fr);
		}

		.side {
			position: sticky;
			top: 96px;
			align-self: start;
		}
	}

	ul {
		margin-top: 24px;
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	li {
		position: relative;
		padding-left: 24px;
		font-size: var(--text-body);
		line-height: 1.55;
		color: var(--color-soft);
	}

	li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 11px;
		width: 8px;
		height: 2px;
		background: var(--color-accent);
	}
</style>
