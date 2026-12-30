<script lang="ts">
	import ChoFindBox from '$lib/components/ChoFindBox.svelte';
	import OtherGames from '$lib/components/OtherGames.svelte';
	import { track } from '$lib/analytics';
	import { FIELDS } from '$lib/chosungFind';
	import { shownWord } from '$lib/chosung';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const url = $derived(`https://ddalkkak.app/chosung/${data.category.slug}`);
	const findable = $derived(FIELDS.some((f) => f.slug === data.category.slug));
	/** 「ㄱ으로」 · 「ㄹ로」 · 「리로」 · 「국으로」 — 받침이 없거나 ㄹ이면 「로」 */
	const ro = (k: string) => {
		const n = k.charCodeAt(0) - 0xac00;
		const plain = n >= 0 ? n % 28 === 0 || n % 28 === 8 : k === 'ㄹ';
		return k + (plain ? '로' : '으로');
	};
	/** 초성 찾기 칸은 「ㅇㄹㅁ 동물」처럼 묻는 검색이 확인된 네 쪽에만(12/30) */
	const FIND_SAMPLE: Record<string, string> = { animal: 'ㅇㄹㅁ', country: 'ㅇㄱ', 'fruit-vegetable': 'ㅅㄹ', food: 'ㅂㅂㅂ' };
	const sample = $derived(FIND_SAMPLE[data.category.slug]);
	const noun = $derived(data.category.slug === 'fruit-vegetable' ? '과일·채소' : data.category.name);
	const heading = $derived(`${data.category.title} ${data.count}문제`);
	const crumbLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: '딸깍', item: 'https://ddalkkak.app/' },
				{ '@type': 'ListItem', position: 2, name: '초성 퀴즈', item: 'https://ddalkkak.app/chosung' },
				{ '@type': 'ListItem', position: 3, name: data.category.name, item: url }
			]
		})
	);
</script>

<svelte:head>
	<title>{heading} — 초성 보고 바로 풀기, 막히면 힌트 | 딸깍</title>
	<meta name="description" content="{heading}를 지금 바로 풀어 보세요. {data.lenPhrase ? `${data.lenPhrase} ` : ''}{data.category.intro}" />
	<link rel="canonical" href={url} />
	<meta property="og:title" content="{heading} — 초성 보고 바로 풀기, 막히면 힌트 | 딸깍" />
	<meta property="og:description" content={data.category.intro} />
	<meta property="og:url" content={url} />
	{@html `<script type="application/ld+json">${crumbLd}</` + `script>`}
</svelte:head>

<article>
	<header class="cover">
		<nav class="crumb" aria-label="위치">
			<a href="/chosung">초성 퀴즈</a><span aria-hidden="true">›</span><span>{data.category.name}</span>
		</nav>
		<h1>{data.category.title}<br /><b>{data.count}문제</b></h1>
		<p class="lead">{data.category.intro}</p>
		<div class="facts">
			{#each data.lengths as l (l.len)}
				<div class="fact"><b>{l.count}</b><span>{l.len}글자</span></div>
			{/each}
		</div>
		<a class="cta top tap" href="/chosung?c={data.category.slug}" onclick={() => track('chosung_land_top')}>
			{data.category.name} 초성 바로 풀기 <span class="nudge-arrow once" aria-hidden="true">→</span>
		</a>
	</header>

	{#if sample}
		{#key data.category.slug}<ChoFindBox slug={data.category.slug} {noun} {sample} />{/key}
	{/if}

	<section class="sec article rise" style="--i:0">
		<h2 class="sh">{data.category.name} 초성, 어디서 막히나</h2>
		{#each data.category.deepDive.split('\n\n') as para (para)}
			<p class="deep">{para}</p>
		{/each}
	</section>

	<section class="sec article rise" style="--i:1">
		<h2 class="sh">{data.category.guide.title}</h2>
		{#each data.category.guide.body.split('\n\n') as para (para)}
			<p class="deep">{para}</p>
		{/each}
	</section>

	<section class="sec">
		<h2 class="sh">먼저 풀어 보세요 — 대표 {data.items.length}문제</h2>
		<p class="sub">초성을 보고 떠올린 뒤 「정답 보기」를 누르세요. 나머지 {data.count - data.items.length}문제는 아래 버튼에서 풉니다.</p>
		<ol class="list">
			{#each data.items as q, i (q.word)}
				<li class="q rise" style="--i:{Math.min(i, 7)}">
					<span class="no">{i + 1}</span>
					<span class="cho">{q.cho}</span>
					<details>
						<summary>정답 보기</summary>
						<p class="ans"><b>{shownWord(q.word)}</b> — {q.hint}</p>
						{#if q.why}<p class="why">{q.why}</p>{/if}
					</details>
				</li>
			{/each}
		</ol>
		<!-- 네이버 검색으로 착지한 사람의 4분의 3이 위 버튼을 지나쳐 여기까지 읽고 나갔다(10/12~25 127명 중 32명만 풀이로) — 2026-10-26 -->
		<a class="cta end tap" href="/chosung?c={data.category.slug}" onclick={() => track('chosung_land_end')}>
			나머지 {data.count - data.items.length}문제 풀기 <span aria-hidden="true">→</span>
		</a>
	</section>

	{#if data.byLength.length}
		<section class="sec lens">
			<h2 class="sh">글자 수로 풀어 보기</h2>
			<p class="sub">{data.category.slug === 'fruit-vegetable' ? '과일과 채소를 나눠 ' : ''}글자 수별로 몇 개씩 골랐습니다. 초성만 보고 떠올린 뒤 「정답 보기」를 누르세요. 글자 수는 띄어쓰기를 빼고 셉니다.</p>
			{#each data.byLength as g (g.label)}
				{@const open = data.openLen?.label === g.label ? data.openLen : null}
				<h3 class="lh">{g.label}</h3>
				{#if open}
					<p class="sub">{open.text}</p>
					{#if open.rows.length}
						<ul class="coll rows">
							{#each open.rows as r (r.cho)}
								<li><span class="cho">{r.cho}</span><span>{r.names.join(' · ')}</span></li>
							{/each}
						</ul>
					{/if}
				{/if}
				<ol class="list">
					{#each g.words as q (q.word)}
						<li class="q">
							<span class="cho">{q.cho}</span>
							{#if open}
								<p class="ans shown"><b>{shownWord(q.word)}</b> — {q.hint}</p>
							{:else}
								<details>
									<summary>정답 보기</summary>
									<p class="ans"><b>{shownWord(q.word)}</b> — {q.hint}</p>
								</details>
							{/if}
						</li>
					{/each}
				</ol>
			{/each}
		</section>
	{/if}

	{#if data.firsts.length}
		<section class="sec sound" id="first">
			<h2 class="sh">첫소리로 {noun} 찾기</h2>
			<p class="sub">
				{#if data.category.slug === 'fruit-vegetable'}
					위 두 글자 과일 줄은 과일만 묶은 것이고, 여기는 채소와 세 글자가 넘는 이름까지 {data.count}개를 모두 첫소리로 셌습니다.
				{:else}
					{noun} 이름 {data.count}개를 첫소리로 나눠 셌습니다.
				{/if}
				찾는 줄을 누르면 이름이 열려요. 초성 퀴즈 답이 함께 보이니 먼저 풀고 싶다면 나중에 여세요.
			</p>
			<ul class="rows2">
				{#each data.firsts as r (r.key)}
					<li>
						{#if r.names.length}
							<details>
								<summary>{ro(r.key)} 시작하는 {noun} <b>{r.count}개</b></summary>
								<p class="names">{r.names.map(shownWord).join(' · ')}{#if r.rest}<span>나머지 {r.rest}개는 퀴즈에서 나와요</span>{/if}</p>
							</details>
						{:else}
							<p class="none">{ro(r.key)} 시작하는 {noun} <b>{r.count}개</b> <span>모두 퀴즈에서 나와요</span></p>
						{/if}
					</li>
				{/each}
			</ul>
			{#if data.lasts.length}
				<h3 class="lh">끝 글자로 찾기</h3>
				<p class="sub">같은 글자로 끝나는 이름이 셋 이상인 것만 모았습니다.</p>
				<ul class="rows2">
					{#each data.lasts as r (r.key)}
						<li>
							<details>
								<summary>{ro(r.key)} 끝나는 {noun} <b>{r.count}개</b></summary>
								<p class="names">{r.names.map(shownWord).join(' · ')}{#if r.rest}<span>나머지 {r.rest}개는 퀴즈에서 나와요</span>{/if}</p>
							</details>
						</li>
					{/each}
				</ul>
			{/if}
		</section>
	{/if}

	{#if data.hard.length}
		<section class="sec lens" id="hard">
			<h2 class="sh">초성으로 내면 어려운 {data.category.name} 이름 {data.hard.length}개</h2>
			<p class="sub">
				{data.category.slug === 'country' ? '이름도 낯설고 초성만 보면 더 막히는 나라들입니다.' : '이름이 낯설어서가 아니라 초성만 보면 막히는 동물들입니다.'}
				위에 나온 이름 가운데 골라 까닭을 붙였어요. 문제를 내는 분이 쓰기 좋게 이름을 바로 보여 줍니다.
			</p>
			<ol class="list">
				{#each data.hard as q (q.word)}
					<li class="q">
						<span class="cho">{q.cho}</span>
						<p class="ans shown"><b>{shownWord(q.word)}</b> — {q.hint}</p>
						<p class="why shown">{q.why}{#if q.same.length}{' '}초성이 같은 이름은 {q.same.map(shownWord).join(' · ')}입니다.{/if}</p>
					</li>
				{/each}
			</ol>
		</section>
	{/if}

	{#if data.regions.length}
		<section class="sec lens">
			<h2 class="sh">대륙으로 풀어 보기</h2>
			<p class="sub">
				{data.count}개 나라를 대륙으로 나누면 {data.regions.map((r) => `${r.name} ${r.count}`).join(' · ')}입니다. 두 대륙에 걸친 나라는 수도가 있는
				대륙으로 셉니다(튀르키예 아시아 · 러시아 유럽 · 이집트 아프리카). 위 목록에 안 나온 나라를 대륙마다 몇 개씩 골랐습니다.
				{#each data.regions.filter((r) => !r.picks.length) as r (r.name)}
					{r.name}는 {r.words.join(' · ')} {r.count === 2 ? '둘' : `${r.count}개`}로, 위 대표 · 글자 수 목록에 이미 나왔습니다.
				{/each}
			</p>
			{#each data.regions.filter((r) => r.picks.length) as r (r.name)}
				<h3 class="lh">{r.name} 나라 {r.count}개</h3>
				<p class="sub">
					첫 초성은 {r.top.join(' · ')}{r.top.length > 1 ? '이 각각' : '이'} {r.topCount}개로 가장 많습니다.
				</p>
				<ol class="list">
					{#each r.picks as q (q.word)}
						<li class="q">
							<span class="cho">{q.cho}</span>
							<details>
								<summary>정답 보기</summary>
								<p class="ans"><b>{shownWord(q.word)}</b> — {q.hint}</p>
							</details>
						</li>
					{/each}
				</ol>
			{/each}
		</section>
	{/if}

	{#if data.groups.length}
		<section class="sec lens">
			{#if data.category.slug === 'food'}
			<h2 class="sh">갈래로 풀어 보기</h2>
			<p class="sub">
				음식 {data.count}개를 갈래로 나누면 {data.groups.map((g) => `${g.name} ${g.count}`).join(' · ')}입니다. 떡볶이 · 순대 · 햄버거처럼 간단히 사 먹는 것은 간식으로 셌습니다.
				식당에서 차림표를 볼 때처럼 갈래부터 정하면 떠올릴 이름이 확 줄어요. 위 목록에 안 나온 음식을 갈래마다 두 개씩 골랐습니다.
			</p>
			{:else}
			<h2 class="sh">무리로 풀어 보기</h2>
			<p class="sub">
				동물 {data.count}개를 무리로 나누면 {data.groups.map((g) => `${g.name} ${g.count}`).join(' · ')}입니다. 고래 · 돌고래 · 물개 · 바다표범은 젖먹이동물이지만
				물에 사는 동물로 셌습니다. 위 목록에 안 나온 동물을 무리마다 몇 개씩 골랐습니다. 어느 무리인지 알고 보면 후보가 확 줄어요.
			</p>
			{/if}
			{#each data.groups as g (g.name)}
				<h3 class="lh">{g.name} {g.count}개</h3>
				<p class="sub">
					첫 초성은 {g.top.join(' · ')}{g.top.length > 1 ? '이 각각' : '이'} {g.topCount}개로 가장 많습니다.
				</p>
				{#if g.picks.length}
					<ol class="list">
						{#each g.picks as q (q.word)}
							<li class="q">
								<span class="cho">{q.cho}</span>
								<details>
									<summary>정답 보기</summary>
									<p class="ans"><b>{shownWord(q.word)}</b> — {q.hint}</p>
								</details>
							</li>
						{/each}
					</ol>
				{/if}
				{#if g.name === '곤충과 작은 벌레'}
					<p class="sub more"><a href="/chosung/insect">곤충 초성 퀴즈</a>에는 장수풍뎅이 · 귀뚜라미처럼 곤충 이름만 따로 모았습니다.</p>
				{/if}
			{/each}
		</section>
	{/if}

	{#if data.collisions.length}
		<section class="sec">
			<h2 class="sh">초성이 같은 {data.category.name}</h2>
			<p class="sub">이 분야에서 초성이 똑같은 낱말들입니다. 어느 쪽을 써도 정답으로 받습니다.</p>
			<ul class="coll">
				{#each data.collisions as g (g.cho)}
					<li><span class="cho">{g.cho}</span>{g.words.map(shownWord).join(' · ')}</li>
				{/each}
			</ul>
		</section>
	{/if}


	<section class="sec">
		<h2 class="sh">다른 초성 퀴즈</h2>
		<!-- 10/26 수업 · 모임 진행자용. 위 「나머지 N문제 풀기」 실험(11/9 판정)과 섞이지 않게 아래에 둔다 -->
		<a class="show tap" href="/chosung/show?c={data.category.slug}" onclick={() => track('chosung_show_in_cat')}>
			<b>{data.category.name} 초성, 화면에 띄워 다 같이</b>
			<span>수업 · 모임에서 TV에 크게 띄우고 힌트 · 정답을 눌러 넘겨요</span>
		</a>
		{#if findable}
			<!-- 11/5 사용자 의견 「초성글자로 동물이름 알려주세요」 — 사전에서 그 분야 이름만 찾는다(퀴즈 정답은 힌트부터) -->
			<a class="show tap" href="/chosung/find?c={data.category.slug}" onclick={() => track('chosung_find_in_cat')}>
				<b>초성으로 {data.category.name} 이름 찾기</b>
				<span>초성을 넣으면 사전에서 {data.category.name} 이름만 골라 보여 줘요</span>
			</a>
		{/if}
		<a class="show tap" href="/print?c={data.category.slug}" onclick={() => track('chosung_print_in_cat')}>
			<b>{data.category.name} 초성 학습지 만들기</b>
			<span>문제 장 · 답 장을 한 번에 뽑아 인쇄해요</span>
		</a>
		{#if data.category.slug === 'idiom'}
			<a class="show tap" href="/four-letters">
				<b>네 글자 이어 말하기</b>
				<span>「일석」이 나오면 「이조」, 앞 두 글자를 보고 3초 안에 외쳐요</span>
			</a>
		{/if}
		<div class="cats">
			{#each data.others as c (c.slug)}
				<a class="cat tap" href="/chosung/{c.slug}">{c.title} <b>{c.count}</b></a>
			{/each}
		</div>
	</section>
	<OtherGames current="cho" />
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
	.deep {
		margin-top: 10px;
		font-size: 14px;
		line-height: 1.85;
		color: var(--muted);
		word-break: keep-all;
		background: none;
		padding: 0 2px;
	}
	.more {
		margin-top: 10px;
	}
	.more a {
		color: var(--accent-text);
		font-weight: 700;
	}
	.lh {
		font-size: 15px;
		font-weight: 800;
		margin: 16px 0 8px 2px;
		word-break: keep-all;
	}
	.list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.q {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 10px;
		background: var(--panel);
		border: 0;
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-1);
		padding: 12px 14px;
	}
	.no {
		min-width: 22px;
		height: 22px;
		border-radius: 7px;
		background: var(--accent);
		color: #fff;
		font-size: 12px;
		font-weight: 800;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.cho {
		font-size: 20px;
		font-weight: 800;
		letter-spacing: 3px;
	}
	details {
		flex-basis: 100%;
	}
	summary {
		cursor: pointer;
		font-size: 13px;
		font-weight: 700;
		color: var(--accent-text);
	}
	.ans {
		margin: 8px 0 0;
		font-size: 14px;
		line-height: 1.7;
		word-break: keep-all;
	}
	.why.shown {
		flex-basis: 100%;
		margin: 0;
	}
	.rows2 {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
		gap: 8px;
		align-items: start;
	}
	.rows2 li {
		background: var(--panel);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-1);
		overflow: hidden;
	}
	.rows2 summary,
	.rows2 .none {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 2px 6px;
		min-height: 46px;
		margin: 0;
		padding: 8px 14px;
		font-size: 14px;
		font-weight: 700;
		color: var(--text);
		word-break: keep-all;
	}
	.rows2 summary::after {
		content: '';
		width: 8px;
		height: 8px;
		margin-left: auto;
		border-right: 2px solid var(--muted);
		border-bottom: 2px solid var(--muted);
		transform: rotate(45deg) translate(-2px, -2px);
		transition: transform 0.18s ease;
	}
	.rows2 details[open] summary::after {
		transform: rotate(225deg) translate(-2px, -2px);
	}
	.rows2 b {
		color: var(--accent-text);
	}
	.rows2 .none,
	.rows2 .none b {
		color: var(--muted);
	}
	.rows2 .none span,
	.names span {
		font-weight: 500;
		color: var(--muted);
	}
	.names span {
		display: block;
		font-size: 13px;
	}
	.names {
		margin: 0;
		padding: 0 14px 12px;
		font-size: 14.5px;
		line-height: 1.8;
		word-break: keep-all;
	}
	@media (prefers-reduced-motion: reduce) {
		.rows2 summary::after {
			transition: none;
		}
	}
	.ans.shown {
		flex-basis: 100%;
		margin-top: 0;
	}
	.ans b {
		color: var(--accent-text);
	}
	.why {
		margin: 6px 0 0;
		font-size: 13px;
		line-height: 1.7;
		color: var(--muted);
		word-break: keep-all;
	}
	.coll {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.coll.rows {
		margin-bottom: 14px;
	}
	.coll li {
		display: flex;
		align-items: baseline;
		gap: 12px;
		background: var(--panel);
		border: 0;
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-1);
		padding: 10px 14px;
		font-size: 14.5px;
		font-weight: 700;
	}
	.coll .cho {
		font-size: 16px;
		color: var(--accent-text);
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
		border: 2px solid var(--border-strong);
		border-radius: var(--radius-pill);
		padding: 7px 11px;
		text-decoration: none;
	}
	.cat b {
		color: var(--accent-text);
	}
	.show {
		display: flex;
		flex-direction: column;
		gap: 2px;
		margin-bottom: 10px;
		padding: 13px 16px;
		background: var(--panel);
		border: 0;
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
		text-decoration: none;
		color: var(--text);
		font-size: 14.5px;
		word-break: keep-all;
	}
	.show span {
		font-size: 13px;
		color: var(--muted);
	}
	.cta {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 6px;
		min-height: 54px;
		border-radius: var(--radius-md);
		background: var(--accent);
		color: #fff;
		font-size: 15.5px;
		font-weight: 800;
		text-decoration: none;
		box-shadow: 0 5px 0 var(--accent-press);
		transition: transform var(--dur-press) var(--ease-out), box-shadow var(--dur-press) var(--ease-out);
	}
	.cta:active {
		transform: translateY(3px);
		box-shadow: 0 2px 0 var(--accent-press);
	}
	.cta.end {
		margin-top: 14px;
	}
</style>
