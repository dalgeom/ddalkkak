<script lang="ts">
	import type { Mark } from '$lib/game';

	/** 문제별 결과 칸(12/3) — 공유 텍스트의 🟩🟨⬜ 대신 화면에만 그리는 딸깍 버튼 얼굴. 공유 문자열은 game.ts shareGrid 그대로. */
	let { marks, pop = false }: { marks: Mark[]; pop?: boolean } = $props();
</script>

<span class="mark-row" class:pop>
	{#each marks as m, i (i)}
		<svg class="cell {m}" style:--i={i} viewBox="0 0 24 24" aria-hidden="true">
			<rect class="shade" x="1" y="3" width="22" height="20" rx="6" />
			<rect class="face" x="1" y="1" width="22" height="20" rx="6" />
			<g class="eyes" fill="none" stroke-width="1.6" stroke-linecap="round">
				{#if m === 'clean'}
					<path d="M7.2 11.2q1.6-1.8 3.2 0M13.6 11.2q1.6-1.8 3.2 0M8.6 14.4q3.4 3 6.8 0" />
				{:else if m === 'hinted'}
					<circle cx="8.8" cy="10.6" r="1.25" stroke="none" />
					<circle cx="15.2" cy="10.6" r="1.25" stroke="none" />
					<path d="M9.8 14.6q2.2 1.6 4.4 0" />
				{:else}
					<path d="M7.4 10.8h2.8M13.8 10.8h2.8M10 15h4" />
				{/if}
			</g>
		</svg>
	{/each}
</span>

<style>
	.mark-row {
		display: inline-flex;
		gap: 0.18em;
		white-space: nowrap;
		vertical-align: middle;
	}
	.cell {
		width: 1em;
		height: 1em;
		flex: none;
	}
	.clean .face { fill: #2f8f5b; }
	.clean .shade { fill: #23703f; }
	.clean .eyes { stroke: #fff; fill: none; }
	.hinted .face { fill: #f6d34e; }
	.hinted .shade { fill: #d9b53a; }
	.hinted .eyes { stroke: #8a6d16; }
	.hinted circle { fill: #8a6d16; }
	.miss .face { fill: #e6dcc8; }
	.miss .shade { fill: #d3c4a8; }
	.miss .eyes { stroke: #706757; }
	.pop .cell {
		animation: mark-pop 220ms cubic-bezier(0.3, 1.5, 0.6, 1) both;
		animation-delay: calc(var(--i) * 40ms);
	}
	@keyframes mark-pop {
		from { transform: scale(0.4); opacity: 0; }
		to { transform: scale(1); opacity: 1; }
	}
	@media (prefers-reduced-motion: reduce) {
		.pop .cell { animation: none; }
	}
</style>
