<script lang="ts">
	import OtherGames from '$lib/components/OtherGames.svelte';
	import { onMount, tick } from 'svelte';
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import { playHistory } from '$lib/playHistory.svelte';
	import { track } from '$lib/analytics';
	import { kstDayNumber } from '$lib/game';
	import { CHOSUNG_CATEGORIES } from '$lib/data/chosung';
	import { CHOSUNG_WORDS, CHOSUNG_TOTAL, isRepeat, chosungOf, isCorrect, categoryBySlug, shownWord, shownCho } from '$lib/chosung';
	import PushPrompt from '$lib/components/PushPrompt.svelte';
	import DailyNext from '$lib/components/DailyNext.svelte';
	import { CHOSUNG_PAIRS, CHO_COUNT } from '$lib/chosungPairs';

	type Mode = { type: 'free'; cat: string };

	let screen = $state<'menu' | 'play'>('menu');
	let scrollFields = false;
	/** 푸는 화면은 기록 한 칸을 차지한다 — 휴대폰 뒤로가기가 홈으로 튕기지 않고 초성 메뉴로 온다(11/12 점검) */
	const ph = playHistory(() => {
		if (screen === 'menu') return;
		screen = 'menu';
		if (!scrollFields) return;
		scrollFields = false;
		tick().then(() => document.getElementById('fields')?.scrollIntoView({ block: 'start' }));
	});
	let mode = $state<Mode>({ type: 'free', cat: 'all' });

	let done = $state<number[]>([]);
	let solved = $state(0);
	let day = $state(0);

	let idx = $state(-1);
	let input = $state('');
	let tries = $state(0);
	let hintOpen = $state(false);
	let status = $state<'no' | 'won' | 'revealed'>('no');
	/** 분야 골라 풀기에서 맞힌 수. 세 번째 직후 한 번 내일 알림을 권한다(matchstick freeWins와 같다) */
	let freeWins = $state(0);
	/** 분야 골라 풀기에서 끝낸 수(맞힘 + 정답 보기). 다섯 번째에 한 번 오늘의 10문제를 권한다(11/16 — 정답 보기만 누르는 사람이 맞히는 사람의 두 배) */
	let freeDone = $state(0);
	/** 네이버 앱 등에서 「크롬으로 열고 알림 받기」로 넘어온 사람 — 메뉴 맨 위에서 바로 권한다(PushPrompt inAppBack) */
	let pushReturn = $state(false);
	let feedback = $state('');
	let shaking = $state(false);
	let inputEl = $state<HTMLInputElement | null>(null);

	let cur = $derived(idx >= 0 ? CHOSUNG_WORDS[idx] : null);
	let curCat = $derived(cur ? categoryBySlug(cur.category) : null);
	// 칸은 어절마다 묶는다 — 긴 속담이 한 낱말 가운데서 줄이 갈리지 않게(12/16)
	let tileWords = $derived(
		cur ? (status === 'no' ? shownCho(cur.word) : shownWord(cur.word).replace(',', '')).split(' ') : []
	);

	function load() {
		try {
			done = JSON.parse(localStorage.getItem('ddal.cho.done') || '[]');
			solved = Number(localStorage.getItem('ddal.cho.solved') || 0);
		} catch {
			/* 무시 */
		}
	}
	function persist() {
		if (!browser) return;
		try {
			localStorage.setItem('ddal.cho.done', JSON.stringify(done));
			localStorage.setItem('ddal.cho.solved', String(solved));
		} catch {
			/* 무시 */
		}
	}

	function pick(cat: string): number {
		const inCat = CHOSUNG_WORDS.map((w, i) => ({ w, i })).filter(({ w }) => cat === 'all' ? !isRepeat(w) : w.category === cat);
		let pool = inCat.filter(({ i }) => !done.includes(i));
		if (!pool.length) {
			// 그 분야를 다 풀었으면 그 분야만 다시 섞는다 — 다른 분야 기록은 남긴다
			done = done.filter((i) => !inCat.some((x) => x.i === i));
			pool = inCat;
		}
		return pool[Math.floor(Math.random() * pool.length)].i;
	}

	function start(m: Mode) {
		mode = m;
		screen = 'play';
		ph.enter();
		next();
		track('chosung_start', { cat: m.cat });
	}

	function next() {
		idx = pick(mode.cat);
		input = '';
		tries = 0;
		hintOpen = false;
		status = 'no';
		feedback = '';
		setTimeout(() => inputEl?.focus(), 0);
	}

	function submit(e: SubmitEvent) {
		e.preventDefault();
		if (!cur || status !== 'no' || !input.trim()) return;
		if (isCorrect(cur, input)) {
			status = 'won';
			solved++;
			freeWins++;
			freeDone++;
			if (!done.includes(idx)) done = [...done, idx];
			persist();
			const same = input.replace(/\s+/g, '') === cur.word;
			feedback = same
				? tries === 0
					? '딸깍! 한 번에 맞혔어요'
					: `딸깍! ${tries + 1}번 만에 맞혔어요`
				: `딸깍! 정답이에요 — 준비한 답은 「${shownWord(cur.word)}」`;
			track('chosung_solve', { tries: tries + 1, hint: hintOpen });
		} else {
			tries++;
			const mine = chosungOf(input.replace(/\s+/g, ''));
			const same = mine === chosungOf(cur.word);
			feedback = same ? '초성은 맞아요! 그런데 준비한 답은 아니에요' : `초성이 달라요 — 넣은 낱말은 ${mine}`;
			track('chosung_miss', { same: same ? 1 : 0, category: cur.category });
			shaking = true;
			setTimeout(() => (shaking = false), 420);
		}
	}

	function openHint() {
		hintOpen = true;
		track('chosung_hint');
		inputEl?.focus();
	}

	function reveal() {
		if (!cur || status !== 'no') return;
		status = 'revealed';
		freeDone++;
		if (!done.includes(idx)) done = [...done, idx];
		persist();
		feedback = `정답: ${shownWord(cur.word)}`;
		track('chosung_reveal');
	}

	function toMenu() {
		ph.leave();
	}
	/** 「분야 선택으로」가 메뉴 맨 위로 가서 단계 · 띄우기 · 단어 찾기를 지나 내려가야 분야가 보였다(11/11 점검) */
	function toFields() {
		scrollFields = true;
		ph.leave();
	}

	onMount(() => {
		load();
		day = kstDayNumber(Date.now());
		// 분야 페이지의 「이 분야 풀기」가 ?c=<분야>로 들어온다
		pushReturn = page.url.searchParams.get('push') === '1';
		const c = page.url.searchParams.get('c');
		if (c && categoryBySlug(c)) start({ type: 'free', cat: c });
	});

	const total = CHOSUNG_TOTAL;

</script>

<svelte:head>
	<title>초성 퀴즈 {total}문제 — 동물·음식·나라·사자성어 초성 게임 | 딸깍</title>
	<meta
		name="description"
		content="초성 퀴즈 {total}문제를 바로 풉니다. 동물·음식·과일·채소·나라·사자성어 초성을 보고 낱말을 맞히세요. 막히면 뜻 힌트가 한 줄 열립니다."
	/>
	<link rel="canonical" href="https://ddalkkak.app/chosung" />
	<meta property="og:title" content="초성 퀴즈 {total}문제 — 동물·음식·나라·사자성어 초성 게임 | 딸깍" />
	<meta property="og:description" content="초성만 보고 낱말을 맞히세요. 분야를 고르면 바로 시작." />
	<meta property="og:url" content="https://ddalkkak.app/chosung" />
</svelte:head>

<div class="croot">
	{#if screen === 'menu'}
		<div class="menu">
			<header class="cover">
								<h1><span class="kicker">초성 퀴즈</span>초성만 보고<br /><b>낱말을 맞히세요</b></h1>
				<p class="lead">
					ㄱㅇㅇ는 무엇일까요? 분야를 고르면 초성이 나옵니다. 막히면 뜻 힌트가 한 줄 열려요. 준비된
					문제 {total}개.
				</p>
				<div class="facts">
					<div class="fact"><b>{solved}</b><span>맞힌 낱말</span></div>
					<div class="fact"><b>{CHOSUNG_CATEGORIES.length}</b><span>분야</span></div>
				</div>
			</header>

			{#if pushReturn}
				<PushPrompt dayNum={day} slot="chosung_return" />
			{/if}

			<!-- 10/20 딸깍 5단계: 쉬운 낱말부터 판을 깨며 올라가는 길 -->
			<section class="sec rise" style="--i:1">
				<h2 class="mh">단계 도전</h2>
				<p class="mp">새싹부터 어려움까지, 한 판에 5낱말, 3개 이상 맞히면 다음 판이 열려요.</p>
				<a class="stagego tap" href="/chosung/stages">단계 지도 보기 <span class="arr nudge-arrow once" aria-hidden="true">→</span></a>
			</section>

			<!-- 10/26 초성 퀴즈 띄우기: 수업 · 모임에서 TV에 크게 띄워 다 같이 맞히는 진행 화면 -->
			<section class="sec rise" style="--i:2">
				<h2 class="mh">화면에 띄우기</h2>
				<p class="mp">수업이나 모임에서 TV · 프로젝터에 크게 띄워 다 같이 맞혀요. 힌트와 정답은 진행자가 눌러 넘겨요.</p>
				<a class="stagego tap" href="/chosung/show" onclick={() => track('chosung_show_in_hub')}>띄우기 화면 열기 <span class="arr" aria-hidden="true">→</span></a>
			</section>

			<!-- 11/5 초성으로 단어 찾기: 초성을 넣으면 사전에서 맞는 말을 찾는 도구 -->
			<section class="sec rise" style="--i:3">
				<h2 class="mh">초성으로 단어 찾기</h2>
				<p class="mp">초성을 넣으면 그 초성으로 된 낱말을 사전에서 찾아 줘요. 동물 · 과일과 채소 · 나라만 골라 볼 수도 있어요.</p>
				<a class="stagego tap" href="/chosung/find" onclick={() => track('chosung_find_in_hub')}>단어 찾기 열기 <span class="arr" aria-hidden="true">→</span></a>
			</section>

			<section class="sec rise" style="--i:4" id="fields">
				<h2 class="mh">분야 골라 풀기</h2>
				<p class="mp">시간 제한 없이 계속 나옵니다. 푼 낱말은 한 바퀴 돌 때까지 다시 안 나와요.</p>
				<div class="cats">
					<button class="cat all tap" onclick={() => start({ type: 'free', cat: 'all' })}>
						<b>전체</b><span>{total}</span>
					</button>
					{#each CHOSUNG_CATEGORIES as c (c.slug)}
						<button class="cat tap" onclick={() => start({ type: 'free', cat: c.slug })}>
							<b>{c.name}</b><span>{c.words.length}</span>
						</button>
					{/each}
				</div>
			</section>

			<!-- 12/30 문제 모음: 초성은 같고 분야만 다른 낱말 — 이 쪽에는 초성 분야가 모두 있어 여기서만 묶을 수 있다 -->
			<section class="sec pairs rise" style="--i:5">
				<h2 class="mh">같은 초성, 다른 분야 — 초성 퀴즈 {CHOSUNG_PAIRS.length}묶음</h2>
				<p class="mp">초성은 똑같은데 분야를 바꾸면 답이 달라져요. 힌트를 보고 떠올린 다음 눌러서 확인해 보세요.</p>
				<ol>
					{#each CHOSUNG_PAIRS as p (p.cho)}
						<li>
							<h3 aria-label={p.cho}>{#each [...p.cho] as ch, i (i)}<span aria-hidden="true">{ch}</span>{/each}</h3>
							{#each p.words as w (w.word)}
								<details ontoggle={(e) => e.currentTarget.open && track('chopair_open', { cho: p.cho, field: w.field })}>
									<summary><b>{w.field}</b><span>{w.hint}</span><i aria-hidden="true"></i></summary>
									<p class="pw" aria-label={w.word}>{#each [...w.word] as ch, i (i)}<span aria-hidden="true" style="--d:{i}">{ch}</span>{/each}</p>
								</details>
							{/each}
						</li>
					{/each}
				</ol>
				<p class="mp long">
					딸깍 초성 퀴즈에 나오는 초성은 모두 {CHO_COUNT.all}가지예요. 그중 {CHO_COUNT.shared}가지는 분야 둘 이상에 걸쳐 있고,
					{CHO_COUNT.two}가지가 두 글자예요. 두 글자 초성을 받으면 글자를 맞춰 보기 전에 분야부터 물어보는 편이 빨라요.
				</p>
			</section>

			<!-- 검색으로 들어온 사람에게 이 놀이가 뭔지 설명한다. 놀이 흐름을 막지 않도록 아래에 둔다 -->
			<section class="sec about article rise" style="--i:6">
				<h2 class="mh">초성 퀴즈란</h2>
				<p class="mp long">
					낱말의 각 글자에서 첫 자음만 남긴 것을 보고 원래 낱말을 맞히는 놀이입니다. 「떡볶이」는
					ㄸㅂㅇ, 「코끼리」는 ㅋㄲㄹ가 됩니다. 분야를 알면 후보가 확 줄어서, 초성 서너 개로도 낱말이
					떠오릅니다.
				</p>
				<p class="mp long">
					오히려 두 글자가 어렵습니다. ㅅㅈ, ㄱㄹ처럼 짧으면 떠오르는 후보가 너무 많아서 머릿속이 비어
					버리거든요. 한 분야에서 초성이 같은 낱말(ㄱㄹ = 고래·기린)은 둘 다 정답으로 받습니다.
				</p>
				<p class="mp long">
					막혔을 때 어디부터 붙잡을지는 <a class="inl" href="/read/chosung-tips">초성 퀴즈 잘 푸는 법</a>에 정리해
					두었습니다.
				</p>
				<h3 class="kh">분야별로 모아 보기</h3>
				<div class="links">
					{#each CHOSUNG_CATEGORIES as c (c.slug)}
						<a class="link tap" href="/chosung/{c.slug}">{c.title}</a>
					{/each}
				</div>
			</section>
			<OtherGames current="cho" />
		</div>
	{:else if cur}
		<div class="topbar">
			<span class="run">
				초성 퀴즈 · {curCat?.name}
			</span>
			<span class="cnt">{cur.word.length}글자</span>
		</div>

		{#key idx}
		<div class="card q-enter">
			<!-- 맞히거나 정답을 보면 칸이 낱말로 바뀐다 — 끝나도 초성만 남아 있었다(11/12 점검) -->
			<div class="tiles" class:shaking class:won={status === 'won'} class:small={cur.word.length >= 8}>
				{#if status === 'won'}<span class="burst" aria-hidden="true">{#each Array(8) as _, i (i)}<i style="--i:{i}"></i>{/each}</span>{/if}
				{#each tileWords as w, j (j)}<span class="word">{#each [...w] as ch, i (i)}<span class="tile" class:open={status !== 'no'} class:pop-ok={status === 'won'}>{ch}</span>{/each}</span>{/each}
			</div>

			{#if hintOpen || status !== 'no'}
				<p class="hint"><span>힌트</span>{cur.hint}</p>
			{/if}

			{#if status === 'no'}
				<form class="ans" onsubmit={submit}>
					<input
						bind:this={inputEl}
						bind:value={input}
						type="text"
						inputmode="text"
						autocomplete="off"
						autocapitalize="off"
						spellcheck="false"
						placeholder={cur.category === 'proverb' ? '속담 입력' : `${curCat?.name} 이름 입력`}
						aria-label="정답 입력"
					/>
					<button class="btn press" type="submit">확인</button>
				</form>
			{/if}

			{#if feedback}
				<div class="feedback" class:ok={status === 'won'} class:pop-ok={status === 'won'} role="alert" aria-live="assertive">{feedback}</div>
			{/if}

			{#if status === 'no'}
				<div class="controls">
					{#if !hintOpen}<button class="btn ghost tap" onclick={openHint}>힌트 보기</button>{/if}
					<button class="btn ghost tap" onclick={reveal}>정답 보기</button>
					<button class="btn ghost tap" onclick={toMenu}>나가기</button>
				</div>
			{:else}
				{#if freeWins === 3 && status === 'won' && freeDone !== 5}
					<PushPrompt dayNum={day} slot="chosung_free" inAppBack="/chosung?push=1" />
				{/if}
				<!-- 초성 분야로 검색해 들어온 세션은 2%만 오늘의 10문제를 시작했다(10/1~10/13) — 다섯 문제째에 한 번.
				     11/16부터 맞힘만이 아니라 정답 보기로 넘긴 것도 센다(착지 11/2~11/15: 정답 보기 60명 · 맞힘 31명) -->
				{#if freeDone === 5}
					<DailyNext pitch="초성처럼 떠올려 맞히는 상식 2문제가 오늘의 10문제에 있어요" />
				{/if}
				<button class="btn wide press block" onclick={next}>다음 문제 <span class="nudge-arrow once" aria-hidden="true">→</span></button>
				<button class="btn ghost wide tap" onclick={toFields}>분야 선택으로</button>
			{/if}
		</div>
		{/key}
	{/if}
</div>

<style>
	/* 이 화면의 구역은 카드(v1부터). 사이는 .menu의 gap이 띄우므로 공통 .sec 여백(v2.css)은 0 */
	.menu > .sec {
		margin-top: 0;
		background: var(--panel);
		border: 0;
		box-shadow: var(--shadow-2);
		border-radius: var(--radius-lg);
		padding: 18px 16px;
	}
	.menu > .sec.article {
		padding: 22px 18px 24px;
	}
	/* 다른 놀이 칸은 다른 화면과 같은 28px — gap 14px가 더해지지 않게 */
	.menu > :global(.other) {
		margin-top: 14px;
	}
	.menu {
		display: flex;
		flex-direction: column;
		gap: 14px;
	}

	.tiles {
		position: relative;
		display: flex;
		justify-content: center;
		flex-wrap: wrap;
		gap: 8px 20px;
		margin: 8px 0 16px;
	}
	.word {
		display: inline-flex;
		flex-wrap: wrap;
		justify-content: center;
		max-width: 100%;
		gap: 8px;
	}
	.tile {
		width: 54px;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--panel-2);
		border: 2px solid var(--border-strong);
		border-radius: var(--radius-sm);
		box-shadow: 0 3px 0 var(--border-strong);
		font-size: 30px;
		font-weight: 800;
		color: var(--text);
	}
	/* 8글자 이상(속담) — 칸을 줄여 한 어절이 360px 안에 든다 */
	.small {
		column-gap: 14px;
	}
	.small .word {
		gap: 5px;
	}
	.small .tile {
		width: 38px;
		height: 44px;
		font-size: 21px;
		border-radius: 10px;
	}
	.tile.open {
		border-color: var(--accent);
		box-shadow: 0 3px 0 var(--accent);
	}
	.won .tile {
		background: var(--green-tint);
	}
	.shaking {
		animation: shake 0.4s;
	}
	@keyframes shake {
		20%,
		60% {
			transform: translateX(-6px);
		}
		40%,
		80% {
			transform: translateX(6px);
		}
	}

	.mh {
		margin: 0 0 4px;
		font-size: 17px;
		font-weight: 800;
		word-break: keep-all;
	}
	.mp {
		margin: 0 0 12px;
		font-size: 13px;
		line-height: 1.7;
		color: var(--muted);
		word-break: keep-all;
	}
	.mp.long {
		font-size: 14px;
		line-height: 1.85;
	}
	.kh {
		margin: 18px 0 8px;
		font-size: 14.5px;
		font-weight: 800;
	}
	.cats {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 8px;
	}
	.cat {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 6px;
		min-height: 48px;
		padding: 10px 14px;
		background: var(--panel);
		border: 2px solid var(--border-strong);
		border-radius: var(--radius-md);
		box-shadow: 0 3px 0 var(--border-strong);
		font-family: inherit;
		color: var(--text);
		cursor: pointer;
		text-align: left;
	}
	.cat b {
		font-size: 15px;
		font-weight: 800;
		word-break: keep-all;
	}
	.cat span {
		font-size: 12.5px;
		color: var(--muted-2);
		font-variant-numeric: tabular-nums;
	}
	.cat.all {
		grid-column: 1 / -1;
		border-color: var(--accent);
		background: var(--green-tint);
		box-shadow: 0 3px 0 var(--accent);
	}
	.inl {
		color: var(--accent-text);
		font-weight: 700;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.link {
		font-size: 13px;
		font-weight: 700;
		color: var(--text);
		background: var(--panel);
		border: 2px solid var(--border-strong);
		border-radius: var(--radius-pill);
		padding: 7px 11px;
		text-decoration: none;
	}
	.link:hover {
		background: var(--panel-2);
	}

	.stagego {
		display: block;
		margin-top: 12px;
		padding: 13px;
		border-radius: var(--radius-md);
		border: 2px solid var(--accent);
		background: var(--green-tint);
		box-shadow: 0 3px 0 var(--accent);
		color: var(--accent-text);
		font-size: 15px;
		font-weight: 800;
		text-align: center;
		text-decoration: none;
	}

	/* ── 풀이 화면 ── */
	.topbar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 10px;
		min-height: 36px;
	}
	.run {
		font-size: 17px;
		font-weight: 800;
		color: var(--accent-text);
	}
	.cnt {
		font-size: 13px;
		font-weight: 700;
		color: var(--muted-2);
	}
	.card {
		background: var(--panel);
		border: 0;
		box-shadow: var(--shadow-2);
		border-radius: var(--radius-xl);
		padding: 20px 16px;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.hint {
		margin: 0;
		padding: 10px 13px;
		background: var(--panel-2);
		border-radius: var(--radius-sm);
		box-shadow: inset 3px 0 0 var(--accent);
		font-size: 14px;
		line-height: 1.7;
		word-break: keep-all;
	}
	.hint span {
		margin-right: 8px;
		font-size: 12px;
		font-weight: 800;
		color: var(--accent-text);
	}
	.ans {
		display: flex;
		gap: 8px;
	}
	.ans input {
		flex: 1;
		min-width: 0;
		min-height: 50px;
		padding: 0 14px;
		border: 2px solid var(--border-strong);
		border-radius: 12px;
		background: var(--panel);
		color: var(--text);
		font-size: 18px;
		font-weight: 700;
		font-family: inherit;
	}
	.ans input:focus {
		outline: none;
		border-color: var(--accent);
		box-shadow: 0 0 0 4px var(--green-tint);
	}
	.feedback {
		text-align: center;
		font-size: 15px;
		font-weight: 800;
		color: var(--danger);
		word-break: keep-all;
	}
	.feedback.ok {
		color: var(--accent-text);
	}
	.controls {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 8px;
	}
	.btn {
		min-height: 50px;
		font-size: 16px;
		font-weight: 800;
		font-family: inherit;
		cursor: pointer;
		white-space: nowrap;
	}
	.btn.ghost {
		padding: 0 8px;
		background: var(--panel);
		color: var(--text);
		border: 2px solid var(--border-strong);
		border-radius: var(--radius-md);
		font-size: 15px;
		font-weight: 700;
	}
	.btn.wide {
		width: 100%;
	}

	.pairs ol {
		list-style: none;
		margin: 0 0 16px;
		padding: 0;
	}
	.pairs li {
		border-top: 1px solid var(--border);
		padding: 16px 0 10px;
	}
	.pairs h3 {
		display: flex;
		gap: 6px;
		margin: 0 0 8px;
	}
	.pairs h3 span,
	.pw span {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 40px;
		height: 44px;
		background: var(--panel-2);
		border: 2px solid var(--border-strong);
		border-radius: 10px;
		box-shadow: 0 3px 0 var(--border-strong);
		font-size: 21px;
		font-weight: 800;
	}
	.pairs summary {
		display: grid;
		grid-template-columns: 5.2em 1fr 20px;
		align-items: center;
		gap: 8px;
		min-height: 48px;
		padding: 6px 0;
		font-size: 14px;
		line-height: 1.55;
		cursor: pointer;
		list-style: none;
		word-break: keep-all;
	}
	.pairs summary::-webkit-details-marker {
		display: none;
	}
	.pairs summary b {
		color: var(--accent-text);
		font-weight: 800;
	}
	.pairs summary i {
		width: 9px;
		height: 9px;
		margin: 0 auto;
		border-right: 2px solid var(--muted-2);
		border-bottom: 2px solid var(--muted-2);
		transform: rotate(45deg);
		transition: transform 0.2s;
	}
	.pairs details[open] summary i {
		transform: rotate(-135deg);
	}
	.pw {
		display: flex;
		gap: 6px;
		margin: 0;
		padding: 2px 0 12px calc(5.2em * 14 / 16 + 8px);
	}
	.pw span {
		background: var(--green-tint);
		border-color: var(--accent);
		box-shadow: 0 3px 0 var(--accent);
		animation: pflip 0.32s calc(var(--d) * 70ms) both cubic-bezier(0.2, 0.8, 0.3, 1);
	}
	@keyframes pflip {
		from {
			opacity: 0;
			transform: rotateX(80deg);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.pw span {
			animation: none;
		}
	}
</style>
