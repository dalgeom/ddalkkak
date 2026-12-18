<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';
	import AdSlot from '$lib/components/AdSlot.svelte';
	import { readDailyProgress, DAILY_SIZE } from '$lib/game';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	/**
	 * 그날 10문제를 끝냈는지 표시한다.
	 * 예전엔 트랙별 키(ddal.daily.{day}.{track})를 읽었는데, 저장 구조가 하루 한 세션
	 * (ddal.day.{day})으로 바뀐 뒤로 배지가 영영 안 켜졌다.
	 */
	let doneDays = $state<Set<number>>(new Set());
	let solvedOf = $state<Record<number, number>>({});

	onMount(() => {
		if (!browser) return;
		const done = new Set<number>();
		const solved: Record<number, number> = {};
		for (const { day } of data.days) {
			const p = readDailyProgress(day);
			if (p.done) done.add(day);
			if (p.marks.length) solved[day] = p.marks.filter((m) => m !== 'miss').length;
		}
		doneDays = done;
		solvedOf = solved;
	});

	let doneCount = $derived(doneDays.size);
</script>

<svelte:head>
	<title>지난 문제 — 딸깍 퍼즐</title>
	<meta
		name="description"
		content="놓친 날의 10문제를 날짜별로 다시 볼 수 있어요. 발견형 퍼즐·상식 퀴즈·성냥개비·전개도 10문제의 문제와 정답·해설."
	/>
	<link rel="canonical" href="https://ddalkkak.app/archive" />
	<meta property="og:title" content="지난 문제 — 딸깍 퍼즐" />
	<meta property="og:url" content="https://ddalkkak.app/archive" />
	<meta
		property="og:description"
		content="놓친 날의 10문제를 날짜별로 다시 확인하세요. 문제와 정답·해설."
	/>
</svelte:head>

<article>
	<header class="cover">
		<span class="kicker">지난 문제</span>
		<h1>놓친 날이 있다면<br /><b>지금 확인해 봐요</b></h1>
		<p class="lead">
			지난 {data.days.length}일치 문제가 그대로 남아 있습니다. 날짜를 골라 그날의 10문제와
			정답·해설을 확인해 보세요.
		</p>
		{#if doneCount > 0}
			<div class="prog">
				<span class="pb"><span class="pf" style="--p:{doneCount / data.days.length}"></span></span>
				<span class="pt">{data.days.length}일 중 <b>{doneCount}일</b> 완료</span>
			</div>
		{/if}
	</header>

	<section>
		<ul class="days">
			{#each data.days as d, i (d.day)}
				<li class="rise" style="--i:{Math.min(i, 8)}">
					<a class="tap" href="/archive/{d.day}" class:done={doneDays.has(d.day)}>
						<span class="top">
							<span class="label">{d.label}</span>
							{#if doneDays.has(d.day)}
								<span class="badge done">완료</span>
							{:else if solvedOf[d.day] !== undefined}
								<span class="badge mid">풀던 중</span>
							{/if}
						</span>
						<span class="meta">
							{#if solvedOf[d.day] !== undefined}
								<b>{solvedOf[d.day]} / {DAILY_SIZE}</b> 정답
							{:else if d.chips.length}
								<span class="chips">{d.chips.join(' · ')}</span>
							{:else}
								매일 10문제 · 보너스 1
							{/if}
							<span class="go" aria-hidden="true">→</span>
						</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>

	<div class="ad"><AdSlot label="아카이브" /></div>
</article>

<style>
	.prog {
		margin-top: 16px;
	}
	.pb {
		display: block;
		height: 7px;
		border-radius: 999px;
		background: var(--border);
		overflow: hidden;
	}
	/* 너비 대신 scaleX — 레이아웃을 다시 계산하지 않는다 */
	.pf {
		display: block;
		width: 100%;
		height: 100%;
		border-radius: 999px;
		background: var(--accent);
		transform: scaleX(var(--p, 0));
		transform-origin: left;
		transition: transform var(--dur-move) var(--ease-out-soft);
	}
	.pt {
		display: block;
		margin-top: 7px;
		font-size: 12.5px;
		color: var(--muted);
	}
	.pt b {
		color: var(--accent-text);
	}

	.days {
		list-style: none;
		display: grid;
		grid-template-columns: 1fr;
		gap: 10px;
		padding: 0;
		margin: 0;
	}
	.days a {
		display: flex;
		flex-direction: column;
		gap: 7px;
		padding: 16px 18px;
		background: var(--panel);
		border: 0;
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-1);
		text-decoration: none;
		color: var(--text);
	}
	@media (hover: hover) and (pointer: fine) {
		.days a:hover {
			box-shadow: var(--shadow-2);
		}
	}
	.days a.done {
		background: var(--green-tint);
	}
	.top {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	.label {
		font-size: 15px;
		font-weight: 800;
	}
	.badge {
		font-size: 11px;
		font-weight: 800;
		border-radius: var(--radius-pill);
		padding: 3px 10px;
	}
	.badge.done {
		background: var(--accent);
		color: #fff;
	}
	.badge.mid {
		background: var(--gold-bg);
		color: var(--gold-text);
	}
	.meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		font-size: 12.5px;
		color: var(--muted);
	}
	/* 날짜별 발견형 chip — 목록이 서른 줄 똑같아 보이던 문제를 푼다 */
	.chips {
		color: var(--accent-2);
		font-weight: 600;
	}
	.meta b {
		color: var(--accent-text);
		font-variant-numeric: tabular-nums;
	}
	.go {
		color: var(--muted-2);
		font-weight: 800;
	}
	.ad {
		margin: 0;
	}

	@media (min-width: 768px) {
		.days {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
