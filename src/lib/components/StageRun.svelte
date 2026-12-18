<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { track } from '$lib/analytics';
	import OtherGames from '$lib/components/OtherGames.svelte';
	import PushPrompt from '$lib/components/PushPrompt.svelte';
	import TierEndNote from '$lib/components/TierEndNote.svelte';
	import { kstDayNumber } from '$lib/game';
	import { starsByScore, isOpen, isTierEnd, loadProgress, saveProgress, type StageMeta, type StageProgress } from '$lib/stages';
	import { tierName, type Tier } from '$lib/tiers';

	/**
	 * 단계 도전 한 판의 진행(2026-10-20) — 잠금 · 진행 막대 · 별 · 다음 판. 문제 카드만 유형마다 card로 끼운다.
	 * 전개도 · 초성이 쓴다(상식 · 발견형 판 화면과 같은 규칙과 모양: 5문제, 3개 이상 통과 ★1, 4개 ★2, 다 맞히면 ★3).
	 * card(i, onsettle)는 i번 문제를 그리고, 다 풀면 onsettle(맞았나)를 한 번 부른다. 문제마다 {#key}로 새로 만든다.
	 */
	let {
		label,
		base,
		storageKey,
		event,
		current,
		count,
		otherKey,
		legacy,
		card
	}: {
		label: string;
		base: string;
		storageKey: string;
		/** 계측 앞머리 — `${event}_start` · `_clear` · `_fail` */
		event: string;
		current: { key: string; tier: Tier; inTier: number; stages: StageMeta[] };
		/** 10/20 줄번호 기록을 열쇠로 옮길 표(stages.ts legacyKeys) */
		legacy?: string[];
		count: number;
		otherKey: 'match' | 'cho' | 'trivia' | 'discover' | 'cube' | 'stack' | 'bee' | 'hide';
		card: Snippet<[number, (ok: boolean) => void]>;
	} = $props();

	let progress = $state<StageProgress>({});
	let locked = $state(false);
	let pos = $state(0);
	let settled = $state(false);
	let marks = $state<boolean[]>([]);
	let done = $state(false);

	let score = $derived(marks.filter(Boolean).length);
	let stars = $derived(starsByScore(score, count));
	let idx = $derived(current.stages.findIndex((s) => s.key === current.key));
	let next = $derived(current.stages[idx + 1] ?? null);
	let prev = $derived(current.stages.find((s) => s.tier === current.tier && s.inTier === current.inTier - 1) ?? null);
	let title = $derived(`${tierName(current.tier)} ${current.inTier}판`);
	// 단계 끝 판(10/22) — 다음 판이 없으면 다른 유형의 같은 단계로 잇는다(초성 → 상식, 전개도 → 발견형)
	let tierEnd = $derived(stars > 0 && isTierEnd(current.stages, current.key));
	const ALT: Record<string, { href: string; label: string }> = {
		'/chosung/stages': { href: '/trivia/stages', label: '상식 퀴즈' },
		'/cubenet/stages': { href: '/discover/stages', label: '규칙 찾기 퍼즐' },
		'/stack': { href: '/discover/stages', label: '규칙 찾기 퍼즐' },
		'/bee': { href: '/stack', label: '쌓기나무' },
		'/hide': { href: '/bee', label: '꿀벌 배달' }
	};
	let alt = $derived(ALT[base] ?? null);

	onMount(() => {
		progress = loadProgress(storageKey, legacy);
		locked = !isOpen(current.stages, progress, current.key);
		if (!locked) track(`${event}_start`, { stage: current.key, tier: current.tier });
	});

	function onsettle(ok: boolean) {
		if (settled) return;
		settled = true;
		marks = [...marks, ok];
	}

	function go() {
		if (pos + 1 < count) {
			pos++;
			settled = false;
			window.scrollTo({ top: 0 });
			return;
		}
		done = true;
		if (stars > (progress[current.key] ?? 0)) {
			progress = { ...progress, [current.key]: stars };
			saveProgress(storageKey, progress);
		}
		track(stars ? `${event}_clear` : `${event}_fail`, { stage: current.key, tier: current.tier, stars });
		// 단계 마지막 판을 깼다 — 이 사람에게 그 단계 문제가 바닥났다(10/21, 채울 단계를 고르는 신호)
		if (stars && isTierEnd(current.stages, current.key)) track(`${event}_tier_end`, { tier: current.tier });
		window.scrollTo({ top: 0 });
	}

	function again() {
		pos = 0;
		settled = false;
		marks = [];
		done = false;
		track(`${event}_start`, { stage: current.key, tier: current.tier });
		window.scrollTo({ top: 0 });
	}
</script>

{#if locked && prev}
	<section class="card result rise-soft">
		<span class="kicker">{label} 단계 도전 · {title}</span>
		<h1>아직 잠긴 판이에요</h1>
		<p class="lead">앞 판을 3문제 이상 맞히면 열려요.</p>
		<a class="cta press block" href="{base}/{prev.key}">{tierName(prev.tier)} {prev.inTier}판 하러 가기 <span class="nudge-arrow" aria-hidden="true">→</span></a>
		<a class="ghost press white block" href={base}>단계 지도 보기</a>
	</section>
{:else if !done}
	<div class="topbar">
		<a class="back" href={base}>단계 지도</a>
		<span class="sc">{title} · {pos + 1} / {count}</span>
	</div>
	<div class="bar pbar"><b style="--p:{marks.length / count}"></b></div>
	<section class="card">
		<div class="chiprow"><span class="lv lv{current.tier}">{tierName(current.tier)}</span><span>{label}</span></div>
		{#key pos}
			<div class="q-enter">
				{@render card(pos, onsettle)}
			</div>
		{/key}
		{#if settled}
			<button class="cta press block rise" onclick={go}>{pos + 1 < count ? '다음 문제' : '결과 보기'} <span class="nudge-arrow" aria-hidden="true">→</span></button>
		{/if}
	</section>
{:else}
	<section class="card result rise-soft">
		<span class="kicker">{label} 단계 도전 · {title}</span>
		<div class="starwrap">
			<div class="stars" class:pop-ok={stars > 0} aria-label="별 {stars}개">{'★'.repeat(stars)}<span>{'★'.repeat(3 - stars)}</span></div>
			{#if stars}<span class="burst" aria-hidden="true">{#each Array(8) as _, i}<i style="--i:{i}"></i>{/each}</span>{/if}
		</div>
		<h1>{stars ? `${title} 통과!` : '조금만 더!'}</h1>
		<p class="lead">
			{count}문제 중 {score}문제 맞혔어요.
			{#if !stars}3문제 이상 맞히면 다음 판이 열려요.{:else if stars < 3}다 맞히면 별 3개예요.{/if}
		</p>
		<div class="marks">{marks.map((m) => (m ? '✅' : '❌')).join(' ')}</div>
		{#if tierEnd}<TierEndNote tier={current.tier} />{/if}
		{#if stars && next}
			<a class="cta press block" href="{base}/{next.key}">
				{next.tier !== current.tier ? `${tierName(next.tier)} 단계로 올라가기` : `${tierName(next.tier)} ${next.inTier}판으로`} <span class="nudge-arrow" aria-hidden="true">→</span>
			</a>
		{:else if tierEnd && alt}
			<a class="cta press block" href="{alt.href}#tier-{current.tier}" onclick={() => track(`${event}_tier_end_alt`)}>
				{alt.label} {tierName(current.tier)} 도전하기 <span class="nudge-arrow" aria-hidden="true">→</span>
			</a>
		{/if}
		<button class="ghost press white block" class:first={!stars} onclick={again}>이 판 다시 하기</button>
		<a class="ghost press white block" href={base}>단계 지도 보기</a>
	</section>
	{#if tierEnd}<PushPrompt dayNum={kstDayNumber(Date.now())} slot="stage" />{/if}
	<OtherGames current={otherKey} />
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
