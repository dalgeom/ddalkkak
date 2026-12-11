<script lang="ts">
	import { onMount } from 'svelte';
	import StageMap from '$lib/components/StageMap.svelte';
	import OtherGames from '$lib/components/OtherGames.svelte';
	import { loadProgress, type StageProgress } from '$lib/stages';
	import { BEE_STAGE_KEY } from '$lib/beeStages';
	import { BEE_TIER_DESC } from '$lib/bee';
	import { tierName } from '$lib/tiers';

	/**
	 * 꿀벌 배달 첫 쪽(2026-12-11) — 단계 지도 + 푸는 법. 빛 꺾기(거울) 퍼즐을 「꿀벌 붕붕이가 곰곰에게 꿀 배달」 이야기로 감쌌다.
	 * 날마다 나오는 판(오늘의 배달)은 만들지 않는다(사용자 12/11) — 단계 놀이로만.
	 */
	let { data } = $props();
	let progress = $state<StageProgress>({});
	onMount(() => (progress = loadProgress(BEE_STAGE_KEY)));
	let cleared = $derived(Object.values(progress).filter((v) => v >= 1).length);
</script>

<svelte:head>
	<title>꿀벌 배달 — 잎을 놓아 길을 꺾는 경로 퍼즐 | 딸깍</title>
	<meta
		name="description"
		content="꿀벌 붕붕이가 꽃을 모두 들러 아기곰에게 꿀을 배달하도록 잎을 놓아 길을 꺾는 퍼즐 {data.stages.length}판. 새싹부터 고수까지 다섯 단계, 가입 없이 무료."
	/>
	<link rel="canonical" href="https://ddalkkak.app/bee" />
	<meta property="og:title" content="꿀벌 배달 퍼즐 | 딸깍" />
	<meta property="og:description" content="잎을 놓아 붕붕이의 길을 꺾어, 꽃을 모두 들른 뒤 곰곰에게 꿀을 가져다줘요." />
	<meta property="og:url" content="https://ddalkkak.app/bee" />
</svelte:head>

<header class="head">
	<span class="kicker">꿀벌 배달</span>
	<h1>붕붕아, 곰곰에게 꿀을 가져다줘!</h1>
	<p class="lead">
		배고픈 아기곰 곰곰에게 꿀을 배달하는 놀이예요. 꿀벌 붕붕이는 벌집에서 나와 곧게만 날다가 잎을 만나면 꺾여요. 빈칸에 잎을 놓아
		꽃을 모두 들른 뒤 곰곰에게 닿게 해 주세요. 한 판에 숲 5개, 3개 이상 성공하면 다음 판이 열려요.
		{#if cleared}<b>지금까지 {cleared}판 통과했어요.</b>{/if}
	</p>
</header>

<StageMap stages={data.stages} {progress} hrefOf={(key) => `/bee/${key}`} storageKey={BEE_STAGE_KEY} event="bestage" />

<section class="guide">
	<h2>잎은 이렇게 놓아요</h2>
	<p>
		빈칸을 한 번 누르면 <b>/ 모양 잎</b>, 두 번 누르면 <b>\ 모양 잎</b>, 세 번 누르면 잎이 사라져요. 붕붕이는 잎에 부딪히면 거울에
		튕기는 빛처럼 직각으로 꺾여요. 오른쪽으로 날다가 / 잎을 만나면 위로, \ 잎을 만나면 아래로 꺾이는 식이에요. 잎은 숲마다 놓을 수
		있는 장수가 정해져 있어서 위쪽에 「잎 몇 / 몇 장」으로 보여 줘요.
	</p>
	<p>
		잎을 다 놓았으면 <b>날려 보내기</b>를 눌러요. 붕붕이가 지나간 길이 점선으로 남고, 들른 꽃은 회색으로 바뀌어요. 숲 밖으로 나가거나
		바위에 부딪히거나, 꽃을 다 들르기 전에 곰곰에게 가면 실패예요. 실패해도 잎을 고쳐 다시 날리면 돼요. 세 번 틀리면 「정답 보기」가
		생겨요.
	</p>

	<h2>막히면 거꾸로 생각해요</h2>
	<p>
		벌집에서 출발해 길을 찾다 막히면, 반대로 <b>곰곰에서 거꾸로</b> 길을 그어 보세요. 곰곰에게 들어갈 수 있는 방향은 네 가지뿐이라
		마지막 꽃에서 곰곰까지 어디서 꺾어야 할지가 금방 보여요. 그다음 꽃과 꽃 사이를 이어 주면 돼요. 바위 바로 앞에서는 꺾어야 하고,
		꽃과 곰곰이 같은 줄에 있으면 잎 없이도 곧게 지나갈 수 있다는 점을 기억하세요.
	</p>

	<h2>다섯 단계</h2>
	<ul class="tiers">
		{#each BEE_TIER_DESC as d, i (i)}
			<li><b>{tierName((i + 1) as 1 | 2 | 3 | 4 | 5)}</b> {d}</li>
		{/each}
	</ul>
</section>

<OtherGames current="bee" />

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
