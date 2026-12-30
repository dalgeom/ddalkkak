<script lang="ts">
	import { wrongEquationNote, type Equation } from '$lib/equation';

	/** 그림 방정식 한 문제(오늘의 10문제 4번 칸, 11/24부터) — 그림마다 숨은 수를 찾아 마지막 식을 계산한다 */
	let {
		data,
		judged,
		onwrong,
		onsolve
	}: { data: Equation; judged: boolean; onwrong: (why?: string | null) => void; onsolve: () => void } = $props();

	let value = $state('');

	function submit() {
		if (judged || !value.trim()) return;
		if (Number(value.trim()) === data.answer) onsolve();
		else onwrong(wrongEquationNote(data, Number(value.trim())));
	}
</script>

<div class="qtext">그림마다 1~9 가운데 수가 하나씩 숨어 있어요. 마지막 식은 얼마일까요?</div>
{#if [data.question, ...data.lines.map((l) => l.expr)].some((e) => e.includes('×'))}<p class="note">곱셈(×)을 먼저 하고 더하거나 빼요.</p>{/if}
<div class="lines">
	{#each data.lines as l, i (i)}
		<div class="line rise" style="--i:{i}"><span class="ex">{l.expr}</span><span class="eq">=</span><b>{l.total}</b></div>
	{/each}
	<div class="line q rise" style="--i:{data.lines.length}"><span class="ex">{data.question}</span><span class="eq">=</span><b>{judged ? data.answer : '?'}</b></div>
</div>
{#if !judged}
	<div class="row">
		<input
			class="in"
			bind:value
			inputmode="numeric"
			placeholder="답(숫자)"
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
		font-size: 13.5px;
		color: var(--muted);
	}
	.lines {
		margin: 16px 0;
		display: grid;
		gap: 8px;
	}
	.line {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 10px;
		padding: 12px;
		border-radius: var(--radius-sm);
		background: var(--panel);
		box-shadow: var(--shadow-1);
		font-size: 22px;
		color: var(--text);
	}
	.line.q {
		background: var(--correct-bg);
		box-shadow:
			inset 0 0 0 2px var(--accent),
			var(--shadow-1);
	}
	.ex {
		letter-spacing: 1px;
	}
	.eq {
		color: var(--muted);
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
