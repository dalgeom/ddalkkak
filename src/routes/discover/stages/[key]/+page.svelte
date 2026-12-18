<script lang="ts">
	import { playChip } from '$lib/chipField';
	import { onMount } from 'svelte';
	import { track } from '$lib/analytics';
	import OtherGames from '$lib/components/OtherGames.svelte';
	import DiscoverCard from '$lib/components/DiscoverCard.svelte';
	import PushPrompt from '$lib/components/PushPrompt.svelte';
	import TierEndNote from '$lib/components/TierEndNote.svelte';
	import { kstDayNumber } from '$lib/game';
	import { starsByScore, isOpen, isTierEnd, loadProgress, saveProgress, STAGE_SIZE, type StageProgress } from '$lib/stages';
	import { DISCOVER_STAGE_KEY, DISCOVER_LEGACY } from '$lib/discoverStages';
	import { tierName } from '$lib/tiers';

	/**
	 * 발견형 단계 도전 한 판(2026-10-20) — 5문제, 3문제 이상이면 통과(★1), 4문제 ★2, 다 맞히면 ★3.
	 * 풀이 · 힌트 · 판정은 무한 연습과 같다(DiscoverCard). 힌트를 써도 맞히면 맞힌 것으로 센다 — 훈련이 목적이다.
	 */
	let { data } = $props();

	let progress = $state<StageProgress>({});
	let locked = $state(false);
	let pos = $state(0);
	let settled = $state(false);
	let marks = $state<boolean[]>([]);
	let done = $state(false);

	let score = $derived(marks.filter(Boolean).length);
	let stars = $derived(starsByScore(score));
	let next = $derived(data.stages[data.stages.findIndex((s) => s.key === data.key) + 1] ?? null);
	let title = $derived(`${tierName(data.tier)} ${data.inTier}판`);
	let prev = $derived(data.stages.find((s) => s.tier === data.tier && s.inTier === data.inTier - 1) ?? null);
	// 단계 끝 판(10/22) — 다음 판이 없으면 상식의 같은 단계로 잇는다
	let tierEnd = $derived(stars > 0 && isTierEnd(data.stages, data.key));

	onMount(() => {
		progress = loadProgress(DISCOVER_STAGE_KEY, DISCOVER_LEGACY);
		// 12/4: 진행 기록이 없는 첫 방문자(검색 · 링크로 판 주소에 바로 온 사람)는 잠그지 않는다
		locked = Object.keys(progress).length > 0 && !isOpen(data.stages, progress, data.key);
		if (!locked) track('dstage_start', { stage: data.key, tier: data.tier });
	});

	function onsettle(r: { ok: boolean }) {
		settled = true;
		marks = [...marks, r.ok];
	}

	function go() {
		if (pos + 1 < data.problems.length) {
			pos++;
			settled = false;
			window.scrollTo({ top: 0 });
			return;
		}
		done = true;
		if (stars > (progress[data.key] ?? 0)) {
			progress = { ...progress, [data.key]: stars };
			saveProgress(DISCOVER_STAGE_KEY, progress);
		}
		track(stars ? 'dstage_clear' : 'dstage_fail', { stage: data.key, tier: data.tier, stars });
		// 단계 마지막 판을 깼다 — 이 사람에게 그 단계 문제가 바닥났다(10/21, 채울 단계를 고르는 신호)
		if (stars && isTierEnd(data.stages, data.key)) track('dstage_tier_end', { tier: data.tier });
		window.scrollTo({ top: 0 });
	}

	function again() {
		pos = 0;
		settled = false;
		marks = [];
		done = false;
		track('dstage_start', { stage: data.key, tier: data.tier });
		window.scrollTo({ top: 0 });
	}
</script>

<svelte:head>
	<title>규칙 찾기 퍼즐 단계 도전 {title} | 딸깍</title>
	<meta name="description" content="발견형 퍼즐 단계 도전 {title}. 5문제 중 3문제 이상 맞히면 다음 판이 열려요." />
	<link rel="canonical" href="https://ddalkkak.app/discover/stages/{data.key}" />
	<meta name="robots" content="noindex" />
</svelte:head>

{#if locked && prev}
	<section class="card result rise-soft">
		<span class="kicker">발견형 단계 도전 · {title}</span>
		<h1>아직 잠긴 판이에요</h1>
		<p class="lead">앞 판을 3문제 이상 맞히면 열려요.</p>
		<a class="cta press block" href="/discover/stages/{prev.key}">{tierName(prev.tier)} {prev.inTier}판 하러 가기 <span class="nudge-arrow" aria-hidden="true">→</span></a>
		<a class="ghost press white block" href="/discover/stages">단계 지도 보기</a>
	</section>
{:else if !done}
	<div class="topbar">
		<a class="back" href="/discover/stages">단계 지도</a>
		<span class="sc">{title} · {pos + 1} / {STAGE_SIZE}</span>
	</div>
	<div class="bar pbar"><b style="--p:{marks.length / data.problems.length}"></b></div>
	<section class="card">
		<div class="chiprow"><span class="lv lv{data.tier}">{tierName(data.tier)}</span><span class="cat">{playChip(data.problems[pos])}</span></div>
		{#key pos}
			<div class="q-enter">
				<DiscoverCard problem={data.problems[pos]} {onsettle} />
			</div>
		{/key}
		{#if settled}
			<button class="cta press block rise" onclick={go}>{pos + 1 < data.problems.length ? '다음 문제' : '결과 보기'} <span class="nudge-arrow" aria-hidden="true">→</span></button>
		{/if}
	</section>
{:else}
	<section class="card result rise-soft">
		<span class="kicker">발견형 단계 도전 · {title}</span>
		<div class="starwrap">
			<div class="stars" class:pop-ok={stars > 0} aria-label="별 {stars}개">{'★'.repeat(stars)}<span>{'★'.repeat(3 - stars)}</span></div>
			{#if stars}<span class="burst" aria-hidden="true">{#each Array(8) as _, i}<i style="--i:{i}"></i>{/each}</span>{/if}
		</div>
		<h1>{stars ? `${title} 통과!` : '조금만 더!'}</h1>
		<p class="lead">
			5문제 중 {score}문제 맞혔어요.
			{#if !stars}3문제 이상 맞히면 다음 판이 열려요.{:else if stars < 3}다 맞히면 별 3개예요.{/if}
		</p>
		<div class="marks">{marks.map((m) => (m ? '✅' : '❌')).join(' ')}</div>
		{#if tierEnd}<TierEndNote tier={data.tier} />{/if}
		{#if stars && next}
			<a class="cta press block" href="/discover/stages/{next.key}">
				{next.tier !== data.tier ? `${tierName(next.tier)} 단계로 올라가기` : `${tierName(next.tier)} ${next.inTier}판으로`} <span class="nudge-arrow" aria-hidden="true">→</span>
			</a>
		{:else if tierEnd}
			<a class="cta press block" href="/trivia/stages#tier-{data.tier}" onclick={() => track('dstage_tier_end_alt')}>
				상식 퀴즈 {tierName(data.tier)} 도전하기 <span class="nudge-arrow" aria-hidden="true">→</span>
			</a>
		{/if}
		<button class="ghost press white block" class:first={!stars} onclick={again}>이 판 다시 하기</button>
		<a class="ghost press white block" href="/discover/stages">단계 지도 보기</a>
	</section>
	{#if tierEnd}<PushPrompt dayNum={kstDayNumber(Date.now())} slot="stage" />{/if}
	<OtherGames current="discover" />
{/if}

<style>
	.card {
		background: var(--panel);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
		padding: 22px 18px;
	}
	.kicker {
		display: inline-block;
		font-size: 12px;
		font-weight: 800;
		color: var(--green-tint-ink);
		background: var(--green-tint);
		border-radius: var(--radius-pill);
		padding: 4px 10px;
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
	/* 진행 막대 — 전역 .pbar(scaleX)를 조금 얇게 */
	.bar {
		height: 10px;
		margin-bottom: 14px;
	}
	.chiprow {
		display: flex;
		gap: 6px;
	}
	.chiprow span {
		font-size: 12px;
		font-weight: 800;
		border-radius: var(--radius-pill);
		padding: 3px 9px;
		color: var(--muted);
		background: var(--panel-2);
	}
	/* 단계 배지 — StageMap과 같은 파스텔(가설값) */
	.chiprow .lv {
		color: #2b2620;
		background: #a9d48a;
		box-shadow: inset 0 0 0 1.5px #7fae5f;
	}
	.chiprow .lv2 {
		background: #a9c5ee;
		box-shadow: inset 0 0 0 1.5px #7d9fcf;
	}
	.chiprow .lv3 {
		background: #f6d77a;
		box-shadow: inset 0 0 0 1.5px #d6b14a;
	}
	.chiprow .lv4,
	.chiprow .lv5 {
		background: #c9a7e0;
		box-shadow: inset 0 0 0 1.5px #a07fbe;
	}
	.result {
		text-align: center;
	}
	.starwrap {
		position: relative;
		display: inline-block;
		margin-top: 12px;
	}
	.stars {
		font-size: 44px;
		letter-spacing: 6px;
		color: var(--gold);
		text-shadow: 0 2px 0 var(--mustard-edge, #d6b14a);
		line-height: 1.1;
	}
	.stars span {
		color: var(--border);
		text-shadow: none;
	}
	.marks {
		margin-top: 10px;
		font-size: 20px;
		letter-spacing: 3px;
	}
	.cta {
		margin-top: 20px;
	}
	.ghost {
		margin-top: 12px;
		font-size: 15.5px;
	}
	/* 0점이면 「다시 하기」가 주 버튼 — 초록 면으로 */
	.ghost.first {
		--face: var(--btn-face);
		--edge: var(--btn-edge);
		--depth: 4px;
		margin-top: 20px;
		border-color: transparent;
		color: #fff;
		font-weight: 800;
	}
</style>
