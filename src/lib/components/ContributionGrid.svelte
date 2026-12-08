<script lang="ts">
	import { cell, height, radius, weeks, width } from '#lib/contributions.ts';
</script>

<svg {width} {height} viewBox="0 0 {width} {height}" aria-hidden="true">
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
				rect {
					transition:
						filter 0.3s ease,
						fill 0.3s ease;
				}

				rect:hover {
					filter: brightness(1.6);
					transition-duration: 0.06s;
				}

				rect:not([class]):hover {
					fill: var(--color-edge);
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
