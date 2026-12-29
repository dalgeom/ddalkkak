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
	<h2>왜 짧은 낱말이 더 어려울까요</h2>
	<p>
		글자가 적으면 쉬울 것 같지만 초성 퀴즈는 거꾸로예요. ㅎㅂㄹㄱ를 보고 떠올릴 꽃은 하나지만, ㅅㄱ에는 사과도 생강도 수국도 들어가요.
		초성은 한 글자에 하나씩만 남으니, 글자가 줄면 단서도 그만큼 줄어요.
	</p>
	<table>
		<thead><tr><th>단계</th><th>낱말</th><th>두 글자</th><th>초성이 겹침</th></tr></thead>
		<tbody>
			{#each data.stats as s, i (s.tier)}
				<tr><th>{['새싹', '쉬움', '보통', '어려움'][i]}</th><td>{s.n}개</td><td>{s.short}%</td><td>{s.twin}%</td></tr>
			{/each}
		</tbody>
	</table>
	<p>
		「초성이 겹침」은 이 단계 도전에 초성이 똑같은 다른 낱말이 또 있는 비율이에요. 새싹에서는 {data.stats[0].twin}%인데 어려움에서는
		{data.stats[3].twin}%예요. 그래서 위 단계로 갈수록 처음 떠오른 낱말이 답이 아닐 때가 많아요.
	</p>
	<h2>막힐 때는 이렇게 해 보세요</h2>
	<ul>
		<li><b>분야부터</b> 판 위에 적힌 분야를 먼저 보세요. ㄱㅁ는 동물일 때와 영화일 때 답이 전혀 달라요.</li>
		<li><b>끝 글자부터</b> ㅊㅅㅎ처럼 ㅎ으로 끝나는 꽃은 「화」일 때가 많아요. 끝을 채우면 남은 자리가 둘로 줄어요.</li>
		<li><b>모음을 바꿔 가며</b> ㄷㄹㅈ를 다라자 · 도로조 · 두루주처럼 소리 내어 읽어 보세요. 입이 먼저 답을 찾기도 해요.</li>
	</ul>
	<h2>힌트와 기록</h2>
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
	.about h2 ~ h2 {
		margin-top: 18px;
	}
	.about table {
		width: 100%;
		margin: 10px 0;
		border-collapse: collapse;
		font-size: 13.5px;
		text-align: center;
		font-variant-numeric: tabular-nums;
	}
	.about :is(th, td) {
		padding: 8px 2px;
		border-bottom: 1px solid var(--border-strong);
	}
	.about p + p {
		margin-top: 6px;
	}
	.about a {
		color: var(--accent-text);
		font-weight: 700;
	}
</style>
