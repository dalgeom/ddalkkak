<script lang="ts">
	import { track } from '$lib/analytics';
	/* 지난 오늘의 끝말잇기 해설(2026-11-03). 검색으로 들어온 사람이 수순과 뜻을 보고 오늘 퍼즐로 넘어간다. */
	let { data } = $props();
	/** 받침 따라 조사 — ro: 으로/로(ㄹ받침은 로), wa: 과/와 */
	const jong = (w: string) => (w.charCodeAt(w.length - 1) - 0xac00) % 28;
	const ro = (w: string) => (jong(w) === 0 || jong(w) === 8 ? '로' : '으로');
	const wa = (w: string) => (jong(w) === 0 ? '와' : '과');
	const url = $derived(`https://ddalkkak.app/kkeut/answer/${data.p.date}`);
	const head = $derived(`${data.p.date} 오늘의 끝말잇기 정답 — 「${data.p.start}」 ${data.n}수 안에 막기`);
</script>

<svelte:head>
	<title>{head} | 딸깍</title>
	<meta name="description" content="「{data.p.start}」 다음에 무엇을 내야 컴퓨터가 {data.n}수 안에 막힐까요? 정답 길 {data.p.line.join(' → ')}{wa(data.p.line[data.p.line.length - 1])} 사전 뜻풀이." />
	<link rel="canonical" href={url} />
	<meta property="og:title" content="{head} | 딸깍" />
	<meta property="og:description" content="「{data.p.start}」 다음에 무엇을 내야 컴퓨터가 {data.n}수 안에 막힐까요? 정답 길 {data.p.line.join(' → ')}{wa(data.p.line[data.p.line.length - 1])} 사전 뜻풀이." />
	<meta property="og:url" content={url} />
</svelte:head>

<article class="ans">
	<span class="kicker">오늘의 끝말잇기 해설 · {data.p.date}</span>
	<h1>「{data.p.start}」 다음, {data.n}수 안에 컴퓨터 막기</h1>
	<ol>
		<li class="rise"><b>컴퓨터 · {data.p.start}</b>{#if data.defs[data.p.start]}<span>{data.defs[data.p.start]}</span>{/if}</li>
		{#each data.p.line as w, i (w)}
			<li class="rise" style="--i:{Math.min(i + 1, 7)}" class:me={i % 2 === 0}><b>{i % 2 === 0 ? '나' : '컴퓨터'} · {w}</b>{#if data.defs[w]}<span>{data.defs[w]}</span>{/if}<small>{i % 2 === 0 ? '낼 수 있던 말' : '받을 수 있던 말'} {data.options[i].toLocaleString()}개{i % 2 === 1 ? ' 중 가장 오래 버티는 말' : ''}</small></li>
		{/each}
	</ol>
	<p>마지막 말 「{data.p.line[data.p.line.length - 1]}」의 끝 글자 ‘{data.end}’{data.du ? '(두음법칙으로 바뀌는 글자 포함)' : ''}{ro(data.end)} 시작하는 명사가 사전에 없어 컴퓨터가 막혀요.
		{#if data.n > 1}컴퓨터는 가장 오래 버티는 말로 받아쳤고, 다른 길로 막아도 정답이에요.{/if}</p>
	{#if data.n === 1}
		<h2>이렇게 찾아요</h2>
		<p>「{data.p.start}」 다음에 낼 수 있는 명사는 {data.options[0].toLocaleString()}개예요. 하나씩 떠올리며 그 말의 끝 글자로 시작하는 명사가
			사전에 있는지 따져 보면 돼요. 이어 갈 말이 하나도 없는 글자로 끝나는 말을 찾으면 컴퓨터는 한 수 만에 막혀요.</p>
	{/if}
	{#if data.n === 1 && data.traps.length}
		<h2>먼저 떠오르는 말의 함정</h2>
		<p>「{data.p.start}」 다음에 쉽게 떠오르는 말은 컴퓨터가 바로 받아쳐요.</p>
		<ul class="traps">
			{#each data.traps as t (t.w)}<li>{t.w} → 컴퓨터 「{t.r}」</li>{/each}
		</ul>
	{/if}
	{#if data.note}
		<h2>풀이 요령</h2>
		<p>{data.note}</p>
	{/if}
	<h2>마지막 수, 다른 정답</h2>
	<p>마지막 자리에서 낼 수 있던 말 {data.options[data.options.length - 1].toLocaleString()}개 중 컴퓨터를 그 자리에서 막는 말은 {data.blockCount}개예요.
		{#if data.others.length}「{data.p.line[data.p.line.length - 1]}」 말고도 이 말들이 통해요.{:else}「{data.p.line[data.p.line.length - 1]}」 하나뿐이에요.{/if}</p>
	{#if data.others.length}<p class="alt">{data.others.join(' · ')}{data.othersMore ? ` 외 ${data.othersMore}개` : ''}</p>{/if}
	<a class="go press block" href="/kkeut" onclick={() => track('kanswer_play')}>오늘의 끝말잇기 풀기 <span class="nudge-arrow once" aria-hidden="true">→</span></a>
	<nav aria-label="다른 날 해설">
		{#if data.prev}<a class="tap" href="/kkeut/answer/{data.prev}">← {data.prev}</a>{/if}
		{#if data.next}<a class="nx tap" href="/kkeut/answer/{data.next}">{data.next} →</a>{/if}
	</nav>
	<a class="all" href="/kkeut/answer">지난 끝말잇기 해설 전체 보기</a>
	<p class="src">낱말과 뜻풀이: <a href="https://krdict.korean.go.kr" rel="noopener">한국어기초사전(국립국어원)</a>, CC BY-SA 2.0 KR</p>
</article>

<style>
	.ans { padding-bottom: 40px; line-height: var(--lh-reading); } /* 폭 · 좌우 여백은 레이아웃 .wrap이 준다 */
	.kicker { font-size: 13px; font-weight: 800; color: var(--accent); }
	h1 { font-size: 22px; margin: 6px 0 12px; overflow-wrap: anywhere; }
	ol { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 8px; }
	ol > li { padding: 12px 16px; border-radius: 18px 18px 18px 6px; background: var(--panel); box-shadow: var(--shadow-1); max-width: 92%; align-self: flex-start; }
	ol > li.me { align-self: flex-end; border-radius: 18px 18px 6px 18px; background: var(--green-tint); box-shadow: inset 0 0 0 2px var(--accent), var(--shadow-1); }
	li span { display: block; font-size: 14px; color: var(--muted); }
	li small { display: block; margin-top: 2px; font-size: 12px; color: var(--muted-2); }
	h2 { font-size: 18px; font-weight: 800; margin: 26px 0 8px; color: var(--ink-strong); }
	.alt { font-weight: 700; overflow-wrap: anywhere; margin: 12px 0; padding: 12px 16px; border-radius: var(--radius-sm); background: var(--panel-2); }
	.traps { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 4px; }
	.traps li { padding: 0; background: none; }
	.go { margin: 22px 0 18px; } /* 모양은 전역 .press */
	nav { display: flex; justify-content: space-between; }
	nav a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 4px; color: var(--accent-text); }
	.nx { margin-left: auto; }
	.all { display: flex; align-items: center; min-height: 44px; padding: 0 4px; color: var(--accent-text); }
	.src { margin-top: 24px; font-size: 12px; color: var(--muted-2); }
	.src a { color: inherit; }
</style>
