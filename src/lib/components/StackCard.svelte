<script lang="ts">
	import { isoSvg, stackExplain, STACK_Q, threeViews, type StackProblem } from '$lib/stack';

	/**
	 * 쌓기나무 한 문제(2026-12-10, 단계 도전 · 오늘의 10문제 5번 칸) — 숫자를 넣고 확인하면 한 번에 판정한다.
	 * 입체 그림은 「보이지 않는 뒤쪽에 숨은 나무는 없다」(생성기가 숨은 칸 판을 버린다). 다 끝나면 onsettle(맞았나).
	 */
	let { problem, onsettle }: { problem: StackProblem; onsettle: (ok: boolean) => void } = $props();

	let input = $state('');
	let judged = $state(false);
	let ok = $state(false);

	function press(k: string) {
		if (judged) return;
		if (k === '⌫') input = input.slice(0, -1);
		else if (input.length < 2 && !(input === '' && k === '0')) input += k;
	}
	function submit() {
		if (judged || !input) return;
		judged = true;
		ok = Number(input) === problem.ans;
		onsettle(ok);
	}
	function onkey(e: KeyboardEvent) {
		if (judged || (e.target as HTMLElement | null)?.closest?.('input, textarea, [contenteditable]')) return;
		if (/^[0-9]$/.test(e.key)) press(e.key);
		else if (e.key === 'Backspace') press('⌫');
		else if (e.key === 'Enter') submit();
	}
</script>

<svelte:window onkeydown={onkey} />

<div class="qtext">{STACK_Q[problem.ask]}</div>
<div class="fig">
	{#if problem.kind === 'iso'}{@html isoSvg(problem.H)}{:else}{@html threeViews(problem)}{/if}
</div>
<div class="answer">
	<div class="inbox" class:ok={judged && ok} class:bad={judged && !ok} aria-live="polite">{input || ' '}</div>
	<span class="unit">개</span>
</div>
{#if !judged}
	<div class="pad">
		{#each ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0'] as k (k)}
			<button type="button" onclick={() => press(k)} aria-label={k === '⌫' ? '지우기' : k}>{k}</button>
		{/each}
		<button type="button" class="go" disabled={!input} onclick={submit}>확인</button>
	</div>
{:else}
	<p class="msg" class:okm={ok}>{ok ? '딸깍! 맞혔어요' : `아쉬워요 — 정답은 ${problem.ans}개예요`}</p>
	<div class="explain"><b>해설</b>{@html stackExplain(problem)}</div>
{/if}

<style>
	.qtext {
		margin-top: 14px;
		font-size: 17px;
		font-weight: 700;
		line-height: 1.5;
		word-break: keep-all;
	}
	.fig,
	.explain :global(.fig) {
		display: flex;
		justify-content: center;
		align-items: flex-end;
		gap: 14px;
		flex-wrap: wrap;
		margin: 12px 0;
	}
	.fig :global(figure),
	.explain :global(figure) {
		margin: 0;
		text-align: center;
	}
	.fig :global(figcaption),
	.explain :global(figcaption) {
		font-size: 12px;
		color: var(--muted);
		margin-top: 4px;
		line-height: 1.35;
	}
	.answer {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 8px;
		margin: 6px 0 12px;
	}
	.inbox {
		min-width: 110px;
		min-height: 48px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 12px;
		border: 2px solid var(--border-strong);
		background: var(--panel);
		font-size: 24px;
		font-weight: 800;
		color: var(--text);
	}
	.inbox.ok {
		border-color: var(--accent);
		background: var(--correct-bg);
	}
	.inbox.bad {
		border-color: var(--danger);
		background: var(--danger-bg);
	}
	.unit {
		font-size: 17px;
		font-weight: 700;
		color: var(--muted);
	}
	.pad {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 7px;
		max-width: 300px;
		margin: 0 auto;
	}
	.pad button {
		padding: 13px 0;
		font-size: 19px;
		font-weight: 700;
		border-radius: 12px;
		border: 1.5px solid var(--border-strong);
		background: var(--panel);
		color: var(--text);
		cursor: pointer;
	}
	.pad .go {
		background: var(--accent);
		border-color: var(--accent);
		color: #fff;
		font-size: 16px;
	}
	.pad .go:disabled {
		opacity: 0.45;
		cursor: default;
	}
	.msg {
		margin-top: 12px;
		font-size: 15px;
		font-weight: 800;
		color: var(--danger);
	}
	.msg.okm {
		color: var(--accent-text);
	}
	.explain {
		margin-top: 8px;
		font-size: 14px;
		line-height: 1.7;
		color: var(--muted);
		word-break: keep-all;
	}
	.explain b {
		color: var(--text);
	}
	.explain :global(p) {
		margin: 4px 0;
	}
</style>
