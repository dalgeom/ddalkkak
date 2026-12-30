<script lang="ts">
	import { onMount } from 'svelte';
	import { track } from '$lib/analytics';
	import { FIGURES, ROUND, ROUNDS, pointOf, roundOf } from '$lib/figureHints';

	/**
	 * 힌트 셋으로 맞히는 인물 퀴즈(2026-12-30, /trivia/figures).
	 * 첫 힌트는 누르지 않아도 보인다 — 들어온 자리에서 바로 생각이 시작되게.
	 * 답은 입으로 말하고 스스로 판정한다. 힌트를 적게 볼수록 점수가 크다.
	 */
	const KEY = 'ddal.figures';
	const MAX = ROUND * 3;

	let round = $state(0);
	let i = $state(0);
	let opened = $state(1);
	let shown = $state(false);
	let marks = $state<number[]>([]);
	let best = $state<number[]>([]);
	let begun = false;
	let card = $state<HTMLElement>();

	const deck = $derived(roundOf(round));
	const cur = $derived(deck[i]);
	const done = $derived(marks.length === deck.length);
	const score = $derived(marks.reduce((a, b) => a + b, 0));
	const missed = $derived(deck.filter((_, k) => marks[k] === 0));

	function begin() {
		if (begun) return;
		begun = true;
		track('fig_start', { round: round + 1 });
	}
	function pick(n: number) {
		round = n;
		i = 0;
		opened = 1;
		shown = false;
		marks = [];
		begun = false;
	}
	function more() {
		begin();
		opened += 1;
	}
	function open() {
		begin();
		shown = true;
	}
	function mark(ok: boolean) {
		marks = [...marks, ok ? pointOf(opened) : 0];
		if (marks.length < deck.length) {
			i += 1;
			opened = 1;
			shown = false;
			return;
		}
		const total = marks.reduce((a, b) => a + b, 0);
		track('fig_end', { round: round + 1, score: total });
		if (total > (best[round] ?? 0)) {
			best[round] = total;
			try {
				localStorage.setItem(KEY, JSON.stringify(best));
			} catch {
				/* 저장이 막혀 있어도 놀이는 된다 */
			}
		}
	}
	function next() {
		pick((round + 1) % ROUNDS);
		card?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
	}

	onMount(() => {
		try {
			const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]');
			if (Array.isArray(saved)) best = saved.map((x) => Number(x) || 0);
		} catch {
			/* 기록 없이 시작 */
		}
	});
</script>

<section class="figs" aria-label="힌트 셋 인물 퀴즈">
	<h2 class="sh">힌트 셋, 누구일까요?</h2>
	<p class="sub">첫 힌트만 보고 맞히면 3점, 힌트를 더 볼 때마다 1점씩 줄어요. 사진 없이 이야기로만 맞혀요.</p>

	<div class="rounds" role="group" aria-label="판 고르기">
		{#each { length: ROUNDS } as _, n (n)}
			<button class="press white sm" type="button" aria-pressed={round === n} onclick={() => pick(n)}>
				{n + 1}판{#if best[n]}<span class="b">{best[n]}점</span>{/if}
			</button>
		{/each}
	</div>

	<div class="play-card box" bind:this={card}>
		{#if done}
			<div class="end" role="status">
				<p class="big pop-ok">{MAX}점 만점에 {score}점</p>
				<p class="say">
					{score >= 24 ? '이야기만 듣고 사람을 알아보네요.' : score >= 15 ? '힌트 몇 줄이면 충분했네요.' : '몰랐던 이야기를 많이 얻어 간 판이에요.'}
				</p>
				{#if missed.length}
					<p class="mt">다시 볼 사람</p>
					<ul class="missed">{#each missed as m (m.name)}<li>{m.name}</li>{/each}</ul>
				{/if}
				<div class="ctl">
					<button class="press white sm" type="button" onclick={() => pick(round)}>이 판 다시</button>
					<button class="press sm" type="button" onclick={next}>{((round + 1) % ROUNDS) + 1}판 풀기</button>
				</div>
			</div>
		{:else}
			<div class="top">
				<b>{i + 1} / {deck.length}</b>
				<span>{shown ? '' : `지금 맞히면 ${pointOf(opened)}점`}</span>
				<i class="bar" aria-hidden="true"><u style="width:{(i / deck.length) * 100}%"></u></i>
			</div>
			{#key `${round}-${i}`}
				<ol class="hints q-enter" aria-live="polite">
					{#each cur.hints as h, k (h)}
						{#if k < opened}<li class:new={k > 0}><span class="hn">{k + 1}</span>{h}</li>{:else}<li class="shut" aria-hidden="true"><span class="hn">{k + 1}</span></li>{/if}
					{/each}
				</ol>
			{/key}
			{#if shown}
				<div class="ans" role="status">
					<p class="name pop-ok">{cur.name}</p>
					<p class="story">{cur.story}</p>
				</div>
				<div class="ctl">
					<button class="press white sm" type="button" onclick={() => mark(false)}>못 맞혔어요</button>
					<button class="press sm" type="button" onclick={() => mark(true)}>맞혔어요 +{pointOf(opened)}</button>
				</div>
			{:else}
				<div class="ctl">
					{#if opened < 3}<button class="press white sm" type="button" onclick={more}>힌트 하나 더</button>{/if}
					<button class="press sm" class:full={opened === 3} type="button" onclick={open}>정답 보기</button>
				</div>
			{/if}
		{/if}
	</div>
</section>

<style>
	.figs {
		margin-top: 28px;
		word-break: keep-all;
	}
	.sh {
		margin: 0 0 6px 2px;
		font-size: 20px;
		font-weight: 800;
		color: var(--ink-strong);
	}
	.sub {
		margin: 0 0 12px 2px;
		font-size: 14px;
		line-height: 1.65;
		color: var(--muted);
	}
	.rounds {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 8px;
		margin-bottom: 14px;
	}
	.rounds .press {
		padding: 10px 4px;
		white-space: nowrap;
	}
	.b {
		margin-left: 5px;
		font-size: 12px;
		color: var(--accent-text);
	}
	.box {
		padding: 16px;
		scroll-margin-top: 72px;
	}
	.top {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: baseline;
		gap: 8px;
		min-height: 34px;
		font-size: 14px;
		color: var(--muted);
	}
	.top b {
		font-size: 15px;
		color: var(--text);
		font-variant-numeric: tabular-nums;
	}
	.bar {
		flex: 0 0 100%;
		height: 6px;
		border-radius: 3px;
		background: var(--panel-2);
		overflow: hidden;
	}
	.bar u {
		display: block;
		height: 100%;
		border-radius: 3px;
		background: var(--accent);
		transition: width 0.25s ease-out;
	}
	.hints {
		list-style: none;
		margin: 16px 0 0;
		padding: 0;
		display: grid;
		gap: 10px;
	}
	.hints li {
		display: flex;
		gap: 10px;
		padding: 12px 14px;
		border-radius: 14px;
		background: var(--panel-2);
		font-size: 17px;
		font-weight: 600;
		line-height: 1.6;
		color: var(--text);
	}
	.hints li.new {
		animation: hint-in 0.25s ease-out;
	}
	.hints li.shut {
		padding-block: 10px;
		background: none;
		box-shadow: inset 0 0 0 1.5px var(--border);
	}
	.hn {
		flex: none;
		width: 24px;
		height: 24px;
		margin-top: 2px;
		border-radius: 8px;
		background: var(--accent);
		color: #fff;
		font-size: 13px;
		font-weight: 800;
		line-height: 24px;
		text-align: center;
	}
	.shut .hn {
		margin-top: 0;
		background: var(--border);
		color: var(--text);
	}
	@keyframes hint-in {
		from {
			opacity: 0;
			transform: translateY(6px);
		}
	}
	.ans {
		margin-top: 16px;
		text-align: center;
	}
	.name {
		margin: 0;
		font-size: 28px;
		font-weight: 900;
		color: var(--accent-text);
	}
	.story {
		margin: 8px 0 0;
		font-size: 15px;
		line-height: 1.7;
		text-align: left;
		color: var(--text);
	}
	.ctl {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 8px;
		margin-top: 16px;
	}
	.ctl .full {
		grid-column: 1 / -1;
	}
	.ctl .press {
		padding: 12px 6px;
		white-space: nowrap;
	}
	.end {
		padding: 12px 0 2px;
		text-align: center;
	}
	.big {
		margin: 0;
		font-size: 26px;
		font-weight: 900;
		color: var(--text);
	}
	.say {
		margin: 8px 0 0;
		font-size: 15px;
		color: var(--muted);
	}
	.mt {
		margin: 18px 0 8px;
		font-size: 13px;
		font-weight: 700;
		color: var(--muted);
	}
	.missed {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 6px;
	}
	.missed li {
		padding: 6px 12px;
		border-radius: 999px;
		background: var(--panel-2);
		font-size: 14px;
		font-weight: 700;
	}
	@media (prefers-reduced-motion: reduce) {
		.hints li.new {
			animation: none;
		}
		.bar u {
			transition: none;
		}
	}
</style>
