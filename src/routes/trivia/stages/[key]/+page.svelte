<script lang="ts">
	import { onMount } from 'svelte';
	import { track } from '$lib/analytics';
	import OtherGames from '$lib/components/OtherGames.svelte';
	import PushPrompt from '$lib/components/PushPrompt.svelte';
	import TierEndNote from '$lib/components/TierEndNote.svelte';
	import Figure from '$lib/components/Figure.svelte';
	import { kstDayNumber } from '$lib/game';
	import { starsByScore, isOpen, isTierEnd, loadProgress, saveProgress, STAGE_SIZE, type StageProgress } from '$lib/stages';
	import { TRIVIA_STAGE_KEY, TRIVIA_LEGACY } from '$lib/triviaStages';
	import { tierName } from '$lib/tiers';

	/**
	 * 상식 단계 도전 한 판(2026-10-20) — 5문제, 3문제 이상이면 통과(★1), 4문제 ★2, 다 맞히면 ★3.
	 * 보기 카드 · 해설은 상식 대결(trivia/duel)과 같은 모양이다. 진행은 기기에 남는다(stages.ts).
	 */
	let { data } = $props();

	let progress = $state<StageProgress>({});
	let locked = $state(false);
	let pos = $state(0);
	let picked = $state<number | null>(null);
	let marks = $state<boolean[]>([]);
	let done = $state(false);

	let q = $derived(data.questions[pos]);
	let score = $derived(marks.filter(Boolean).length);
	let stars = $derived(starsByScore(score));
	let next = $derived(data.stages[data.stages.findIndex((s) => s.key === data.key) + 1] ?? null);
	let prev = $derived(data.stages.find((s) => s.tier === data.tier && s.inTier === data.inTier - 1) ?? null);
	let title = $derived(`${tierName(data.tier)} ${data.inTier}판`);
	// 단계 끝 판(10/22) — 다음 판이 없으면 발견형의 같은 단계로 잇는다
	let tierEnd = $derived(stars > 0 && isTierEnd(data.stages, data.key));

	onMount(() => {
		progress = loadProgress(TRIVIA_STAGE_KEY, TRIVIA_LEGACY);
		// 12/4: 진행 기록이 없는 첫 방문자(검색 · 링크로 판 주소에 바로 온 사람)는 잠그지 않는다
		locked = Object.keys(progress).length > 0 && !isOpen(data.stages, progress, data.key);
		if (!locked) track('tstage_start', { stage: data.key, tier: data.tier });
	});

	function choose(i: number) {
		if (picked !== null) return;
		picked = i;
		marks = [...marks, i === q.answerIndex];
	}

	function go() {
		if (pos + 1 < data.questions.length) {
			pos++;
			picked = null;
			window.scrollTo({ top: 0 });
			return;
		}
		done = true;
		if (stars > (progress[data.key] ?? 0)) {
			progress = { ...progress, [data.key]: stars };
			saveProgress(TRIVIA_STAGE_KEY, progress);
		}
		track(stars ? 'tstage_clear' : 'tstage_fail', { stage: data.key, tier: data.tier, stars });
		// 단계 마지막 판을 깼다 — 이 사람에게 그 단계 문제가 바닥났다(10/21, 채울 단계를 고르는 신호)
		if (stars && isTierEnd(data.stages, data.key)) track('tstage_tier_end', { tier: data.tier });
		window.scrollTo({ top: 0 });
	}

	function again() {
		pos = 0;
		picked = null;
		marks = [];
		done = false;
		track('tstage_start', { stage: data.key, tier: data.tier });
		window.scrollTo({ top: 0 });
	}
</script>

<svelte:head>
	<title>상식 퀴즈 단계 도전 {title} | 딸깍</title>
	<meta name="description" content="상식 퀴즈 단계 도전 {title}. 5문제 중 3문제 이상 맞히면 다음 판이 열려요." />
	<link rel="canonical" href="https://ddalkkak.app/trivia/stages/{data.key}" />
	<meta name="robots" content="noindex" />
</svelte:head>

{#if locked && prev}
	<section class="card result play-card rise-soft">
		<span class="kicker">상식 단계 도전 · {title}</span>
		<h1>아직 잠긴 판이에요</h1>
		<p class="lead">앞 판을 3문제 이상 맞히면 열려요.</p>
		<a class="cta press block" href="/trivia/stages/{prev?.key}">{tierName(data.tier)} {data.inTier - 1}판 하러 가기 <span class="nudge-arrow" aria-hidden="true">→</span></a>
		<a class="ghost press white block" href="/trivia/stages">단계 지도 보기</a>
	</section>
{:else if !done && q}
	<div class="topbar">
		<a class="back" href="/trivia/stages">단계 지도</a>
		<span class="sc">{title} · {pos + 1} / {STAGE_SIZE}</span>
	</div>
	<div class="bar pbar"><b style="--p:{marks.length / data.questions.length}"></b></div>
	{#key pos}
	<section class="card qcard play-card rise-soft">
		<div class="chips"><span class="lv lv{data.tier}">{tierName(data.tier)}</span><span>{q.category}</span></div>
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- 문제 문장은 우리 데이터(trivia.ts)다 -->
		<h2 class="q">{@html q.html}</h2>
		{#if q.figure}<Figure svg={q.figure.svg} caption={q.figure.caption} />{/if}
		<div class="choices">
			{#each q.choices as c, i (i)}
				<button
					class="choice tap"
					class:ok={picked !== null && i === q.answerIndex}
					class:no={picked === i && i !== q.answerIndex}
					class:pop-ok={picked === i && i === q.answerIndex}
					class:shake={picked === i && i !== q.answerIndex}
					disabled={picked !== null}
					onclick={() => choose(i)}
				>
					<span class="badge">{'ABCDE'[i]}</span>{c}
					{#if picked === i && i === q.answerIndex}<span class="burst" aria-hidden="true">{#each Array(8) as _, k (k)}<i style="--i:{k}"></i>{/each}</span>{/if}
				</button>
			{/each}
		</div>
		{#if picked !== null}
			<p class="verdict" class:right={picked === q.answerIndex} class:stamp={picked === q.answerIndex}>{picked === q.answerIndex ? '딸깍! 맞혔어요' : '아쉬워요'}</p>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- 해설은 우리 데이터다 -->
			<p class="exp rise-soft">{@html q.explain}</p>
			<button class="cta press block" onclick={go}>{pos + 1 < data.questions.length ? '다음 문제' : '결과 보기'} <span class="nudge-arrow" aria-hidden="true">→</span></button>
		{/if}
	</section>
	{/key}
{:else if done}
	<section class="card result play-card rise-soft">
		<span class="kicker">상식 단계 도전 · {title}</span>
		<div class="stars" class:pop-ok={stars > 0} aria-label="별 {stars}개">{'★'.repeat(stars)}<span>{'★'.repeat(3 - stars)}</span></div>
		<h1>{stars ? `${title} 통과!` : '조금만 더!'}</h1>
		<p class="lead">
			5문제 중 {score}문제 맞혔어요.
			{#if !stars}3문제 이상 맞히면 다음 판이 열려요.{:else if stars < 3}다 맞히면 별 3개예요.{/if}
		</p>
		<div class="marks">{marks.map((m) => (m ? '✅' : '❌')).join(' ')}</div>
		{#if tierEnd}<TierEndNote tier={data.tier} />{/if}
		{#if stars && next}
			<a class="cta press block" href="/trivia/stages/{next.key}">
				{next.tier !== data.tier ? `${tierName(next.tier)} 단계로 올라가기` : `${tierName(next.tier)} ${next.inTier}판으로`} <span class="nudge-arrow" aria-hidden="true">→</span>
			</a>
		{:else if tierEnd}
			<a class="cta press block" href="/discover/stages#tier-{data.tier}" onclick={() => track('tstage_tier_end_alt')}>
				규칙 찾기 퍼즐 {tierName(data.tier)} 도전하기 <span class="nudge-arrow" aria-hidden="true">→</span>
			</a>
		{/if}
		<button class="ghost press block" class:white={!!stars} class:first={!stars} onclick={again}>이 판 다시 하기</button>
		<a class="ghost press white block" href="/trivia/stages">단계 지도 보기</a>
	</section>
	{#if tierEnd}<PushPrompt dayNum={kstDayNumber(Date.now())} slot="stage" />{/if}
	<OtherGames current="trivia" />
{/if}

<style>
	.card {
		padding: 22px 18px;
	}
	.kicker {
		display: inline-block;
		font-size: 12px;
		font-weight: 800;
		color: var(--accent-text);
		background: var(--correct-bg);
		border-radius: 7px;
		padding: 3px 9px;
	}
	h1 {
		margin-top: 10px;
		font-size: 24px;
		font-weight: 900;
		line-height: 1.35;
		word-break: keep-all;
	}
	.lead {
		margin-top: 8px;
		font-size: 14.5px;
		line-height: 1.7;
		color: var(--muted);
		word-break: keep-all;
	}
	.topbar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 14px;
		font-weight: 800;
		margin-bottom: 8px;
	}
	.back {
		color: var(--muted);
		text-decoration: none;
		font-weight: 700;
	}
	.sc {
		color: var(--accent-text);
	}
	.bar {
		margin-bottom: 14px;
	}
	.chips {
		display: flex;
		gap: 6px;
	}
	.chips span {
		font-size: 12px;
		font-weight: 800;
		color: var(--muted);
		background: var(--panel-2);
		border-radius: 7px;
		padding: 3px 8px;
	}
	.chips .lv {
		color: var(--accent-text);
		background: var(--correct-bg);
	}
	.chips .lv3 {
		color: var(--gold-text);
		background: var(--gold-bg);
	}
	.chips .lv4,
	.chips .lv5 {
		color: var(--danger);
		background: var(--danger-bg);
	}
	.q {
		margin: 12px 0 14px;
		font-size: 18px;
		font-weight: 800;
		line-height: 1.55;
		word-break: keep-all;
	}
	.choices {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.choice {
		position: relative;
		display: flex;
		align-items: center;
		gap: 10px;
		width: 100%;
		min-height: 52px;
		padding: 13px 14px;
		border-radius: var(--radius-md);
		border: 2px solid var(--border-strong);
		background: #fff;
		box-shadow: 0 3px 0 var(--border-strong);
		color: var(--text);
		font-size: 15.5px;
		font-weight: 600;
		text-align: left;
		font-family: inherit;
		cursor: pointer;
		transition: background-color var(--dur-s) var(--ease-out), border-color var(--dur-s) var(--ease-out);
	}
	.choice:disabled {
		cursor: default;
		color: var(--text);
	}
	.choice.ok {
		border-color: var(--accent);
		background: var(--correct-bg);
		box-shadow: 0 3px 0 var(--accent);
	}
	.choice.ok .badge {
		background: var(--btn-face);
		border-color: var(--btn-face);
		color: #fff;
	}
	.choice.no {
		border-color: var(--accent-2);
		background: var(--wrong-bg);
		box-shadow: 0 3px 0 var(--accent-2);
	}
	.badge {
		flex: none;
		width: 26px;
		height: 26px;
		border-radius: 50%;
		background: var(--panel-2);
		border: 1px solid var(--border-strong);
		font-size: 12px;
		font-weight: 800;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.verdict {
		margin-top: 14px;
		font-size: 16px;
		font-weight: 900;
		color: var(--danger);
	}
	.verdict.right {
		color: var(--accent-text);
	}
	.verdict.stamp {
		transform-origin: left center;
	}
	.exp {
		margin-top: 6px;
		font-size: 14px;
		line-height: 1.7;
		color: var(--muted);
		word-break: keep-all;
	}
	.result {
		text-align: center;
	}
	.stars {
		margin-top: 12px;
		font-size: 44px;
		letter-spacing: 6px;
		color: var(--gold-text);
		line-height: 1.1;
	}
	.stars span {
		color: var(--border-strong);
	}
	.marks {
		margin-top: 10px;
		font-size: 20px;
		letter-spacing: 3px;
	}
	.cta {
		margin-top: 18px;
		min-height: 54px;
		font-size: 16px;
		text-decoration: none;
	}
	.ghost {
		margin-top: 10px;
		font-size: 14.5px;
		text-decoration: none;
	}
	.ghost.first {
		margin-top: 18px;
	}
</style>
