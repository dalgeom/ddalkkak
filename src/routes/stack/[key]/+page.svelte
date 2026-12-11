<script lang="ts">
	import StageRun from '$lib/components/StageRun.svelte';
	import StackCard from '$lib/components/StackCard.svelte';
	import { STACK_STAGE_KEY } from '$lib/stackStages';
	import { tierName } from '$lib/tiers';

	/** 쌓기나무 단계 도전 한 판(2026-12-10) — 진행 · 별은 StageRun, 문제는 StackCard */
	let { data } = $props();
</script>

<svelte:head>
	<title>쌓기나무 단계 도전 {tierName(data.tier)} {data.inTier}판 | 딸깍</title>
	<meta name="robots" content="noindex" />
	<link rel="canonical" href="https://ddalkkak.app/stack/{data.key}" />
</svelte:head>

<StageRun label="쌓기나무" base="/stack" storageKey={STACK_STAGE_KEY} event="ststage" current={data} count={data.problems.length} otherKey="stack">
	{#snippet card(i, onsettle)}
		<StackCard problem={data.problems[i]} {onsettle} />
	{/snippet}
</StageRun>
