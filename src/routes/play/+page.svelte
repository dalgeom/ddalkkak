<script lang="ts">
	import { playChip } from '$lib/chipField';
	import OtherGames from '$lib/components/OtherGames.svelte';
	import { onMount, tick, untrack } from 'svelte';
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import type { Problem } from '$lib/problems';
	import { isCorrectText, answerPlaceholder, pickOptions, isCloseAnswer, hintUnlocked, displayChoices, recordSolve } from '$lib/game';
	import { wrongNote } from '$lib/wrongNotes';
	import PickChips from '$lib/components/PickChips.svelte';
	import { track } from '$lib/analytics';
	import { parseEq, cloneBoard, isSolved, altShapeNote, missNote, bit, type Board } from '$lib/matchstick';
	import MatchstickBoard, { type PickLoc } from '$lib/components/MatchstickBoard.svelte';
	import SevenSeg from '$lib/components/SevenSeg.svelte';
	import ColorBlocks from '$lib/components/ColorBlocks.svelte';
	import Glyph from '$lib/components/Glyph.svelte';
	import Figure from '$lib/components/Figure.svelte';
	import ExampleList from '$lib/components/ExampleList.svelte';
	import CubeNetFigure from '$lib/components/CubeNetFigure.svelte';
	import CubeDie from '$lib/components/CubeDie.svelte';
	import CubeFold from '$lib/components/CubeFold.svelte';
	import { problemAt as cubeAt, FACES as CUBE_FACES, type CubeNetProblem } from '$lib/cubenet';
	import { CUBE_TOTAL, kstDayNumber } from '$lib/game';
	import SendProblem from '$lib/components/SendProblem.svelte';
	import PushPrompt from '$lib/components/PushPrompt.svelte';
	import { TRIVIA_FIELDS, fieldName } from '$lib/triviaFields';
	import Icon from '$lib/components/Icon.svelte';

	/* 12/18 놀이 문법 — 정답 · 오답 손맛(진동 · 흔들림). 판정 로직은 그대로, 결과(feedback)만 본다 */
	const buzz = (p: number | number[]) => {
		if ('vibrate' in navigator && navigator.userActivation?.hasBeenActive && !matchMedia('(prefers-reduced-motion: reduce)').matches) navigator.vibrate(p);
	};
	function jiggle(el: Element | null | undefined) {
		if (!el) return;
		el.classList.remove('shake');
		void (el as HTMLElement).offsetWidth;
		el.classList.add('shake');
		el.addEventListener('animationend', () => el.classList.remove('shake'), { once: true });
	}
	let cardEl = $state<HTMLElement>();
	$effect(() => {
		const f = feedback;
		if (!f || !cardEl) return;
		if (f.ok) {
			buzz(12);
			return;
		}
		// 모르겠어요(포기)는 흔들지 않는다 — 두 번째 오답으로 끝난 판정만 흔든다
		if (f.msg === '정답을 확인했어요' && untrack(() => picked === null || wrongAttempts < 2)) return;
		buzz([30, 40, 30]);
		const card = cardEl;
		tick().then(() =>
			jiggle(card.querySelector('.choice.bad, .cubeopt.bad') ?? card.querySelector('input[type="text"]') ?? card.querySelector('.q'))
		);
	});

	/**
	 * '전체'는 문제 수에 비례해 뽑고 있었다. 그러면 은행이 큰 유형이 화면을 다 차지한다 —
	 * 실측하니 성냥개비 43% · 전개도 33%인데 간판인 발견형은 10%였다.
	 * 오늘의 딸깍과 같은 비율(발견 3 : 상식 2 : 성냥 2 : 전개도 2)로 돌아가며 뽑는다.
	 */
	const MIX: Exclude<Filter, 'all'>[] = [
		'puzzle', 'trivia', 'match', 'cube',
		'puzzle', 'trivia', 'match', 'cube',
		'puzzle'
	];

	let { data }: { data: { counts: { discover: number; trivia: number; match: number } } } = $props();

	type Filter = 'all' | 'puzzle' | 'trivia' | 'match' | 'cube';
	const FILTERS: { key: Filter; label: string }[] = [
		{ key: 'all', label: '전체' },
		{ key: 'puzzle', label: '발견형' },
		{ key: 'trivia', label: '상식' },
		{ key: 'match', label: '성냥개비' },
		{ key: 'cube', label: '전개도' }
	];

	let filter = $state<Filter>('all');
	/** 상식 분야 슬러그(null = 모든 분야). 11/11: 분야만 골라 풀 길이 없었다 */
	let field = $state<string | null>(null);
	let fieldLabel = $derived(fieldName(field));
	let fieldCount = $derived(fieldLabel && bank ? bank.trivia.filter((t) => t.category === fieldLabel).length : 0);
	let fieldsEl = $state<HTMLElement>();
	// 고른 분야 칩이 줄 끝(국기 · 수도)이면 화면 밖에 숨는다 — 가로로만 당겨 보이게 한다
	$effect(() => {
		if (!field || !fieldsEl) return;
		const b = fieldsEl.querySelector<HTMLElement>('.fchip.active');
		if (b) fieldsEl.scrollLeft = b.offsetLeft - fieldsEl.offsetLeft - (fieldsEl.clientWidth - b.offsetWidth) / 2;
	});
	let combo = $state(0);
	let loading = $state(true);
	let loadFailed = $state(false);

	/** 연습에 올라가는 한 문제. 성냥개비는 Problem이 아니라 등식 한 쌍이다. */
	type Item = { problem?: Problem; eq?: { displayed: string; solution: string }; cube?: CubeNetProblem };
	let current = $state<Item | null>(null);
	let shown = $derived(current?.problem ? displayChoices(current.problem) : undefined);

	// 문제은행(로드 후 보관)
	let bank = $state<{
		puzzle: Problem[];
		trivia: Problem[];
		match: { displayed: string; solution: string }[];
	} | null>(null);

	// 이미 낸 문제를 다시 안 내기 위한 유형별 셔플백
	type Kind = Exclude<Filter, 'all'>;
	let bags: Record<Kind, number[]> = { puzzle: [], trivia: [], match: [], cube: [] };
	// '전체'에서 유형을 돌아가며 뽑기 위한 순서표(한 바퀴 돌 때마다 섞는다)
	let mixQueue: Kind[] = [];

	// 한 문제 상태
	let hintsUsed = $state(0);
	let wrongAttempts = $state(0);
	let startedAt = $state(0);
	let elapsedMs = $state(0);
	let judged = $state(false);
	let answerValue = $state('');
	let inputEl = $state<HTMLInputElement | null>(null);
	let feedback = $state<{ msg: string; ok: boolean } | null>(null);
	let picked = $state<number | null>(null);
	// 판정 줄이 화면 밖이면 끌어온다 — 메인 10문제와 같은 이유(11/11)
	let feedbackEl = $state<HTMLDivElement | null>(null);
	$effect(() => {
		if (!feedback || !feedbackEl) return;
		const r = feedbackEl.getBoundingClientRect();
		if (r.top < 0 || r.bottom > window.innerHeight - 80) feedbackEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
	});

	// 성냥개비
	let mOrig = $state<Board | null>(null);
	let mCur = $state<Board | null>(null);
	let mPicked = $state<PickLoc | null>(null);
	let mMisses = $state(0);
	let mAnimFrom = $state<Board | null>(null); // 정답 공개 시 원래 배치 → 성냥이 날아가는 연출
	let mRevertTimer: ReturnType<typeof setTimeout>;

	let shownHints = $derived(shown?.hints ? shown.hints.slice(0, hintsUsed) : []);
	/** 다음 힌트까지 남은 초 — 잠긴 이유를 숫자로 보여준다 */
	let hintWaitSec = $derived.by(() => {
		const need = hintsUsed <= 1 ? 10000 : 25000;
		return Math.max(1, Math.ceil((need - elapsedMs) / 1000));
	});
	let poolSize = $derived(
		filter === 'puzzle'
			? data.counts.discover
			: filter === 'trivia'
				? fieldLabel
					? fieldCount
					: data.counts.trivia
				: filter === 'match'
					? data.counts.match
					: filter === 'cube'
						? CUBE_TOTAL
						: data.counts.discover + data.counts.trivia + data.counts.match + CUBE_TOTAL
	);

	async function loadBank() {
		const [p, t, m] = await Promise.all([
			import('$lib/problems'),
			import('$lib/trivia'),
			import('$lib/data/matchstick-problems.json')
		]);
		bank = {
			puzzle: p.PROBLEMS,
			trivia: t.TRIVIA,
			match: (m.default ?? m) as { displayed: string; solution: string }[]
		};
	}

	/** 현재 필터의 전체 후보 수 */
	function kindLen(k: Kind): number {
		if (!bank) return 0;
		if (k === 'trivia' && fieldLabel) return fieldIdx().length;
		if (k === 'puzzle') return bank.puzzle.length;
		if (k === 'trivia') return bank.trivia.length;
		if (k === 'match') return bank.match.length;
		return CUBE_TOTAL;
	}

	function itemOf(k: Kind, i: number): Item {
		if (!bank) return {};
		if (k === 'puzzle') return { problem: bank.puzzle[i] };
		if (k === 'trivia') return { problem: bank.trivia[fieldLabel ? fieldIdx()[i] : i] };
		if (k === 'match') return { eq: bank.match[i] };
		return { cube: cubeAt(i) };
	}

	/** 고른 분야 문제의 은행 번호 */
	function fieldIdx(): number[] {
		if (!bank) return [];
		return bank.trivia.flatMap((t, i) => (t.category === fieldLabel ? [i] : []));
	}

	function shuffle<T>(a: T[]): T[] {
		for (let i = a.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[a[i], a[j]] = [a[j], a[i]];
		}
		return a;
	}

	function refillBag(k?: Kind) {
		const kinds: Kind[] = k ? [k] : ['puzzle', 'trivia', 'match', 'cube'];
		for (const kind of kinds) bags[kind] = shuffle(Array.from({ length: kindLen(kind) }, (_, i) => i));
		mixQueue = [];
	}

	function nextProblem() {
		let k: Kind;
		if (filter === 'all') {
			if (!mixQueue.length) mixQueue = shuffle(MIX.slice());
			k = mixQueue.shift()!;
		} else {
			k = filter;
		}
		if (!bags[k].length) bags[k] = shuffle(Array.from({ length: kindLen(k) }, (_, i) => i));
		const i = bags[k].shift()!;
		current = itemOf(k, i);
		resetProblem();
	}

	function resetProblem() {
		hintsUsed = 0;
		wrongAttempts = 0;
		startedAt = Date.now();
		elapsedMs = 0;
		judged = false;
		answerValue = '';
		feedback = null;
		picked = null;
		clearTimeout(mRevertTimer);
		mMisses = 0;
		mPicked = null;
		mAnimFrom = null;
		cubeFold = 0;
		cubeRotX = -22;
		cubeRotY = -38;
		if (current?.eq) {
			mOrig = parseEq(current.eq.displayed);
			mCur = cloneBoard(mOrig);
		} else {
			mOrig = null;
			mCur = null;
		}
		if (browser && current?.problem && current.problem.type !== 'choice' && window.matchMedia?.('(hover: hover)').matches) {
			tick().then(() => inputEl?.focus());
		}
	}

	function pickFilter(f: Filter) {
		if (filter === f && !field) return;
		filter = f;
		field = null;
		combo = 0;
		refillBag();
		nextProblem();
		// 분야로 들어온 주소(?field=flag)가 남으면 새로고침 때 그 분야로 되돌아간다
		const u = new URL(location.href);
		if (u.searchParams.has('field')) {
			u.searchParams.delete('field');
			u.searchParams.set('filter', f);
			history.replaceState(history.state, '', u);
		}
	}

	function pickField(slug: string | null) {
		if (field === slug) return;
		field = slug;
		combo = 0;
		refillBag('trivia');
		nextProblem();
		const u = new URL(location.href);
		if (slug) u.searchParams.set('field', slug);
		else u.searchParams.delete('field');
		u.searchParams.set('filter', 'trivia');
		history.replaceState(history.state, '', u);
		track('practice_field', { field: slug ?? 'all' });
	}

	/* ── 판정 ── */

	/**
	 * 이 자리에서 판정한 문제 수. 세 번째 판정 직후 한 번 내일 알림을 권한다.
	 * 10/07: 알림 권유가 데일리·오늘의 성냥·오늘의 초성(11/17 없앰)을 끝낸 사람에게만 떠서, 21일 동안
	 * 무한 연습을 한 55명은 한 번도 못 봤다(완주는 19명). 세 문제쯤 풀어 본 사람이면 재미를 본 뒤다.
	 */
	let settledCount = $state(0);

	function settle(ok: boolean, msg: string) {
		if (judged) return;
		judged = true;
		settledCount += 1;
		feedback = { msg, ok };
		combo = ok ? combo + 1 : 0;
		recordSolve(ok, hintsUsed);
	}

	function submitText() {
		if (judged || !shown || !answerValue.trim()) return;
		if (isCorrectText(shown, answerValue)) settle(true, '딸깍! 맞혔어요');
		else {
			wrongAttempts += 1;
			feedback = {
				msg: wrongNote(shown, answerValue) ?? (isCloseAnswer(shown, answerValue) ? '거의 다 왔어요' : '아직이에요 — 다시 들여다볼까요?'),
				ok: false
			};
		}
	}

	function submitChoice(i: number) {
		if (judged || !shown) return;
		picked = i;
		if (i === shown.answerIndex) settle(true, '딸깍! 맞혔어요');
		else {
			wrongAttempts += 1;
			if (wrongAttempts >= 2) settle(false, '정답을 확인했어요');
			else feedback = { msg: wrongNote(shown, shown.choices?.[i]) ?? '아쉬워요 — 한 번 더 골라볼까요?', ok: false };
		}
	}

	/** 전개도는 그림 보기라 별도 판정이 필요하다 */
	function submitCube(i: number) {
		if (judged || !current?.cube) return;
		picked = i;
		if (i === current.cube.answer) settle(true, '딸깍! 맞혔어요');
		else {
			wrongAttempts += 1;
			if (wrongAttempts >= 2) settle(false, '정답을 확인했어요');
			else feedback = { msg: '아쉬워요 — 한 번 더 골라볼까요?', ok: false };
		}
	}

	/* 전개도 해설용 접기 */
	let cubeFold = $state(0);
	let cubeRotX = $state(-22);
	let cubeRotY = $state(-38);
	let cubeDrag: { x: number; y: number; rx: number; ry: number } | null = null;
	function cubeDown(e: PointerEvent) {
		cubeDrag = { x: e.clientX, y: e.clientY, rx: cubeRotX, ry: cubeRotY };
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	}
	function cubeMove(e: PointerEvent) {
		if (!cubeDrag) return;
		cubeRotY = cubeDrag.ry + (e.clientX - cubeDrag.x) * 0.6;
		cubeRotX = cubeDrag.rx - (e.clientY - cubeDrag.y) * 0.6;
	}
	function cubeUp() {
		cubeDrag = null;
	}

	function showHint() {
		if (judged || !shown?.hints || hintsUsed >= shown.hints.length) return;
		if (!hintUnlocked(hintsUsed, elapsedMs, wrongAttempts)) return;
		hintsUsed += 1;
	}

	function giveUp() {
		if (judged) return;
		if (current?.eq && mOrig) {
			clearTimeout(mRevertTimer);
			// 원래 배치에서 성냥이 날아가 정답 자리에 안착하는 연출로 보여준다
			mAnimFrom = cloneBoard(mOrig);
			mCur = parseEq(current.eq.solution);
			mPicked = null;
		}
		settle(false, '정답을 확인했어요');
	}

	function skip() {
		nextProblem();
		if (browser) window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	/* ── 성냥개비 ── */

	function handleStick(loc: PickLoc, lit: boolean) {
		if (judged || !mCur || !mOrig) return;
		if (!mPicked) {
			if (!lit) return;
			mPicked = loc;
			applyStick(loc, false);
			return;
		}
		if (!lit && sameLoc(mPicked, loc)) {
			applyStick(loc, true);
			mPicked = null;
			return;
		}
		if (lit) return;
		applyStick(loc, true);
		mPicked = null;
		if (isSolved(mOrig, mCur)) settle(true, '딸깍! 맞혔어요');
		else {
			mMisses += 1;
			feedback = { msg: altShapeNote(mOrig, mCur) ?? `${missNote(mCur) ?? '식이 맞지 않아요.'} 성냥은 되돌렸어요.`, ok: false };
			clearTimeout(mRevertTimer);
			mRevertTimer = setTimeout(() => {
				if (mOrig) mCur = cloneBoard(mOrig);
				mPicked = null;
			}, 420);
		}
	}
	const sameLoc = (a: PickLoc, b: PickLoc) => a.kind === b.kind && a.gi === b.gi && a.seg === b.seg;
	function applyStick(loc: PickLoc, add: boolean) {
		if (!mCur) return;
		if (loc.kind === 'op') mCur.opPlus = add;
		else if (add) mCur.glyphs[loc.gi!] |= bit(loc.seg!);
		else mCur.glyphs[loc.gi!] &= ~bit(loc.seg!);
	}
	function resetBoard() {
		if (!mOrig) return;
		mCur = cloneBoard(mOrig);
		mPicked = null;
	}

	onMount(() => {
		const f = page.url.searchParams.get('filter');
		if (f === 'all' || f === 'puzzle' || f === 'trivia' || f === 'match' || f === 'cube') filter = f;
		const fd = page.url.searchParams.get('field');
		if (fieldName(fd)) {
			filter = 'trivia';
			field = fd;
		}
		loadBank()
			.then(() => {
				loading = false;
				refillBag();
				nextProblem();
				track('practice_start', { filter, ...(field ? { field } : {}) });
			})
			.catch(() => {
				// 문제은행 동적 로드 실패 — 영원한 스켈레톤 대신 안내와 재시도를 준다
				loading = false;
				loadFailed = true;
			});
		const iv = setInterval(() => {
			if (!judged) elapsedMs = Date.now() - startedAt;
		}, 1000);
		return () => clearInterval(iv);
	});

	/* 키보드 단축키(11/13 의견) — 숫자로 보기 고르기, 판정 뒤 Enter · Space로 다음 문제 */
	function onKey(e: KeyboardEvent) {
		if (e.isComposing || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
		if (!current || document.querySelector('[aria-modal="true"]')) return;
		const t = e.target as HTMLElement | null;
		if (t?.closest?.('input, textarea, select, [contenteditable]')) return;
		if (judged) {
			if (e.key !== 'Enter' && e.key !== ' ') return;
			if (t?.closest?.('button:not(:disabled), a')) return;
			e.preventDefault();
			skip();
			return;
		}
		const n = Number(e.key) - 1;
		if (!Number.isInteger(n) || n < 0) return;
		if (current.cube) {
			if (n < current.cube.options.length) submitCube(n);
		} else if (!current.eq && shown?.type === 'choice' && n < (shown.choices?.length ?? 0)) submitChoice(n);
	}
	const keyCount = $derived(current?.cube ? current.cube.options.length : shown?.type === 'choice' && !current?.eq ? (shown.choices?.length ?? 0) : 0);
</script>

<svelte:window onkeydown={onKey} />

<svelte:head>
	<title>무한 연습 — 딸깍 퍼즐</title>
	<meta
		name="description"
		content="발견형 퍼즐·상식 퀴즈·성냥개비·전개도를 원하는 만큼. 유형을 골라 계속 풀어보세요."
	/>
	<link rel="canonical" href="https://ddalkkak.app/play" />
	<meta property="og:title" content="무한 연습 — 딸깍 퍼즐" />
	<meta
		property="og:description"
		content="발견형 퍼즐·상식 퀴즈·성냥개비·전개도를 원하는 만큼. 유형을 골라 계속 풀어보세요."
	/>
	<meta property="og:url" content="https://ddalkkak.app/play" />
</svelte:head>

<div class="topbar">
	<h1>무한 연습</h1>
	{#key combo}<span class="combo" class:on={combo > 0} class:pop-ok={combo > 0}>{combo} 연속 정답</span>{/key}
</div>

<div class="filters">
	{#each FILTERS as f (f.key)}
		<button class="filter tap" class:active={filter === f.key} onclick={() => pickFilter(f.key)}>
			{f.label}
		</button>
	{/each}
</div>

{#if filter === 'trivia'}
	<!-- 상식 분야 고르기(11/11) — 국기 · 수도처럼 한 분야만 이어서 푼다 -->
	<div class="fields" bind:this={fieldsEl} role="group" aria-label="상식 분야">
		<button class="fchip tap" class:active={!field} onclick={() => pickField(null)}>모든 분야</button>
		{#each TRIVIA_FIELDS as [slug, name] (slug)}
			<button class="fchip tap" class:active={field === slug} onclick={() => pickField(slug)}>{name}</button>
		{/each}
	</div>
{/if}

<!-- 서버 렌더 소개문 — 문제는 클라이언트에서 로드되므로 정적 HTML에 최소한의 본문을 남긴다 -->
<p class="intro">
	발견형 퍼즐 {data.counts.discover}개 · 상식 퀴즈 {data.counts.trivia}개 · 성냥개비
	{data.counts.match}개 · 전개도 {CUBE_TOTAL}개, 모두
	{(data.counts.discover + data.counts.trivia + data.counts.match + CUBE_TOTAL).toLocaleString()}문제를
	시간·개수 제한 없이 풀어요. 전체로 두면 오늘의 10문제와 같은 비율로 네 유형이 돌아가며 나와요.
	<a class="ilink" href="/chosung">초성 퀴즈</a>는 여기와 따로 풀어요.
</p>

{#if loading}
	<div class="card skeleton" aria-busy="true"><span class="spin" role="status" aria-label="불러오는 중"><i></i><i></i><i></i></span>문제를 불러오는 중…</div>
{:else if loadFailed}
	<div class="card skeleton">
		문제를 불러오지 못했어요 — 네트워크를 확인해 주세요.
		<button class="retry press white sm" onclick={() => location.reload()}>다시 시도</button>
	</div>
{:else if current}
	{#key current}
	<section class="card play-card q-enter" bind:this={cardEl}>
		{#if shown?.chip}
			<span class="cat-chip">{playChip(shown)}{shown.grade ? ` · ${shown.grade}` : ''}</span>
		{:else if current.eq}
			<span class="cat-chip">성냥개비</span>
		{:else if current.cube}
			<span class="cat-chip">전개도</span>
		{/if}

		<div class="q">
			{#if current.cube}
				<div class="qtext">이 전개도를 접어 주사위를 만들면, 어떤 모양이 될까요?</div>
				<div class="netbox">
					<CubeNetFigure
						rows={current.cube.net.rows}
						cells={current.cube.net.cells}
						faceOf={current.cube.net.faceOf}
					/>
				</div>
			{:else if current.eq && mCur}
				<MatchstickBoard
					board={mCur}
					picked={mPicked}
					onstick={handleStick}
					animateFrom={mAnimFrom}
					label={current.eq.displayed.replace('-', '−')}
				/>
				{#if !judged}<p class="guide">{mPicked ? '집었어요 — 놓을 빈 자리를 눌러요' : '옮길 성냥을 눌러 집어요'}</p>{/if}
			{:else if shown}
				{#each shown.blocks as b, i (i)}
					{#if b.kind === 'text'}
						<div class="qtext">{@html b.html}</div>
					{:else if b.kind === 'pre'}
						<ExampleList text={b.text} />
					{:else if b.kind === 'lcd'}
						<SevenSeg lines={b.lines} frags={b.frags} />
					{:else if b.kind === 'colors'}
						<ColorBlocks rows={b.rows} />
					{:else if b.kind === 'glyph'}
						<Glyph lines={b.lines} axis={b.axis} />
					{:else if b.kind === 'figure'}
						<Figure svg={b.svg} caption={b.caption} />
					{/if}
				{/each}
			{/if}
		</div>

		{#if shown && !current.eq}
			{#if shown.type === 'choice'}
				<div class="choices">
					{#each shown.choices ?? [] as c, i (i)}
						<button
							class="choice tap"
							class:ok={judged && i === shown.answerIndex}
							class:pop-ok={judged && feedback?.ok && i === shown.answerIndex}
							class:bad={picked === i && i !== shown.answerIndex}
							disabled={judged}
							onclick={() => submitChoice(i)}
						>
							<span class="badge">{['A', 'B', 'C', 'D', 'E'][i]}</span>
							<span class="ctext">{c}</span>
							{#if judged && i === shown.answerIndex}<span class="mark">✓</span>
							{:else if picked === i && i !== shown.answerIndex}<span class="mark bad">✕</span>{/if}
						</button>
					{/each}
				</div>
			{:else}
				<input
					type="text"
					bind:this={inputEl}
					bind:value={answerValue}
					placeholder={answerPlaceholder(shown)}
					aria-label="정답 입력"
					autocomplete="off"
					disabled={judged}
					onkeydown={(e) => e.key === 'Enter' && submitText()}
				/>
				{#if pickOptions(shown)}<PickChips options={pickOptions(shown)!} bind:value={answerValue} disabled={judged} />{/if}
			{/if}
		{/if}

		{#if !judged && shown?.hints}
			<div class="hint-row">
				<div class="dots" aria-hidden="true">
					{#each [0, 1, 2] as i (i)}
						<span class="dot" class:on={i < hintsUsed}></span>
					{/each}
				</div>
				<button
					class="hint-btn tap"
					disabled={hintsUsed >= 3 || !hintUnlocked(hintsUsed, elapsedMs, wrongAttempts)}
					onclick={showHint}
				>
					{hintsUsed >= 3
						? '힌트 다 봤어요'
						: hintUnlocked(hintsUsed, elapsedMs, wrongAttempts)
							? `힌트 보기 (${hintsUsed + 1}/3)`
							: `${hintWaitSec}초 뒤 힌트`}
				</button>
			</div>
		{/if}

		{#each shownHints as h, i (i)}
			<div class="hint-box">{h}</div>
		{/each}

		{#if current.cube}
			<div class="cubeopts">
				{#each current.cube.options as opt, i (i)}
					<button
						class="cubeopt tap"
						class:ok={judged && i === current.cube.answer}
						class:pop-ok={judged && feedback?.ok && i === current.cube.answer}
						class:bad={picked === i && i !== current.cube.answer}
						disabled={judged}
						onclick={() => submitCube(i)}
					>
						<span class="cbadge">{['A', 'B', 'C', 'D'][i]}</span>
						<CubeDie view={opt} size={84} />
					</button>
				{/each}
			</div>
		{/if}

		{#if feedback}
			<div class="feedback" class:ok={feedback.ok} bind:this={feedbackEl}>
				<span class="fmark" class:stamp={feedback.ok}>{feedback.ok ? '✓' : '✕'}{#if feedback.ok}<span class="burst" aria-hidden="true">{#each Array(8) as _, i (i)}<i style="--i:{i}"></i>{/each}</span>{/if}</span>
				<span>{feedback.msg}</span>
			</div>
		{/if}

		{#if judged}
			{#if shown && !current.eq && shown.type !== 'choice' && feedback && !feedback.ok}
				<div class="answer-line">정답은 <b>{shown.answers?.[0]}</b></div>
			{/if}
			<div class="explain">
				<b>해설</b>
				{#if current.eq}
					성냥 하나만 옮겨 <b>{current.eq.solution.replace('-', '−')}</b>을 만들면 참이 됩니다.
				{:else if current.cube}
					마주 보는 면은
					{#each current.cube.opposites as [a, b], k (k)}<span class="oppair"
							>{CUBE_FACES[a].name} ↔ {CUBE_FACES[b].name}</span
						>{k < current.cube.opposites.length - 1 ? ', ' : ''}{/each}
					세 쌍이에요. 마주 본 두 면은 한 화면에 같이 보이지 않아요.{#if wrongAttempts > 0} 마주 보는 두 면이 같이 보이지 않는데도 틀렸다면, 그 틀린 보기는 정답의 거울상이에요 — 세 면이 도는 방향이 반대라 아무리 돌려도 못 만들어요.{/if}
				{:else if shown}
					{@html shown.explain}
				{/if}
			</div>
			{#if current.cube}
				<div class="foldbox">
					<button class="foldbtn press white sm block" onclick={() => (cubeFold = cubeFold > 0.5 ? 0 : 1)}>
						{cubeFold > 0.5 ? '다시 펼치기' : '접히는 과정 보기'}
					</button>
					<div
						class="foldstage"
						onpointerdown={cubeDown}
						onpointermove={cubeMove}
						onpointerup={cubeUp}
						onpointercancel={cubeUp}
						role="img"
						aria-label="전개도가 접히는 모습. 끌어서 돌릴 수 있습니다."
					>
						<CubeFold
							cells={current.cube.net.cells}
							faceOf={current.cube.net.faceOf}
							t={cubeFold}
							rotX={cubeRotX}
							rotY={cubeRotY}
						/>
					</div>
				</div>
			{/if}
			{#if shown && !current.eq && !current.cube}
				<SendProblem
					id={shown.id}
					mark={feedback?.ok ? (hintsUsed === 0 && wrongAttempts === 0 ? 'clean' : 'hinted') : 'miss'}
					from="play"
				/>
			{/if}
			{#if settledCount === 3}
				<PushPrompt dayNum={kstDayNumber(Date.now())} slot="play" />
			{/if}
			<button class="btn-primary wide press block" onclick={skip}>다음 문제<Icon name="arrow" size={20} class="nudge-arrow" /></button>
		{:else}
			<div class="actions">
				<button class="btn-outline press white sm" onclick={skip}>건너뛰기</button>
				{#if current.eq}
					<button class="btn-outline press white sm" onclick={giveUp}>모르겠어요</button>
					<button class="btn-outline press white sm" disabled={!mPicked} onclick={resetBoard}>처음부터</button>
				{:else if current.cube || shown?.type === 'choice'}
					<button class="btn-outline press white sm" onclick={giveUp}>모르겠어요</button>
				{:else}
					<button class="btn-primary press" onclick={submitText}>확인</button>
				{/if}
			</div>
		{/if}
		<p class="keyhint">{keyCount ? `키보드: 1~${keyCount}로 고르고, Enter나 Space로 다음 문제` : current.eq ? '키보드: 판정 뒤 Enter나 Space로 다음 문제' : '키보드: Enter로 확인하고, 한 번 더 Enter로 다음 문제'}</p>
	</section>
	{/key}

	<p class="poolnote">{fieldLabel ? `상식 · ${fieldLabel}` : FILTERS.find((f) => f.key === filter)?.label} {poolSize.toLocaleString()}문제 중에서 무작위로 나와요</p>
{/if}

<!-- v2(10/14): /play로 들어온 세션의 86%가 이 화면만 보고 끝났다 — 다른 놀이로 이어지는 길 -->
<OtherGames />

<style>
	.topbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 16px;
	}
	.topbar h1 {
		font-size: 18px;
		font-weight: 800;
		margin: 0;
	}
	.combo {
		font-size: 12px;
		font-weight: 800;
		background: var(--panel-2);
		color: var(--muted-2);
		padding: 5px 12px;
		border-radius: var(--radius-pill);
		font-variant-numeric: tabular-nums;
	}
	.combo.on {
		background: var(--gold-bg);
		color: var(--gold-text);
		box-shadow: var(--shadow-1);
	}
	.filters {
		display: flex;
		gap: 6px;
		margin-bottom: 16px;
		flex-wrap: wrap;
	}
	.filter {
		min-height: 36px;
		padding: 7px 15px;
		border-radius: var(--radius-pill);
		font-size: 13px;
		font-weight: 700;
		border: 0;
		background: var(--panel);
		box-shadow: var(--shadow-1);
		color: var(--text);
		cursor: pointer;
		font-family: inherit;
	}
	.fields {
		display: flex;
		gap: 6px;
		overflow-x: auto;
		margin: -6px -16px 16px;
		padding: 0 16px 4px;
		scrollbar-width: none;
	}
	/* 마우스로는 끌어 넘길 수 없고 스크롤바도 숨겨 뒤쪽 분야가 안 보였다(11/11 사용자 PC) — 마우스 화면은 줄바꿈해 다 펼친다 */
	@media (hover: hover) and (pointer: fine) {
		.fields {
			flex-wrap: wrap;
			overflow-x: visible;
			margin: -6px 0 16px;
			padding: 0 0 4px;
		}
	}
	.fchip {
		flex: none;
		padding: 6px 12px;
		border-radius: var(--radius-pill);
		font-size: 12.5px;
		font-weight: 600;
		border: 0;
		background: var(--panel);
		box-shadow: inset 0 0 0 1.5px var(--border);
		color: var(--text);
		cursor: pointer;
		font-family: inherit;
		white-space: nowrap;
	}
	.fchip.active {
		background: var(--green-tint);
		box-shadow: inset 0 0 0 2px var(--accent);
		color: var(--accent-text);
		font-weight: 800;
	}
	.filter.active {
		background: var(--accent);
		color: #fff;
		font-weight: 800;
		box-shadow: 0 3px 0 var(--accent-press);
	}

	.card {
		border: 0;
		background: var(--panel);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
		padding: 20px 18px;
	}
	.ilink {
		color: var(--accent-text);
		font-weight: 700;
		text-decoration: none;
	}
	.intro {
		font-size: 12.5px;
		color: var(--muted);
		line-height: 1.65;
		margin: -6px 2px 14px;
		word-break: keep-all;
	}
	.card.skeleton {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		text-align: center;
		color: var(--muted-2);
		font-size: 14px;
		padding: 40px 18px;
	}
	.retry {
		margin: 2px auto 0;
	}
	.cat-chip {
		display: inline-block;
		font-size: 12px;
		font-weight: 700;
		background: var(--panel-2);
		color: var(--muted);
		padding: 4px 10px;
		border-radius: var(--radius-pill);
	}
	.q {
		margin-top: 14px;
	}
	.qtext {
		font-size: 18px;
		font-weight: 700;
		line-height: 1.5;
		word-break: keep-all;
	}
	.guide {
		margin-top: 10px;
		text-align: center;
		font-size: 13px;
		color: var(--muted);
	}

	input[type='text'] {
		width: 100%;
		margin-top: 16px;
		min-height: 52px;
		border-radius: var(--radius-md);
		border: 2px solid var(--border-strong);
		padding: 0 14px;
		font-size: 16px;
		background: #fff;
		color: var(--text);
		font-family: inherit;
		transition:
			border-color var(--dur-s) var(--ease-out),
			box-shadow var(--dur-s) var(--ease-out);
	}
	input[type='text']:focus {
		outline: none;
		border-color: var(--accent);
		box-shadow: 0 0 0 4px var(--accent-soft);
	}

	.choices {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin-top: 16px;
	}
	.choice {
		display: flex;
		align-items: center;
		gap: 10px;
		color: var(--text);
		-webkit-text-fill-color: currentColor;
		min-height: 52px;
		padding: 12px 14px;
		border-radius: var(--radius-md);
		border: 2px solid var(--border-strong);
		background: #fff;
		box-shadow: 0 3px 0 var(--border-strong);
		text-align: left;
		cursor: pointer;
		font-family: inherit;
		transition:
			background var(--dur-move) ease,
			border-color var(--dur-move) ease,
			box-shadow var(--dur-s) var(--ease-out),
			transform 160ms var(--ease-out);
	}
	.choice:active:not(:disabled) {
		transform: translateY(2px);
		box-shadow: 0 1px 0 var(--border-strong);
	}
	.choice:disabled {
		cursor: default;
	}
	.badge {
		width: 24px;
		height: 24px;
		border-radius: 50%;
		background: var(--panel-2);
		color: var(--text);
		font-size: 13px;
		font-weight: 800;
		display: flex;
		align-items: center;
		justify-content: center;
		flex: none;
	}
	.ctext {
		font-size: 15px;
		font-weight: 600;
		flex: 1;
		color: var(--text);
	}
	.mark {
		margin-left: auto;
		font-weight: 800;
		color: var(--accent-text);
	}
	.mark.bad {
		color: var(--danger);
	}
	.choice.ok {
		background: var(--green-tint);
		border-color: var(--accent);
		box-shadow: 0 3px 0 var(--accent);
	}
	.choice.ok .badge {
		background: var(--accent);
		color: #fff;
	}
	.choice.bad {
		background: var(--wrong-bg);
		border-color: var(--danger);
		box-shadow: 0 3px 0 var(--danger);
	}

	.hint-row {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-top: 14px;
	}
	.dots {
		display: flex;
		gap: 4px;
	}
	.dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--border);
		transition: background var(--dur-move) ease;
	}
	.dot.on {
		background: var(--gold);
	}
	.hint-btn {
		font-size: 13px;
		font-weight: 700;
		color: var(--gold-text);
		background: var(--gold-bg);
		border: 0;
		border-radius: var(--radius-pill);
		box-shadow: 0 2px 0 var(--gold);
		min-height: 34px;
		padding: 6px 14px;
		cursor: pointer;
		font-family: inherit;
	}
	.hint-btn:disabled {
		color: var(--muted-2);
		background: var(--panel-2);
		box-shadow: none;
		cursor: default;
	}
	.hint-box {
		margin-top: 10px;
		background: var(--gold-bg);
		border: 0;
		border-left: 4px solid var(--gold);
		border-radius: var(--radius-sm);
		animation: rise-soft 400ms var(--ease-spring-soft) both;
		padding: 12px 14px;
		font-size: 13.5px;
		color: var(--gold-text);
		line-height: 1.6;
	}

	.feedback {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-top: 14px;
		padding: 12px 14px;
		border-radius: var(--radius-md);
		border: 0;
		background: var(--wrong-bg);
		color: var(--wrong-ink);
		font-size: 14px;
		font-weight: 700;
	}
	.feedback.ok {
		background: var(--green-tint);
		color: var(--green-tint-ink);
	}
	.fmark {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex: none;
		width: 24px;
		height: 24px;
		border-radius: 50%;
		background: var(--danger);
		color: #fff;
		font-size: 13px;
		font-weight: 800;
	}
	.feedback.ok .fmark {
		background: var(--accent);
	}
	/* 모르겠어요·오답 뒤 정답 공개 — 해설에 답이 없을 수 있어 정답을 따로 명시한다 */
	.answer-line {
		margin-top: 10px;
		background: var(--green-tint);
		border: 0;
		border-left: 4px solid var(--accent);
		border-radius: var(--radius-sm);
		padding: 11px 14px;
		font-size: 14px;
		font-weight: 700;
		color: var(--text);
	}
	.answer-line b {
		color: var(--accent-text);
		font-weight: 800;
	}

	.netbox {
		display: flex;
		justify-content: center;
		padding: 4px 0 2px;
	}
	.cubeopts {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 9px;
		margin-top: 10px;
	}
	.cubeopt {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 124px;
		padding: 16px 8px 10px;
		background: var(--panel);
		border: 2px solid var(--border-strong);
		border-radius: var(--radius-md);
		box-shadow: 0 3px 0 var(--border-strong);
		font-family: inherit;
		cursor: pointer;
		transition:
			background var(--dur-move) ease,
			border-color var(--dur-move) ease,
			box-shadow var(--dur-s) var(--ease-out),
			transform 160ms var(--ease-out);
	}
	.cubeopt:active:not(:disabled) {
		transform: translateY(2px);
		box-shadow: 0 1px 0 var(--border-strong);
	}
	.cubeopt:disabled {
		cursor: default;
	}
	.cbadge {
		position: absolute;
		top: 7px;
		left: 9px;
		font-size: 12px;
		font-weight: 800;
		color: var(--muted-2);
	}
	.cubeopt.ok {
		border-color: var(--accent);
		background: var(--green-tint);
		box-shadow: 0 3px 0 var(--accent);
	}
	.cubeopt.ok .cbadge {
		color: var(--accent-text);
	}
	.cubeopt.bad {
		border-color: var(--accent-2);
		background: var(--wrong-bg);
		box-shadow: 0 3px 0 var(--accent-2);
	}
	.cubeopt.bad .cbadge {
		color: var(--accent-2);
	}
	.oppair {
		font-weight: 700;
		color: var(--text);
		white-space: nowrap;
	}
	.foldbox {
		margin-bottom: 10px;
	}
	.foldstage {
		margin-top: 10px;
		background: var(--panel-2);
		border: 0;
		border-radius: var(--radius-md);
		box-shadow: inset 0 2px 6px hsl(var(--shadow-color) / 0.12);
		touch-action: none;
		cursor: grab;
		user-select: none;
	}

	.explain {
		margin-top: 14px;
		background: var(--panel-2);
		border-radius: var(--radius-md);
		padding: 14px 16px;
		font-size: 13.5px;
		color: var(--muted);
		line-height: 1.7;
		word-break: keep-all;
		animation: rise-soft 400ms var(--ease-spring-soft) both;
	}
	.explain b {
		color: var(--text);
	}

	.actions {
		display: flex;
		gap: 8px;
		margin-top: 18px;
	}
	/* 모양은 전역 .press 계열(12/18) — 여기는 배치만 */
	.btn-outline {
		flex: 1;
		padding-left: 8px;
		padding-right: 8px;
		font-size: 14px;
		white-space: nowrap;
	}
	.btn-primary {
		flex: 2;
	}
	.btn-primary.wide {
		width: 100%;
		margin-top: 18px;
	}
	/* 단축키 안내 — 마우스를 쓰는 컴퓨터에서만 */
	.keyhint {
		display: none;
		margin: 10px 0 0;
		text-align: center;
		font-size: 12px;
		color: var(--muted-2);
	}
	@media (hover: hover) and (pointer: fine) {
		.keyhint {
			display: block;
		}
	}
	.poolnote {
		margin-top: 14px;
		text-align: center;
		font-size: 12px;
		color: var(--muted-2);
	}
</style>
