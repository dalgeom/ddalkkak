<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>읽을거리 — 퍼즐 해설과 만드는 이야기 | 딸깍 퍼즐</title>
	<meta
		name="description"
		content="성냥개비 문제 푸는 법, 전개도 접는 요령, 발견형 퍼즐을 만들고 버리는 기준 — 딸깍이 퍼즐을 만들며 정리한 글들입니다."
	/>
	<link rel="canonical" href="https://ddalkkak.app/read" />
	<meta property="og:title" content="읽을거리 — 퍼즐 해설과 만드는 이야기 | 딸깍 퍼즐" />
	<meta property="og:url" content="https://ddalkkak.app/read" />
</svelte:head>

<article>
	<header class="cover">
		<span class="kicker">읽을거리</span>
		<h1>퍼즐 해설과<br /><b>만드는 이야기</b></h1>
		<p class="lead">
			문제를 만들다 보면 요령이 쌓입니다. 성냥개비를 어떻게 푸는지, 전개도를 머릿속에서 어떻게
			접는지, 어떤 문제를 버리는지 — 풀다가 막힐 때 도움이 되도록 정리해 둡니다.
		</p>
	</header>

	<section>
		<ol class="list">
			{#each data.items as a, i (a.slug)}
				<li class="rise" style="--i:{Math.min(i, 8)}">
					<a class="item tap" href="/read/{a.slug}">
						<div class="ihead">
							<span class="chip">{a.tag}</span>
							<time datetime={a.date}>{a.date.replaceAll('-', '.')}</time>
						</div>
						<h2>{a.title}</h2>
						<p>{a.description}</p>
					</a>
				</li>
			{/each}
		</ol>
	</section>
</article>

<style>

	.list {
		list-style: none;
		margin: 10px 0 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	.item {
		display: block;
		background: var(--panel);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
		padding: 18px 18px 16px;
		text-decoration: none;
		color: var(--text);
		transition: box-shadow var(--dur-s) var(--ease-out);
	}
	@media (hover: hover) {
		.item:hover {
			box-shadow: var(--shadow-3);
		}
	}
	.ihead {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 8px;
	}
	.chip {
		font-size: 12px;
		font-weight: 800;
		color: var(--green-tint-ink);
		background: var(--green-tint);
		padding: 3px 10px;
		border-radius: var(--radius-pill);
	}
	time {
		font-size: 12px;
		color: var(--muted-2);
		font-variant-numeric: tabular-nums;
	}
	.item h2 {
		margin: 0 0 6px;
		font-size: 17px;
		font-weight: 800;
		line-height: 1.45;
		color: var(--ink-strong);
		word-break: keep-all;
	}
	.item p {
		margin: 0;
		font-size: 14px;
		line-height: 1.65;
		color: var(--muted);
		word-break: keep-all;
	}
</style>
