<script lang="ts">
	import { cell, gap, height, radius, weeks, width } from '#lib/contributions.ts';
</script>

<svg {width} {height} viewBox="0 0 {width} {height}" style:--gap="{gap}px" aria-hidden="true">
	{#each weeks as { week, entrance, days } (week)}
		<g style:--entrance={entrance}>
			{#each days as { x, y, level } (y)}
				<rect
					{x}
					{y}
					width={cell}
					height={cell}
					rx={radius}
					class={level ? `l${level}` : undefined}
				/>
			{/each}
		</g>
	{/each}
</svg>

<style>
	svg {
		--offscreen-weeks: 0;
		overflow: visible;
		fill: var(--color-level-0);

		:global {
			.l1 {
				fill: var(--color-level-1);
			}

			.l2 {
				fill: var(--color-level-2);
			}

			.l3 {
				fill: var(--color-level-3);
			}

			.l4 {
				fill: var(--color-level-4);
			}

			g {
				animation: week-in 0.8s var(--ease-glide) both;
				animation-delay: calc(100ms + max(0, var(--entrance) - var(--offscreen-weeks)) * 16ms);
			}

			@media (hover: hover) {
				/* An invisible stroke as wide as the gap lets neighbouring squares meet, so the
				   pointer always has a square under it. */
				rect {
					stroke: transparent;
					stroke-width: var(--gap);
					transform-box: fill-box;
					transform-origin: center;
					transition: transform var(--duration-spring) var(--ease-spring);
				}

				rect:hover {
					transform: scale(1.3);
					transition-duration: 0s;
				}
			}
		}
	}

	@keyframes -global-week-in {
		from {
			opacity: 0;
			transform: translateY(10px);
		}
	}
</style>
