<script lang="ts">
	import OtherGames from '$lib/components/OtherGames.svelte';
	import Fold from '$lib/components/Fold.svelte';
	import PlayRecord from '$lib/components/PlayRecord.svelte';
	import Figure from '$lib/components/Figure.svelte';
	import FigureHints from '$lib/components/FigureHints.svelte';
	import { FIGURES } from '$lib/figureHints';
	import type { PageData } from './$types';
	import { ctaTrack } from '$lib/analytics';

	let { data }: { data: PageData } = $props();

	const LETTERS = ['A', 'B', 'C', 'D', 'E'];
	const url = $derived(`https://ddalkkak.app/trivia/${data.category.slug}`);
	const heading = $derived(`${data.category.title} ${data.count}문제`);
	const pageTitle = $derived(data.category.pageTitle ?? `${heading} — 정답·해설 포함`);
	/** 인물 퀴즈(12/30) — 힌트 셋으로 30명을 맞히는 판이 앞에 온다 */
	const people = $derived(data.category.slug === 'figures');
	const desc = $derived(
		people
			? `힌트 3개를 하나씩 열며 누구인지 맞히는 인물 퀴즈 ${FIGURES.length}명과 위인 상식 ${data.count}문제예요. 세종대왕부터 스티브 잡스까지, 사진 없이 이야기로 맞혀요. 정답마다 뒷이야기가 있어요.`
			: `${data.category.title} ${data.count}문제. ${data.category.desc}`
	);
	const crumbLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: '딸깍', item: 'https://ddalkkak.app/' },
				{ '@type': 'ListItem', position: 2, name: '상식 퀴즈', item: 'https://ddalkkak.app/trivia' },
				{ '@type': 'ListItem', position: 3, name: data.category.name, item: url }
			]
		})
	);
</script>

<svelte:head>
	<title>{pageTitle} | 딸깍 퍼즐</title>
	<meta name="description" content={desc} />
	<link rel="canonical" href={url} />
	<meta property="og:title" content="{pageTitle} | 딸깍 퍼즐" />
	<meta property="og:description" content={data.category.intro} />
	<meta property="og:url" content={url} />
	{@html `<script type="application/ld+json">${crumbLd}</` + `script>`}
</svelte:head>

<article>
	<header class="cover">
		<nav class="crumb" aria-label="위치">
			<a href="/trivia">상식 퀴즈</a><span aria-hidden="true">›</span><span>{data.category.name}</span>
		</nav>
		{#if people}
			<h1>인물 퀴즈<br /><b>힌트 셋으로 {FIGURES.length}명</b></h1>
			<p class="lead">어려운 힌트부터 하나씩 열려요. 몇 번째 힌트에서 알아챌까요? 아래에는 위인 상식 {data.count}문제도 있어요.</p>
			<FigureHints />
		{:else}
		<h1>{data.category.title}<br /><b>{data.count}문제</b></h1>
		<p class="lead">{data.category.intro}</p>
		<div class="facts">
			{#each data.byGrade as g (g.name)}
				<div class="fact"><b>{g.count}</b><span>{g.name}</span></div>
			{/each}
		</div>
		<a class="cta top press block" href="/play?filter=trivia&field={data.category.slug}">{data.category.name} 문제만 바로 풀기 <span aria-hidden="true">→</span></a>
		{/if}
	</header>

	{#if people}
		<section class="sec">
			<h2 class="sh">인물 퀴즈 문제 모음 {FIGURES.length}명</h2>
			<p class="sub">
				모임이나 수업에서는 힌트를 한 줄씩 천천히 읽어 주세요. 첫 힌트에 맞히면 3점, 두 번째는 2점, 세 번째는 1점으로 세면 팀 대결이 돼요. 한국 인물과 세계
				인물이 번갈아 나와요.
			</p>
			<Fold height={1100} label="{FIGURES.length}명 모두 보기">
			<ol class="list">
				{#each FIGURES as f, i (f.name)}
					<li class="q">
						<div class="qhead"><span class="no">{i + 1}</span></div>
						<ol class="three">{#each f.hints as h (h)}<li>{h}</li>{/each}</ol>
						<details>
							<summary>정답 보기</summary>
							<p class="fl-ans"><b>{f.name}</b></p>
							<p class="fl-why">{f.story}</p>
						</details>
					</li>
				{/each}
			</ol>
			</Fold>
		</section>
	{/if}

	<!-- 문제 목록만 늘어놓으면 어디서나 볼 수 있는 상식 퀴즈와 구분이 안 된다.
	     그 분야에서 무엇을 자주 틀리는지를 먼저 짚어 둔다 — 이건 은행을 실제로 훑어보고
	     쓴 글이라 다른 데서 옮겨올 수 없는 내용이다. -->
	<section class="sec article">
		<h2 class="sh">{data.category.name}, 어디서 갈리나</h2>
		{#each data.category.deepDive.split('\n\n') as para, pi (para)}
			<p class="deep" class:lead={pi === 0}>{para}</p>
		{/each}
		{#if data.category.slug === 'new-year'}
			<p class="deep"><a href="/read/zodiac-year">띠 계산기</a>에 태어난 해를 넣으면 내 띠와 그해 설날 날짜를 볼 수 있어요.</p>
		{/if}
	</section>

	<PlayRecord group="t:{data.category.name}" />

	{#if data.sideBySide}
		<!-- 세계사만 따로 외우면 우리 역사와 나란히 놓이지 않는다(12/31). 연표 퀴즈로 이어진다 -->
		<section class="sec">
			<h2 class="sh">같은 때, 한국은</h2>
			<p class="sub">세계사 사건 {data.sideBySide.length}개와 그 무렵 한국에서 일어난 일을 나란히 놓았어요. 하나를 알면 다른 하나의 때도 함께 잡혀요.</p>
			<ul class="pr">
				{#each data.sideBySide as s (s.world)}
					<li>
						<div class="pr-two">
							<div><b>{s.worldYear}</b> <span>세계</span><p>{s.world}</p></div>
							<div><b>{s.koreaYear}</b> <span>한국</span><p>{s.korea}</p></div>
						</div>
						<p class="pr-tip">{s.text}</p>
					</li>
				{/each}
			</ul>
			<p class="pv-links"><a href="/timeline">연표 퀴즈에서 사건 순서 맞혀 보기</a> · <a href="/trivia/korean-history">한국사 퀴즈</a></p>
		</section>
	{/if}

	{#if data.category.pairs}
		<!-- 「헷갈리는 사자성어」 검색과, 뜻이 비슷해 틀리는 사람을 위한 자리(12/29) -->
		<section class="sec">
			<h2 class="sh">헷갈리는 사자성어 {data.category.pairs.length}쌍</h2>
			<p class="sub">뜻이 비슷해 자주 바꿔 쓰는 짝이에요. 어디서 갈리는지 한 줄로 적었어요.</p>
			<ul class="pr">
				{#each data.category.pairs as p (p.a[0])}
					<li>
						<div class="pr-two">
							{#each [p.a, p.b] as [word, hanja, mean] (word)}
								<div><b>{word}</b> <span>{hanja}</span><p>{mean}</p></div>
							{/each}
						</div>
						<p class="pr-tip">{p.tip}</p>
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	{#if data.category.proverbs}
		{@const sameCount = data.category.proverbs.filter((p) => p[3] === 'same').length}
		<!-- 「등잔 밑이 어둡다 사자성어」처럼 속담으로 성어를 찾는 검색을 받는 구역(11/18) -->
		<section class="sec">
			<h2 class="sh">속담으로 찾는 사자성어</h2>
			<p class="sub">
				우리 속담과 뜻이 짝인 성어 {data.category.proverbs.length}개예요. {sameCount}개는 뜻이 같고,
				{data.category.proverbs.length - sameCount}개는 비슷한 뜻이에요.
			</p>
			<ul class="pv">
				{#each data.category.proverbs as [word, hanja, proverb, kind] (word)}
					<li>
						<span class="pv-p">{proverb}</span>
						<span class="pv-w"><b>{word}</b> {hanja}{#if kind === 'similar'}<em>비슷한 뜻</em>{/if}</span>
					</li>
				{/each}
			</ul>
			<p class="pv-links">
				<a href="/chosung/idiom">사자성어 초성 퀴즈로 풀어 보기</a> ·
				<a href="/trivia/proverb">속담 퀴즈</a>
			</p>
		</section>
	{/if}

	{#if data.category.firstLines}
		<!-- 소개 글은 「첫 문장으로 물어요」라는데 첫 문장 문제가 모인 자리가 없었다(12/22) -->
		<section class="sec">
			<h2 class="sh">첫 문장으로 푸는 문학 퀴즈</h2>
			<p class="sub">
				소설 {data.category.firstLines.length}편의 첫 문장이에요. 어느 작품인지 떠올려 본 다음 정답을 열어 보세요.
				외국 소설은 딸깍이 직접 옮겼어요.
			</p>
			<ol class="list">
				{#each data.category.firstLines as f, i (f.title)}
					<li class="q">
						<div class="qhead"><span class="no">{i + 1}</span></div>
						<p class="ask">{f.line}</p>
						<details>
							<summary>정답 보기</summary>
							<p class="fl-ans"><b>{f.title}</b> — {f.author}, {f.year}</p>
							<p class="fl-why">{f.why}</p>
						</details>
					</li>
				{/each}
			</ol>
		</section>
	{/if}

	{#if data.category.trueFalse}
		<section class="sec">
			<h2 class="sh">{data.category.slug === 'general' ? '일반상식' : data.category.name} OX 퀴즈 {data.category.trueFalse.length}문제</h2>
			<p class="sub">
				다들 그렇다고 믿지만 틀린 말과, 거짓말 같지만 맞는 말을 섞었어요. 맞으면 O, 틀리면 X — 마음속으로 고른 다음 정답을 열어 보세요.
			</p>
			<ol class="list">
				{#each data.category.trueFalse as t, i (t.line)}
					<li class="q">
						<div class="qhead"><span class="no">{i + 1}</span></div>
						<p class="ask">{t.line}</p>
						<details>
							<summary>정답 보기</summary>
							<p class="fl-ans"><b>{t.ok ? 'O — 맞는 말이에요' : 'X — 틀린 말이에요'}</b></p>
							<p class="fl-why">{t.why}</p>
						</details>
					</li>
				{/each}
			</ol>
		</section>
	{/if}

	<!-- 검색으로 이 페이지에 떨어진 사람은 찾던 답만 읽고 나간다. 26문제와 해설을 다 지나야
	     데일리로 가는 길이 나오면 늦다 — 목록에 들어가기 전에 한 줄로 알린다. -->

	<section class="sec">
		<h2 class="sh">{data.category.name}, 이런 데서 틀립니다</h2>
		<p class="sub">
			{data.count}문제 중 서로 다른 함정을 보여주는 {data.items.length}개를 골랐습니다. 문제마다 사람들이 어디서
			헛짚는지를 붙여 두었어요. {#if data.rest.length}나머지 {data.rest.length}문제는 그 아래에 이어 실었어요.{:else}나머지는 아래 무한 연습에서 {data.category.name}만 골라 만날 수 있습니다.{/if}
		</p>
		<Fold height={1500} label="{data.items.length}문제 모두 보기">
		<ol class="list">
			{#each data.items as q, i (q.id)}
				<li class="q">
					<div class="qhead">
						<span class="no">{i + 1}</span>
						<span class="chip">{q.grade}</span>
					</div>
					<p class="ask">{@html q.question}</p>
					{#if q.figure}<Figure svg={q.figure.svg} caption={q.figure.caption} />{/if}
					{#if q.choices.length}
						<ul class="choices">
							{#each q.choices as c, ci (ci)}
								<li><span class="badge">{LETTERS[ci]}</span>{c}</li>
							{/each}
						</ul>
					{/if}
					<div class="sol">
						<p class="ans">정답 <b>{q.answer}</b></p>
						<p class="exp">{@html q.explain}</p>
					</div>
					<p class="why">{q.why}</p>
				</li>
			{/each}
		</ol>
		</Fold>
	</section>

	{#if data.rest.length}
		<section class="sec">
			<h2 class="sh">{data.category.name} 나머지 {data.rest.length}문제</h2>
			<Fold height={700} label="나머지 {data.rest.length}문제 모두 보기">
			<ol class="list" start={data.items.length + 1}>
				{#each data.rest as q, i (q.id)}
					<li class="q">
						<div class="qhead">
							<span class="no">{data.items.length + i + 1}</span>
							<span class="chip">{q.grade}</span>
						</div>
						<p class="ask">{@html q.question}</p>
						{#if q.figure}<Figure svg={q.figure.svg} caption={q.figure.caption} />{/if}
						{#if q.choices.length}
							<ul class="choices">
								{#each q.choices as c, ci (ci)}
									<li><span class="badge">{LETTERS[ci]}</span>{c}</li>
								{/each}
							</ul>
						{/if}
						<div class="sol">
							<p class="ans">정답 <b>{q.answer}</b></p>
							<p class="exp">{@html q.explain}</p>
						</div>
					</li>
				{/each}
			</ol>
			</Fold>
		</section>
	{/if}

	<section class="sec ctas">
		<a class="cta press block" href="/" use:ctaTrack={'foot'}>
			오늘의 10문제 풀러 가기 <span class="nudge-arrow" aria-hidden="true">→</span>
		</a>
		<a class="cta ghost press white block" href="/play?filter=trivia&field={data.category.slug}">{data.category.name} 문제만 바로 풀기</a>
	</section>

	<section class="sec">
		<h2 class="sh">다른 분야도 있어요</h2>
		<p class="sub">전체 {data.total}문제를 {data.others.length + 1}개 분야로 나눠 두었습니다.</p>
		<div class="cats">
			{#each data.others as c (c.slug)}
				<a class="cat tap" href="/trivia/{c.slug}">{c.name} <b>{c.count}</b></a>
			{/each}
		</div>
	</section>
	<OtherGames current="trivia" />
</article>

<style>

	.sh {
		font-size: 17px;
		font-weight: 800;
		margin: 0 0 6px 2px;
		word-break: keep-all;
	}
	.sub {
		margin: 0 0 12px 2px;
		font-size: 13px;
		line-height: 1.7;
		color: var(--muted);
		word-break: keep-all;
	}

	.list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.q {
		background: var(--panel);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
		padding: 16px;
	}
	.qhead {
		display: flex;
		align-items: center;
		gap: 7px;
		margin-bottom: 9px;
	}
	.no {
		min-width: 22px;
		height: 22px;
		padding: 0 5px;
		border-radius: 7px;
		background: var(--accent);
		color: #fff;
		font-size: 12px;
		font-weight: 800;
		display: flex;
		align-items: center;
		justify-content: center;
		font-variant-numeric: tabular-nums;
	}
	.chip {
		font-size: 12px;
		font-weight: 700;
		background: var(--gold-bg);
		color: var(--gold-text);
		padding: 3px 9px;
		border-radius: 7px;
	}
	.ask {
		margin: 0 0 10px;
		font-size: 15px;
		font-weight: 700;
		line-height: 1.55;
		word-break: keep-all;
	}
	.three {
		margin: 0 0 10px;
		padding-left: 20px;
		font-size: 15px;
		line-height: 1.65;
		word-break: keep-all;
	}
	.three li + li {
		margin-top: 4px;
	}
	.choices {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.choices li {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 14px;
		background: var(--panel-2);
		border-radius: 10px;
		padding: 8px 12px;
		word-break: keep-all;
	}
	.badge {
		width: 22px;
		height: 22px;
		border-radius: 50%;
		background: var(--panel);
		border: 1px solid var(--border-strong);
		color: var(--muted);
		font-size: 11px;
		font-weight: 800;
		display: flex;
		align-items: center;
		justify-content: center;
		flex: none;
	}
	/* 「왜 이걸 골랐나·어디서 헛짚나」 — 해설과 구분되게 왼쪽에 선을 둔다 */
	.why {
		margin-top: 10px;
		padding-left: 11px;
		border-left: 3px solid var(--accent);
		font-size: 13.5px;
		line-height: 1.75;
		color: var(--text);
		word-break: keep-all;
	}
	.sol {
		margin-top: 11px;
		padding: 11px 13px;
		background: var(--panel-2);
		border-left: 3px solid var(--accent);
		border-radius: 0 12px 12px 0;
	}
	.ans {
		margin: 0 0 5px;
		font-size: 14px;
		font-weight: 700;
		word-break: keep-all;
	}
	.ans b {
		color: var(--accent-text);
	}
	.exp {
		margin: 0;
		font-size: 13px;
		line-height: 1.75;
		color: var(--muted);
		word-break: keep-all;
	}

	.cats {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.cat {
		font-size: 13px;
		font-weight: 700;
		color: var(--text);
		background: var(--panel);
		border-radius: var(--radius-pill);
		box-shadow: var(--shadow-1);
		padding: 8px 13px;
		text-decoration: none;
		transition: box-shadow var(--dur-s) var(--ease-out);
	}
	.cat:hover {
		box-shadow: var(--shadow-2);
	}
	.cat b {
		color: var(--accent-text);
		font-variant-numeric: tabular-nums;
	}

	/* 목록 앞에 서는 한 줄. 광고처럼 보이면 안 되므로 배너가 아니라 안내 톤으로 둔다 */
	/* 속담 ↔ 성어 짝 목록 */
	.pr {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 10px;
	}
	.pr li {
		padding: 14px 16px;
		background: var(--panel);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
		word-break: keep-all;
	}
	.pr-two {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 14px;
	}
	.pr-two b {
		font-size: 16px;
		font-weight: 800;
		white-space: nowrap;
	}
	.pr-two span {
		font-size: 12.5px;
		color: var(--muted-2);
		white-space: nowrap;
	}
	.pr-two p {
		margin: 4px 0 0;
		font-size: 13.5px;
		line-height: 1.55;
		color: var(--muted);
	}
	.pr-tip {
		margin: 10px 0 0;
		padding-top: 10px;
		border-top: 1px solid var(--border-strong);
		font-size: 14px;
		line-height: 1.6;
	}
	.pv {
		list-style: none;
		margin: 0;
		padding: 0;
		background: var(--panel);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
	}
	.pv li {
		padding: 11px 16px;
		display: flex;
		flex-direction: column;
		gap: 2px;
		word-break: keep-all;
	}
	.pv li + li {
		border-top: 1px solid var(--border-strong);
	}
	.pv-p {
		font-size: 14px;
		line-height: 1.6;
	}
	.pv-w {
		font-size: 13px;
		color: var(--muted);
	}
	.pv-w b {
		color: var(--accent-text);
	}
	.pv-w em {
		font-style: normal;
		margin-left: 6px;
		font-size: 12px;
	}
	/* 정답 접기 — /chosung/[slug]와 같은 모양 */
	summary {
		cursor: pointer;
		font-size: 13px;
		font-weight: 700;
		color: var(--accent-text);
	}
	.fl-ans {
		margin: 8px 0 0;
		font-size: 14px;
		line-height: 1.7;
		word-break: keep-all;
	}
	.fl-ans b {
		color: var(--accent-text);
	}
	.fl-why {
		margin: 6px 0 0;
		font-size: 13px;
		line-height: 1.7;
		color: var(--muted);
		word-break: keep-all;
	}
	.pv-links {
		margin: 10px 0 0 2px;
		font-size: 13px;
	}
	/* 분야별 편집 산문 — 문제 목록보다 먼저 읽히도록 본문 리듬으로 */
	/* 「어디서 갈리나」는 .article 읽기 글 카드 하나 — 문단마다 카드로 싸던 것을 글 리듬으로 */
	.article .sh {
		font-size: 19px;
		margin: 0 0 12px;
	}
	.deep {
		font-size: 15.5px;
		line-height: 1.8;
	}
	.deep.lead {
		margin-bottom: 0;
	}

	.ctas {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.cta {
		min-height: 54px;
		font-size: 15.5px;
		text-decoration: none;
	}
</style>
