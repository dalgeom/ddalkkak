<script lang="ts">
	import { onMount } from 'svelte';
	import { NOTICES, markSeen } from '$lib/notices';

	/** 새 소식 전체 목록(notices.ts). 여기까지 온 사람은 다 본 것으로 친다. */
	onMount(() => markSeen(NOTICES.map((n) => n.id)));

	const fmt = (d: string) => {
		const [y, m, dd] = d.split('-');
		return `${y}.${m}.${dd}`;
	};
</script>

<svelte:head>
	<title>새 소식 | 딸깍</title>
	<meta name="description" content="딸깍에 새로 나온 퍼즐과 기능을 모아 둔 곳이에요." />
	<link rel="canonical" href="https://ddalkkak.app/news" />
</svelte:head>

<header class="cover">
	<h1>새 소식</h1>
	<p class="lead">딸깍에 새로 나온 퍼즐과 기능이에요. 공개 전에 고친 문제는 <a href="/news/fixes">다듬은 기록</a>에 따로 적어요.</p>
</header>

<ol class="nlist">
	{#each NOTICES as n, i (n.id)}
		<li class="rise" style="--i:{Math.min(i, 8)}">
			<time datetime={n.date}>{fmt(n.date)}</time>
			<h2>{n.title}</h2>
			<p>{n.body}</p>
			<a class="go tap" href={n.href}>{n.cta} <span aria-hidden="true">→</span></a>
		</li>
	{/each}
</ol>

<style>
	.cover {
		margin-bottom: 14px;
	}
	.lead a {
		color: var(--accent-text);
		font-weight: 700;
	}
	.nlist {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	li {
		background: var(--panel);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
		padding: 18px 18px 16px;
	}
	time {
		display: inline-block;
		font-size: 12px;
		font-weight: 800;
		color: var(--green-tint-ink);
		background: var(--green-tint);
		border-radius: var(--radius-pill);
		padding: 2px 9px;
	}
	h2 {
		margin-top: 8px;
		font-size: 18px;
		font-weight: 900;
		color: var(--ink-strong);
		word-break: keep-all;
	}
	li p {
		margin-top: 6px;
		font-size: 15px;
		line-height: 1.7;
		color: var(--text);
		word-break: keep-all;
	}
	.go {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		min-height: 40px;
		margin-top: 10px;
		padding: 0 14px;
		border-radius: var(--radius-pill);
		background: var(--green-tint);
		font-size: 14px;
		font-weight: 800;
		color: var(--green-tint-ink);
		text-decoration: none;
	}
</style>
