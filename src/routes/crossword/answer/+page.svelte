<script lang="ts">
	import { track } from '$lib/analytics';
	/* 지난 낱말퍼즐 해설 목록(2026-12-07). 날마다 흩어진 해설 쪽을 한곳에서 찾게 한다. */
	let { data } = $props();
	const url = 'https://ddalkkak.app/crossword/answer';
	const desc = '오늘의 가로세로 낱말퍼즐 지난 판의 정답과 뜻풀이를 날짜순으로 모았어요. 가로 · 세로 열쇠마다 답과 사전 뜻을 볼 수 있어요.';
</script>

<svelte:head>
	<title>오늘의 가로세로 낱말퍼즐 정답 · 뜻풀이 모음 | 딸깍</title>
	<meta name="description" content={desc} />
	<link rel="canonical" href={url} />
	<meta property="og:title" content="오늘의 가로세로 낱말퍼즐 정답 · 뜻풀이 모음 | 딸깍" />
	<meta property="og:description" content={desc} />
	<meta property="og:url" content={url} />
</svelte:head>

<article class="ans">
	<span class="kicker">오늘의 낱말퍼즐 해설</span>
	<h1>지난 가로세로 낱말퍼즐 정답 · 뜻풀이 모음</h1>
	<div class="article intro"><p>오늘의 낱말퍼즐은 가로와 세로 열쇠를 읽고 작은 칸을 우리말 낱말로 채우는 놀이예요. 하루 한 판씩 새로 나오고,
		지난 판은 다음 날부터 정답이 열려요. 날짜를 누르면 그날의 열쇠마다 답과 사전 뜻풀이를 볼 수 있어요.
		엇갈리는 칸 덕분에 모르는 낱말도 다른 낱말에서 글자를 얻어 풀 수 있으니, 막혔던 판을 골라 어디서 실마리를 잡는지 확인해 보세요.</p></div>
	<a class="go press block" href="/crossword" onclick={() => track('cwanswer_play')}>오늘의 낱말퍼즐 풀기 <span class="nudge-arrow" aria-hidden="true">→</span></a>
	<h2>날짜별 정답 {data.list.length}판</h2>
	<ol>
		{#each data.list as p (p.date)}
			<li><a class="tap" href="/crossword/answer/{p.date}"><b>{p.date}</b> 가로 {p.across.join(' · ')} 외 {p.count - p.across.length}낱말</a></li>
		{/each}
	</ol>
</article>

<style>
	.ans { padding-bottom: 40px; line-height: var(--lh-reading); }
	.kicker { font-size: 13px; font-weight: 800; color: var(--accent-text); }
	h1 { font-size: 22px; margin: 6px 0 12px; overflow-wrap: anywhere; }
	h2 { font-size: 17px; margin: 22px 0 6px; }
	ol { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 10px; }
	li a { display: block; min-height: 44px; padding: 12px 14px; border-radius: var(--radius-md); background: var(--panel); box-shadow: var(--shadow-1); color: inherit; text-decoration: none; overflow-wrap: anywhere; transition: box-shadow var(--dur-s) var(--ease-out), transform var(--dur-press) var(--ease-out); }
	li a:hover { box-shadow: var(--shadow-2); }
	li b { margin-right: 6px; color: var(--accent-text); }
	.go { margin: 18px 0; font-weight: 800; text-decoration: none; }
</style>
