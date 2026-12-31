<script lang="ts">
	import { isoSvg, STACK_Q, threeViews, wrongStackNote, type StackProblem } from '$lib/stack';

	/** 쌓기나무 한 문제(오늘의 10문제 5번 칸, 12/15부터) — 다른 10문제 카드처럼 틀려도 다시 답할 수 있다 */
	let {
		data,
		judged,
		onwrong,
		onsolve
	}: { data: StackProblem; judged: boolean; onwrong: (why?: string | null) => void; onsolve: () => void } = $props();

	let value = $state('');

	function submit() {
		if (judged || !value.trim()) return;
		if (Number(value.trim()) === data.ans) onsolve();
		else onwrong(wrongStackNote(data, Number(value.trim())));
	}
</script>

<div class="qtext">{STACK_Q[data.ask]}</div>
{#if data.kind === 'iso'}
	<p class="note">그림에서 아예 안 보이는 나무는 없어요. 일부가 가려져 있어도 하나로 세어 주세요.</p>
{:else}
	<p class="note">위 · 앞 · 옆에서 본 모양이 모두 맞도록 쌓아요. 위에 놓인 나무 밑에는 늘 받침 나무가 있어요.</p>
{/if}
<div class="fig">
	{#if data.kind === 'iso'}{@html isoSvg(data.H)}{:else}{@html threeViews(data)}{/if}
</div>
{#if !judged}
	<div class="row">
		<input
			class="in"
			bind:value
			inputmode="numeric"
			placeholder="답(개수)"
			autocomplete="off"
			onkeydown={(e) => e.key === 'Enter' && submit()}
		/>
		<button class="go press" disabled={!value.trim()} onclick={submit}>확인</button>
	</div>
{/if}

<style>
	.qtext {
		margin-top: 14px;
		font-size: 17px;
		font-weight: 700;
		line-height: 1.5;
		word-break: keep-all;
	}
	.note {
		margin: 6px 0 0;
		word-break: keep-all;
		font-size: 13.5px;
		color: var(--muted);
	}
	.fig {
		display: flex;
		justify-content: center;
		align-items: flex-end;
		gap: 14px;
		flex-wrap: wrap;
		margin: 14px 0;
	}
	.fig :global(figure) {
		margin: 0;
		text-align: center;
	}
	.fig :global(figcaption) {
		font-size: 12px;
		color: var(--muted);
		margin-top: 4px;
		line-height: 1.35;
		min-height: 2.7em; /* 설명이 한 줄인 그림도 두 줄 높이로 — 그림 바닥선이 나란하게 */
	}
	.row {
		display: flex;
		gap: 8px;
	}
	.in {
		flex: 1;
		min-width: 0;
		padding: 12px 14px;
		font-size: 17px;
		font-family: inherit;
		border-radius: var(--radius-sm);
		border: 2px solid var(--border-strong);
		background: var(--panel);
		color: var(--text);
		transition: border-color var(--dur-s) var(--ease-out);
	}
	.in:focus {
		outline: none;
		border-color: var(--accent);
		box-shadow: 0 0 0 3px var(--correct-bg);
	}
	.go {
		font-size: 16px;
	}
</style>
