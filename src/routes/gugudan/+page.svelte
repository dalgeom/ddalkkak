<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import { track } from '$lib/analytics';
	import PrintSheet from '$lib/components/PrintSheet.svelte';
	import { DANS, FACTS, ROUND, STAR_NOTE, better, choicesFor, makeRound, onCircle, onesLoop, tipFor, type Best, type Dan, type Fact } from '$lib/gugudan';

	/**
	 * 구구단(2026-12-30). 「구구단 게임」 · 「구구단표」로 찾아오는 사람의 입구.
	 * 열 문제를 보기 고르기 · 빈칸 채우기로 풀고, 틀린 칸은 끝에 한 번 더 나온다. 표는 그대로 인쇄된다.
	 * 일의 자리를 원 위에서 이으면 별이 되는 구역은 이 쪽에만 있는 것이다. 설명과 표는 서버에서 그려진다.
	 */
	type Mode = 'pick' | 'blank';
	type Phase = 'cover' | 'play' | 'done';

	let phase = $state<Phase>('cover');
	let dan = $state<Dan>(0);
	let mode = $state<Mode>('pick');
	let queue = $state<Fact[]>([]);
	let at = $state(0);
	let choices = $state<number[]>([]);
	let chosen = $state<number | null>(null);
	let missed = $state<Fact[]>([]);
	let ms = $state(0);
	let t0 = 0;
	let timer: ReturnType<typeof setTimeout> | undefined;

	const BEST_KEY = 'ddal.gugudan.best';
	let best = $state<Record<string, Best>>({});
	let isNew = $state(false);
	onMount(() => {
		try {
			best = JSON.parse(localStorage.getItem(BEST_KEY) || '{}');
		} catch {
			best = {};
		}
	});
	onDestroy(() => clearTimeout(timer));

	let q = $derived(queue[at]);
	let answer = $derived(q ? (mode === 'pick' ? q.a * q.b : q.b) : 0);
	let right = $derived(ROUND - missed.length);
	let retry = $derived(at >= ROUND);
	let bestNow = $derived(best[`${dan}:${mode}`]);
	const danName = (d: Dan) => (d ? `${d}단` : '섞어서');
	const secs = (v: number) => (v / 1000).toFixed(1);

	function show(i: number) {
		at = i;
		chosen = null;
		choices = choicesFor(queue[i]);
	}

	function start() {
		clearTimeout(timer);
		queue = makeRound(dan);
		missed = [];
		show(0);
		phase = 'play';
		t0 = performance.now();
		track('gugudan_start', { dan, mode });
		window.scrollTo({ top: 0 });
	}

	function pick(v: number) {
		if (phase !== 'play' || chosen !== null) return;
		chosen = v;
		if (v === answer) {
			timer = setTimeout(next, 480);
			return;
		}
		// 틀린 칸은 끝에 한 번만 더 — 다시 나온 것을 또 틀려도 늘어나지 않는다
		if (!retry) {
			missed = [...missed, q];
			queue = [...queue, q];
		}
	}

	function next() {
		clearTimeout(timer);
		if (at + 1 < queue.length) show(at + 1);
		else finish();
	}

	function finish() {
		ms = Math.round(performance.now() - t0);
		const now = { right, ms };
		isNew = better(now, bestNow);
		if (isNew) {
			best = { ...best, [`${dan}:${mode}`]: now };
			try {
				localStorage.setItem(BEST_KEY, JSON.stringify(best));
			} catch {
				/* 저장 못 해도 판은 끝난다 */
			}
		}
		phase = 'done';
		track('gugudan_done', { dan, mode, right, sec: Math.round(ms / 1000), best: isNew ? 1 : 0 });
		window.scrollTo({ top: 0 });
	}

	function back() {
		clearTimeout(timer);
		phase = 'cover';
	}

	function onkeydown(e: KeyboardEvent) {
		if (phase !== 'play') return;
		if (chosen !== null) {
			if (e.key === 'Enter' && chosen !== answer) {
				e.preventDefault();
				next();
			}
			return;
		}
		const n = Number(e.key);
		if (mode === 'pick' && n >= 1 && n <= 4) pick(choices[n - 1]);
		else if (mode === 'blank' && n >= 1 && n <= 9) pick(n);
	}

	function printTable() {
		track('gugudan_print');
		window.print();
	}

	/* 일의 자리로 그리는 별 */
	let star = $state(3);
	let loop = $derived(onesLoop(star));
	let line = $derived('M' + loop.map((d) => onCircle(d).join(' ')).join('L'));
	// 첫 선 한가운데의 화살촉 — 움직임을 꺼도 어느 쪽으로 도는지 보인다
	let tip = $derived.by(() => {
		const [x1, y1] = onCircle(loop[0]);
		const [x2, y2] = onCircle(loop[1]);
		return `translate(${(x1 + x2) / 2} ${(y1 + y2) / 2}) rotate(${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI})`;
	});
	const NINE = [1, 2, 3, 4, 5, 6, 7, 8, 9];
</script>

<svelte:window {onkeydown} />

<svelte:head>
	<title>구구단 게임 · 구구단표 — 2단부터 9단까지 10문제 | 딸깍</title>
	<meta
		name="description"
		content="2단부터 9단까지 골라 푸는 무료 구구단 게임. 보기 고르기와 빈칸 채우기로 10문제를 풀고 틀린 칸은 한 번 더 나와요. 2~9단 구구단표를 A4 한 장으로 인쇄하고, 일의 자리를 이어 별을 그려 보세요."
	/>
	<link rel="canonical" href="https://ddalkkak.app/gugudan" />
	<meta property="og:title" content="구구단 게임 · 구구단표 | 딸깍" />
	<meta property="og:description" content="단을 골라 10문제. 틀린 칸은 끝에 한 번 더 나와요." />
	<meta property="og:url" content="https://ddalkkak.app/gugudan" />
</svelte:head>

<div class="proot">
	{#if phase === 'cover'}
		<header class="cover">
			<h1>구구단 <b>게임</b></h1>
			<p class="lead">단을 고르고 10문제를 풀어 보세요. 틀린 칸은 끝에 한 번 더 나와요.</p>
		</header>

		<section class="setup play-card" aria-label="구구단 고르기">
			<div class="dans" role="group" aria-label="단 고르기">
				{#each [0, ...DANS] as d (d)}
					<button class="press white sm dan" type="button" aria-pressed={dan === d} onclick={() => (dan = d as Dan)}>{danName(d as Dan)}</button>
				{/each}
			</div>
			<div class="kinds" role="group" aria-label="푸는 방법">
				<button class="press white sm" type="button" aria-pressed={mode === 'pick'} onclick={() => (mode = 'pick')}>7 × 6 = ?</button>
				<button class="press white sm" type="button" aria-pressed={mode === 'blank'} onclick={() => (mode = 'blank')}>7 × ? = 42</button>
			</div>
			<button class="press block wide start" type="button" onclick={start}>
				{danName(dan)} 10문제 시작 <span class="nudge-arrow" aria-hidden="true">→</span>
			</button>
			<p class="best">{#if bestNow}내 최고 기록 — 한 번에 {bestNow.right}개 · {secs(bestNow.ms)}초{:else}기록은 이 기기에만 남아요{/if}</p>
		</section>

		<section class="tables" id="table">
			<h2 class="sh">구구단표</h2>
			<div class="grid">
				{#each DANS as a (a)}
					<div class="tcard">
						<h3>{a}단</h3>
						<ul>
							{#each NINE as b (b)}<li><span>{a} × {b}</span> = <b>{a * b}</b></li>{/each}
						</ul>
					</div>
				{/each}
			</div>
			<button class="press white block wide" type="button" onclick={printTable}>A4 한 장으로 인쇄하기</button>
		</section>

		<section class="stars">
			<h2 class="sh">일의 자리를 이으면 별이 돼요</h2>
			<p class="sub">
				단을 고르면 답의 일의 자리만 차례로 이어요. 3단은 3, 6, 9, 12, 15라서 3 → 6 → 9 → 2 → 5로 가요.
			</p>
			<div class="starbox play-card">
				{#key star}
					<svg viewBox="0 0 200 200" role="img" aria-label="{star}단의 일의 자리를 이은 그림. {loop.join(', ')}">
						<circle class="ring" cx="100" cy="100" r="74" />
						<path class="trace" d={line} pathLength="1" />
						<path class="head" d="M-5 -5L6 0L-5 5Z" transform={tip} />
						{#each Array(10) as _, d (d)}
							{@const [x, y] = onCircle(d)}
							{@const [tx, ty] = onCircle(d, 90)}
							<circle class="dot" class:on={loop.includes(d)} cx={x} cy={y} r="4" />
							<text class:on={loop.includes(d)} x={tx} y={ty + 4.5} text-anchor="middle">{d}</text>
						{/each}
					</svg>
				{/key}
				<p class="seq">{loop.join(' → ')}</p>
				<p class="note">{STAR_NOTE[star]}</p>
				<div class="sdans" role="group" aria-label="별을 그릴 단">
					{#each DANS as d (d)}
						<button class="press white sm" type="button" aria-pressed={star === d} onclick={() => (star = d)}>{d}단</button>
					{/each}
				</div>
			</div>
		</section>

		<section class="article about">
			<h2>외울 칸은 몇 개일까요</h2>
			<p class="lead">
				2단부터 9단까지, 2부터 9까지 곱하는 칸은 모두 <b>{FACTS.cells}개</b>예요. 그런데 7 × 8과 8 × 7은 답이 같아요. 뒤집어 같은 것을
				하나로 치면 <b>{FACTS.pairs}개</b>만 남아요. 답의 종류로 세면 더 적어서 {FACTS.answers}가지뿐이에요.
			</p>
			<p>
				그래서 뒤쪽 단으로 갈수록 새로 외울 것이 줄어요. 2단부터 차례로 외웠다면 9단에서 새로 나오는 칸은 9 × 9 하나예요. 나머지는
				앞에서 이미 외운 것을 뒤집은 거예요.
			</p>
			<h2>단마다 숨은 규칙</h2>
			<ul>
				<li><b>9단</b>: 답의 두 자리를 더하면 늘 9예요. 9 × 4 = 36은 3 + 6, 9 × 7 = 63은 6 + 3이에요.</li>
				<li><b>6단</b>: 짝수를 곱하면 일의 자리가 곱한 수와 같아요. 6 × 4 = 24, 6 × 8 = 48처럼요.</li>
				<li><b>5단</b>: 일의 자리가 5와 0만 번갈아 나와요. 시계의 긴바늘을 읽을 때 쓰는 단이에요.</li>
				<li><b>4단과 8단</b>: 2단의 두 배가 4단, 4단의 두 배가 8단이에요. 8 × 7이 막히면 4 × 7 = 28을 두 번 더해요.</li>
				<li><b>7 × 8</b>: 56 = 7 × 8로 뒤집어 쓰면 5, 6, 7, 8이 차례로 나와요.</li>
			</ul>
			<h2>답이 같은 칸</h2>
			<p>
				{FACTS.four.join(' · ')}은 표에 네 번씩 나와요. 24는 3 × 8, 4 × 6, 6 × 4, 8 × 3의 답이에요. 나눗셈을 배울 때 「24를 똑같이 나누는
				법」이 여러 가지인 까닭이 여기 있어요. 빈칸 채우기로 풀면 이 관계가 눈에 익어요.
			</p>
			<h2>막히는 칸을 푸는 순서</h2>
			<p>
				먼저 뒤집어 보세요. 8 × 3이 안 떠올라도 3 × 8은 떠오를 때가 많아요. 그래도 막히면 아는 칸에서 한 번 더 더해요. 7 × 7 = 49를 알면
				7 × 8은 49에 7을 더한 56이에요. 게임에서 틀린 칸에도 이 방법을 적어 드려요.
			</p>
			<p>
				수로 하는 다른 놀이가 궁금하다면 그림이 숨긴 수를 찾는 <a href="/equation">그림 방정식</a>, 빈칸을 채우는
				<a href="/sudoku">미니 스도쿠</a>, 성냥 하나로 식을 고치는 <a href="/matchstick">성냥개비 퍼즐</a>도 있어요.
			</p>
		</section>
	{:else if phase === 'play' && q}
		<div class="topbar">
			<button class="tback tap" type="button" onclick={back}>← 처음</button>
			<span class="tno">{retry ? `틀린 칸 다시 ${at - ROUND + 1} / ${queue.length - ROUND}` : `${danName(dan)} · ${at + 1} / ${ROUND}`}</span>
		</div>
		<div class="bar" aria-hidden="true"><i style="transform:scaleX({at / queue.length})"></i></div>
		{#key at}
			<div class="stage play-card q-enter">
				<p class="ask" class:pop-ok={chosen === answer} class:shake={chosen !== null && chosen !== answer}>
					{#if mode === 'pick'}
						{q.a} × {q.b} = <b class:done={chosen !== null}>{chosen === null ? '?' : answer}</b>
					{:else}
						{q.a} × <b class:done={chosen !== null}>{chosen === null ? '?' : answer}</b> = {q.a * q.b}
					{/if}
				</p>
				<p class="tell" class:bad={chosen !== null && chosen !== answer} role="status">
					{chosen === null ? (mode === 'pick' ? '답을 고르세요' : '빈칸에 들어갈 수를 고르세요') : chosen === answer ? '딸깍! 맞았어요' : tipFor(q)}
				</p>
			</div>
			<div class={mode === 'pick' ? 'four' : 'nine'}>
				{#each mode === 'pick' ? choices : NINE as v (v)}
					<button
						class="press white key"
						class:good={chosen !== null && v === answer}
						class:miss={chosen === v && v !== answer}
						type="button"
						disabled={chosen !== null}
						onclick={() => pick(v)}>{v}</button
					>
				{/each}
			</div>
		{/key}
		<div class="nextrow">
			{#if chosen !== null && chosen !== answer}
				<button class="press block rise" type="button" onclick={next}>{at + 1 < queue.length ? '다음 문제' : '결과 보기'}</button>
			{/if}
		</div>
	{:else}
		<div class="topbar">
			<button class="tback tap" type="button" onclick={back}>← 처음</button>
			<span class="tno">{danName(dan)} 결과</span>
		</div>
		<div class="result play-card rise-soft">
			<p class="score">
				<b class="pop-ok">{right}</b> / {ROUND}
				{#if right === ROUND}<span class="burst" aria-hidden="true">{#each Array(8) as _, i (i)}<i style="--i:{i}"></i>{/each}</span>{/if}
			</p>
			<p class="sub">한 번에 맞힌 수 · {secs(ms)}초</p>
			{#if isNew}<p class="ptitle stamp">새 기록</p>{:else if bestNow}<p class="sub">최고 기록 {bestNow.right}개 · {secs(bestNow.ms)}초</p>{/if}
			<button class="press block wide" type="button" onclick={start}>같은 단 다시 풀기</button>
			<button class="press white block wide" type="button" onclick={back}>다른 단 고르기</button>
		</div>
		{#if missed.length}
			<h2 class="sh">헷갈린 구구단</h2>
			<ul class="review">
				{#each missed as f, i (i)}
					<li class="rise" style="--i:{Math.min(i, 7) + 3}"><b>{f.a} × {f.b} = {f.a * f.b}</b><span>{tipFor(f)}</span></li>
				{/each}
			</ul>
		{:else}
			<p class="clean">열 칸을 모두 한 번에 맞혔어요. {mode === 'pick' ? '빈칸 채우기로도 풀어 보세요.' : '다른 단도 골라 보세요.'}</p>
		{/if}
	{/if}
</div>

<PrintSheet>
	<div class="paper">
		<h1>구구단표</h1>
		<div class="pgrid">
			{#each DANS as a (a)}
				<div class="pc">
					<b>{a}단</b>
					{#each NINE as b (b)}<span>{a} × {b} = {a * b}</span>{/each}
				</div>
			{/each}
		</div>
		<p>ddalkkak.app/gugudan</p>
	</div>
</PrintSheet>

<style>
	.proot {
		width: 100%;
		box-sizing: border-box;
		max-width: 560px;
		margin: 0 auto;
		padding: 16px;
	}
	.cover {
		margin-bottom: 14px;
	}
	.setup {
		padding: 16px;
		display: grid;
		gap: 14px;
	}
	.dans {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 10px 8px;
	}
	.kinds {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 8px;
		padding-top: 14px;
		border-top: 1px solid var(--border);
		font-variant-numeric: tabular-nums;
	}
	.setup .press.sm {
		padding: 10px 6px;
		white-space: nowrap;
	}
	.best {
		margin: 0;
		text-align: center;
		font-size: 13px;
		color: var(--muted);
	}
	.tables,
	.stars {
		margin-top: 32px;
		scroll-margin-top: 72px;
	}
	.sh {
		margin: 0 0 10px;
		font-size: 20px;
		font-weight: 800;
		color: var(--ink-strong);
		word-break: keep-all;
	}
	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 10px;
	}
	@media (min-width: 560px) {
		.grid {
			grid-template-columns: repeat(4, 1fr);
		}
	}
	.tcard {
		background: var(--panel);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-1);
		padding: 12px 8px;
		text-align: center;
	}
	.tcard h3 {
		margin: 0 0 6px;
		font-size: 16px;
		font-weight: 900;
		color: var(--accent-text);
	}
	.tcard ul {
		list-style: none;
		margin: 0;
		padding: 0;
		font-size: 15px;
		line-height: 1.75;
		color: var(--muted);
		font-variant-numeric: tabular-nums;
	}
	.tcard li b {
		display: inline-block;
		min-width: 1.3em;
		text-align: right;
		color: var(--text);
	}
	.wide {
		box-sizing: border-box;
	}
	.tables .wide,
	.result .wide {
		margin-top: 14px;
	}
	.sub {
		margin: 0 0 12px;
		font-size: 15px;
		line-height: 1.65;
		color: var(--muted);
		word-break: keep-all;
	}
	.starbox {
		padding: 16px 14px;
		text-align: center;
	}
	.starbox svg {
		width: min(100%, 300px);
		display: block;
		margin: 0 auto;
	}
	.ring {
		fill: none;
		stroke: var(--border);
		stroke-width: 1.5;
	}
	.trace {
		fill: none;
		stroke: var(--accent);
		stroke-width: 3;
		stroke-linejoin: round;
		stroke-linecap: round;
		stroke-dasharray: 1;
		animation: trace 1.6s var(--ease-std) both;
	}
	@keyframes trace {
		from {
			stroke-dashoffset: 1;
		}
		to {
			stroke-dashoffset: 0;
		}
	}
	.head {
		fill: var(--accent-2);
	}
	.dot {
		fill: var(--border-strong);
	}
	.dot.on {
		fill: var(--accent-text);
	}
	.starbox text {
		font-size: 13px;
		font-weight: 800;
		fill: var(--muted);
	}
	.starbox text.on {
		fill: var(--text);
	}
	.seq {
		margin: 6px 0 4px;
		min-height: 3.2em;
		display: grid;
		place-items: center;
		font-size: 15px;
		font-weight: 800;
		line-height: 1.6;
		font-variant-numeric: tabular-nums;
		word-break: keep-all;
		text-wrap: balance;
	}
	.note {
		margin: 0 0 14px;
		min-height: 3.2em;
		font-size: 15px;
		line-height: 1.6;
		word-break: keep-all;
	}
	.sdans {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 10px 8px;
	}
	.sdans .press {
		padding: 10px 4px;
	}
	.about {
		margin-top: 32px;
		word-break: keep-all;
	}
	.topbar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 10px;
	}
	.tback {
		min-height: 44px;
		padding: 0 8px 0 0;
		border: 0;
		background: none;
		font: inherit;
		font-size: 14px;
		font-weight: 700;
		color: var(--muted);
		cursor: pointer;
	}
	.tno {
		font-size: 14px;
		font-weight: 800;
		color: var(--muted);
		font-variant-numeric: tabular-nums;
	}
	.bar {
		height: 6px;
		margin-bottom: 14px;
		border-radius: 3px;
		background: var(--border);
		overflow: hidden;
	}
	.bar i {
		display: block;
		height: 100%;
		border-radius: 3px;
		background: var(--accent);
		transform-origin: left;
		transition: transform var(--dur-m) var(--ease-out);
	}
	.stage {
		min-height: 168px;
		box-sizing: border-box;
		padding: 24px 14px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
	}
	.ask {
		margin: 0;
		font-size: 44px;
		font-weight: 900;
		line-height: 1.2;
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
	}
	.ask b {
		color: var(--accent-2);
	}
	.ask b.done {
		color: var(--accent-text);
	}
	.tell {
		margin: 10px 0 0;
		min-height: 3.2em;
		font-size: 15px;
		line-height: 1.6;
		color: var(--muted);
		word-break: keep-all;
		text-wrap: balance;
	}
	.tell.bad {
		color: var(--text);
		font-weight: 700;
	}
	.four,
	.nine {
		display: grid;
		gap: 12px 10px;
		margin-top: 14px;
	}
	.four {
		grid-template-columns: 1fr 1fr;
	}
	.nine {
		grid-template-columns: repeat(3, 1fr);
	}
	.key {
		min-height: 60px;
		font-size: 24px;
		font-weight: 900;
		font-variant-numeric: tabular-nums;
	}
	.key.good {
		--face: var(--correct-bg);
		--edge: var(--accent);
		border-color: var(--accent);
		color: var(--accent-text);
	}
	.key.miss {
		border-color: var(--accent-2);
		--edge: var(--accent-2);
		color: var(--text);
	}
	/* 키 작은 화면 — 아래 탭에 숫자 칸이 덜 가리게 */
	@media (max-height: 640px) {
		.stage {
			min-height: 116px;
			padding: 12px 14px;
		}
		.ask {
			font-size: 34px;
		}
		.tell {
			margin-top: 4px;
		}
		.key {
			min-height: 50px;
		}
	}
	.nextrow {
		min-height: 64px;
		margin-top: 16px;
	}
	.result {
		padding: 24px 18px 20px;
		text-align: center;
	}
	.score {
		position: relative;
		margin: 0;
		font-size: 20px;
		font-weight: 800;
		color: var(--muted);
	}
	.score b {
		display: inline-block;
		font-size: 60px;
		font-weight: 900;
		line-height: 1.1;
		color: var(--accent-text);
		font-variant-numeric: tabular-nums;
	}
	.result .sub {
		margin: 6px 0 0;
	}
	.ptitle {
		display: inline-block;
		margin: 14px 0 0;
		padding: 4px 16px;
		font-size: 18px;
		font-weight: 900;
		color: var(--accent-text);
		border: 2.5px solid var(--accent);
		border-radius: var(--radius-sm);
	}
	.result + .sh {
		margin-top: 26px;
	}
	.review {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 10px;
	}
	.review li {
		padding: 13px 16px;
		border-radius: var(--radius-md);
		background: var(--panel);
		box-shadow: var(--shadow-1);
		font-variant-numeric: tabular-nums;
	}
	.review b {
		display: block;
		font-size: 18px;
		font-weight: 900;
	}
	.review span {
		font-size: 14px;
		line-height: 1.6;
		color: var(--muted);
	}
	.clean {
		margin: 18px 0 0;
		text-align: center;
		font-size: 15px;
		line-height: 1.65;
		color: var(--muted);
		word-break: keep-all;
	}
	/* 인쇄 쪽 — 화면에서는 PrintSheet가 숨긴다 */
	.paper {
		text-align: center;
	}
	.paper h1 {
		margin: 0 0 8mm;
		font-size: 24pt;
	}
	.pgrid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 6mm 4mm;
	}
	.pc {
		border: 1px solid #555;
		border-radius: 3mm;
		padding: 4mm 0;
		break-inside: avoid;
	}
	.pc b {
		display: block;
		margin-bottom: 2mm;
		font-size: 16pt;
	}
	.pc span {
		display: block;
		font-size: 14.5pt;
		line-height: 1.85;
	}
	@media (prefers-reduced-motion: reduce) {
		.trace {
			animation: none;
		}
		.bar i {
			transition: none;
		}
	}
</style>
