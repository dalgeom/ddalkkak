<script lang="ts">
	import { onMount } from 'svelte';
	import StageMap from '$lib/components/StageMap.svelte';
	import OtherGames from '$lib/components/OtherGames.svelte';
	import { loadProgress, type StageProgress } from '$lib/stages';
	import { CHOSUNG_STAGE_KEY, CHOSUNG_LEGACY } from '$lib/chosungStages';

	/** 초성 단계 도전 지도(2026-10-20) — 새싹 7 · 쉬움 24 · 보통 24 · 어려움 9판 */
	let { data } = $props();
	let progress = $state<StageProgress>({});
	onMount(() => (progress = loadProgress(CHOSUNG_STAGE_KEY, CHOSUNG_LEGACY)));
	let cleared = $derived(Object.values(progress).filter((v) => v >= 1).length);
</script>

<svelte:head>
	<title>초성 퀴즈 단계 도전 — 새싹부터 어려움까지 {data.stages.length}판 | 딸깍</title>
	<meta
		name="description"
		content="동물 · 음식 · 과일 · 나라 · 사자성어 초성 퀴즈를 쉬운 낱말부터 어려운 낱말까지 {data.stages.length}판으로 나눴어요. 한 판에 5낱말, 3개 이상 맞히면 다음 판이 열려요."
	/>
	<link rel="canonical" href="https://ddalkkak.app/chosung/stages" />
</svelte:head>

<header class="head rise" style="--i:0">
	<span class="kicker">초성 퀴즈</span>
	<h1>단계 도전</h1>
	<p class="lead">
		초성만 보고 낱말을 맞혀요. 막히면 힌트를 열어도 돼요. 한 판에 5낱말, 3개 이상 맞히면 다음 판이 열려요.
		{#if cleared}<b>지금까지 {cleared}판 통과했어요.</b>{/if}
	</p>
</header>

<StageMap stages={data.stages} {progress} hrefOf={(no) => `/chosung/stages/${no}`} storageKey={CHOSUNG_STAGE_KEY} event="chstage" />

<section class="about article rise" style="--i:1">
	<h2>단계는 이렇게 나눴어요</h2>
	<ul>
		<li><b>새싹</b> 누구나 바로 떠올리는 낱말이에요.</li>
		<li><b>쉬움</b> 조금만 생각하면 풀려요.</li>
		<li><b>보통</b> 딸깍을 꾸준히 푸는 사람의 평균 실력이에요.</li>
		<li><b>어려움</b> 매일 푸는 사람도 한참 고민해요.</li>
	</ul>
	<p>
		힌트를 열면 그 낱말의 뜻풀이가 나와요. 같은 분야에서 초성이 같은 다른 낱말을 써도 정답으로 쳐요. 초성이 다른 낱말을
		쓰면 「초성이 달라요」라고 알려 줘요. 통과한 판은 이 브라우저에만 저장돼요.
	</p>
	<p>
		친구에게 초성 문제를 내고 싶다면 <a href="/chosung/show">초성 퀴즈 만들기</a>, 분야별로 골라 풀려면
		<a href="/chosung">초성 퀴즈 전체</a>로 가요.
	</p>
</section>

<OtherGames current="cho" />

<style>
	.head {
		margin-bottom: 18px;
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
		font-size: 26px;
		font-weight: 900;
	}
	.lead {
		margin-top: 8px;
		font-size: 14.5px;
		line-height: 1.7;
		color: var(--muted);
		word-break: keep-all;
	}
	.lead b {
		color: var(--accent-text);
	}
	.about {
		margin-top: 22px;
		font-size: 14.5px;
		line-height: 1.7;
		color: var(--muted);
		word-break: keep-all;
	}
	.about h2 {
		font-size: 16px;
		font-weight: 800;
		color: var(--text);
	}
	.about ul {
		margin: 6px 0 8px;
		padding-left: 18px;
	}
	.about p + p {
		margin-top: 6px;
	}
	.about a {
		color: var(--accent-text);
		font-weight: 700;
	}
</style>
