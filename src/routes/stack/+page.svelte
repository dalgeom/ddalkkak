<script lang="ts">
	import { onMount } from 'svelte';
	import StageMap from '$lib/components/StageMap.svelte';
	import OtherGames from '$lib/components/OtherGames.svelte';
	import { loadProgress, type StageProgress } from '$lib/stages';
	import { STACK_STAGE_KEY } from '$lib/stackStages';
	import { isoSvg } from '$lib/stack';

	/**
	 * 쌓기나무 첫 쪽(2026-12-10) — 단계 지도 + 푸는 법. 새싹 · 쉬움은 입체 그림을 세고, 보통부터는 위 · 앞 · 옆 그림으로
	 * 가장 적게 · 많이를 따진다. 입체 그림 약속: 보이지 않는 뒤쪽에 숨은 나무는 없다(생성기가 숨은 칸 판을 버린다).
	 */
	let { data } = $props();
	let progress = $state<StageProgress>({});
	onMount(() => (progress = loadProgress(STACK_STAGE_KEY)));
	let cleared = $derived(Object.values(progress).filter((v) => v >= 1).length);
	const sample = isoSvg([
		[1, 1, 3],
		[1, 1, 1],
		[3, 0, 0]
	], 26);
</script>

<svelte:head>
	<title>쌓기나무 개수 세기 문제 — 위 · 앞 · 옆 모양으로 최소 · 최대 | 딸깍</title>
	<meta
		name="description"
		content="쌓기나무가 모두 몇 개인지 세는 문제부터, 위 · 앞 · 옆에서 본 모양으로 가장 적게 · 가장 많이 쓰는 개수를 찾는 문제까지 {data.stages.length}판. 가입 없이 무료, 틀리면 층마다 그림으로 풀이해 줘요."
	/>
	<link rel="canonical" href="https://ddalkkak.app/stack" />
	<meta property="og:title" content="쌓기나무 개수 세기 문제 | 딸깍 퍼즐" />
	<meta property="og:description" content="입체 그림 세기부터 위 · 앞 · 옆 모양으로 최소 · 최대 찾기까지 다섯 단계." />
	<meta property="og:url" content="https://ddalkkak.app/stack" />
</svelte:head>

<header class="head">
	<span class="kicker">쌓기나무</span>
	<h1>쌓기나무는 모두 몇 개일까?</h1>
	<p class="lead">
		그림을 보고 쌓기나무를 세는 놀이예요. 새싹 · 쉬움은 입체 그림을 세고, 보통부터는 위 · 앞 · 옆에서 본 모양만 보고 몇 개인지
		따져요. 한 판에 5문제, 3문제 이상 맞히면 다음 판이 열려요.
		{#if cleared}<b>지금까지 {cleared}판 통과했어요.</b>{/if}
	</p>
</header>

<StageMap stages={data.stages} {progress} hrefOf={(key) => `/stack/${key}`} storageKey={STACK_STAGE_KEY} event="ststage" />

<section class="guide">
	<h2>입체 그림은 이렇게 세요</h2>
	<div class="fig">{@html sample}</div>
	<p>
		한 번에 다 세려고 하면 꼭 하나씩 빠뜨려요. <b>층으로 나눠 세면</b> 틀리지 않아요. 바닥에 닿은 1층부터 세고, 그 위에 올라간
		2층, 3층을 차례로 더해요. 위 그림은 1층 7개, 2층 2개, 3층 2개라 모두 11개예요. 다른 방법은 위에서 내려다본 칸마다 몇 층인지
		숫자를 적고 더하는 거예요.
	</p>
	<p>
		딸깍의 입체 그림에는 약속이 하나 있어요. <b>보이지 않는 뒤쪽에 숨은 나무는 없어요.</b> 앞의 나무에 가려 안 보이는 칸이 생기는
		모양은 아예 내지 않으니, 보이는 것만 세면 답이 하나로 정해져요.
	</p>

	<h2>위 · 앞 · 옆 모양으로 최소 · 최대 찾기</h2>
	<p>
		보통 단계부터는 입체 그림 없이 세 그림만 보여 줘요. <b>위에서 본 모양</b>은 나무가 놓인 칸, <b>앞에서 본 모양</b>은 줄마다 가장
		높은 층, <b>옆에서 본 모양</b>은 반대 방향 줄마다 가장 높은 층이에요.
	</p>
	<p>
		<b>가장 많이</b> 쓰려면 칸마다 「그 칸이 놓인 앞 줄의 높이」와 「옆 줄의 높이」 중 작은 쪽만큼 쌓아요. 그보다 높으면 앞이나
		옆에서 본 모양이 달라지거든요. <b>가장 적게</b> 쓰려면 모든 칸을 1층으로 두고, 앞 · 옆에서 보이는 높이를 맞출 칸만 높여요. 이때
		앞 줄과 옆 줄이 같은 높이를 원하는 칸이 있으면 그 칸 하나를 높여서 두 줄을 한꺼번에 맞추는 게 요령이에요.
	</p>
	<p>
		어려움 · 고수 단계는 4×4 판에서 가장 적게 · 가장 많이, 그리고 둘의 차이를 물어요. 틀려도 정답과 함께 칸마다 몇 층인지 적힌
		그림으로 풀이를 보여 드려요. 쌓기나무 문제는 오늘의 10문제 5번 칸에도 매일 하나씩 나와요.
	</p>
</section>

<OtherGames current="stack" />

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
	.guide p {
		margin-top: 8px;
		font-size: 15px;
		line-height: 1.75;
		color: var(--text);
		word-break: keep-all;
	}
	.fig {
		display: flex;
		justify-content: center;
		margin: 12px 0;
	}
</style>
