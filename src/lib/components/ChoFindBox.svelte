<script lang="ts">
	import { track } from '$lib/analytics';
	import { FIELDS, parsePattern, quizMatches } from '$lib/chosungFind';
	import type { ChosungWord } from '$lib/chosung';
	import ChoAnswer from './ChoAnswer.svelte';

	/**
	 * 분야 쪽의 초성 찾기 칸(12/30) — 「ㅇㄹㅁ 동물」 「ㅅㄹ 과일」로 검색해 온 사람이 그 자리에서 답을 찾는다.
	 * 낱말은 누른 뒤에 불러온다 — 원본 HTML에 실리는 낱말은 늘지 않는다.
	 */
	let { slug, noun, sample }: { slug: string; noun: string; sample: string } = $props();
	let q = $state('');
	let asked = $state('');
	let hits = $state<ChosungWord[] | null>(null);
	let bad = $state(false);
	const inTool = $derived(FIELDS.some((f) => f.slug === slug));
	const more = $derived(`/chosung/find?q=${encodeURIComponent(asked)}${inTool ? '&c=' + slug : ''}`);

	async function find(e: SubmitEvent) {
		e.preventDefault();
		const t = q.replace(/\s+/g, '').normalize('NFC');
		bad = !parsePattern(t);
		hits = null;
		if (bad) return;
		const { CHOSUNG_WORDS } = await import('$lib/chosung');
		asked = t;
		hits = quizMatches(CHOSUNG_WORDS, t, slug);
		track('chosung_cat_find', { n: hits.length, category: slug });
	}
</script>

<form class="cfind" action="/chosung/find" onsubmit={find}>
	<label for="cfind">찾는 초성이 있나요?</label>
	<div class="row">
		<input id="cfind" name="q" type="search" bind:value={q} maxlength="12" placeholder="예) {sample}" autocomplete="off" enterkeyhint="search" />
		{#if inTool}<input type="hidden" name="c" value={slug} />{/if}
		<button class="tap" type="submit">찾기</button>
	</div>
	<div aria-live="polite">
		{#if bad}
			<p>초성을 글자 수만큼 넣어 주세요. {sample}처럼 붙여 쓰면 돼요.</p>
		{:else if hits}
			{#if hits.length}
				<p><b>{asked}</b>에 맞는 {noun} {hits.length}개가 이 퀴즈에 있어요. 힌트부터 볼까요?</p>
				{#key asked}<ChoAnswer {hits} where="cat" />{/key}
			{:else}
				<p>이 퀴즈에는 <b>{asked}</b>에 맞는 {noun} 이름이 없어요.</p>
			{/if}
			<a class="tap" href={more}>사전에서 {asked} 더 찾기 <span aria-hidden="true">→</span></a>
		{/if}
	</div>
</form>

<style>
	.cfind {
		margin: 20px 0 24px;
		padding: 14px 16px;
		background: var(--panel);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-1);
	}
	label {
		display: block;
		margin-bottom: 8px;
		font-size: 14.5px;
		font-weight: 800;
		color: var(--text);
	}
	.row {
		display: flex;
		gap: 8px;
	}
	input {
		flex: 1;
		min-width: 0;
		min-height: 48px;
		font: inherit;
		font-size: 18px;
		font-weight: 800;
		letter-spacing: 0.08em;
		color: var(--text);
		background: transparent;
		border: 2px solid var(--border-strong);
		border-radius: 12px;
		padding: 0 14px;
	}
	input::placeholder {
		font-size: 16px;
		font-weight: 500;
		color: var(--muted);
	}
	input:focus {
		outline: none;
		border-color: var(--accent);
		box-shadow: 0 0 0 4px var(--green-tint);
	}
	button {
		flex: none;
		min-height: 48px;
		padding: 0 20px;
		font: inherit;
		font-size: 15.5px;
		font-weight: 800;
		color: #fff;
		background: var(--accent);
		border: 0;
		border-radius: 12px;
		box-shadow: 0 3px 0 var(--accent-press);
		cursor: pointer;
	}
	p {
		margin: 12px 2px 0;
		font-size: 14.5px;
		line-height: 1.6;
		word-break: keep-all;
	}
	a {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		min-height: 44px;
		margin-top: 6px;
		font-size: 14.5px;
		font-weight: 700;
		color: var(--accent-text);
	}
</style>
