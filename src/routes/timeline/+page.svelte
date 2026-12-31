<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { flip } from 'svelte/animate';
	import { fly } from 'svelte/transition';
	import { track } from '$lib/analytics';
	import OtherGames from '$lib/components/OtherGames.svelte';
	import Fold from '$lib/components/Fold.svelte';
	import {
		TIME_CARDS, TIME_FIELDS, SURPRISES, cardById, sortedCards, yearLabel, yearsBetween, fits, rightSlot, nextCard,
		type TimeCard, type TimeField
	} from '$lib/timeline';

	/**
	 * 연표 퀴즈(2026-12-31) — 사건 카드를 이미 놓인 카드들 사이 알맞은 자리에 끼운다. 기회는 셋.
	 * 끌기 대신 자리 단추를 누른다 — 좁은 화면과 키보드에서도 똑같이 된다.
	 * 최고 기록은 이 기기에만 남긴다. 계측: timeline_start(field) → timeline_end(field, score) · timeline_share.
	 */
	const LIVES = 3;
	const BEST_KEY = 'ddal.timeline.best';
	type Mode = TimeField | 'all';

	let mode = $state<Mode>('all');
	let phase = $state<'idle' | 'ask' | 'shown' | 'end'>('idle');
	let deck: TimeCard[] = [];
	let placed = $state<TimeCard[]>([]);
	let marks = $state<Record<string, boolean>>({});
	let hand = $state<TimeCard | null>(null);
	let ok = $state(false);
	let score = $state(0);
	let miss = $state(0);
	let open = $state('');
	let best = $state<Record<string, number>>({});
	let isNew = $state(false);
	let toast = $state('');
	let calm = $state(false);
	let handEl = $state<HTMLElement>();
	let nextBtn = $state<HTMLButtonElement>();

	const modeName = $derived(mode === 'all' ? '섞어서' : TIME_FIELDS.find((f) => f.key === mode)!.name);
	const dur = $derived(calm ? 0 : 320);

	onMount(() => {
		calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
		try {
			best = JSON.parse(localStorage.getItem(BEST_KEY) ?? '{}') ?? {};
		} catch {
			/* 저장된 값이 깨졌으면 기록 없이 시작 */
		}
	});

	function shuffled(list: TimeCard[]) {
		const a = [...list];
		for (let i = a.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[a[i], a[j]] = [a[j], a[i]];
		}
		return a;
	}

	function draw() {
		hand = nextCard(deck, placed, score);
		deck = deck.filter((c) => c !== hand);
	}

	async function start() {
		deck = shuffled(TIME_CARDS.filter((c) => mode === 'all' || c.field === mode));
		// 첫 카드는 앞뒤로 놓을 자리가 고르게 남는 가운데쯤에서 고른다
		const mid = sortedCards(deck).slice(Math.floor(deck.length * 0.3), Math.floor(deck.length * 0.7));
		const first = mid[Math.floor(Math.random() * mid.length)];
		deck = deck.filter((c) => c !== first);
		placed = [first];
		marks = {};
		score = 0;
		miss = 0;
		open = '';
		isNew = false;
		draw();
		phase = 'ask';
		track('timeline_start', { field: mode });
		await tick();
		handEl?.focus({ preventScroll: true });
		handEl?.closest('.board')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
	}

	async function place(slot: number) {
		if (phase !== 'ask' || !hand) return;
		ok = fits(placed, slot, hand);
		const at = ok ? slot : rightSlot(placed, hand);
		placed = [...placed.slice(0, at), hand, ...placed.slice(at)];
		marks[hand.id] = ok;
		if (ok) score++;
		else miss++;
		open = '';
		phase = 'shown';
		await tick();
		nextBtn?.focus({ preventScroll: true });
		document.getElementById('c-' + hand.id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' });
	}

	async function next() {
		if (miss >= LIVES || !deck.length) return finish();
		draw();
		phase = 'ask';
		await tick();
		handEl?.focus({ preventScroll: true });
	}

	function finish() {
		phase = 'end';
		hand = null;
		if (score > (best[mode] ?? 0)) {
			isNew = !!best[mode];
			best = { ...best, [mode]: score };
			try {
				localStorage.setItem(BEST_KEY, JSON.stringify(best));
			} catch {
				/* 저장이 막혀 있어도 놀이는 된다 */
			}
		}
		track('timeline_end', { field: mode, score });
		tick().then(() => handEl?.closest('.board')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }));
	}

	async function share() {
		const text = `연표 퀴즈(${modeName})에서 사건 ${score}개를 제자리에 놓았어요.\n조선 건국과 콜럼버스, 무엇이 먼저일까요?\nhttps://ddalkkak.app/timeline?utm_source=share&utm_medium=user`;
		track('timeline_share', { score });
		if (matchMedia('(pointer: coarse)').matches && navigator.share) {
			await navigator.share({ text }).catch(() => {});
			return;
		}
		try {
			await navigator.clipboard.writeText(text);
			toast = '결과를 복사했어요. 붙여 넣어 보내세요';
		} catch {
			toast = '복사하지 못했어요. 화면을 찍어 보내 주세요';
		}
		setTimeout(() => (toast = ''), 2600);
	}

	const slotLabel = (i: number) =>
		i === 0 ? `${placed[0].title}보다 앞에 놓기` : i === placed.length ? `${placed[i - 1].title}보다 뒤에 놓기` : `${placed[i - 1].title} 뒤, ${placed[i].title} 앞에 놓기`;

	// 본문의 연표 — 같은 카드 자료를 한국 · 바깥 두 줄로 나눈다
	const rows = (() => {
		const m = new Map<number, { year: number; korea: TimeCard[]; other: TimeCard[] }>();
		for (const c of sortedCards()) {
			const r = m.get(c.year) ?? { year: c.year, korea: [], other: [] };
			(c.field === 'korea' ? r.korea : r.other).push(c);
			m.set(c.year, r);
		}
		return [...m.values()];
	})();
	const surprises = SURPRISES.map((s) => ({ ...s, a: cardById(s.first), b: cardById(s.second) }));
	const life = TIME_CARDS.filter((c) => c.field === 'life');
	const life1900 = life.filter((c) => c.year > 1800 && c.year <= 1900).length;
	const lifeAfter = life.filter((c) => c.year > 1900).length;
</script>

<svelte:head>
	<title>연표 퀴즈 — 한국사·세계사 사건 {TIME_CARDS.length}개 순서 맞히기 | 딸깍</title>
	<meta
		name="description"
		content="조선 건국과 콜럼버스, 무엇이 먼저일까요? 사건 카드를 연표의 알맞은 자리에 끼우는 역사 순서 퀴즈예요. 한국사와 세계사를 나란히 놓은 연표 정리와 외우는 요령도 있어요. 가입 없이 바로."
	/>
	<link rel="canonical" href="https://ddalkkak.app/timeline" />
	<meta property="og:title" content="연표 퀴즈 — 무엇이 먼저일까 | 딸깍" />
	<meta property="og:description" content="사건 카드를 연표의 알맞은 자리에 끼워 보세요. 한국사 · 세계사 · 발명과 생활." />
	<meta property="og:url" content="https://ddalkkak.app/timeline" />
</svelte:head>

<header class="cover">
	<h1>연표 퀴즈, <b>무엇이 먼저일까</b></h1>
	<p class="lead">사건 카드를 받아 연표의 알맞은 자리에 끼워 넣어요. 틀릴 기회는 세 번이에요.</p>
</header>

<section class="board" aria-label="연표 퀴즈">
	{#if phase === 'idle'}
		<div class="setup play-card">
			<div class="demo" aria-hidden="true">
				<span class="d"><b>1392년</b>조선이 섬</span>
				<span class="d ask"><b>?</b>콜럼버스가 바다를 건넘</span>
				<span class="d"><b>1592년</b>한산도 대첩</span>
			</div>
			<div class="modes4" role="group" aria-label="무엇으로 할까요">
				<button class="press white sm" type="button" aria-pressed={mode === 'all'} onclick={() => (mode = 'all')}>섞어서</button>
				{#each TIME_FIELDS as f (f.key)}
					<button class="press white sm" type="button" aria-pressed={mode === f.key} onclick={() => (mode = f.key)}>{f.name}</button>
				{/each}
			</div>
			<button class="press block go" type="button" onclick={start}>{modeName} 시작 <span class="nudge-arrow" aria-hidden="true">→</span></button>
			<p class="best">{best[mode] ? `내 최고 기록 ${best[mode]}개` : '처음에는 멀찍이 떨어진 사건부터 나와요'}</p>
		</div>
	{:else}
		<div class="hand play-card" class:good={phase === 'shown' && ok} class:bad={phase === 'shown' && !ok} class:fin={phase === 'end'} bind:this={handEl} tabindex="-1">
			{#if phase === 'end'}
				<p class="k">{modeName} · {deck.length ? '기회를 다 썼어요' : '카드를 모두 놓았어요'}</p>
				<p class="big pop-ok">{score}<small>개를 제자리에</small></p>
				<p class="best">{isNew ? '새 최고 기록이에요!' : `내 최고 기록 ${best[mode] ?? 0}개`}</p>
				<button class="press block" type="button" onclick={start}>다시 하기 <span class="nudge-arrow" aria-hidden="true">→</span></button>
				<div class="two">
					<button class="press white sm" type="button" onclick={share}>친구에게 보내기</button>
					<button class="press white sm" type="button" onclick={() => (phase = 'idle')}>다른 갈래 고르기</button>
				</div>
				<p class="tip">아래 카드를 누르면 이야기를 다시 읽을 수 있어요.</p>
			{:else if hand}
				<div class="top">
					<span class="lives" role="img" aria-label="남은 기회 {LIVES - miss}번">{#each Array(LIVES) as _, i}<i class:off={i >= LIVES - miss}></i>{/each}</span>
					<span class="sc">맞힌 수 <b>{score}</b></span>
				</div>
				{#key hand.id}
					<div class="face rise-soft" aria-live="polite">
						{#if phase === 'shown'}
							<p class="yr" class:pop-ok={ok} class:shake={!ok}>
								{yearLabel(hand.year)}<span>{ok ? '맞아요!' : '아쉬워요, 제자리로 옮겼어요'}</span>
								{#if ok}<span class="burst" aria-hidden="true">{#each Array(8) as _, i}<i style="--i:{i}"></i>{/each}</span>{/if}
							</p>
						{/if}
						<p class="ti">{hand.title}</p>
						{#if phase === 'shown'}<p class="no">{hand.note}</p>{/if}
					</div>
				{/key}
				{#if phase === 'shown'}
					<button class="press block nx" type="button" bind:this={nextBtn} onclick={next}>{miss >= LIVES || !deck.length ? '결과 보기' : '다음 카드'} <span class="nudge-arrow" aria-hidden="true">→</span></button>
				{:else}
					<p class="how">언제쯤일까요? 아래에서 끼울 자리를 누르세요.</p>
				{/if}
			{/if}
		</div>

		<ol class="line" class:asking={phase === 'ask'}>
			{#each placed as c, i (c.id)}
				<li id="c-{c.id}" animate:flip={{ duration: dur }} in:fly={{ y: calm ? 0 : -24, duration: dur }}>
					{#if phase === 'ask'}
						<button class="slot tap" type="button" aria-label={slotLabel(i)} onclick={() => place(i)}><span>{i === 0 ? '이보다 앞' : '여기'}</span></button>
					{/if}
					<button class="card tap" type="button" class:good={marks[c.id] === true} class:bad={marks[c.id] === false} class:now={phase === 'shown' && c === hand} aria-expanded={open === c.id} onclick={() => (open = open === c.id ? '' : c.id)}>
						<b>{yearLabel(c.year)}</b><span>{c.title}</span>
						{#if open === c.id}<em>{c.note}</em>{/if}
					</button>
					{#if phase === 'ask' && i === placed.length - 1}
						<button class="slot last tap" type="button" aria-label={slotLabel(placed.length)} onclick={() => place(placed.length)}><span>이보다 뒤</span></button>
					{/if}
				</li>
			{/each}
		</ol>
	{/if}
</section>

<section class="article about">
	<h2>뜻밖의 앞뒤 여덟</h2>
	<p>한국사와 세계사는 따로 배워서, 둘을 나란히 놓으면 순서가 뜻밖일 때가 많아요. 카드 가운데 그런 짝 여덟을 골랐어요.</p>
	<ul class="sur">
		{#each surprises as s (s.first)}
			<li>
				<b>{yearLabel(s.a.year)} {s.a.title}</b>
				<b>{yearLabel(s.b.year)} {s.b.title}</b>
				<span class="gap">{yearsBetween(s.a.year, s.b.year)}년 차이</span>
				<p>{s.text}</p>
			</li>
		{/each}
	</ul>

	<h2>연표를 외우는 요령</h2>
	<p>
		연도를 하나씩 외우면 금방 섞여요. <b>기둥 몇 개를 먼저 세우고</b> 나머지를 그 앞이나 뒤에 붙이는 편이 오래가요.
		한국사라면 676년 삼국 통일, 918년 고려, 1392년 조선, 1897년 대한제국 넷이면 웬만한 사건의 자리가 정해져요.
	</p>
	<p>
		다음은 <b>끝자리가 같은 해</b>예요. 1392년에 조선이 서고, 꼭 100년 뒤 콜럼버스가 바다를 건너고, 다시 100년 뒤 임진왜란이
		일어났어요. 셋을 한 줄로 외우면 200년이 한꺼번에 잡혀요.
	</p>
	<p>
		마지막은 <b>같은 해에 일어난 일</b>이에요. 1776년에 미국이 독립을 선언하고 정조가 규장각을 세웠어요. 1896년에는 아테네에서
		첫 근대 올림픽이 열리고 『독립신문』이 나왔어요. 한쪽을 알면 다른 쪽은 거저예요.
	</p>
	<p>
		발명은 몰려 있는 때를 알면 쉬워요. 이 놀이의 발명과 생활 카드 {life.length}장 가운데 {life1900}장이 1800년대,
		{lifeAfter}장이 1900년 뒤예요. 전화 · 축음기 · 전구는 세 해 안에 나왔으니, 하나만 떠올려도 나머지 둘의 자리가 나와요.
	</p>
</section>

<section class="table" id="table">
	<h2 class="sh">한국사 · 세계사 연표 정리</h2>
	<p class="sub">카드 {TIME_CARDS.length}장을 해마다 나란히 놓았어요. 답이 다 보이니 놀이를 먼저 하고 펼치세요.</p>
	<Fold height={330} label="연표 모두 보기">
		<table>
			<thead><tr><th scope="col">해</th><th scope="col">한국</th><th scope="col">세계 · 발명</th></tr></thead>
			<tbody>
				{#each rows as r (r.year)}
					<tr>
						<th scope="row">{r.year < 0 ? `전 ${-r.year}` : r.year}</th>
						<td>{r.korea.map((c) => c.title).join(' · ')}</td>
						<td>{r.other.map((c) => c.title).join(' · ')}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</Fold>
	<p class="src">
		「전」은 기원전이에요. 전설로 전하거나 학자마다 다르게 보는 연도는 넣지 않았어요. 2026년 12월 31일에 카드마다 위키백과와
		한국민족문화대백과 등으로 다시 확인했어요.
	</p>
	<p class="more">
		문제로 더 풀고 싶다면 <a href="/trivia/korean-history">한국사 퀴즈</a>, <a href="/trivia/world-history">세계사 퀴즈</a>,
		<a href="/trivia/figures">인물 퀴즈</a>가 있어요.
	</p>
</section>

<OtherGames />

{#if toast}<div class="toast" role="status">{toast}</div>{/if}

<style>
	.cover {
		margin-bottom: 14px;
	}
	.board {
		scroll-margin-top: 68px;
	}
	.setup {
		display: grid;
		gap: 14px;
		padding: 18px 16px;
	}
	.demo {
		position: relative;
		display: grid;
		gap: 8px;
		padding-left: 22px;
	}
	.demo::before,
	.line::before {
		content: '';
		position: absolute;
		left: 7px;
		top: 14px;
		bottom: 14px;
		width: 3px;
		border-radius: 3px;
		background: var(--border-strong);
	}
	.d {
		position: relative;
		display: flex;
		align-items: baseline;
		gap: 10px;
		padding: 10px 14px;
		border-radius: var(--radius-md);
		background: var(--panel-2);
		font-size: 14px;
		font-weight: 600;
		color: var(--text);
		word-break: keep-all;
	}
	.d b {
		flex: none;
		min-width: 58px;
		color: var(--accent-text);
		font-variant-numeric: tabular-nums;
	}
	.d.ask {
		background: var(--gold-bg);
	}
	.d.ask b {
		color: var(--gold-text);
		font-size: 18px;
	}
	.modes4 {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 10px 8px;
	}
	@media (min-width: 560px) {
		.modes4 {
			grid-template-columns: repeat(4, 1fr);
		}
	}
	.two {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 8px;
	}
	.press.sm {
		padding: 10px 6px;
	}
	.press.block {
		box-sizing: border-box;
	}
	.best,
	.tip {
		margin: 0;
		text-align: center;
		font-size: 13px;
		word-break: keep-all;
		color: var(--muted);
	}

	/* 손에 든 카드 — 연표를 내려 봐도 늘 보이게 머리띠 아래에 붙는다 */
	.hand {
		position: sticky;
		top: calc(62px + env(safe-area-inset-top));
		z-index: 5;
		padding: 12px 16px 14px;
		outline: none;
		transition: background-color 0.2s ease;
	}
	.hand.fin {
		position: static;
		display: grid;
		gap: 12px;
		padding: 20px 16px;
	}
	.hand.good {
		background: var(--correct-bg);
	}
	.hand.bad {
		background: var(--wrong-bg);
	}
	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 13px;
		color: var(--muted);
	}
	.top b {
		color: var(--text);
		font-variant-numeric: tabular-nums;
	}
	.lives {
		display: flex;
		gap: 5px;
	}
	.lives i {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		background: var(--accent-2);
		transition: transform 0.25s ease, background-color 0.25s ease;
	}
	.lives i.off {
		background: var(--border-strong);
		transform: scale(0.7);
	}
	.face p {
		margin: 0;
		word-break: keep-all;
	}
	.ti {
		padding-top: 6px;
		font-size: 19px;
		font-weight: 800;
		line-height: 1.35;
		color: var(--ink-strong);
	}
	.yr {
		position: relative;
		padding-top: 6px;
		font-size: 24px;
		font-weight: 800;
		color: var(--accent-text);
		font-variant-numeric: tabular-nums;
	}
	.yr span:not(.burst) {
		margin-left: 8px;
		font-size: 14px;
	}
	.bad .yr {
		color: var(--wrong-ink);
	}
	.face .no {
		margin-top: 4px;
		font-size: 14.5px;
		line-height: 1.6;
		color: var(--text);
	}
	.nx {
		margin-top: 10px;
	}
	.how {
		margin: 6px 0 0;
		font-size: 13.5px;
		color: var(--muted);
	}
	.k {
		margin: 0;
		text-align: center;
		font-size: 14px;
		font-weight: 700;
		color: var(--muted);
	}
	.big {
		margin: 0;
		text-align: center;
		font-size: 52px;
		font-weight: 800;
		line-height: 1.1;
		color: var(--accent-text);
	}
	.big small {
		margin-left: 6px;
		font-size: 18px;
		color: var(--text);
	}

	.line {
		position: relative;
		list-style: none;
		margin: 14px 0 0;
		padding: 0 0 0 22px;
	}
	.line li {
		position: relative;
		scroll-margin: 300px 0 110px;
	}
	.line li + li {
		margin-top: 6px;
	}
	.card {
		position: relative;
		width: 100%;
		min-height: 48px;
		display: grid;
		grid-template-columns: 92px 1fr;
		align-items: center;
		gap: 2px 8px;
		padding: 10px 14px;
		border: 0;
		border-radius: var(--radius-md);
		background: var(--panel);
		box-shadow: var(--shadow-2);
		font: inherit;
		font-size: 14.5px;
		font-weight: 600;
		text-align: left;
		color: var(--text);
		word-break: keep-all;
		cursor: pointer;
	}
	.card b {
		color: var(--accent-text);
		font-variant-numeric: tabular-nums;
	}
	.card em {
		grid-column: 1 / -1;
		padding-top: 6px;
		font-style: normal;
		font-weight: 500;
		font-size: 14px;
		line-height: 1.6;
		color: var(--muted);
	}
	/* 연표 줄 위의 점 — 맞히면 초록, 틀리면 주황 */
	.card::before {
		content: '';
		position: absolute;
		left: -20px;
		top: 18px;
		width: 11px;
		height: 11px;
		border-radius: 50%;
		background: var(--panel);
		border: 3px solid var(--border-strong);
		box-sizing: border-box;
	}
	.card.good::before {
		border-color: var(--accent);
		background: var(--accent);
	}
	.card.bad::before {
		border-color: var(--accent-2);
		background: var(--accent-2);
	}
	.card.now {
		box-shadow: 0 0 0 2px var(--accent), var(--shadow-2);
	}
	.card.bad.now {
		box-shadow: 0 0 0 2px var(--accent-2), var(--shadow-2);
	}
	.slot {
		width: 100%;
		min-height: 44px;
		margin-bottom: 6px;
		border: 2px dashed var(--border-strong);
		border-radius: var(--radius-md);
		background: transparent;
		font: inherit;
		font-size: 13.5px;
		font-weight: 700;
		color: var(--muted);
		cursor: pointer;
	}
	.slot.last {
		margin: 6px 0 0;
	}
	.slot:hover,
	.slot:focus-visible {
		border-color: var(--accent);
		color: var(--accent-text);
		background: var(--correct-bg);
	}

	.about {
		margin-top: 32px;
		word-break: keep-all;
	}
	.article .sur {
		list-style: none;
		margin: 12px 0 0;
		padding: 0;
		display: grid;
		gap: 10px;
	}
	.article .sur > li {
		position: relative;
		margin: 0;
		padding: 14px 16px;
		border-radius: var(--radius-md);
		background: var(--panel-2);
	}
	.article .sur > li::before {
		content: none;
	}
	.sur b {
		display: block;
		font-size: 15px;
		line-height: 1.55;
	}
	.sur .gap {
		display: inline-block;
		margin: 6px 0 2px;
		padding: 2px 9px;
		border-radius: 7px;
		background: var(--gold-bg);
		color: var(--gold-text);
		font-size: 12.5px;
		font-weight: 700;
	}
	.sur p {
		margin: 4px 0 0;
	}

	.table {
		margin-top: 32px;
		scroll-margin-top: 72px;
		word-break: keep-all;
	}
	.sh {
		margin: 0 0 6px;
		font-size: 20px;
		font-weight: 800;
		color: var(--ink-strong);
	}
	.sub,
	.more {
		margin: 0 0 12px;
		font-size: 15px;
		line-height: 1.65;
		color: var(--muted);
	}
	.more a {
		color: var(--accent-text);
		font-weight: 700;
	}
	.src {
		margin: 12px 0;
		font-size: 13px;
		line-height: 1.65;
		color: var(--muted);
	}
	table {
		width: 100%;
		border-collapse: collapse;
		table-layout: fixed;
		background: var(--panel);
		border-radius: var(--radius-md);
		font-size: 13.5px;
		line-height: 1.5;
	}
	th,
	td {
		padding: 9px 8px;
		text-align: left;
		vertical-align: top;
		border-bottom: 1px solid var(--border);
		overflow-wrap: anywhere;
	}
	th:first-child {
		width: 62px;
		color: var(--accent-text);
		font-variant-numeric: tabular-nums;
	}
	thead th {
		color: var(--muted);
		font-size: 13px;
	}
	.toast {
		position: fixed;
		left: 50%;
		bottom: calc(92px + env(safe-area-inset-bottom));
		transform: translateX(-50%);
		z-index: 70;
		width: max-content;
		max-width: calc(100vw - 32px);
		padding: 12px 18px;
		border-radius: var(--radius-pill);
		background: var(--ink-strong);
		color: #fff;
		font-size: 14px;
		font-weight: 700;
	}
</style>
