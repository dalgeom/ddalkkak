<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import { pushState, replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import { track } from '$lib/analytics';
	import PrintSheet from '$lib/components/PrintSheet.svelte';
	import { FACT, FOUR_TOTAL, MANY, PROVERBS, SETS, cardsOf, deal, longest, whole, type Card, type Kind, type SetKey } from '$lib/fourLetters';

	/**
	 * 네 글자 이어 말하기(2026-12-30). 「네글자 이어말하기 문제 · 제시어 · 방법」으로 찾아오는 사람의 입구.
	 * 앞 두 글자가 화면 가득 나오고, 시간 안에 뒤 두 글자를 외친다. 맞았는지는 스스로 · 함께 판정한다.
	 * 진행 화면은 /chosung/show와 같은 틀(전체를 덮고, 뒤로가기로 설정에 돌아온다). 제시어 전부와 설명은 서버에서 그려진다.
	 */
	const SIZE = 10;
	const SECS = [3, 5, 10] as const;
	const BEST_KEY = 'ddal.four.best';

	let kind = $state<Kind>('four');
	let set = $state<SetKey | 'all'>('all');
	let sec = $state<number>(3);

	let deck = $state<Card[]>([]);
	let pos = $state(0);
	/** 준비 → 묻기 → 정답 → … → 끝 */
	let step = $state<'ready' | 'ask' | 'open' | 'end'>('ready');
	let late = $state(false);
	let left = $state(0);
	let marks = $state<boolean[]>([]);
	let best = $state(0);
	let isNew = $state(false);
	let stage = $state<HTMLDivElement>();
	let canFull = $state(false);
	let seen = new Set<string>();
	let timers: ReturnType<typeof setTimeout>[] = [];

	let presenting = $derived(!!page.state.show && deck.length > 0);
	let cur = $derived(deck[pos]);
	let good = $derived(marks.filter(Boolean).length);
	let setName = $derived(kind === 'proverb' ? '속담' : set === 'all' ? '네 글자' : SETS.find((s) => s.key === set)!.name);
	const num = (n: number) => n.toLocaleString('ko-KR');

	function stop() {
		timers.forEach(clearTimeout);
		timers = [];
	}
	function ask(i: number) {
		stop();
		pos = i;
		late = false;
		left = sec;
		step = 'ask';
		for (let s = 1; s < sec; s++) timers.push(setTimeout(() => (left = sec - s), s * 1000));
		timers.push(
			setTimeout(() => {
				left = 0;
				late = true;
				step = 'open';
			}, sec * 1000)
		);
	}
	function round() {
		stop();
		deck = deal(kind, set, SIZE, seen);
		seen = new Set(deck.map((c) => c.cue));
		marks = [];
		pos = 0;
		isNew = false;
		step = 'ready';
		timers.push(setTimeout(() => ask(0), 1300));
		track('four_start', { set: kind === 'proverb' ? 'proverb' : set, sec });
	}
	function start() {
		round();
		// 진행 중에 새로고침했으면 이 방문 기록에 옛 표시가 남아 있다 — 비워야 뒤로가기로 닫힌다
		replaceState('', {});
		pushState('', { show: true });
	}
	function open() {
		stop();
		step = 'open';
	}
	function mark(ok: boolean) {
		if (step !== 'open') return;
		marks = [...marks, ok];
		if (pos + 1 < deck.length) return ask(pos + 1);
		step = 'end';
		const run = longest(marks);
		if (run > best) {
			isNew = best > 0;
			best = run;
			try {
				localStorage.setItem(BEST_KEY, String(run));
			} catch {
				/* 저장이 막혀 있어도 놀이는 된다 */
			}
		}
		track('four_end', { ok: marks.filter(Boolean).length });
	}
	function close() {
		if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
		if (page.state.show) history.back();
	}
	function full() {
		if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
		else stage?.requestFullscreen?.().catch(() => {});
	}
	function onKey(e: KeyboardEvent) {
		if (!presenting || e.altKey || e.ctrlKey || e.metaKey) return;
		// 단추에 초점이 있을 때 누른 엔터 · 스페이스는 그 단추가 받는다
		const onButton = (e.target as HTMLElement).closest?.('button') && (e.key === 'Enter' || e.key === ' ');
		if (onButton) return;
		// 발표용 리모컨은 PageDown · PageUp을 보낸다
		if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) {
			e.preventDefault();
			if (step === 'ask') open();
			else if (step === 'open') mark(true);
		} else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) {
			e.preventDefault();
			if (step === 'open') mark(false);
		} else if (e.key === 'f' || e.key === 'ㄹ') full();
	}

	function printSheet() {
		track('four_print', { set: kind });
		window.print();
	}

	// 진행 화면이 닫히면(뒤로가기 포함) 시계를 멈추고, 떠 있는 동안 뒤 화면이 스크롤되지 않게
	$effect(() => {
		document.documentElement.style.overflow = presenting ? 'hidden' : '';
		if (!presenting) stop();
		return () => (document.documentElement.style.overflow = '');
	});
	onMount(() => {
		canFull = !!document.documentElement.requestFullscreen;
		try {
			best = Number(localStorage.getItem(BEST_KEY)) || 0;
		} catch {
			/* 기록 없이 시작 */
		}
	});
	onDestroy(stop);
</script>

<svelte:window onkeydown={onKey} />

<svelte:head>
	<title>네 글자 이어 말하기 문제 {FOUR_TOTAL}개 — 앞 두 글자 보고 3초 안에 외치기 | 딸깍</title>
	<meta
		name="description"
		content="앞 두 글자를 보고 뒤 두 글자를 이어 외치는 게임이에요. 네 글자 제시어 {FOUR_TOTAL}개와 속담 이어 말하기 {PROVERBS.length}개를 화면에 크게 띄우거나 A4로 인쇄할 수 있어요. 하는 법과 답이 여럿인 말도 정리했어요."
	/>
	<link rel="canonical" href="https://ddalkkak.app/four-letters" />
	<meta property="og:title" content="네 글자 이어 말하기 문제 {FOUR_TOTAL}개 | 딸깍" />
	<meta property="og:description" content="앞 두 글자 보고 3초 안에 외치기. 화면에 크게 띄워 다 같이 해요." />
	<meta property="og:url" content="https://ddalkkak.app/four-letters" />
</svelte:head>

<div class="proot">
	<header class="cover">
		<h1>네 글자 <b>이어 말하기</b></h1>
		<p class="lead">앞 두 글자가 나오면 뒤 두 글자를 바로 외치세요. 혼자 해도, 화면에 띄워 여럿이 해도 돼요.</p>
	</header>

	<section class="setup play-card" aria-label="놀이 고르기">
		<div class="two" role="group" aria-label="놀이">
			<button class="press white sm" type="button" aria-pressed={kind === 'four'} onclick={() => (kind = 'four')}>네 글자</button>
			<button class="press white sm" type="button" aria-pressed={kind === 'proverb'} onclick={() => (kind = 'proverb')}>속담</button>
		</div>
		{#if kind === 'four'}
			<div class="sets" role="group" aria-label="묶음">
				<button class="press white sm" type="button" aria-pressed={set === 'all'} onclick={() => (set = 'all')}>모두</button>
				{#each SETS as s (s.key)}
					<button class="press white sm" type="button" aria-pressed={set === s.key} onclick={() => (set = s.key)}>{s.name}</button>
				{/each}
			</div>
		{/if}
		<div class="three" role="group" aria-label="제한 시간">
			{#each SECS as s (s)}
				<button class="press white sm" type="button" aria-pressed={sec === s} onclick={() => (sec = s)}>{s}초</button>
			{/each}
		</div>
		<button class="press block wide start" type="button" onclick={start}>
			{setName} {SIZE}문제 시작 <span class="nudge-arrow" aria-hidden="true">→</span>
		</button>
		<p class="best">{best ? `이어서 맞힌 최고 기록 ${best}개` : '3초가 빠르면 5초부터 해 보세요'}</p>
	</section>

	<section class="article about">
		<h2>하는 법</h2>
		<ol>
			<li>진행하는 사람이 화면을 보여 주고 한 사람을 가리켜요. 「고속」이 나오면 그 사람은 「버스」라고 외쳐요.</li>
			<li>막대가 다 줄기 전에 외쳐야 해요. 시간이 끝나면 답이 저절로 열려요.</li>
			<li>맞게 말했으면 「말했다」, 아니면 「못 했다」를 눌러 다음 사람으로 넘어가요.</li>
			<li>팀으로 한다면 모두가 한 번씩 이어서 맞혀야 성공으로 하세요. 한 명이 막히면 처음부터라 끝까지 긴장돼요.</li>
		</ol>
		<h2>시작하기 전에 정할 것 세 가지</h2>
		<ul>
			<li><b>다른 답도 인정할까요?</b> 「전화」 다음에 「번호」 대신 「위복」을 외쳐도 네 글자 말이에요. 답 아래 「이것도 정답」에 나온 말은 맞은 것으로 하고, 거기 없더라도 모두가 아는 말이면 인정해 주세요.</li>
			<li><b>더듬으면?</b> 첫소리가 시간 안에 나왔으면 끝까지 듣는 쪽이 다툼이 적어요.</li>
			<li><b>몇 초로 할까요?</b> 어른끼리는 3초, 어린이나 어르신과 함께라면 5초가 알맞아요. 속담은 뒤가 길어서 5초를 권해요.</li>
		</ul>
	</section>

	<section class="lists" id="list">
		<h2 class="sh">네 글자 제시어 {FOUR_TOTAL}개</h2>
		<p class="sub">화면 없이 할 때는 앞 두 글자만 읽어 주세요. 앞 두 글자가 같은 제시어는 없어요.</p>
		{#each SETS as s (s.key)}
			<div class="group">
				<h3>{s.name} <span>{s.words.length}개</span></h3>
				<ul class="words">
					{#each s.words as x (x)}<li><b>{x.slice(0, 2)}</b>{x.slice(2)}</li>{/each}
				</ul>
			</div>
		{/each}

		<h2 class="sh">속담 이어 말하기 {PROVERBS.length}개</h2>
		<p class="sub">앞부분을 읽어 주고 뒤를 잇게 해요. 「누워서」처럼 뒤가 두 가지인 속담도 있어요.</p>
		<div class="group">
			<ul class="provs">
				{#each PROVERBS as [cue, rest, also] (cue)}<li><b>{cue}</b> {rest}{#if also}<span> / {also}</span>{/if}</li>{/each}
			</ul>
		</div>

		<div class="printrow">
			<p>지금 고른 「{kind === 'four' ? '네 글자' : '속담'}」 문제지와 답지가 나와요.</p>
			<button class="press white block wide" type="button" onclick={printSheet}>A4로 인쇄하기</button>
		</div>
	</section>

	<section class="article about">
		<h2>앞 두 글자로 답이 정해질까요</h2>
		<p>
			한국어기초사전에 실린 네 글자 명사 {num(FACT.nouns)}개를 앞 두 글자로 묶어 세어 봤어요. 앞말은 {num(FACT.cues)}가지이고, 그 가운데
			<b>{num(FACT.single)}가지는 이어지는 말이 하나뿐</b>이에요. 그러니 대부분은 그 말을 아느냐가 아니라 얼마나 빨리 꺼내느냐의 싸움이에요.
		</p>
		<p>
			반대로 답이 많은 말도 있어요. 가장 많은 것은 「{MANY[0][0]}」로 {MANY[0][1].split(' ').length}개예요. 이런 말은 쉬워 보여도 여러 말이 한꺼번에
			떠올라 오히려 입이 늦게 열려요.
		</p>
		<h2>많이 대기로 바꿔 하기</h2>
		<p>답이 여럿인 말은 돌아가며 하나씩 대는 놀이로 하면 좋아요. 앞 사람이 한 말을 또 하거나 막히면 져요.</p>
		<ul class="many">
			{#each MANY as [cue, s] (cue)}<li><b>{cue}</b> {s.split(' ').join(' · ')}</li>{/each}
		</ul>
		<h2>막힐 때 꺼내는 법</h2>
		<p>
			앞 두 글자를 속으로 한 번 더 읽으면서 물건인지, 먹는 것인지, 한자로 된 말인지부터 가르세요. 「일석」이면 사자성어 쪽, 「된장」이면
			먹을거리 쪽만 뒤지면 돼요. 사자성어가 자주 막힌다면 뜻과 함께 외우는 편이 오래가요.
			<a href="/chosung/idiom">사자성어 초성 퀴즈</a>에서 뜻을 보고 맞히는 연습을 할 수 있어요.
		</p>
		<p>
			여럿이 할 놀이를 더 찾는다면 초성을 크게 띄우는 <a href="/chosung/show">초성 퀴즈 띄우기</a>, 끝 글자를 잇는
			<a href="/kkeut">끝말잇기</a>도 있어요.
		</p>
		<p class="src">
			낱말 수는 한국어기초사전(국립국어원)의 명사 목록에서 셌어요. 「이것도 정답」도 그 목록에서 뽑고, 「고속도로」처럼 목록에 없지만 흔히
			쓰는 말을 더했어요. 이 자료는
			<a href="https://creativecommons.org/licenses/by-sa/2.0/kr/" rel="license noopener" target="_blank">CC BY-SA 2.0 KR</a>을 따라요.
		</p>
	</section>
</div>

{#if presenting}
	<div class="stage" bind:this={stage} role="dialog" aria-modal="true" aria-label="이어 말하기 진행 화면">
		<div class="bar">
			<span class="pos">{step === 'end' ? '끝' : `${pos + 1} / ${deck.length}`} · {setName}</span>
			<span class="tools">
				{#if canFull}<button class="tool tap" type="button" onclick={full}>전체 화면</button>{/if}
				<button class="tool tap" type="button" onclick={close}>끝내기</button>
			</span>
		</div>

		{#if step === 'ready'}
			<div class="board"><p class="ready">준비</p><p class="meta">{kind === 'four' ? '뒤 두 글자를 외치세요' : '속담의 뒤를 이으세요'}</p></div>
		{:else if step === 'end'}
			<div class="end">
				<p class="big pop-ok">{deck.length}개 중 {good}개</p>
				<p class="small">이어서 맞힌 가장 긴 줄은 {longest(marks)}개{isNew ? ' — 새 기록이에요!' : '예요.'}</p>
				{#if good < deck.length}
					<ul class="missed" aria-label="못 이은 말">
						{#each deck.filter((_, i) => !marks[i]) as c (c.cue)}<li>{whole(kind, c)}</li>{/each}
					</ul>
				{/if}
				<div class="ctl">
					<button class="c tap" type="button" onclick={close}>설정 바꾸기</button>
					<button class="c go tap" type="button" onclick={round}>새 문제로 한 판 더</button>
				</div>
			</div>
		{:else if cur}
			<div class="timer" class:out={late} aria-hidden="true">
				{#key pos}<i class:paused={step === 'open'} style="animation-duration:{sec}s"></i>{/key}
			</div>
			<button class="board" type="button" onclick={() => step === 'ask' && open()} aria-label={step === 'ask' ? '답 보기' : undefined}>
				{#key pos}
					<span class="word q-enter" class:prov={kind === 'proverb'}>
						<span class="cue">{cur.cue}</span>{#if kind === 'proverb'}<br />{/if}<span class="rest" class:show={step === 'open'}
							>{#if step === 'open'}{cur.rest}{:else}{kind === 'four' ? '○○' : '……'}{/if}</span
						>
					</span>
				{/key}
				<span class="meta" class:out={late} role="status">
					{#if step === 'ask'}{left}초{:else if late}땡! 시간이 끝났어요{:else}시간 안에 열었어요{/if}
				</span>
				<span class="also">{#if step === 'open' && cur.also.length}이것도 정답 · {cur.also.join(' · ')}{/if}</span>
			</button>
			<div class="ctl">
				{#if step === 'ask'}
					<button class="c wide2 tap" type="button" onclick={open}>답 보기</button>
				{:else}
					<button class="c tap" type="button" onclick={() => mark(false)}>못 했다</button>
					<button class="c go tap" type="button" onclick={() => mark(true)}>말했다</button>
				{/if}
			</div>
		{/if}
	</div>
{/if}

<PrintSheet>
	{#each [false, true] as answer (answer)}
		<div class="paper" class:second={answer}>
			<h1>{kind === 'four' ? '네 글자' : '속담'} 이어 말하기 {answer ? '답지' : '문제지'}</h1>
			<ol class={kind}>
				{#each cardsOf(kind, 'all') as c (c.cue)}<li>{c.cue} {#if answer}<b>{c.rest}</b>{:else}<u></u>{/if}</li>{/each}
			</ol>
			<p>ddalkkak.app/four-letters</p>
		</div>
	{/each}
</PrintSheet>

<style>
	.cover {
		margin-bottom: 14px;
	}
	.setup {
		display: grid;
		gap: 12px;
		padding: 18px 16px;
	}
	.two,
	.three,
	.sets {
		display: grid;
		gap: 10px 8px;
	}
	.two {
		grid-template-columns: 1fr 1fr;
	}
	.three {
		grid-template-columns: repeat(3, 1fr);
		padding-top: 14px;
		border-top: 1px solid var(--border);
	}
	.sets {
		grid-template-columns: repeat(auto-fit, minmax(84px, 1fr));
	}
	.setup .press.sm {
		padding: 10px 6px;
		white-space: nowrap;
	}
	.wide {
		box-sizing: border-box;
	}
	.best {
		margin: 0;
		text-align: center;
		font-size: 13px;
		color: var(--muted);
	}
	.about ol {
		margin: 1rem 0;
		padding-left: 24px;
	}
	.about ol li {
		margin-bottom: 8px;
	}
	.about {
		margin-top: 32px;
		word-break: keep-all;
	}
	.lists {
		margin-top: 36px;
		word-break: keep-all;
		scroll-margin-top: 72px;
	}
	.sh {
		margin: 0 0 6px;
		font-size: 20px;
		font-weight: 800;
		color: var(--ink-strong);
	}
	.group + .sh {
		margin-top: 32px;
	}
	.sub {
		margin: 0 0 12px;
		font-size: 15px;
		line-height: 1.65;
		color: var(--muted);
	}
	.group {
		padding: 16px;
		background: var(--panel);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-1);
	}
	.group + .group {
		margin-top: 12px;
	}
	.group h3 {
		margin: 0 0 8px;
		font-size: 16px;
		font-weight: 800;
	}
	.group h3 span {
		font-size: 13px;
		font-weight: 600;
		color: var(--muted);
	}
	.words,
	.provs {
		list-style: none;
		margin: 0;
		padding: 0;
		font-size: 15px;
		line-height: 1.95;
		color: var(--muted);
	}
	.words {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
	}
	.provs {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
		column-gap: 16px;
	}
	.words b,
	.provs b {
		font-weight: 800;
		color: var(--text);
	}
	.printrow {
		margin-top: 16px;
	}
	.printrow p {
		margin: 0 0 8px;
		font-size: 13px;
		text-align: center;
		color: var(--muted);
	}
	.src {
		font-size: 13px;
		color: var(--muted);
	}

	/* 진행 화면 — 헤더 · 하단 탭 위를 덮는다(탭 40 · 시트 60 · 스플래시 200) */
	.stage {
		position: fixed;
		inset: 0;
		z-index: 100;
		background: var(--bg, #fbf7ef);
		color: var(--text);
		display: flex;
		flex-direction: column;
		padding: max(12px, env(safe-area-inset-top)) 16px max(14px, env(safe-area-inset-bottom));
	}
	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		font-size: max(15px, 3vh);
		font-weight: 800;
		color: var(--muted);
	}
	.tools {
		display: flex;
		gap: 6px;
	}
	.tool {
		min-height: 44px;
		padding: 0 14px;
		border-radius: var(--radius-pill);
		border: 2px solid var(--border-strong);
		background: var(--panel);
		color: var(--text);
		font: inherit;
		font-size: max(14px, 2.4vh);
		font-weight: 800;
		cursor: pointer;
		white-space: nowrap;
	}
	.timer {
		height: max(10px, 1.6vh);
		margin-top: 12px;
		border-radius: var(--radius-pill);
		background: var(--border);
		overflow: hidden;
	}
	.timer i {
		display: block;
		height: 100%;
		border-radius: inherit;
		background: var(--accent);
		transform-origin: left;
		animation: drain linear forwards;
	}
	.timer i.paused {
		animation-play-state: paused;
	}
	.timer.out i {
		opacity: 0;
	}
	@keyframes drain {
		to {
			transform: scaleX(0);
		}
	}
	.board {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2.4vh;
		padding: 8px 0;
		background: none;
		border: 0;
		color: inherit;
		font: inherit;
		text-align: center;
		cursor: pointer;
		word-break: keep-all;
	}
	.ready {
		margin: 0;
		font-size: min(20vw, 24vh);
		font-weight: 900;
		animation: ready 1.3s var(--ease-out) both;
	}
	@keyframes ready {
		from {
			opacity: 0;
			transform: scale(0.9);
		}
		30% {
			opacity: 1;
			transform: none;
		}
	}
	.word {
		font-size: min(21vw, 34vh);
		font-weight: 900;
		line-height: 1.12;
		letter-spacing: -0.02em;
		white-space: nowrap;
	}
	.word.prov {
		font-size: min(11vw, 15vh);
		line-height: 1.35;
		white-space: normal;
	}
	.rest {
		color: var(--border-strong);
	}
	.rest.show {
		display: inline-block;
		color: var(--accent-text);
		animation: land 0.28s var(--ease-spring) both;
	}
	@keyframes land {
		from {
			opacity: 0;
			transform: translateY(0.12em) scale(0.94);
		}
	}
	.meta {
		margin: 0;
		font-size: min(5.4vw, 4.4vh);
		font-weight: 800;
		color: var(--muted);
		font-variant-numeric: tabular-nums;
	}
	.meta.out {
		color: var(--danger, #b3402f);
	}
	.also {
		min-height: 3em;
		max-width: 34em;
		font-size: min(4.2vw, 3.2vh);
		font-weight: 600;
		line-height: 1.5;
		color: var(--muted);
	}
	.ctl {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 8px;
		width: min(100%, 640px);
		margin: 0 auto;
	}
	.wide2 {
		grid-column: 1 / -1;
	}
	.c {
		min-height: 60px;
		border-radius: var(--radius-md);
		border: 2px solid var(--border-strong);
		box-shadow: 0 3px 0 var(--border-strong);
		transition:
			transform var(--dur-press) var(--ease-out),
			box-shadow var(--dur-press) var(--ease-out);
		background: var(--panel);
		color: var(--text);
		font: inherit;
		font-size: 17px;
		font-weight: 800;
		cursor: pointer;
		word-break: keep-all;
	}
	.c.go {
		background: var(--accent);
		border-color: var(--accent);
		color: #fff;
		box-shadow: 0 3px 0 var(--accent-press);
	}
	.c:active {
		transform: translateY(2px);
		box-shadow: 0 1px 0 var(--border-strong);
	}
	.end {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: safe center;
		gap: 12px;
		text-align: center;
	}
	.end .big {
		margin: 0;
		font-size: min(13vw, 12vh);
		font-weight: 900;
	}
	.end .small {
		margin: 0;
		font-size: 16px;
		color: var(--muted);
		word-break: keep-all;
	}
	.missed {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 6px;
		max-width: 640px;
		margin: 4px 0 8px;
		padding: 0;
		list-style: none;
	}
	.missed li {
		padding: 6px 12px;
		border-radius: var(--radius-pill);
		background: var(--panel);
		box-shadow: var(--shadow-1);
		font-size: 15px;
		font-weight: 700;
		word-break: keep-all;
	}

	@media print {
		.paper {
			font-family: inherit;
		}
		.second {
			break-before: page;
		}
		.paper h1 {
			margin: 0 0 8mm;
			font-size: 18pt;
		}
		.paper ol {
			margin: 0;
			padding: 0 0 0 7mm;
			font-size: 11pt;
			line-height: 1.75;
		}
		.paper ol.four {
			columns: 5;
			column-gap: 9mm;
		}
		.paper ol.proverb {
			columns: 2;
			column-gap: 10mm;
		}
		.paper li {
			break-inside: avoid;
		}
		.paper u {
			display: inline-block;
			width: 12mm;
			height: 1em;
			border-bottom: 1px solid #555;
			text-decoration: none;
		}
		.paper ol.proverb u {
			width: 34mm;
		}
		.paper p {
			margin: 6mm 0 0;
			font-size: 9pt;
			color: #555;
		}
	}
</style>
