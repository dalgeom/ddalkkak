<script lang="ts">
	import StageRun from '$lib/components/StageRun.svelte';
	import BeeCard from '$lib/components/BeeCard.svelte';
	import { BEE_STAGE_KEY } from '$lib/beeStages';
	import { tierName } from '$lib/tiers';

	/** 꿀벌 배달 단계 도전 한 판(2026-12-11) — 진행 · 별은 StageRun, 숲은 BeeCard */
	let { data } = $props();
</script>

<svelte:head>
	<title>꿀벌 배달 단계 도전 {tierName(data.tier)} {data.inTier}판 | 딸깍</title>
	<meta name="robots" content="noindex" />
	<link rel="canonical" href="https://ddalkkak.app/bee/{data.key}" />
</svelte:head>

<StageRun label="꿀벌 배달" base="/bee" storageKey={BEE_STAGE_KEY} event="bestage" current={data} count={data.problems.length} otherKey="bee">
	{#snippet card(i, onsettle)}
		<BeeCard puzzle={data.problems[i]} {onsettle} />
	{/snippet}
</StageRun>
