<script lang="ts">
	import OtherGames from '$lib/components/OtherGames.svelte';
	import type { PageData } from './$types';
	import { ctaTrack } from '$lib/analytics';
	import SolveEntry from '$lib/components/SolveEntry.svelte';
	import MagicSquarePlay from '$lib/components/MagicSquarePlay.svelte';
	import ZodiacPlay from '$lib/components/ZodiacPlay.svelte';
	import ClockAngle from '$lib/components/ClockAngle.svelte';

	let { data }: { data: PageData } = $props();

	/* 글의 분야로 가는 버튼이 글 맨 끝에만 있었다. 9/29~10/12 /read/clock-angle로 들어온 18세션
	   (전부 네이버 검색)이 세션당 1.33쪽만 보고 나갔고, 모바일은 세션당 17초였다 — 첫머리에서
	   답을 읽고 떠나는 사람은 끝 버튼을 못 본다. 첫 소제목 앞(답이 나온 도입부 뒤)에 한 번 더 둔다. */
	const cut = $derived(data.article.body.indexOf('<h2'));
	const lead = $derived(cut > 0 ? data.article.body.slice(0, cut) : '');
	const rest = $derived(cut > 0 ? data.article.body.slice(cut) : data.article.body);

	const url = $derived(`https://ddalkkak.app/read/${data.article.slug}`);

	/** 글쓴이. 1인이 만들고 쓰는 사이트라 사이트 이름을 그대로 쓴다. */
	const AUTHOR = '딸깍';

	/* 누가 언제 쓴 글인지를 검색엔진이 읽을 수 있게 남긴다. 사람 눈에는 제목 아래 한 줄로
	   보이고, 여기서는 같은 사실을 구조화해서 한 번 더 적는다 — 게시자가 실재하고 글이
	   관리되고 있다는 신호다. */
	const articleLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'Article',
			headline: data.article.title,
			description: data.article.description,
			datePublished: data.article.date,
			dateModified: data.article.date,
			articleSection: data.article.tag,
			inLanguage: 'ko',
			author: { '@type': 'Person', name: AUTHOR },
			publisher: {
				'@type': 'Organization',
				name: '딸깍',
				url: 'https://ddalkkak.app'
			},
			mainEntityOfPage: { '@type': 'WebPage', '@id': url }
		})
	);
</script>

<svelte:head>
	<title>{data.article.title} | 딸깍 퍼즐</title>
	<meta name="description" content={data.article.description} />
	<link rel="canonical" href={url} />
	<meta property="og:title" content="{data.article.title} | 딸깍 퍼즐" />
	<meta property="og:description" content={data.article.description} />
	<meta property="og:url" content={url} />
	<meta property="og:type" content="article" />
	<meta property="article:published_time" content={data.article.date} />
	<meta property="article:author" content={AUTHOR} />
	{@html `<script type="application/ld+json">${articleLd}</` + `script>`}
</svelte:head>

<article>
	<header class="cover">
		<nav class="crumb" aria-label="위치">
			<a href="/read">읽을거리</a><span aria-hidden="true">›</span><span>{data.article.tag}</span>
		</nav>
		<h1>{data.article.title}</h1>
		<p class="byline">
			<span class="who">{AUTHOR}</span>
			<span class="sep" aria-hidden="true">·</span>
			<time datetime={data.article.date}>{data.article.date.replaceAll('-', '.')}</time>
		</p>
	</header>
	{#if data.article.tag === '성냥개비'}<SolveEntry from="read" />{/if}
	{#if data.article.slug === 'zodiac-year'}<ZodiacPlay />{/if}
	{#if data.article.slug === 'clock-angle'}<ClockAngle />{/if}

	<!-- 글만 읽고 나가면 이 사람은 사이트가 매일 문제를 낸다는 걸 모른 채 떠난다.
	     읽을거리에는 데일리로 가는 길이 헤더 링크 하나뿐이었다(글 끝 버튼은 그 글의 분야로 간다).
	     콘텐츠 페이지와 같은 자리, 같은 띠를 쓴다 — 오늘 1번 문제의 예시 한 줄이 실린다. -->

	<!-- 12/18 디자인: 본문은 .article 카드. 가운데 버튼은 카드 밖에 둔다 — 안에 두면 .article a(본문 링크 색)가 번진다(readplay 시험) -->
	{#if lead}
		<div class="body article lead-part">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- 본문은 articles.ts에 빌드 시점에 박힌 우리 글이다 -->
			{@html lead}
		</div>
		<div class="ctas mid">
			<a class="cta press block" href={data.article.cta.href} use:ctaTrack={'read_top'}
				>{data.article.cta.label} <span aria-hidden="true">→</span></a
			>
		</div>
	{/if}
	<div class="body article">
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- 본문은 articles.ts에 빌드 시점에 박힌 우리 글이다 -->
		{@html rest}
	</div>

	{#if data.article.slug === 'magic-square'}<MagicSquarePlay />{/if}

	{#if data.article.play}
		<!-- 글에서 배운 것을 바로 써 보는 문제. 위아래 초록 버튼은 분야로 가니 테두리 카드로 구분한다(초록 큰 버튼은 하나) -->
		<section class="sec">
			<a class="play tap" href={data.article.play.href} use:ctaTrack={'read_play'}>
				<span>{data.article.play.lead}</span>
				<b>{data.article.play.label} <span aria-hidden="true">→</span></b>
			</a>
		</section>
	{/if}

	<section class="sec ctas">
		<a class="cta press block" href={data.article.cta.href} use:ctaTrack={'read_end'}
			>{data.article.cta.label} <span class="nudge-arrow" aria-hidden="true">→</span></a
		>
	</section>

	<section class="sec">
		<h2 class="sh">다른 글도 있어요</h2>
		<div class="cats">
			{#each data.others as a (a.slug)}
				<a class="cat tap" href="/read/{a.slug}"><b>{a.tag}</b> {a.title}</a>
			{/each}
		</div>
	</section>
	<OtherGames />
</article>

<style>
	.byline {
		display: flex;
		align-items: center;
		gap: 6px;
		font-size: 12.5px;
		color: var(--muted-2);
	}
	.byline .who {
		font-weight: 700;
		color: var(--muted);
	}
	time {
		font-size: 12.5px;
		color: var(--muted-2);
		font-variant-numeric: tabular-nums;
	}

	/* ── 본문 산문 스타일 — {@html}이라 :global로 입힌다 ── */
	/* 글자 · 소제목 · 목록 모양은 전역 .article(v2.css 5장)이 맡는다. 여기는 이 글 묶음에만 있는 부품만. */
	.body {
		margin-top: 20px;
	}
	.ctas.mid + .body {
		margin-top: 0;
	}
	/* 도입부 첫 문단 = 리드 — {@html}이라 class를 못 달아 자리로 잡는다 */
	.lead-part > :global(p:first-child) {
		font-size: 1.125rem;
		line-height: 1.65;
		font-weight: 500;
		color: var(--ink-strong);
	}
	.body :global(ol) {
		margin: 1rem 0;
		padding-left: 22px;
	}
	.body :global(ol > li) {
		margin-bottom: 10px;
		padding-left: 2px;
	}
	.body :global(ol > li::marker) {
		font-weight: 800;
		color: var(--accent-text);
	}
	.body :global(table) {
		margin: 1.25rem 0;
	}
	/* 육십갑자표(zodiac-year) — 여섯 칸이 320px에도 들어가게 */
	.body :global(.gj table) {
		width: 100%;
		border-collapse: collapse;
		font-size: 13.5px;
		text-align: center;
	}
	.body :global(.gj th),
	.body :global(.gj td) {
		padding: 7px 2px;
		border-bottom: 1px solid var(--border-strong);
	}
	.body :global(.gj th) {
		font-weight: 800;
		white-space: nowrap;
	}
	.body :global(.gj small) {
		display: block;
		font-size: 11.5px;
		color: var(--muted-2);
		font-variant-numeric: tabular-nums;
	}
	.body :global(.ex) {
		background: var(--panel-2);
		border-radius: var(--radius-sm);
		padding: 14px 16px;
		margin: 1.25rem 0;
	}
	.body :global(.ex pre) {
		margin: 0;
		font-size: 15px;
		line-height: 1.7;
		font-weight: 600;
		overflow-x: auto;
	}
	.body :global(figure) {
		margin: 0 0 14px;
	}
	.body :global(figcaption) {
		margin-top: 8px;
		font-size: 12.5px;
		line-height: 1.6;
		color: var(--muted);
		text-align: center;
		word-break: keep-all;
	}
	/* 전개도 모양을 여러 장 늘어놓는 자리 — 좁은 화면에서도 두 장은 들어가게 */
	.body :global(.netgrid) {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
		gap: 14px 10px;
		margin: 16px 0;
		padding: 16px 12px;
		background: var(--panel-2);
		border-radius: 14px;
	}
	.body :global(.netcell) {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: flex-end;
		gap: 7px;
	}
	/* 모양마다 칸 수와 비율이 달라서, 너비를 100%로 늘리면 한 줄짜리는 납작해지고
	   계단형은 커진다. 원래 크기를 지키고 가운데로만 모은다 — 그래야 칸 크기가 같아
	   서로 비교가 된다. */
	.body :global(.netcell svg) {
		max-width: 100%;
		height: auto;
	}
	.body :global(.netcell span) {
		font-size: 11.5px;
		font-weight: 700;
		color: var(--muted-2);
		text-align: center;
	}

	.body :global(.mfig) {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.body :global(.mrow) {
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.body :global(.mtag) {
		flex: none;
		width: 44px;
		text-align: center;
		font-size: 12px;
		font-weight: 800;
		color: var(--muted);
		background: var(--panel);
		border: 1px solid var(--border-strong);
		border-radius: 8px;
		padding: 5px 0;
	}
	.body :global(.mtag.ok) {
		color: #1f6b41;
		background: var(--accent-soft);
		border-color: var(--accent-text);
	}
	.body :global(.mboard) {
		flex: 1;
		min-width: 0;
		background: #0a0d0a;
		border-radius: 12px;
		padding: 12px 16px;
		display: flex;
	}
	.body :global(.mboard svg) {
		width: 100%;
		max-width: 260px;
		height: auto;
		margin: 0 auto;
	}
	.body :global(.nfig svg) {
		display: block;
		width: 100%;
		max-width: 300px;
		height: auto;
		margin: 0 auto;
		background: var(--panel-2);
		border-radius: var(--radius-sm);
		padding: 10px;
	}

	.sh {
		font-size: 18px;
		font-weight: 800;
		color: var(--ink-strong);
		margin: 0 0 12px 2px;
		word-break: keep-all;
	}
	.cats {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.cat {
		font-size: 14.5px;
		font-weight: 600;
		color: var(--text);
		background: var(--panel);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-1);
		padding: 14px 16px;
		text-decoration: none;
		line-height: 1.5;
		word-break: keep-all;
	}
	.cat b {
		color: var(--accent-text);
		margin-right: 4px;
	}

	.play {
		display: grid;
		gap: 8px;
		padding: 18px;
		border-radius: var(--radius-lg);
		background: var(--green-tint);
		box-shadow: var(--shadow-2);
		color: var(--text);
		font-size: 15px;
		line-height: 1.75;
		text-decoration: none;
		word-break: keep-all;
	}
	.play b {
		font-size: 16px;
		color: var(--green-tint-ink);
	}
	.ctas {
		display: flex;
	}
	.ctas.mid {
		margin: 18px 0;
	}
	.cta {
		flex: 1;
		min-height: 54px;
		font-size: 16px;
	}
</style>
