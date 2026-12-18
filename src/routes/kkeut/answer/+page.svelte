<script lang="ts">
	import { track } from '$lib/analytics';
	/* 지난 끝말잇기 해설 목록(2026-12-07). 날마다 흩어진 해설 쪽을 한곳에서 찾게 한다. */
	let { data } = $props();
	const url = 'https://ddalkkak.app/kkeut/answer';
	const desc = '오늘의 끝말잇기 지난 퍼즐 해설을 날짜순으로 모았어요. 시작 말마다 컴퓨터를 몇 수 안에 막는지, 정답 길과 사전 뜻풀이, 다른 정답까지 볼 수 있어요.';
</script>

<svelte:head>
	<title>오늘의 끝말잇기 정답 · 해설 모음 | 딸깍</title>
	<meta name="description" content={desc} />
	<link rel="canonical" href={url} />
	<meta property="og:title" content="오늘의 끝말잇기 정답 · 해설 모음 | 딸깍" />
	<meta property="og:description" content={desc} />
	<meta property="og:url" content={url} />
</svelte:head>

<article class="ans">
	<span class="kicker">오늘의 끝말잇기 해설</span>
	<h1>지난 끝말잇기 정답 · 해설 모음</h1>
	<p class="lead">오늘의 끝말잇기는 컴퓨터가 낸 시작 말에 이어, 정해진 수 안에 컴퓨터가 더 이을 말이 없게 만드는 놀이예요.
		하루 하나씩 새 퍼즐이 나오고, 지난 퍼즐은 다음 날부터 해설이 열려요. 해설에는 정답 길과 낱말마다 사전 뜻풀이,
		처음 떠오르는 말이 왜 함정인지, 마지막 자리에서 통하는 다른 정답까지 적어 두었어요. 막혔던 날을 골라 다시 따라가 보세요.</p>
	<a class="go press block" href="/kkeut" onclick={() => track('kanswer_play')}>오늘의 끝말잇기 풀기 <span class="nudge-arrow once" aria-hidden="true">→</span></a>
	<h2>날짜별 해설 {data.list.length}개</h2>
	<ol>
		{#each data.list as p, i (p.date)}
			<li class="rise" style="--i:{Math.min(i, 7)}"><a class="tap" href="/kkeut/answer/{p.date}"><b>{p.date}</b> 「{p.start}」 다음, {p.n}수 안에 막기</a></li>
		{/each}
	</ol>
	<p class="src">낱말과 뜻풀이: <a href="https://krdict.korean.go.kr" rel="noopener">한국어기초사전(국립국어원)</a>, CC BY-SA 2.0 KR</p>
</article>

<style>
	.ans { padding-bottom: 40px; line-height: var(--lh-reading); }
	.lead { font-size: 1.0625rem; color: var(--ink-strong); word-break: keep-all; }
	.kicker { font-size: 13px; font-weight: 800; color: var(--accent); }
	h1 { font-size: 22px; margin: 6px 0 12px; overflow-wrap: anywhere; }
	h2 { font-size: 18px; font-weight: 800; margin: 26px 0 10px; color: var(--ink-strong); }
	ol { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 8px; }
	li a { display: block; min-height: 44px; padding: 12px 16px; border-radius: var(--radius-md); background: var(--panel); box-shadow: var(--shadow-1); color: inherit; text-decoration: none; overflow-wrap: anywhere; }
	li a:hover { box-shadow: var(--shadow-2); }
	li b { margin-right: 6px; color: var(--accent-text); }
	.go { margin: 18px 0; } /* 모양은 전역 .press */
	.src { margin-top: 24px; font-size: 12px; color: var(--muted-2); }
	.src a { color: inherit; }
</style>
