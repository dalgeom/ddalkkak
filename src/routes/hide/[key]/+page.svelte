<script lang="ts">
	import StageRun from '$lib/components/StageRun.svelte';
	import HideCard from '$lib/components/HideCard.svelte';
	import { HIDE_STAGE_KEY } from '$lib/hideStages';
	import { tierName } from '$lib/tiers';

	/** 동물 숨바꼭질 단계 도전 한 판(2026-12-11) — 진행 · 별은 StageRun, 풀숲은 HideCard */
	let { data } = $props();
</script>

<svelte:head>
	<title>동물 숨바꼭질 단계 도전 {tierName(data.tier)} {data.inTier}판 | 딸깍</title>
	<meta name="robots" content="noindex" />
	<link rel="canonical" href="https://ddalkkak.app/hide/{data.key}" />
</svelte:head>

<StageRun label="동물 숨바꼭질" base="/hide" storageKey={HIDE_STAGE_KEY} event="hdstage" current={data} count={data.problems.length} otherKey="hide">
	{#snippet card(i, onsettle)}
		<HideCard round={data.problems[i]} {onsettle} />
	{/snippet}
</StageRun>
