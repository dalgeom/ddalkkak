<script lang="ts">
	import { onMount } from 'svelte';
	import StageMap from '$lib/components/StageMap.svelte';
	import OtherGames from '$lib/components/OtherGames.svelte';
	import { loadProgress, type StageProgress } from '$lib/stages';
	import { HIDE_STAGE_KEY } from '$lib/hideStages';
	import { HIDE_TIER_DESC } from '$lib/hide';
	import { tierName } from '$lib/tiers';

	/**
	 * 동물 숨바꼭질 첫 쪽(2026-12-11) — 단계 지도 + 푸는 법. 순간 기억 놀이를 「풀숲에 숨은 숲속 친구 찾기」 이야기로 감쌌다.
	 * 날마다 나오는 판은 만들지 않는다(사용자 12/11) — 단계 놀이로만.
	 */
	let { data } = $props();
	let progress = $state<StageProgress>({});
	onMount(() => (progress = loadProgress(HIDE_STAGE_KEY)));
	let cleared = $derived(Object.values(progress).filter((v) => v >= 1).length);
</script>

<svelte:head>
	<title>동물 숨바꼭질 — 순간 기억력 게임 | 딸깍</title>
	<meta
		name="description"
		content="풀숲에서 잠깐 고개를 내민 토끼 · 다람쥐 · 여우가 어디 있었는지 기억해 찾는 순간 기억력 게임 {data.stages.length}판. 아이부터 어른까지, 가입 없이 무료."
	/>
	<link rel="canonical" href="https://ddalkkak.app/hide" />
	<meta property="og:title" content="동물 숨바꼭질 기억력 게임 | 딸깍" />
	<meta property="og:description" content="잠깐 고개를 내밀었다 숨은 숲속 친구들, 어디 있었는지 기억나요?" />
	<meta property="og:url" content="https://ddalkkak.app/hide" />
</svelte:head>

<header class="head">
	<span class="kicker">동물 숨바꼭질</span>
	<h1>숲속 친구들은 어디 숨었을까?</h1>
	<p class="lead">
		토끼 · 다람쥐 · 고슴도치 · 아기여우 · 오리가 풀숲에서 잠깐 고개를 내밀었다가 쏙 숨어요. 어디 있었는지 기억해서 눌러 주세요.
		한 판에 풀숲 5개, 3개 이상 찾으면 다음 판이 열려요.
		{#if cleared}<b>지금까지 {cleared}판 통과했어요.</b>{/if}
	</p>
</header>

<StageMap stages={data.stages} {progress} hrefOf={(key) => `/hide/${key}`} storageKey={HIDE_STAGE_KEY} event="hdstage" />

<section class="guide">
	<h2>이렇게 놀아요</h2>
	<p>
		<b>시작</b>을 누르면 친구들이 한꺼번에 고개를 내밀어요. 2초쯤 지나면 다시 풀숲으로 숨으니, 그동안 자리를 눈에 담아 두세요. 그다음
		친구가 있던 풀숲을 하나씩 눌러요. 맞히면 친구가 다시 나오고, 빈 풀숲을 누르면 하트가 하나 줄어요. 하트 세 개를 다 잃으면 남은
		친구들이 어디 있었는지 보여 줘요.
	</p>
	<p>
		어려움 단계에서는 <b>누가 어디</b> 있었는지 물어요. 「다람쥐는 어디 있었을까요?」처럼 이름을 부르면 그 친구 자리만 눌러야 해요.
		고수 단계에서는 친구들이 <b>한 마리씩 차례로</b> 나오고, 나온 순서대로 눌러야 해요. 같은 단계 안에서도 판이 올라갈수록 보여 주는
		시간이 조금씩 짧아져요.
	</p>

	<h2>잘 기억하는 요령</h2>
	<p>
		하나하나 외우려 하지 말고 <b>모양으로 묶어</b> 보세요. 「왼쪽 위 세모」, 「가운데 한 줄」처럼 자리를 도형으로 기억하면 다섯 마리도
		한 번에 들어와요. 누가 어디 단계는 「토끼는 구석, 오리는 가운데」처럼 친구와 자리를 짝지어 말로 붙여 두면 오래가요. 순서 단계는
		나온 자리를 손가락으로 따라 그리듯 길로 이어 기억하면 덜 헷갈려요.
	</p>

	<h2>다섯 단계</h2>
	<ul class="tiers">
		{#each HIDE_TIER_DESC as d, i (i)}
			<li><b>{tierName((i + 1) as 1 | 2 | 3 | 4 | 5)}</b> {d}</li>
		{/each}
	</ul>
</section>

<OtherGames current="hide" />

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
		word-break: keep-all;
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
	.guide {
		margin-top: 26px;
	}
	.guide h2 {
		margin-top: 20px;
		font-size: 18px;
		font-weight: 900;
	}
	.guide p,
	.tiers {
		margin-top: 8px;
		font-size: 15px;
		line-height: 1.75;
		color: var(--text);
		word-break: keep-all;
	}
	.tiers {
		padding-left: 18px;
	}
	.tiers b {
		color: var(--accent-text);
		margin-right: 4px;
	}
</style>
