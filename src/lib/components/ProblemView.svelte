<script lang="ts">
	import type { Problem } from '$lib/problems';
	import { displayChoices } from '$lib/game';
	import SevenSeg from '$lib/components/SevenSeg.svelte';
	import ColorBlocks from '$lib/components/ColorBlocks.svelte';
	import Glyph from '$lib/components/Glyph.svelte';
	import Figure from '$lib/components/Figure.svelte';
	import Icon from '$lib/components/Icon.svelte';

	/**
	 * 읽기 전용 문제 뷰. 아카이브(지난 문제 다시 보기)에서 쓴다.
	 * 게임 상태를 쓰지 않으므로 localStorage를 건드리지 않는다 — 데일리 공정성과 완전히 분리된다.
	 * 정답은 기본으로 가려져 있고, 눌러야 열린다.
	 */
	let { problem: rawProblem }: { problem: Problem } = $props();
	// 객관식 보기를 고정 셔플(정답 1번 몰림 제거) — 플레이 화면과 동일한 순서.
	let problem = $derived(displayChoices(rawProblem));

	let revealed = $state(false);

	let answerText = $derived(
		problem.type === 'choice'
			? (problem.choices?.[problem.answerIndex ?? 0] ?? '')
			: (problem.answers?.[0] ?? '')
	);
</script>

<article class="pv rise-soft">
	<div class="pv-chip">{problem.chip}</div>
	<div class="pv-q">
		{#each problem.blocks as b, i (i)}
			{#if b.kind === 'text'}
				<div class="qtext">{@html b.html}</div>
			{:else if b.kind === 'pre'}
				<pre class="qblock" style="--maxlen:{Math.max(...b.text.split('\n').map((l) => l.length), 1)}">{b.text}</pre>
			{:else if b.kind === 'lcd'}
				<SevenSeg lines={b.lines} frags={b.frags} />
			{:else if b.kind === 'colors'}
				<ColorBlocks rows={b.rows} />
			{:else if b.kind === 'glyph'}
				<Glyph lines={b.lines} axis={b.axis} />
			{:else if b.kind === 'figure'}
				<Figure svg={b.svg} caption={b.caption} />
			{/if}
		{/each}
	</div>

	{#if problem.type === 'choice' && problem.choices}
		<ul class="pv-choices">
			{#each problem.choices as c, i (i)}
				<li class:answer={revealed && i === problem.answerIndex}>{c}</li>
			{/each}
		</ul>
	{/if}

	<!-- details로 두면 해설이 항상 DOM에 있어 검색엔진이 읽는다(고유 콘텐츠). 사용자에겐 접힌 상태. -->
	<details class="pv-details" bind:open={revealed}>
		<summary class="pv-reveal press white sm">정답 보기</summary>
		<div class="pv-answer">
			<div class="pv-answer-head"><Icon name="correct" size={15} /><span>정답</span></div>
			<div class="pv-answer-val">{answerText}</div>
			<div class="pv-explain">{@html problem.explain}</div>
		</div>
	</details>
</article>

<style>
	.pv {
		background: var(--panel);
		border: 0;
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
		padding: 22px;
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	.pv-chip {
		align-self: flex-start;
		font-size: var(--fs-2xs);
		font-weight: var(--fw-emphasis);
		color: var(--accent-text);
		background: var(--accent-soft);
		border-radius: var(--radius-pill);
		padding: 4px 11px;
	}
	.pv-q {
		container-type: inline-size;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.qtext {
		font-size: var(--fs-lg);
		font-weight: var(--fw-body);
		line-height: var(--lh-reading);
		word-break: keep-all;
	}
	.qblock {
		background: var(--panel-2);
		border: 1px solid var(--border);
		border-radius: 12px;
		padding: 14px;
		font-size: clamp(13px, calc(90cqi / var(--maxlen)), 20px);
		line-height: 1.6;
		overflow-x: auto;
	}
	.pv-choices {
		list-style: none;
		display: grid;
		gap: 8px;
	}
	.pv-choices li {
		padding: 12px 15px;
		border: 2px solid var(--border);
		border-radius: var(--radius-md);
		background: var(--panel);
		font-size: var(--fs-sm);
		font-weight: var(--fw-label);
		transition:
			background var(--dur-m) var(--ease-out-soft),
			border-color var(--dur-m) var(--ease-out-soft);
	}
	.pv-choices li.answer {
		border-color: var(--accent-text);
		background: var(--green-tint);
		color: var(--green-tint-ink);
		animation: pv-pop var(--dur-m) var(--ease-pop);
	}
	@keyframes pv-pop {
		from {
			transform: scale(0.96);
		}
		to {
			transform: none;
		}
	}
	.pv-details {
		align-self: stretch;
	}
	/* summary 기본 삼각형 마커 제거 */
	/* 버튼 모양은 전역 .press.white가 맡는다 */
	.pv-reveal {
		list-style: none;
		font-size: var(--fs-xs);
		padding: 10px 20px;
	}
	.pv-reveal::-webkit-details-marker {
		display: none;
	}
	/* 열리면 '정답 보기' 요약은 감추고 해설만 보이게 */
	.pv-details[open] > .pv-reveal {
		display: none;
	}
	.pv-answer {
		background: var(--green-tint);
		border: 0;
		border-left: 4px solid var(--accent-text);
		border-radius: var(--radius-md);
		padding: 15px;
		animation: pv-fade var(--dur-move) var(--ease-out-soft);
	}
	.pv-answer-head {
		display: flex;
		align-items: center;
		gap: 6px;
		font-size: var(--fs-2xs);
		font-weight: var(--fw-emphasis);
		color: var(--green-tint-ink);
		margin-bottom: 8px;
	}
	.pv-answer-val {
		font-size: var(--fs-md);
		font-weight: var(--fw-emphasis);
		color: var(--text);
		margin-bottom: 8px;
	}
	.pv-explain {
		font-size: var(--fs-sm);
		font-weight: var(--fw-caption);
		line-height: var(--lh-reading);
		color: #2c4d3b;
		word-break: keep-all;
	}
	.pv-explain :global(b) {
		color: var(--accent-text);
		font-weight: var(--fw-emphasis);
	}
	@keyframes pv-fade {
		from {
			opacity: 0;
			transform: translateY(5px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}
</style>
