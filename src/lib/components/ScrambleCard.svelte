<script lang="ts">
	import { scrambleCorrect, type Scramble } from '$lib/scramble';

	/** 글자 섞기 한 문제(오늘의 10문제 1번 칸, 11/24부터) — 음절을 섞은 낱말을 바로 놓는다 */
	let {
		data,
		judged,
		onwrong,
		onsolve
	}: { data: Scramble; judged: boolean; onwrong: () => void; onsolve: () => void } = $props();

	let value = $state('');
	// 음절 칩 누르기(12/14) — 휴대폰 자판 없이 글자를 눌러 채운다. 음절은 낱말 안에서 겹치지 않아(scramble.ts) 「쓴 칩」을 value로 정한다
	const used = $derived(new Set([...value]));

	function tap(l: string) {
		if (!judged && !used.has(l)) value += l;
	}
	function erase() {
		if (!judged) value = [...value].slice(0, -1).join('');
	}

	function submit() {
		if (judged || !value.trim()) return;
		if (scrambleCorrect(data, value)) onsolve();
		else onwrong();
	}
</script>

<div class="qtext">음절을 섞어 놓았어요. 바로 놓으면 어떤 낱말일까요?</div>
<p class="cat">분야 · {data.category}</p>
<div class="chips" aria-label="섞인 음절">
	{#each data.letters as l, i (i)}<button type="button" class="chip press white" class:off={!judged && used.has(l)} disabled={judged || used.has(l)} onclick={() => tap(l)}>{l}</button>{/each}
</div>
{#if !judged}
	<p class="how">글자를 차례로 누르거나 직접 적어 주세요 <button type="button" class="erase press white sm" disabled={!value} onclick={erase}>⌫ 지우기</button></p>
	<div class="row">
		<input
			class="in"
			bind:value
			placeholder="낱말을 적어 주세요"
			autocomplete="off"
			onkeydown={(e) => e.key === 'Enter' && !e.isComposing && submit()}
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
	.cat {
		margin: 6px 0 0;
		font-size: 14px;
		color: var(--muted);
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 8px;
		margin: 18px 0;
	}
	.chip {
		min-width: 52px;
		padding: 10px 12px;
		font-size: 24px;
		font-weight: 800;
	}
	.chip.off {
		opacity: 0.35;
		transform: translateY(var(--depth));
		box-shadow: none;
	}
	.how {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		margin: 0 0 8px;
		font-size: 14px;
		color: var(--muted);
		word-break: keep-all;
	}
	.erase {
		flex: none;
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
