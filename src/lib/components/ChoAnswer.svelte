<script lang="ts">
	import { track } from '$lib/analytics';
	import { shownWord, type ChosungWord } from '$lib/chosung';

	/**
	 * 초성 퀴즈 정답 가운데 찾는 초성에 맞는 말(12/30) — 힌트를 먼저 보이고 「정답 보기」를 눌러야 낱말이 나온다.
	 * 찾기 도구가 퀴즈 정답을 빼 둔 탓에 「ㅇㄹㅁ 동물」에 「없어요」라고 답하고 있었다.
	 */
	let { hits, names = {}, where }: { hits: ChosungWord[]; names?: Record<string, string>; where: 'find' | 'cat' } = $props();
	let open = $state<string[]>([]);

	function show(w: ChosungWord) {
		open = [...open, w.word];
		track('chosung_find_open', { where, category: w.category });
	}
</script>

<ul class="hits">
	{#each hits as w (w.word)}
		<li>
			<p class="hint">{#if names[w.category]}<span class="cat">{names[w.category]}</span>{/if}{w.hint}</p>
			{#if open.includes(w.word)}
				<b class="word" role="status">{shownWord(w.word)}</b>
			{:else}
				<button class="tap" type="button" onclick={() => show(w)}>정답 보기</button>
			{/if}
		</li>
	{/each}
</ul>

<style>
	.hits {
		list-style: none;
		margin: 10px 0 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	li {
		display: flex;
		align-items: center;
		gap: 8px 12px;
		padding: 8px 8px 8px 14px;
		min-height: 60px;
		background: var(--panel-2);
		border-radius: var(--radius-sm);
	}
	.hint {
		flex: 1;
		min-width: 0;
		margin: 0;
		font-size: 14.5px;
		line-height: 1.55;
		color: var(--text);
		word-break: keep-all;
		overflow-wrap: anywhere;
	}
	.cat {
		margin-right: 6px;
		font-size: 12.5px;
		font-weight: 800;
		color: var(--accent-text);
	}
	button {
		flex: none;
		font: inherit;
		font-size: 14px;
		font-weight: 700;
		min-height: 44px;
		padding: 0 14px;
		border: 2px solid var(--border-strong);
		border-radius: 12px;
		background: var(--panel);
		color: var(--text);
		cursor: pointer;
	}
	.word {
		flex: none;
		max-width: 50%;
		padding: 0 10px;
		font-size: 18px;
		font-weight: 800;
		color: var(--accent-text);
		word-break: keep-all;
		animation: pop 0.22s ease-out;
	}
	@keyframes pop {
		from {
			opacity: 0;
			transform: translateY(4px);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.word {
			animation: none;
		}
	}
</style>
