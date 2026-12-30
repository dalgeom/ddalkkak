<script lang="ts">
	import { playChip } from '$lib/chipField';
	import { onMount, tick } from 'svelte';
	import { browser, dev } from '$app/environment';
	import { accuracyLabel } from '$lib/stats';
	import type { Problem } from '$lib/problems';
	import {
		kstDayNumber,
		puzzleNumber,
		buildDailySetStable,
		DAILY_SIZE,
		MATCH_TOTAL,
		isCorrectText, answerPlaceholder, pickOptions,
		isCloseAnswer,
		hintUnlocked,
		displayChoices,
		recordSolve,
		readDailyProgress,
		writeDailyProgress,
		hasPlayedBefore,
		completeDailySession,
		formatDuration,
		shareGrid,
		shareMessage,
		bestDailyTime,
		dailyKindOrder,
		compositionShort as compositionOf,
		CUBE_TOTAL,
		type DailyProgress,
		type Mark,
		type DailyKind
	} from '$lib/game';
	import { wrongNote } from '$lib/wrongNotes';
	import PickChips from '$lib/components/PickChips.svelte';
	import ScrambleCard from '$lib/components/ScrambleCard.svelte';
	import EquationCard from '$lib/components/EquationCard.svelte';
	import StackDayCard from '$lib/components/StackDayCard.svelte';
	import { stackDaily, stackExplain, type StackProblem } from '$lib/stack';
	import SudokuCard from '$lib/components/SudokuCard.svelte';
	import type { Scramble } from '$lib/scramble';
	import type { Equation } from '$lib/equation';
	import { firstStep, type Sudoku } from '$lib/sudoku';
	import { playHistory } from '$lib/playHistory.svelte';
	import { shareResult, outcomeMessage } from '$lib/shareCard';
	import { ctaTrack, takeGoDaily, leaveEventName, openDwellEventName } from '$lib/analytics';
	import { parseChallenge, judgeChallenge, type Challenge } from '$lib/challenge';
	import { teaserOf, type Teaser } from '$lib/teaser';
	import { isOpener } from '$lib/opener';
	import { tierOf } from '$lib/discoverTiers';
	import { tierName, type Tier } from '$lib/tiers';
	import { bankSizesAt } from '$lib/bankHistory';
	import { logoClicks, focusMode } from '$lib/nav';
	import { track } from '$lib/analytics';
	import { parseEq, cloneBoard, isSolved, altShapeNote, missNote, bit, moveHints, moveSentence, type Board } from '$lib/matchstick';
	import MatchstickBoard, { type PickLoc } from '$lib/components/MatchstickBoard.svelte';
	import CubeNetFigure from '$lib/components/CubeNetFigure.svelte';
	import CubeDie from '$lib/components/CubeDie.svelte';
	import GameCards from '$lib/components/GameCards.svelte';
	import MarkRow from '$lib/components/MarkRow.svelte';
	import NewsBar from '$lib/components/NewsBar.svelte';
	import NewsSheet from '$lib/components/NewsSheet.svelte';
	import CubeFold from '$lib/components/CubeFold.svelte';
	import { FACES as CUBE_FACES, whyWrong, type CubeNetProblem } from '$lib/cubenet';
	import SevenSeg from '$lib/components/SevenSeg.svelte';
	import ColorBlocks from '$lib/components/ColorBlocks.svelte';
	import Glyph from '$lib/components/Glyph.svelte';
	import Figure from '$lib/components/Figure.svelte';
	import ExampleList from '$lib/components/ExampleList.svelte';
	import AdSlot from '$lib/components/AdSlot.svelte';
	import Bulb from '$lib/components/Bulb.svelte';
	import InstallPrompt from '$lib/components/InstallPrompt.svelte';
	import PushPrompt from '$lib/components/PushPrompt.svelte';
	import QuickReact from '$lib/components/QuickReact.svelte';
	import { shouldOfferPush, pushSkipReason } from '$lib/push';
	import { platformOf } from '$lib/pwa';
	import InstallHint from '$lib/components/InstallHint.svelte';
	import SendProblem from '$lib/components/SendProblem.svelte';
	import Confetti from '$lib/components/Confetti.svelte';

	let {
		data
	}: {
		data: {
			dayNum: number;
			categories: { slug: string; name: string; count: number }[];
			// 레이아웃 서버 로드가 합쳐 내려주는 실제 문제 수
			counts: { discover: number; trivia: number; match: number; cube: number };
		};
	} = $props();

	// SSR 시점 날짜(FOUC·크롤러 stale 방지). 클라이언트에서 자정을 넘겼는지 다시 확인한다.
	// svelte-ignore state_referenced_locally
	let dayNum = $state(data.dayNum ?? 0);

	type Phase = 'home' | 'play' | 'done';
	let phase = $state<Phase>('home');
	// v2(10/14): 푸는 동안은 레이아웃이 메뉴·탭·푸터를 접는다(nav.ts focusMode)
	$effect(() => {
		focusMode.set(phase === 'play');
		return () => focusMode.set(false);
	});
	let loading = $state(false);

	/** 세션에 올라가는 한 문제. 성냥개비는 등식 한 쌍, 전개도는 그림 문제라 Problem이 아니다. */
	type Item = {
		kind: DailyKind;
		bonus: boolean;
		/** 은행에서의 인덱스 — 계측에서 id 없는 유형(성냥·전개도)을 특정한다 */
		index: number;
		problem?: Problem;
		eq?: { displayed: string; solution: string };
		cube?: CubeNetProblem;
		/** 11/24 새 구성의 세 유형 — 날짜로 하나씩 정해진다 */
		scramble?: Scramble;
		equation?: Equation;
		sudoku?: Sudoku;
		/** 12/15부터 5번 칸 */
		stack?: StackProblem;
	};
	let queue = $state<Item[]>([]);
	let pos = $state(0);
	let marks = $state<Mark[]>([]);

	/* ───────── 세션 타이머 (푸는 중엔 안 보이고 결과에서만 공개) ─────────
	 * 벽시계로 재면 안 된다 — 아침에 3문제 풀고 저녁에 마저 풀면 11시간이 찍힌다.
	 * 화면을 보고 있는 동안만 더하고, 탭을 떠나면 멈춘다.
	 * 한 구간이 10분을 넘으면 자리를 비운 것으로 보고 10분까지만 센다
	 * (창을 켜둔 채 밥 먹고 온 사람이 3시간으로 기록되면 비교가 무의미해진다). */
	const SEGMENT_CAP_MS = 10 * 60 * 1000;
	let sessionMs = $state(0);
	let segStart: number | null = null;

	function startTimer() {
		if (phase !== 'play' || segStart !== null) return;
		segStart = Date.now();
	}
	function flushTimer() {
		if (segStart === null) return;
		sessionMs += Math.min(Date.now() - segStart, SEGMENT_CAP_MS);
		segStart = null;
	}

	// 한 문제를 푸는 동안의 상태
	let hintsUsed = $state(0);
	let wrongAttempts = $state(0);
	let startedAt = $state(0);
	let elapsedMs = $state(0);
	let judged = $state(false);
	let answerValue = $state('');
	let inputEl = $state<HTMLInputElement | null>(null);
	let feedback = $state<{ msg: string; ok: boolean } | null>(null);
	let picked = $state<number | null>(null);
	// 판정 줄이 화면 밖이면 끌어온다 — 전개도 · 그림 문제는 보기가 길어 답을 골라도 「맞았어요」가 아래에 숨었다(11/11 휴대폰 점검)
	let feedbackEl = $state<HTMLDivElement | null>(null);
	$effect(() => {
		if (!feedback || !feedbackEl) return;
		const r = feedbackEl.getBoundingClientRect();
		if (r.top < 0 || r.bottom > window.innerHeight - 80) feedbackEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
	});

	// 성냥개비 전용
	let mOrig = $state<Board | null>(null);
	let mCur = $state<Board | null>(null);
	let mPicked = $state<PickLoc | null>(null);
	let mMisses = $state(0);
	let mAnimFrom = $state<Board | null>(null); // 정답 공개 시 원래 배치 → 성냥이 날아가는 연출
	let mRevertTimer: ReturnType<typeof setTimeout>;

	let countdown = $state('');
	let toastMsg = $state('');
	let toastTimer: ReturnType<typeof setTimeout>;

	let current = $derived(
		queue[pos]
			? { ...queue[pos], problem: queue[pos].problem ? displayChoices(queue[pos].problem!) : undefined }
			: undefined
	);
	/** 그 문제의 힌트. v2(10/14): 성냥개비도 /matchstick과 같은 두 단계 힌트(빼는 곳 → 꽂는 곳)를 쓴다 —
	    데일리 성냥에는 힌트가 없어 같은 유형인데 화면마다 기능이 달랐다(10/14 점검) */
	let hintList = $derived<string[] | null>(
		current?.problem?.hints ??
			(current?.eq
				? moveHints(current.eq)
				: current?.scramble
					? [current.scramble.hint]
					: current?.equation
						? [current.equation.steps[0]]
						: null)
	);
	let shownHints = $derived(hintList ? hintList.slice(0, hintsUsed) : []);
	let correctCount = $derived(marks.filter((m) => m !== 'miss').length);
	/* 완주 순간(11/5) — 방금 마지막 문제를 끝낸 때만 점수가 0부터 올라가고(600ms) 결과 줄이 차례로 뜬다.
	   다시 들어와 결과를 보는 때는 그대로 보여 준다. 모션 줄이기면 올라가기 없이 바로 끝 숫자. */
	let justDone = $state(false);
	let shownScore = $state(0);
	$effect(() => {
		if (phase !== 'done' || !justDone) return;
		const target = correctCount;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			shownScore = target;
			return;
		}
		let raf = 0;
		const t0 = performance.now();
		const step = (t: number) => {
			const k = Math.min(1, (t - t0) / 600);
			shownScore = Math.round(target * (1 - (1 - k) ** 3));
			if (k < 1) raf = requestAnimationFrame(step);
		};
		raf = requestAnimationFrame(step);
		return () => cancelAnimationFrame(raf);
	});
	/** 딸깍 5단계(10/20) — 지금 문제의 단계, 오늘 맞힌 문제 중 가장 높은 단계(다 풀고 새로고침하면 queue가 없어 안 뜬다) */
	let cardTier = $derived(tierOf(queue[pos]?.problem));
	let reachedTier = $derived.by(() => {
		let best: Tier | null = null;
		marks.forEach((m, i) => {
			const t = m && m !== 'miss' ? tierOf(queue[i]?.problem) : null;
			if (t && (!best || t > best)) best = t;
		});
		return best as Tier | null;
	});
	let puzzleNo = $derived(puzzleNumber(dayNum));

	/* ───────── 도전장 (challenge.ts) ─────────
	 * 공유 링크의 ?c=로 온 사람에게 보낸 사람의 기록을 보여 준다. URL에서만 읽는다 —
	 * 새로고침해도 링크가 그대로라 다시 읽히고, 저장해 둘 이유가 없다.
	 * 회차가 오늘과 같을 때만 겨룬다. 지난 회차면 기록만 보여 주고 오늘 문제로 권한다. */
	let challenge = $state<Challenge | null>(null);
	let vs = $derived(challenge && challenge.no === puzzleNo ? challenge : null);
	let vsOutcome = $derived(
		vs && phase === 'done'
			? judgeChallenge({ correct: correctCount, secs: sessionMs > 0 ? Math.round(sessionMs / 1000) : undefined }, vs)
			: null
	);
	const VS_LABEL = { win: '이겼어요!', lose: '졌어요', draw: '비겼어요' } as const;
	let vsTracked = false;
	$effect(() => {
		// 결과는 이름으로 나눠 찍는다 — 파라미터는 GA에 등록 전엔 안 보인다(analytics.ts ctaTrack 주석)
		if (vsOutcome && !vsTracked) {
			vsTracked = true;
			track(`challenge_${vsOutcome}`);
		}
	});

	const KIND_LABEL: Record<DailyKind, string> = {
		discover: '발견',
		trivia: '상식',
		match: '성냥',
		cube: '전개도',
		scramble: '글자 섞기',
		equation: '그림 방정식',
		sudoku: '스도쿠',
		stack: '쌓기나무'
	};
	// 랜딩 소개용 — 문제은행을 랜딩에서 받지 않으려고 개수는 상수로 둔다(레이아웃 서버 로드와 같은 값)
	/* 개수는 레이아웃 서버 로드가 실제 문제은행에서 세어 내려준다.
	   예전엔 여기에 숫자를 박아뒀는데, 문제를 추가할 때마다 홈만 옛 숫자로 남았다. */
	const KIND_COUNT = $derived(data.counts);
	const TOTAL_PROBLEMS = $derived(
		data.counts.discover + data.counts.trivia + data.counts.match + data.counts.cube + data.counts.chosung
	);
	// 성냥개비 소개 카드에 띄우는 읽기전용 보드
	const demoBoard = parseEq('8 - 0 = 8');

	/** 콘텐츠 쪽 버튼에서 곧장 1번으로 온 사람에게만 1번 위 안내 한 줄(11/12 실험) */
	let goIntro = $state(false);
	/** 오늘 구성 문구 — 11/24부터 구성이 바뀌어 game.ts 한 곳에서 날짜로 정한다 */
	let compositionShort = $derived(compositionOf(dayNum));

	/** 상단 유형 칩: "발견 · 2/3" — 같은 유형 안에서 몇 번째인지 */
	let typeChip = $derived.by(() => {
		const c = queue[pos];
		if (!c) return '';
		// v2(10/14): 유형별 순번(「상식 · 1/2」)만 보여서 10문제 중 몇 번째인지는 막대로만 알았다
		if (c.bonus) return `${pos + 1} / ${queue.length} · 보너스`;
		return `${pos + 1} / ${queue.length} · ${KIND_LABEL[c.kind]}`;
	});

	/** 결과 화면 행: 유형 3개 + 보너스. 보너스를 유형에 합치면 "발견형 4"처럼 보여 10문제 구성이 어긋난다.
	 * 다 푼 뒤 새로고침하면 queue가 비어 있는데, 배치 순서는 늘 발견-상식-성냥 반복 + 마지막 보너스로
	 * 고정이므로 marks만으로도 유형별 집계를 복원할 수 있다. */
	let resultRows = $derived.by(() => {
		const base: Record<string, { label: string; ok: number; total: number }> = {
			discover: { label: '발견형', ok: 0, total: 0 },
			trivia: { label: '상식', ok: 0, total: 0 },
			match: { label: '성냥개비', ok: 0, total: 0 },
			cube: { label: '전개도', ok: 0, total: 0 },
			scramble: { label: '글자 섞기', ok: 0, total: 0 },
			equation: { label: '그림 방정식', ok: 0, total: 0 },
			sudoku: { label: '스도쿠', ok: 0, total: 0 },
			stack: { label: '쌓기나무', ok: 0, total: 0 },
			bonus: { label: '보너스', ok: 0, total: 0 }
		};
		// 배치 순서는 그날 구성만 알면 복원된다(다 풀고 새로고침하면 queue가 비어 있다)
		const order = dailyKindOrder(dayNum);
		const kindAt = (i: number): string =>
			queue[i]
				? queue[i].bonus
					? 'bonus'
					: queue[i].kind
				: i >= order.length - 1
					? 'bonus'
					: (order[i] ?? 'discover');
		const n = Math.max(queue.length, marks.length);
		// 행은 그날 처음 나온 순서대로 — 11/24 새 구성은 글자 섞기가 1번이다
		const seen: string[] = [];
		for (let i = 0; i < n; i++) {
			const k = kindAt(i);
			if (!seen.includes(k)) seen.push(k);
			const row = base[k];
			row.total += 1;
			if (marks[i] && marks[i] !== 'miss') row.ok += 1;
		}
		return seen.map((k) => base[k]);
	});

	/** 다음 힌트가 열리기까지 남은 초. 잠긴 이유를 숫자로 보여줘야 죽은 버튼으로 안 읽힌다. */
	let hintWaitSec = $derived.by(() => {
		const need = hintsUsed <= 1 ? 10000 : 25000;
		return Math.max(1, Math.ceil((need - elapsedMs) / 1000));
	});

	/** epoch day → "7월 27일 월요일" (KST 정오 기준으로 안전하게 변환) */
	let todayLabel = $derived.by(() => {
		const d = new Date(dayNum * 86400000 - 9 * 3600 * 1000 + 43200000);
		const w = ['일', '월', '화', '수', '목', '금', '토'][d.getUTCDay()];
		return `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일 ${w}요일`;
	});

	/* ───────── 진행 저장·복원 ───────── */

	function persist(done = false) {
		writeDailyProgress(dayNum, { pos, marks, done, elapsedMs: sessionMs });
	}

	/** 문제은행은 첫 화면에 필요 없다. 시작을 누른 순간에만 내려받아 홈을 가볍게 유지한다. */
	async function loadBank() {
		/**
		 * 10문제만 받는다.
		 *
		 * 예전에는 문제은행 전체를 동적 import 했다 — gz 174KB(PROBLEMS 92 + TRIVIA 78 +
		 * 성냥/전개도 4). 그날 세트는 날짜로 정해지므로 서버가 10개만 조립해 주면 된다.
		 * 실측 gz 1.9KB — 99%가 준다.
		 *
		 * 실패하면 아래 전체 은행 경로로 떨어진다. 데일리는 이 사이트의 전부라
		 * 길을 하나만 두지 않는다.
		 */
		try {
			// ?v=3: 쌓기나무 칸(12/15~)까지 그릴 줄 아는 화면이라는 표시 — 없으면 서버가 옛 탭에 안내 한 칸만 준다
			const r = await fetch(`/api/day/${dayNum}?v=3`);
			if (r.ok) {
				const q = await r.json();
				if (Array.isArray(q) && q.length) {
					queue = q;
					track('daily_bank', { via: 'api', n: q.length });
					return;
				}
			}
		} catch {
			/* 아래 전체 은행 경로로 */
		}
		track('daily_bank', { via: 'full' });
		const [p, t, m, cn, sc, eqn, sd] = await Promise.all([
			import('$lib/problems'),
			import('$lib/trivia'),
			import('$lib/data/matchstick-problems.json'),
			import('$lib/cubenet'),
			import('$lib/scramble'),
			import('$lib/equation'),
			import('$lib/sudoku')
		]);
		const eqs = (m.default ?? m) as { displayed: string; solution: string }[];
		// 날짜별 은행 크기 이력째로 — 안정 뽑기(v2)가 과거 하루하루의 크기로 세트를 고정한다
		const picks = buildDailySetStable(
			p.PROBLEMS,
			t.TRIVIA,
			MATCH_TOTAL,
			dayNum,
			(x) => p.fieldOfChip(x.chip),
			(x) => x.category ?? '기타',
			bankSizesAt,
			isOpener,
			(i) => eqs[i].solution
		);
		queue = picks.map((pick) => ({
			kind: pick.kind,
			bonus: !!pick.bonus,
			index: pick.index,
			problem:
				pick.kind === 'discover'
					? p.PROBLEMS[pick.index]
					: pick.kind === 'trivia'
						? t.TRIVIA[pick.index]
						: undefined,
			eq: pick.kind === 'match' ? eqs[pick.index] : undefined,
			cube: pick.kind === 'cube' ? cn.problemAt(pick.index) : undefined,
			scramble: pick.kind === 'scramble' ? sc.scrambleAt(pick.index) : undefined,
			equation: pick.kind === 'equation' ? eqn.equationAt(pick.index) : undefined,
			sudoku: pick.kind === 'sudoku' ? sd.sudokuAt(pick.index) : undefined,
			stack: pick.kind === 'stack' ? stackDaily(pick.index) : undefined
		}));
	}

	async function startOrResume() {
		if (loading) return;
		loading = true;
		/**
		 * 누른 순간을 먼저 찍는다.
		 *
		 * 예전에는 문제은행(gz 174KB)을 다 받은 뒤에야 daily_start가 찍혔다. 그래서
		 * 「눌렀는데 안 기다리고 나간 사람」이 퍼널에서 통째로 사라졌다 — 방문→시작
		 * 전환이 낮은 이유 중 하나가 여기 있을 수 있는데 잴 수가 없었다.
		 * 누른 것은 daily_press, 실제로 화면이 뜬 것은 daily_start로 나눠 찍는다.
		 */
		const 처음 = !queue.length;
		track('daily_press', { 로드필요: 처음 ? 1 : 0 });
		try {
			if (!queue.length) await loadBank();
			if (!queue.length) throw new Error('empty bank');
			const saved = readDailyProgress(dayNum);
			pos = Math.min(saved.pos, queue.length - 1);
			marks = saved.marks.slice(0, queue.length);
			sessionMs = saved.elapsedMs ?? 0;
			phase = saved.done ? 'done' : 'play';
			ph.enter();
			// 답을 내고 「다음」 전에 나갔다 오면 판정은 저장됐는데 그 문제가 빈칸으로 다시 떠
			// 답을 고쳐 낼 수 있었다(11/11 점검). 이미 판정한 문제는 넘긴다 — 마지막 문제면 결과로.
			if (phase === 'play' && marks.length > pos) {
				if (pos + 1 >= queue.length) {
					next();
					return;
				}
				pos += 1;
				persist();
			}
			if (phase === 'play') {
				resetProblem();
				startTimer();
				track(saved.marks.length ? 'daily_resume' : 'daily_start', { at: saved.marks.length });
				markBack();
			}
		} catch {
			// 문제은행 동적 로드 실패(오프라인 등) — 빈 화면 대신 홈에 남기고 안내한다
			phase = 'home';
			toast('문제를 불러오지 못했어요 — 네트워크 확인 후 다시 눌러주세요');
		} finally {
			loading = false;
		}
	}

	function resetProblem() {
		accuracy = null;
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
		// 전개도 해설은 다음 문제에서 다시 펼친 상태로 시작해야 한다
		cubeFold = 0;
		cubeRotX = -22;
		cubeRotY = -38;
		cubeSmooth = true;
		const it = queue[pos];
		if (it?.eq) {
			mOrig = parseEq(it.eq.displayed);
			mCur = cloneBoard(mOrig);
		} else {
			mOrig = null;
			mCur = null;
		}
		if (browser) window.scrollTo({ top: 0, behavior: 'smooth' });
		if (
			browser &&
			it &&
			!it.eq &&
			it.problem &&
			it.problem.type !== 'choice' &&
			window.matchMedia?.('(hover: hover)').matches
		) {
			tick().then(() => inputEl?.focus());
		}
	}

	/* ───────── 판정 ───────── */

	function settle(mark: Mark, msg: string, ok: boolean) {
		if (judged) return;
		judged = true;
		marks = [...marks.slice(0, pos), mark, ...marks.slice(pos + 1)];
		feedback = { msg, ok };
		// 문제 단위 계측 — 어떤 문제에서 틀리고 힌트를 쓰는지가 은행 품질 관리의 실측 근거
		const it = queue[pos];
		if (it) {
			track('problem_result', {
				kind: it.kind,
				id: it.problem?.id ?? `${it.kind}-${it.index}`,
				correct: ok,
				hints: hintsUsed,
				wrong: wrongAttempts,
				bonus: it.bonus,
				day: dayNum
			});
		}
		recordSolve(ok, hintsUsed);
		persist();
		if (it) reportResult(it.problem?.id ?? `${it.kind}-${it.index}`, ok);
	}

	/* ───────── 정답률 ─────────
	   내 8점이 잘한 건지 알 수 없으면 어려운 문제를 맞힌 것도 자랑이 못 된다.
	   숫자만 보내고 숫자만 받는다 — 누가 풀었는지는 보내지 않는다.
	   실패하면 그냥 안 보여준다. 정답률은 곁가지지 본 기능이 아니다. */
	let accuracy = $state<number | null>(null);

	/* 알림을 권할 수 있는 브라우저인지는 화면이 뜬 뒤에야 알 수 있다(권한 상태·standalone 여부). */
	let offerPush = $state(false);


	async function reportResult(id: string, ok: boolean) {
		accuracy = null;
		try {
			const res = await fetch('/api/stat', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ id, correct: ok })
			});
			if (!res.ok) return;
			const data = await res.json();
			if (typeof data?.accuracy === 'number') accuracy = data.accuracy;
		} catch {
			/* 오프라인이거나 KV가 흔들릴 때 — 조용히 넘어간다 */
		}
	}

	function submitText() {
		if (judged || !current?.problem || !answerValue.trim()) return;
		if (isCorrectText(current.problem, answerValue)) {
			settle(
				hintsUsed === 0 && wrongAttempts === 0 ? 'clean' : 'hinted',
				hintsUsed === 0 && wrongAttempts === 0 ? '딸깍! 맞혔어요' : '맞혔어요',
				true
			);
		} else {
			wrongAttempts += 1;
			feedback = {
				msg: wrongNote(current.problem, answerValue) ?? (isCloseAnswer(current.problem, answerValue) ? '거의 다 왔어요' : '아직이에요 — 다시 들여다볼까요?'),
				ok: false
			};
		}
	}

	function submitChoice(i: number) {
		if (judged || !current?.problem) return;
		picked = i;
		const ok = i === current.problem.answerIndex;
		if (ok)
			settle(
				wrongAttempts === 0 ? 'clean' : 'hinted',
				wrongAttempts === 0 ? '딸깍! 맞혔어요' : '맞혔어요',
				true
			);
		else {
			wrongAttempts += 1;
			// 처음 고른 오답만 보낸다 — 「가장 많이 고른 오답」 재료(api/stat). 두 번째는 소거가 섞여 판단이 흐려진다
			if (wrongAttempts === 1)
				fetch('/api/stat', {
					method: 'POST',
					headers: { 'content-type': 'application/json' },
					body: JSON.stringify({ id: current.problem.id, wrongPick: i })
				}).catch(() => {});
			// 한 번 더 고를 기회를 주되, 남은 보기가 정답 하나뿐이면 주지 않는다.
			// O/X 문제(보기 2개)에서 재시도를 주면 소거법으로 반드시 맞아 절대 틀릴 수 없었다.
			if (wrongAttempts >= maxWrong(current.problem.choices?.length))
				settle('miss', '정답을 확인했어요', false);
			else feedback = { msg: wrongNote(current.problem, current.problem.choices?.[i]) ?? '아쉬워요 — 한 번 더 골라볼까요?', ok: false };
		}
	}

	/** 객관식 오답 허용 횟수 — 소거법으로 정답이 확정되기 전까지만 (보기 2개면 재시도 없음) */
	function maxWrong(choiceCount: number | undefined): number {
		return Math.max(1, Math.min(2, (choiceCount ?? 4) - 1));
	}

	/* ───────── 전개도 해설용 접기 ───────── */
	let cubeFold = $state(0);
	let cubeRotX = $state(-22);
	let cubeRotY = $state(-38);
	let cubeSmooth = $state(true);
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

	/** 전개도는 그림 보기라 별도 판정이 필요하다(문제 구조가 Problem이 아니다) */
	function submitCube(i: number) {
		if (judged || !current?.cube) return;
		picked = i;
		if (i === current.cube.answer)
			settle(
				wrongAttempts === 0 ? 'clean' : 'hinted',
				wrongAttempts === 0 ? '딸깍! 맞혔어요' : '맞혔어요',
				true
			);
		else {
			wrongAttempts += 1;
			if (wrongAttempts >= maxWrong(current.cube.options?.length))
				settle('miss', '정답을 확인했어요', false);
			else feedback = { msg: '아쉬워요 — 한 번 더 골라볼까요?', ok: false };
		}
	}

	/** 11/24 새 유형(글자 섞기 · 그림 방정식 · 스도쿠)은 카드가 스스로 판정하고 결과만 알린다 — 오답 횟수 제한은 글자 답과 같이 없다 */
	function cardSolved() {
		if (judged) return;
		const clean = hintsUsed === 0 && wrongAttempts === 0;
		settle(clean ? 'clean' : 'hinted', clean ? '딸깍! 맞혔어요' : '맞혔어요', true);
	}
	function cardWrong(why?: string | null) {
		if (judged) return;
		wrongAttempts += 1;
		feedback = { msg: why || '아직이에요 — 다시 들여다볼까요?', ok: false };
	}

	function showHint() {
		if (judged || !hintList || hintsUsed >= hintList.length) return;
		if (!hintUnlocked(hintsUsed, elapsedMs, wrongAttempts)) return;
		hintsUsed += 1;
	}

	function giveUp() {
		if (judged) return;
		if (current?.eq && mOrig) {
			clearTimeout(mRevertTimer);
			// 정답으로 확 바뀌면 원래 문제가 뭐였는지 알 수 없다 —
			// 원래 배치에서 성냥이 날아가 정답 자리에 안착하는 연출로 보여준다
			mAnimFrom = cloneBoard(mOrig);
			mCur = parseEq(current.eq.solution);
			mPicked = null;
		}
		settle('miss', '정답을 확인했어요', false);
	}

	/* ───────── 성냥개비 ───────── */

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
		if (isSolved(mOrig, mCur))
			settle(
				mMisses === 0 ? 'clean' : 'hinted',
				mMisses === 0 ? '딸깍! 맞혔어요' : '맞혔어요',
				true
			);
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

	/* ───────── 진행 ───────── */

	function next() {
		// 문제 단위로 끊어 더한다 — 구간 상한(10분)이 문제 하나 기준으로 걸리게
		flushTimer();
		if (pos + 1 < queue.length) {
			pos += 1;
			persist();
			resetProblem();
			startTimer();
		} else {
			justDone = true;
			phase = 'done';
			persist(true);
			completeDailySession(dayNum);
			loadTomorrowTeaser();
			// 완주 퍼널의 끝 — 점수와 걸린 시간을 함께 보내 분포를 본다.
			//
			// push·platform을 여기서 함께 보낸다. push_offer·install_offer·prompt_skip은
			// 조건이 맞는 사람에게만 찍혀서 완주자 79명 중 최소 16명(20%)이 어느 계측에도
			// 없었다 — 「돌아올 장치를 못 본 사람」이 안 보이면 재방문 11%의 원인을 못 가른다.
			// 완주는 모두가 지나는 유일한 지점이라 여기가 100%를 덮는다.
			track('daily_complete', {
				score: correctCount,
				total: DAILY_SIZE,
				seconds: Math.round(sessionMs / 1000),
				push: pushSkipReason(dayNum) ?? 'ok',
				platform: platformOf(navigator.userAgent, navigator.maxTouchPoints ?? 0)
			});
			if (browser) window.scrollTo({ top: 0, behavior: 'smooth' });
		}
	}

	/* ───────── 이탈 지점 (analytics.ts leaveEventName) ─────────
	 * 푸는 도중 화면이 가려지거나 떠나는 순간 자리와 상태를 찍고, 돌아오면 같은 꼴의 back을 찍는다.
	 * leftAt이 찍어 둔 이름이다 — 가려짐과 pagehide가 연달아 와도 한 번만, 돌아왔을 때만 짝을 맞춘다. */
	let leftAt: { pos: number; judged: boolean; tried: boolean } | null = null;
	let dwellSent = false;

	function markLeave() {
		if (phase !== 'play' || leftAt) return;
		leftAt = {
			pos,
			judged,
			// 오답·힌트·성냥 옮기다 틀림·입력해 둔 답·집어 든 성냥 — 하나라도 있으면 해 보다 막힌 것이다
			tried: wrongAttempts > 0 || hintsUsed > 0 || mMisses > 0 || !!answerValue.trim() || !!mPicked
		};
		track(leaveEventName('leave', leftAt.pos, leftAt));
		// 1번 처음봄은 머문 시간도 — 돌아왔다 다시 떠나면 startedAt에 자리 비운 시간이 섞이니 처음 한 번만
		if (pos === 0 && !leftAt.judged && !leftAt.tried && !dwellSent) {
			dwellSent = true;
			track(openDwellEventName(Date.now() - startedAt));
		}
	}

	function markBack() {
		if (!leftAt) return;
		track(leaveEventName('back', leftAt.pos, leftAt));
		leftAt = null;
	}

	// 푸는 화면 · 결과에서 뒤로가기(휴대폰)나 나가기 · 로고는 홈 화면으로 — 페이지를 떠나지 않는다(11/12 점검)
	const ph = playHistory(() => {
		if (phase === 'play') quit();
		else if (phase === 'done') {
			phase = 'home';
			savedProgress = readDailyProgress(dayNum);
			if (browser) window.scrollTo({ top: 0 });
		}
	});

	function quit() {
		// 로고를 눌러 홈으로 나가는 것도 푸는 화면을 떠난 것이다 — 이어 풀면 startOrResume이 back을 찍는다
		markLeave();
		flushTimer();
		persist();
		phase = 'home';
		savedProgress = readDailyProgress(dayNum);
		if (browser) window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	/* ───────── 내일의 갈고리 ─────────
	   완주 화면이 카운트다운 한 줄로 끝나면 다시 올 이유가 남지 않는다.
	   세트는 날짜로 결정되니 내일 것을 지금 계산할 수 있다 — 답이 아니라 '결'만 흘린다. */

	let tomorrow = $state<Teaser | null>(null);

	async function loadTomorrowTeaser() {
		try {
			const [p, t] = await Promise.all([import('$lib/problems'), import('$lib/trivia')]);
			const picks = buildDailySetStable(
				p.PROBLEMS,
				t.TRIVIA,
				MATCH_TOTAL,
				dayNum + 1,
				(x) => p.fieldOfChip(x.chip),
				(x) => x.category ?? '기타',
				bankSizesAt,
				isOpener
			);
			// 유형 이름 셋이던 것을 첫 발견형 문제의 예시 한 줄로 바꿨다(teaser.ts)
			const first = picks.find((q) => q.kind === 'discover');
			tomorrow = first ? teaserOf(p.PROBLEMS[first.index]) : null;
		} catch {
			/* 예고는 있으면 좋은 것 — 실패해도 결과 화면은 그대로 */
		}
	}

	/** 매일 아침 9시 반복 일정. 백엔드 없이 만들 수 있는 유일한 재방문 알림이다. */
	const CRLF = String.fromCharCode(13, 10); // ics는 CRLF 줄바꿈을 요구한다

	function downloadReminder() {
		track('reminder_download', { streak: doneStats.streak });
		// dayNum+1 자정(KST)에서 9시간 뒤 = 내일 오전 9시 KST
		const start = new Date((dayNum + 1) * 86400000 - 9 * 3600 * 1000 + 9 * 3600 * 1000);
		const z = (n: number) => String(n).padStart(2, '0');
		const stamp = (d: Date) =>
			`${d.getUTCFullYear()}${z(d.getUTCMonth() + 1)}${z(d.getUTCDate())}T${z(d.getUTCHours())}${z(d.getUTCMinutes())}00Z`;
		const ics = [
			'BEGIN:VCALENDAR',
			'VERSION:2.0',
			'PRODID:-//ddalkkak//daily//KO',
			'BEGIN:VEVENT',
			'UID:daily-puzzle@ddalkkak.app',
			`DTSTAMP:${stamp(new Date())}`,
			`DTSTART:${stamp(start)}`,
			'DURATION:PT10M',
			'RRULE:FREQ=DAILY',
			'SUMMARY:딸깍 — 오늘의 두뇌 퍼즐 10문제',
			'DESCRIPTION:매일 자정에 새 문제가 열립니다. https://ddalkkak.app',
			'URL:https://ddalkkak.app',
			'BEGIN:VALARM',
			'TRIGGER:PT0M',
			'ACTION:DISPLAY',
			'DESCRIPTION:딸깍 — 오늘의 10문제',
			'END:VALARM',
			'END:VEVENT',
			'END:VCALENDAR'
		].join(CRLF);
		const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
		const a = document.createElement('a');
		a.href = url;
		a.download = 'ddalkkak-daily.ics';
		a.click();
		URL.revokeObjectURL(url);
		toast('캘린더 앱에서 열면 매일 아침 알려줘요');
	}

	/* ───────── 공유 ───────── */

	// 워들 문법: 회차 + 이모지 궤적 + 점수. 점수만 보내면 받는 사람에게 비교 기준이 없다.
	let gridRow = $derived(shareGrid(marks));
	let shareText = $derived(
		shareMessage({
			puzzleNo,
			marks,
			correct: correctCount,
			total: DAILY_SIZE,
			elapsedMs: sessionMs,
			streak: doneStats.streak,
			origin: browser ? location.origin : '',
			vs: vsOutcome ? vs : null
		})
	);

	/**
	 * 데스크톱에서는 「결과 복사」가 1순위다.
	 *
	 * 완주자의 53%가 데스크톱인데 거기서는 canShare({files})가 대개 false라
	 * shareResult가 텍스트 경로로 가고, 그건 OS 공유 시트를 띄운다. 파일을 못 받는
	 * 시트를 띄웠다가 닫는 것보다 클립보드가 낫다.
	 */
	let 복사우선 = $state(false);
	$effect(() => {
		if (browser) 복사우선 = !window.matchMedia('(pointer: coarse)').matches;
	});

	async function copyLink() {
		track('share_click', { method: 'copy', score: correctCount });
		try {
			await navigator.clipboard.writeText(shareText);
			toast('결과가 복사됐어요 (링크 포함)');
		} catch {
			// clipboard API가 없는 구형·인앱 브라우저 폴백
			try {
				const ta = document.createElement('textarea');
				ta.value = shareText;
				ta.style.position = 'fixed';
				ta.style.opacity = '0';
				document.body.appendChild(ta);
				ta.select();
				document.execCommand('copy');
				ta.remove();
				toast('결과가 복사됐어요 (링크 포함)');
			} catch {
				toast('복사에 실패했어요');
			}
		}
	}

	async function shareNative() {
		track('share_click', { method: 'native', score: correctCount });
		const outcome = await shareResult(
			{
				title: `딸깍 #${puzzleNo}`,
				scoreLabel: `${correctCount} / ${DAILY_SIZE}`,
				emojiRow: gridRow,
				subLine: sessionMs > 0 ? `${todayLabel} · ${formatDuration(sessionMs)}` : `${todayLabel}의 10문제`,
				// 링크에 내 기록이 도전장으로 실린다 — 카드도 겨루자고 말한다
				cta: vs ? `친구 ${vs.correct}/${DAILY_SIZE}에 도전했어. 너는?` : '같은 10문제, 이 기록 깰 수 있어?'
			},
			shareText
		);
		track('share_result', { outcome });
		const msg = outcomeMessage(outcome);
		if (msg) toast(msg);
	}

	function toast(msg: string) {
		toastMsg = msg;
		clearTimeout(toastTimer);
		toastTimer = setTimeout(() => (toastMsg = ''), 1800);
	}

	/* ───────── 초기화 ───────── */

	let savedProgress = $state<DailyProgress>({ pos: 0, marks: [], done: false });
	// pos는 '다음'을 눌러야 오르므로 1번만 풀고 나간 경우 pos=0, marks만 1개다 — marks 기준이 맞다
	let resumable = $derived(savedProgress.marks.length > 0 && !savedProgress.done);
	/** 오늘 아직 아무것도 안 한 사람 — 이들에겐 설명보다 문제를 먼저 보여준다.
	 *  진행 상황(카운트다운·진행 틱)은 아직 아무 의미가 없어 첫 화면만 높이고 있었다. */
	let untouched = $derived(!resumable && !savedProgress.done);

	/* 헤더 로고 클릭 → 랜딩 화면으로(진행은 저장). 이미 /에 있으면 링크가 죽은 버튼이라 신호로 받는다. */
	let logoSeen = -1;
	$effect(() => {
		const n = $logoClicks;
		if (logoSeen === -1) {
			logoSeen = n; // 마운트 시점 값과 동기화 — 다른 페이지에서 눌린 횟수에 반응하지 않게
			return;
		}
		if (n === logoSeen) return;
		logoSeen = n;
		if (phase !== 'home') ph.leave();
	});

	/** 오늘 이전에 푼 적이 있는가 — 재방문자에게만 홈 설치 안내를 띄우는 판단에 쓴다 */
	let returningVisitor = $state(false);

	/* ── 결과 화면 기록: 연속·누적은 completeDailySession이 쌓는 ddal.stats에서, 어제 점수는 어제 진행에서 ── */
	let doneStats = $state({ streak: 0, played: 0, yesterday: -1, best: 0 });
	$effect(() => {
		if (phase !== 'done' || !browser) return;
		let s: { dayStreak?: number; played?: number } | null = null;
		try {
			s = JSON.parse(localStorage.getItem('ddal.stats') || 'null');
		} catch {
			s = null;
		}
		const y = readDailyProgress(dayNum - 1);
		doneStats = {
			streak: s?.dayStreak || 1,
			played: s?.played || 1,
			yesterday: y.done ? y.marks.filter((m) => m !== 'miss').length : -1,
			// 오늘 이전의 최고 기록 — 기록이 없던 시절에 푼 날은 자연히 빠진다
			best: bestDailyTime(dayNum) ?? 0
		};
	});

	/* 걸린 시간 표시. 기록이 없던 시절에 완주한 날은 0이라 아예 감춘다. */
	let timeLabel = $derived(sessionMs > 0 ? formatDuration(sessionMs) : '');
	let timeNote = $derived.by(() => {
		if (!sessionMs || !doneStats.best) return '';
		const diff = doneStats.best - sessionMs;
		if (diff > 0) return `최고 기록! ${formatDuration(diff)} 단축`;
		if (diff === 0) return '최고 기록과 같아요';
		return `최고 기록보다 ${formatDuration(-diff)} 느려요`;
	});

	/** 가장 약했던 유형 — 결과 화면에서 그 유형 연습으로 이어준다(전부 맞았으면 null) */
	const FILTER_OF: Record<string, string> = { 발견형: 'puzzle', 상식: 'trivia', 성냥개비: 'match', 전개도: 'cube' };
	let weakest = $derived.by(() => {
		const rows = resultRows.filter((r) => FILTER_OF[r.label]);
		let w: (typeof rows)[0] | null = null;
		for (const r of rows) if (!w || r.ok / r.total < w.ok / w.total) w = r;
		return w && w.ok < w.total ? w : null;
	});


	// 내일 문제 미리 풀어 보기(10/22, CLAUDE.md 매일 루틴) — 로컬 dev 서버에서만 ?day=날짜번호로 그날을 연다.
	// 운영 빌드에서는 dev가 false라 이 갈래가 통째로 빠진다
	const todayNum = () => (dev && Number(new URL(location.href).searchParams.get('day'))) || kstDayNumber(Date.now());

	onMount(() => {
		dayNum = todayNum();
		savedProgress = readDailyProgress(dayNum);
		marks = savedProgress.marks;
		pos = savedProgress.pos;
		// 결과 화면을 새로고침해도 걸린 시간이 0으로 사라지지 않게
		sessionMs = savedProgress.elapsedMs ?? 0;
		if (savedProgress.done) {
			phase = 'done';
			loadTomorrowTeaser(); // 결과 화면을 새로고침해도 예고가 남아 있게
		}

		// 설치 안내 노출 조건 — 완주하지 않고 나간 사람도 재방문자로 잡는다
		returningVisitor = hasPlayedBefore(dayNum);

		// 알림을 권할 자리인지 — 권한 상태와 아이폰 홈 화면 여부를 여기서야 볼 수 있다
		offerPush = shouldOfferPush(dayNum);

		challenge = parseChallenge(new URLSearchParams(location.search).get('c'));
		if (challenge) {
			// 같은 회차면 겨루고, 지난 회차면 오늘 문제로 권한다 — 둘의 시작률이 다를 것이라 이름을 가른다
			track(challenge.no === puzzleNumber(dayNum) ? 'challenge_land' : 'challenge_land_old', {
				done: savedProgress.done ? 1 : 0
			});
		}

		// 콘텐츠 페이지의 데일리 버튼(띠·하단)에서 왔으면 소개를 건너뛰고 곧장 시작한다.
		// 누른 25명 중 16명이 여기서 시작 버튼을 또 안 누르고 나갔다(9/07~12, analytics.ts 주석).
		// 완주한 날은 위에서 이미 결과 화면이라 건드리지 않고, 이어풀기·새로 시작은
		// startOrResume이 갈라 준다. cta_go는 「버튼에서 와서 곧장 넘어갔다」의 분모다.
		if (takeGoDaily()) {
			track('cta_go', { done: savedProgress.done ? 1 : 0 });
			if (!savedProgress.done) {
				startOrResume();
				// 11/12 판정: 곧장 온 시작자는 1번에서 58%가 떠났고(홈에서 시작 21%) 95%가 10초 안이었다 —
				// 소개를 건너뛰어 「이게 뭔지」를 못 본 채 1번을 만난다. 1번 위에 오늘 구성 한 줄을 보인다(판정 11/26)
				if (pos === 0) {
					goIntro = true;
					track('p1_intro_seen');
				}
			}
		}

		/* 탭을 떠나면 타이머를 멈춘다. 이게 없으면 앱을 닫아둔 시간까지 다 세어져
		   '오늘 11시간 걸림' 같은 기록이 남는다. pagehide는 모바일에서 탭이
		   그냥 사라질 때 unload보다 확실히 불린다. */
		const pause = () => {
			if (phase !== 'play') return;
			flushTimer();
			persist();
		};
		const onVis = () => {
			if (document.visibilityState === 'hidden') pause();
			else {
				startTimer();
				markBack();
			}
		};
		document.addEventListener('visibilitychange', onVis);
		window.addEventListener('pagehide', pause);

		// 이탈은 캡처 단계에서 가장 먼저 찍는다. gtag도 가려지는 순간 모아 둔 이벤트를 비콘으로
		// 내보내는데, 그 뒤에 쌓인 이벤트는 페이지가 버려지면 못 나간다.
		const onLeave = () => {
			if (document.visibilityState === 'hidden') markLeave();
		};
		window.addEventListener('visibilitychange', onLeave, { capture: true });
		window.addEventListener('pagehide', markLeave, { capture: true });

		const iv = setInterval(() => {
			if (phase === 'play' && !judged) elapsedMs = Date.now() - startedAt;
			// 탭을 열어둔 채 자정을 넘기면 홈에서만 새 날짜로 넘어간다.
			// 세션 중에는 날짜를 고정해 풀던 10문제가 중간에 바뀌지 않게 한다.
			if (phase !== 'play') {
				const today = todayNum();
				if (today !== dayNum) {
					dayNum = today;
					savedProgress = readDailyProgress(today);
					marks = savedProgress.marks;
					pos = savedProgress.pos;
					queue = [];
					phase = savedProgress.done ? 'done' : 'home';
				}
			}
			// KST 자정까지 남은 시간 — epoch에 +9h만 더해 getUTC*로 읽는다.
			// getTimezoneOffset()을 섞으면 로컬 오프셋이 이중으로 들어가(한국에서 +18h) 어긋난다.
			const kst = new Date(Date.now() + 9 * 3600 * 1000);
			const nextMid = Date.UTC(kst.getUTCFullYear(), kst.getUTCMonth(), kst.getUTCDate() + 1);
			const diff = Math.max(0, nextMid - kst.getTime());
			const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
			const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
			const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
			countdown = `${h}:${m}:${s}`;
		}, 1000);
		return () => {
			// 푸는 도중 다른 페이지로 옮겨 가면(머리글의 무한 연습·가이드) 여기서 떠난다
			markLeave();
			clearInterval(iv);
			document.removeEventListener('visibilitychange', onVis);
			window.removeEventListener('pagehide', pause);
			window.removeEventListener('visibilitychange', onLeave, { capture: true });
			window.removeEventListener('pagehide', markLeave, { capture: true });
		};
	});
</script>

<svelte:head>
	<title>딸깍 퍼즐 — 매일 두뇌 퍼즐 10문제 · 퀴즈 띄우기 · 성냥개비 · 끝말잇기 도구</title>
	<meta
		name="description"
		content="매일 자정 새로 열리는 두뇌 퍼즐 10문제(글자 섞기·상식·그림 방정식·발견형·성냥개비·전개도). 수업·모임에서 TV로 띄우는 퀴즈, 성냥개비 정답 찾기, 끝말잇기 단어 찾기 같은 무료 도구도 있어요. 문제마다 검수하고 해설을 달아요."
	/>
	<link rel="canonical" href="https://ddalkkak.app/" />
	<meta property="og:url" content="https://ddalkkak.app/" />
	<meta property="og:title" content="딸깍 퍼즐 — 매일 두뇌 퍼즐 10문제와 무료 퀴즈 도구" />
	<meta
		property="og:description"
		content="하루 10문제와 퀴즈 띄우기 · 성냥개비 정답 찾기 · 끝말잇기 단어 찾기 도구."
	/>
</svelte:head>

{#if phase === 'home'}
	<!-- 새 소식 시트는 첫 화면에서만 — 결과 화면 위로 올라와 결과를 가렸다(10/14 확인) -->
	<NewsSheet />
	<NewsBar />
	<!-- ① 히어로 -->
	<section class="hero-card rise">
		<div class="mark"><Bulb size={44} /></div>
		<h1 class="slogan rise" style="--i:1">매일 두뇌를 깨우는<br /><b>10분의 딸깍</b></h1>
		<p class="tagline rise" style="--i:2">규칙을 발견하는 순간, 머릿속에서 딸깍 소리가 나요.</p>

		<div class="date rise" style="--i:3" class:solo={untouched}>{todayLabel}</div>

		<!-- 아직 시작 안 한 사람에게 "다음 문제까지 07:23"과 빈 점 열 개는 혼란일 뿐이다.
		     이 둘을 접어 첫 화면을 낮추면 아래 맛보기 문제가 스크롤 없이 보인다. -->
		{#if !untouched}
			<div class="countdown">다음 문제까지 {countdown || '--:--:--'}</div>

			<div class="ticks home-ticks" aria-label="오늘 {DAILY_SIZE}문제 중 {savedProgress.marks.length}문제 완료">
				{#each Array(DAILY_SIZE) as _, i (i)}
					<span
						class="tick"
						class:done={i < savedProgress.marks.length}
						class:current={resumable && i === savedProgress.pos}
					></span>
				{/each}
			</div>
		{/if}

		<!-- 도전장: 친구가 몇 점이었는지 알고 시작해야 겨루는 게 된다. 버튼 바로 위에 둔다. -->
		{#if challenge && !savedProgress.done}
			<div class="challenge">
				<p class="ch-h">친구가 보낸 도전장</p>
				<p class="ch-rec">
					딸깍 #{challenge.no} · <b>{challenge.correct}/{DAILY_SIZE}</b>{challenge.secs
						? ` · ${formatDuration(challenge.secs * 1000)}`
						: ''}
				</p>
				{#if !vs}
					<p class="ch-old">그날 문제는 지났어요. 오늘 문제로 겨뤄 보세요</p>
				{/if}
			</div>
		{/if}

		<button class="cta" onclick={startOrResume} disabled={loading}>
			{#if loading}
				불러오는 중…
			{:else if savedProgress.done}
				오늘의 결과 보기 <span class="arr nudge-arrow" aria-hidden="true">→</span>
			{:else if resumable}
				<span class="cta-main">이어서 풀기 <span class="arr nudge-arrow" aria-hidden="true">→</span></span>
				<span class="cta-sub">{Math.min(savedProgress.marks.length, DAILY_SIZE)} / {DAILY_SIZE}문제 풀었어요</span>
			{:else if challenge}
				도전 받고 10문제 시작 <span class="arr nudge-arrow" aria-hidden="true">→</span>
			{:else}
				오늘의 10문제 시작하기 <span class="arr nudge-arrow" aria-hidden="true">→</span>
			{/if}
		</button>

		<p class="composition">{compositionShort}</p>

		<!-- 한 번이라도 와 본 사람에게만 — 첫 방문자의 첫인상은 건드리지 않는다 -->
		<InstallHint {dayNum} returning={returningVisitor} />
	</section>


	<!-- v2(10/14): ② 「네 가지」 카드(링크 없음) · ③ 「더 풀고 싶다면?」 6칸 · ⑤ 분야 칩 19개가 모두
	     「유형으로 들어가기」였다. 놀이 고르기 카드 하나로 합친다. 카드는 어디서 눌러도
	     그 유형의 홈으로 간다(GameCards). 상식 분야 19개는 상식 홈(/trivia#fields)에 있다.
	     11/17: 첫 화면의 「오늘의 미션」 세 칸(10문제 · 성냥 · 초성)은 걷었다 — 성냥은 10문제 안의 유형이고
	     초성은 따로 노는 놀이라 「오늘 할 일」로 나란히 둘 까닭이 없다(사용자 지시). -->
	<div class="adwrap rise" style="--i:2"><AdSlot label="랜딩 중단" /></div>

	<section class="hsec rise" style="--i:3">
		<h2 class="sec-h">놀이 고르기</h2>
		<GameCards counts={KIND_COUNT} />
		<!-- 상식 새 분야(11/12) — 카드는 상식 홈으로만 가서 새 분야까지 두 번 눌러야 했다 -->
		<div class="new-fields">
			<a class="tools-in tap" href="/play?filter=trivia&field=flag" onclick={() => track('new_field_home', { field: 'flag' })}>
				<span><b>국기 퀴즈</b>새 분야 · 20문제</span>
				<span class="ar" aria-hidden="true">→</span>
			</a>
			<a class="tools-in tap" href="/play?filter=trivia&field=capital" onclick={() => track('new_field_home', { field: 'capital' })}>
				<span><b>수도 퀴즈</b>새 분야 · 20문제</span>
				<span class="ar" aria-hidden="true">→</span>
			</a>
		</div>
		<!-- 많이 찾는 분야(11/18 사용자 요청) — 검색 착지 쪽으로 가는 안쪽 길. 카드가 아니라 한 줄 글 링크 -->
		<p class="field-links">
			<span class="fl-h">많이 찾는 분야</span>
			<a href="/trivia/idiom" onclick={() => track('home_field_link', { field: 'idiom' })}>사자성어</a>
			<a href="/trivia/literature" onclick={() => track('home_field_link', { field: 'literature' })}>문학</a>
			<a href="/trivia/general" onclick={() => track('home_field_link', { field: 'general' })}>상식</a>
			<a href="/trivia/sports" onclick={() => track('home_field_link', { field: 'sports' })}>스포츠</a>
		</p>
		<!-- 도구 모음(11/4) — 띄우기 · 만들기 · 학습지 · 찾기. 놀이 카드 아래 한 줄로 들어가는 길 -->
		<a class="tools-in tap" href="/tools" onclick={() => track('tools_in_home')}>
			<span><b>수업 · 모임에 쓰는 도구</b>퀴즈 띄우기 · 문제 만들기 · 학습지 인쇄</span>
			<span class="ar" aria-hidden="true">→</span>
		</a>
	</section>

	<div class="adwrap rise" style="--i:4"><AdSlot label="랜딩 하단" /></div>

	<!-- ⑥ 짧은 소개. 8/24에 애드센스 대응으로 소개 다섯 꼭지(2,216자)와 읽을거리 카드 3편을
	     「더 풀고 싶다면?」 위에 두었는데, 놀러 온 사람에게는 스크롤만 길었다(9/30 사용자 지적).
	     긴 글은 /about으로 옮기고 여기엔 짧은 세 단락(무엇 · 놀이 · 운영, 11/30 애드센스 P1-1)과 글 제목만 남긴다. 순서도 맨 아래로. -->
	<section class="hsec intro article rise" style="--i:4">
		<h2>딸깍은 이런 곳이에요</h2>
		<p class="lead">
			한국어로 즐기는 두뇌 퍼즐 사이트예요. 매일 자정마다 글자 섞기 · 상식 · 그림 방정식
			· 쌓기나무 · 규칙 찾기 · 성냥개비 · 전개도에 보너스 한 문제까지 열 문제가 열리고, 그날 온 사람은 모두 같은
			문제를 풀어요.
		</p>
		<p>
			열 문제 말고도 <a href="/chosung">초성퀴즈</a> · <a href="/kkeut">끝말잇기</a> ·
			<a href="/crossword">가로세로 낱말퍼즐</a>을 따로 즐길 수 있어요. 가입도 결제도 없어요.
		</p>
		<p>
			문제는 하나하나 직접 풀어 보고 내며, 다 풀면 해설을 볼 수 있어요. 풀다 걸린 곳을 고친 내용은
			<a href="/news/fixes">다듬은 기록</a>에 남겨요. <a href="/about">딸깍 소개 더 보기 →</a>
		</p>
		{#if data.latest?.length}
			<ul class="reads">
				{#each data.latest as a (a.slug)}
					<li><a href="/read/{a.slug}">{a.title.split(' — ')[0]}</a></li>
				{/each}
			</ul>
		{/if}
	</section>
{:else if phase === 'play' && current}
	<div class="topbar">
		<button class="exit" onclick={ph.leave}><span class="ar" aria-hidden="true">←</span>나가기</button>
		<span class="type-chip" class:bonus={current.bonus}>{typeChip}</span>
	</div>

	<div class="ticks" aria-label="{pos + 1}번째 문제 / 총 {queue.length}문제">
		{#each Array(queue.length) as _, i (i)}
			<span class="tick" class:done={!!marks[i]} class:current={i === pos}></span>
		{/each}
	</div>

	{#if goIntro && pos === 0 && !judged}
		<p class="go-intro">오늘의 10문제 · {compositionShort}</p>
	{/if}

	{#key pos}
		<section
			class="card q-enter"
			class:bonus={current.bonus}
			class:hit={judged && feedback?.ok}
			class:miss={feedback && !feedback.ok}
		>
			<!-- 10/20 딸깍 5단계: 문제마다 단계(새싹~고수)를 보여 준다 — 성냥 · 전개도는 아직 단계가 없다 -->
			{#if !current.bonus && (current.problem?.chip || cardTier)}
				<div class="chiprow">
					{#if cardTier}<span class="tier-chip lv{cardTier}">{tierName(cardTier)}</span>{/if}
					{#if current.problem?.chip}<span class="cat-chip">{playChip(current.problem)}</span>{/if}
				</div>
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
					<div class="qtext">성냥 <b>하나만</b> 옮겨 식을 참으로 만드세요.</div>
					<div class="board-wrap">
						<MatchstickBoard
							board={mCur}
							picked={mPicked}
							onstick={handleStick}
							animateFrom={mAnimFrom}
							label={current.eq.displayed.replace('-', '−')}
						/>
					</div>
					<!-- 풀고 나서도 「집으세요」가 남았고, 성냥 쪽(/matchstick)과 말이 달랐다(11/12 점검) -->
					{#if !judged}
						<p class="guide" class:on={mPicked}>
							{mPicked ? '집었어요 — 놓을 빈 자리를 눌러요' : '옮길 성냥을 눌러 집어요'}
						</p>
					{/if}
				{:else if current.scramble}
					<ScrambleCard data={current.scramble} {judged} onwrong={cardWrong} onsolve={cardSolved} />
				{:else if current.equation}
					<EquationCard data={current.equation} {judged} onwrong={cardWrong} onsolve={cardSolved} />
				{:else if current.stack}
					<StackDayCard data={current.stack} {judged} onwrong={cardWrong} onsolve={cardSolved} />
				{:else if current.sudoku}
					<SudokuCard data={current.sudoku} {judged} onwrong={cardWrong} onsolve={cardSolved} />
				{:else if current.problem}
					{#each current.problem.blocks as b, i (i)}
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

			{#if current.cube}
				<div class="cubeopts">
					{#each current.cube.options as opt, i (i)}
						<button
							class="cubeopt"
							class:ok={judged && i === current.cube.answer}
							class:bad={picked === i && i !== current.cube.answer}
							class:pop-ok={judged && i === current.cube.answer}
							class:shake={picked === i && i !== current.cube.answer}
							disabled={judged}
							onclick={() => submitCube(i)}
						>
							<span class="badge">{['A', 'B', 'C', 'D'][i]}</span>
							<CubeDie view={opt} size={84} />
						</button>
					{/each}
				</div>
			{/if}

			{#if current.problem && !current.eq}
				{#if current.problem.type === 'choice'}
					<div class="choices">
						{#each current.problem.choices ?? [] as c, i (i)}
							<button
								class="choice"
								class:ok={judged && i === current.problem.answerIndex}
								class:bad={picked === i && i !== current.problem.answerIndex}
								class:pop-ok={judged && i === current.problem.answerIndex}
								class:shake={picked === i && i !== current.problem.answerIndex}
								disabled={judged}
								onclick={() => submitChoice(i)}
							>
								<span class="badge">{['A', 'B', 'C', 'D', 'E'][i]}</span>
								<span class="ctext">{c}</span>
								{#if judged && i === current.problem.answerIndex}<span class="mark">✓</span>
								{:else if picked === i && i !== current.problem.answerIndex}<span class="mark bad"
										>✕</span
									>{/if}
							</button>
						{/each}
					</div>
				{:else}
					<input
						type="text"
						bind:this={inputEl}
						bind:value={answerValue}
						placeholder={answerPlaceholder(current.problem)}
						aria-label="정답 입력"
						autocomplete="off"
						disabled={judged}
						onkeydown={(e) => e.key === 'Enter' && submitText()}
					/>
					{#if pickOptions(current.problem)}<PickChips options={pickOptions(current.problem)!} bind:value={answerValue} disabled={judged} />{/if}
				{/if}
			{/if}

			{#if !judged && hintList}
				<div class="hint-row">
					<div class="dots" aria-hidden="true">
						{#each hintList as _, i (i)}
							<span class="dot" class:on={i < hintsUsed}></span>
						{/each}
					</div>
					<button
						class="hint-btn"
						disabled={hintsUsed >= hintList.length || !hintUnlocked(hintsUsed, elapsedMs, wrongAttempts)}
						onclick={showHint}
					>
						{hintsUsed >= hintList.length
							? '힌트 다 봤어요'
							: hintUnlocked(hintsUsed, elapsedMs, wrongAttempts)
								? `힌트 보기 (${hintsUsed + 1}/${hintList.length})`
								: `${hintWaitSec}초 뒤 힌트`}
					</button>
				</div>
			{/if}

			{#each shownHints as h, i (i)}
				<div class="hint-box">{h}</div>
			{/each}

			{#if feedback}
				<div class="feedback" class:ok={feedback.ok} bind:this={feedbackEl}>
					<span class="fmark"
						>{feedback.ok ? '✓' : '✕'}{#if feedback.ok}<span class="burst" aria-hidden="true"
								>{#each Array(8) as _, i (i)}<i style="--i:{i}"></i>{/each}</span
							>{/if}</span
					>
					<span>{feedback.msg}</span>
				</div>
			{/if}

			<!-- 정답률: 표본이 모인 문제에만 뜬다. 어려운 문제를 맞힌 것이 자랑이 되게. -->
			{#if judged && accuracy !== null}
				<p class="accuracy" class:hard={accuracy <= 40}>
					{accuracyLabel(accuracy)}
				</p>
			{/if}

			{#if judged}
				{#if current.problem && current.problem.type !== 'choice' && feedback && !feedback.ok}
					<div class="answer-line">정답은 <b>{current.problem.answers?.[0]}</b></div>
				{/if}
				<div class="explain rise-soft">
					<b>해설</b>
					{#if current.eq}
						{moveSentence(current.eq)} 그러면 <b>{current.eq.solution.replace('-', '−')}</b>, 참이 돼요.
					{:else if current.cube}
						마주 보는 면은
						{#each current.cube.opposites as [a, b], k (k)}<span class="oppair"
								>{CUBE_FACES[a].name} ↔ {CUBE_FACES[b].name}</span
							>{k < current.cube.opposites.length - 1 ? ', ' : ''}{/each}
						세 쌍이에요. 마주 본 두 면은 한 화면에 같이 보이지 않아요.
						{#each current.cube.options as opt, i (i)}{#if i !== current.cube.answer}{@const w = whyWrong(current.cube, opt)}<span class="eqstep"
									><b>{['A', 'B', 'C', 'D'][i]}</b> — {#if w.kind === 'opp'}마주 보는 {CUBE_FACES[w.a].name} ↔ {CUBE_FACES[w.b].name} 두 면이 같이 보여요 — 주사위에선 안 돼요{:else}만들 수 있는 모양을 거울에 비춘 것이라 세 면이 도는 방향이 반대예요{/if}</span
								>{/if}{/each}
					{:else if current.scramble}
						정답은 <b>{current.scramble.word}</b> ({current.scramble.category}). {current.scramble.hint}
					{:else if current.equation}
						{#each current.equation.steps as s, k (k)}<span class="eqstep">{s}</span>{/each}
					{:else if current.stack}
						<div class="stackx">{@html stackExplain(current.stack)}</div>
					{:else if current.sudoku}
						{@const fs = firstStep(current.sudoku)}
						{#if fs}<span class="eqstep"
								>첫 수: <b>{Math.floor(fs.cell / current.sudoku.size) + 1}행 {(fs.cell % current.sudoku.size) + 1}열</b>은 같은 가로줄 · 세로줄 · 묶음에 이미 {fs.seen.join(' · ')}까지 다 있어서 남는 수는 <b>{fs.value}</b>뿐이에요.</span
							>{/if}
						가로줄 · 세로줄 · 굵은 칸 묶음에 하나씩 빠진 수를 찾아 채우면 돼요. 이렇게 한 칸씩 정해 가면 끝까지 풀려요 — <a href="/read/sudoku-tips">스도쿠 요령</a>. 판에 정답을 채워 두었어요.
					{:else if current.problem}
						{@html current.problem.explain}
					{/if}
				</div>

				<!-- 말로 설명하면 안 와닿는다. 실제로 접히는 걸 보여준다. -->
				{#if current.cube}
					<div class="foldbox">
						<button class="foldbtn" onclick={() => { cubeSmooth = true; cubeFold = cubeFold > 0.5 ? 0 : 1; }}>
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
								smooth={cubeSmooth}
							/>
						</div>
						<p class="foldhint">그림을 끌면 돌려볼 수 있어요.</p>
					</div>
				{/if}
				{#if current.problem}
					<SendProblem id={current.problem.id} mark={marks[pos] ?? null} from="daily" />
				{/if}
				<button class="submit" onclick={next}>
					{pos + 1 < queue.length ? '다음' : '결과 보기'}
				</button>
			{:else if current.eq}
				<div class="dual">
					<button class="ghost" disabled={!mPicked} onclick={resetBoard}>처음부터</button>
					<button class="ghost" onclick={giveUp}>모르겠어요</button>
				</div>
			{:else if current.cube || current.scramble || current.equation || current.stack || current.sudoku || current.problem?.type === 'choice'}
				<!-- 보기를 눌러 답하는 유형에는 제출 버튼이 필요 없다 -->
				<button class="ghost wide" onclick={giveUp}>모르겠어요</button>
			{:else}
				<div class="dual">
					<button class="ghost" onclick={giveUp}>모르겠어요</button>
					<button class="submit inline" onclick={submitText}>확인</button>
				</div>
			{/if}
		</section>
	{/key}
{:else if phase === 'done'}
	<div class="title">오늘의 결과</div>
	<div class="score" aria-label="{correctCount} / {DAILY_SIZE} 정답">
		<span class="num" class:landed={justDone && shownScore === correctCount} aria-hidden="true">{justDone ? shownScore : correctCount}</span><span class="rest" aria-hidden="true"> / {DAILY_SIZE} 정답</span>
	</div>
	<!-- 8개 이상 맞힌 날 완주 순간에만, 점수가 다 올라간 뒤 한 번 -->
	{#if justDone && correctCount >= 8}
		<Confetti delay={600} />
	{/if}
	<!-- 딸깍 5단계: 몇 개 틀렸는지보다 어디까지 올라갔는지 — 중간에 멈춰도 자기 단계를 찾은 것으로 읽히게 -->
	{#if reachedTier}
		<!-- 10/10인데 「보통 문제까지」라 모자란 것처럼 읽혔다 — 그날 가장 어려운 문제가 보통이었을 뿐이다(11/12 점검) -->
		<p class="reached" class:rise-in={justDone} style="--i: 1">
			{#if marks.length && marks.every((m) => m && m !== 'miss')}오늘 문제를 모두 맞혔어요 · 가장 어려운 문제 <b>{tierName(reachedTier)}</b>
			{:else}오늘은 <b>{tierName(reachedTier)}</b> 문제까지 맞혔어요{/if}
		</p>
	{/if}

	<!-- 걸린 시간은 푸는 동안 숨겨 두었다가 여기서만 공개한다.
	     보면서 풀면 쫓기는 기분이 들어 발견형 퍼즐과 안 맞는다. -->
	{#if timeLabel}
		<div class="took" class:rise-in={justDone} style="--i: 2">
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
				<circle cx="12" cy="13" r="8" />
				<path d="M12 9v4l2.5 2M9 2h6" />
			</svg>
			<b>{timeLabel}</b>
			<span>걸렸어요</span>
		</div>
		{#if timeNote}
			<p class="took-note" class:record={doneStats.best > sessionMs}>{timeNote}</p>
		{/if}
	{/if}

	<!-- 받은 도전장의 결과. 한 줄로만 — 아래 알림 카드의 버튼이 접히는 선 위에 서야 한다(그 주석 참고).
	     되받아 보내는 곳은 공유 칸이고, 거기 문구에도 이 결과가 실린다. -->
	{#if vs && vsOutcome}
		<p class="vs-line" class:win={vsOutcome === 'win'}>
			친구 {vs.correct}/{DAILY_SIZE}{vs.secs ? ` · ${formatDuration(vs.secs * 1000)}` : ''} → <b>{VS_LABEL[vsOutcome]}</b>
		</p>
	{/if}

	<!-- v2(10/14): 유형별 정오표 5줄이 결과 화면 한 장을 차지했다 — 한 줄로 -->
	<div class="rows" class:rise-in={justDone} style="--i: 3">
		{#each resultRows as r (r.label)}
			<span class="row" class:ok={r.ok === r.total}>
				{r.label} <b>{r.ok}/{r.total}</b>
			</span>
		{/each}
	</div>

	<!-- 돌아올 이유를 만드는 자리. 기록을 막 만든 지금이 가장 설득력 있는 순간이라
	     연습 유도보다 위에 둔다. 알림과 설치를 한 화면에서 둘 다 조르면 둘 다 무시당하므로
	     하나만 세운다 — 알림이 가능하면 알림이 먼저다(설치 없이도 되고, 우리가 먼저
	     말을 걸 수 있는 유일한 수단이다). 아이폰은 홈 화면에 추가해야 알림이 되므로
	     그때만 설치 권유가 선다.

	     공유보다 위에 둔다. 아래에 두었을 때 390x844에서 카드가 y=716에 걸려 「알림 받기」
	     버튼이 52px 중 18px만 보였다 — 제목과 설명은 읽히는데 정작 누를 것이 화면 밖이었다.
	     8/26에 다섯 명에게 떴는데 켜기도 닫기도 0이었던 이유다(push_offer는 화면에 그려질 때
	     찍히므로 "봤다"가 아니라 "렌더됐다"는 뜻이다). 공유는 스크롤해서라도 누르지만,
	     알림은 눈에 안 띄면 그걸로 끝이다.

	     8/26 조치로도 부족했다. 9/3에 390x664(아이폰 사파리의 실제 innerHeight)로 다시 재니
	     카드가 y=637에서 시작해 접히는 선까지 27px만 보였고, 안드로이드는 「내일 아침에 알림
	     받기」 버튼이 y=747로 83px 밖이었다. 위에 있던 통계(63)·주간 잔디(48)·다시 보기(46)
	     157px를 건너뛰어 정오표 바로 뒤로 올린다 — 버튼이 y=562로 들어온다. 연속 일수는
	     카드가 streak으로 직접 받아 보여주므로 통계 블록보다 위에 서도 설득력을 잃지 않는다. -->
	{#if offerPush}
		<PushPrompt {dayNum} streak={doneStats.streak} {tomorrow} />
	{:else}
		<InstallPrompt {dayNum} streak={doneStats.streak} />
	{/if}

	<!-- v2(10/14 저녁): 결과 화면이 11가지였다(점수 · 정오표 · 알림 · 통계 3칸 · 주간 잔디 · 다시 보기 · 공유 ·
	     카운트다운 · 예고 · 다음 놀이 · 연습 권유). 알림 카드는 접히는 선 위라는 실측 근거로 그 자리에 두고,
	     공유를 바로 아래로 올린다. 통계 · 잔디 · 다시 보기 · 카운트다운은 「내 기록」 카드 하나로,
	     연습 권유는 「다음 놀이」 안 한 줄로. 주간 잔디는 /record에 그대로 있다. -->
	<!-- 공유될 것을 먼저 보여 준다.
	     여기까지 온 사람은 자기 점수만 봤지 무엇이 전달되는지는 한 번도 못 봤다 —
	     gridRow가 공유 카드 이미지에만 쓰이고 화면엔 안 그려지고 있었다(9/07 확인).
	     완주 88명 중 공유 13명(14.8%)이 기준선이다.

	     노출(share_seen)은 렌더가 아니라 화면에 절반 이상 들어온 순간을 찍는다 —
	     push_offer가 렌더 시점이라 8/26에 「다섯 명에게 떴는데 아무도 못 눌렀다」가
	     됐던 것과 같은 함정을 피한다. -->
	<div class="share-box" use:ctaTrack={'share'}>
		<p class="share-label">{vsOutcome ? '친구에게 결과 돌려보내기' : '결과 공유 — 내 기록이 도전장으로 가요'}</p>
		{#if gridRow}
			<div class="grid-row" aria-label="문제별 결과"><MarkRow {marks} pop /></div>
			<p class="share-hint">이 기록과 링크만 전달돼요 · 정답은 안 담깁니다</p>
		{/if}
	<div class="share-btns" class:copy-first={복사우선}>
		<button class="sh-btn" onclick={shareNative}>
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M12 15V4" />
				<path d="M8 7l4-4 4 4" />
				<path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7" />
			</svg>
			공유하기
		</button>
		<button class="sh-btn" class:primary={복사우선} onclick={copyLink}>
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
				<path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
			</svg>
			링크 복사
		</button>
	</div>
	</div>

	<div class="myrec">
		<p class="mr-line">
			<b>{doneStats.streak}일</b> 연속 · 누적 <b>{doneStats.played}일</b>
			{#if doneStats.yesterday >= 0}
				· 어제 {doneStats.yesterday} →
				<b class:up={correctCount > doneStats.yesterday} class:down={correctCount < doneStats.yesterday}>오늘 {correctCount}</b>
			{/if}
		</p>
		<p class="mr-next">다음 10문제까지 {countdown || '--:--:--'}</p>
		<div class="mr-links">
			<a href="/today">오늘 문제 다시 보기</a>
			<a href="/record">내 기록 달력</a>
		</div>
	</div>

	<!-- 한 번 누름 반응(10/16) — 헤더 말풍선 의견이 0건이라 결과를 막 본 자리에서 묻는다 -->
	<QuickReact place="/?day={dayNum}" question="오늘 10문제 어땠어요?" />

	<!-- 알림 카드가 없을 때만 — 그 카드 안에 이미 예고가 있다(9/15). 웹 알림이 안 되는 기기는 달력 파일로(10/14) -->
	{#if !offerPush}
		<div class="tomorrow" use:ctaTrack={'teaser'}>
			{#if tomorrow}
				<div class="peek">
					<p class="peek-h">내일의 발견형 미리보기 · <b>{tomorrow.chip}</b></p>
					{#if tomorrow.line}
						<p class="peek-line">{tomorrow.line}</p>
						<p class="peek-more">다음 줄과 물음표는 자정에 열려요</p>
					{/if}
				</div>
			{/if}
			<button class="remind" onclick={downloadReminder}>
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
					<rect x="3" y="5" width="18" height="16" rx="2" />
					<path d="M8 3v4M16 3v4M3 10h18" />
				</svg>
				달력에 매일 알림 추가
			</button>
		</div>
	{/if}

	<!-- 다 푼 사람이 갈 곳 — 10문제에 없는 놀이 둘(11/17), 약했던 유형 연습 한 줄, 놀이 전체 -->
	<section class="nextplay">
		<h2 class="np-h">다음 놀이</h2>
		<p class="np-try">이런 건 어때요?</p>
		<a class="np-practice" href="/chosung" onclick={() => track('daily_try_other', { to: 'cho' })}><b>초성 퀴즈</b> — 초성만 보고 낱말 맞히기 <span aria-hidden="true">→</span></a>
		<a class="np-practice" href="/kkeut" onclick={() => track('daily_try_other', { to: 'kkeut' })}><b>끝말잇기</b> — 컴퓨터와 대결 · 퍼즐 <span aria-hidden="true">→</span></a>
		<a class="np-practice" href="/crossword" onclick={() => track('daily_try_other', { to: 'crossword' })}><b>낱말퍼즐</b> — 가로세로 열쇠로 낱말 채우기 <span aria-hidden="true">→</span></a>
		{#if weakest}
			<a class="np-practice" href="/play?filter={FILTER_OF[weakest.label]}">
				오늘 {weakest.label} <b>{weakest.ok}/{weakest.total}</b> — {weakest.label} 연습하러 가기 <span aria-hidden="true">→</span>
			</a>
		{/if}
		<a class="np-all" href="/games">놀이 전체 보기 <span aria-hidden="true">→</span></a>
	</section>
{/if}

{#if toastMsg}
	<div class="toast" role="status">{toastMsg}</div>
{/if}

<style>
	/* ── 랜딩 ── */
	/* 등장은 전역 .rise(v2.css) — 위에서부터 --i × 50ms 간격으로 떠오른다 */

	.hero-card {
		position: relative;
		background: var(--panel);
		border: 1px solid hsl(var(--shadow-color) / 0.06);
		border-radius: var(--radius-xl);
		box-shadow: var(--shadow-2);
		padding: 32px 24px 30px;
		text-align: center;
	}
	/* 전구가 켜지며 시작한다 — 로고의 '딸깍'을 화면에서 한 번 재생 */
	.mark {
		display: flex;
		justify-content: center;
		margin-bottom: 16px;
	}
	.slogan {
		font-size: 27px;
		font-weight: 800;
		line-height: 1.35;
		letter-spacing: -0.4px;
		margin: 0;
		word-break: keep-all;
	}
	.slogan b {
		color: var(--accent-text);
	}
	.tagline {
		margin: 10px 0 22px;
		font-size: 13.5px;
		color: var(--muted);
		word-break: keep-all;
	}
	.date {
		font-size: 20px;
		font-weight: 800;
		letter-spacing: -0.2px;
	}
	.countdown {
		display: inline-block;
		margin-top: 8px;
		padding: 6px 14px;
		border-radius: 9px;
		background: var(--panel-2);
		color: var(--accent-2);
		font-size: 13px;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}
	.home-ticks {
		margin: 18px 0;
	}
	.cta {
		display: block;
		width: 100%;
		min-height: 64px;
		border-radius: var(--radius-md);
		background: var(--btn-face);
		color: #fff;
		font-size: 18px;
		font-weight: 800;
		border: none;
		box-shadow: 0 5px 0 var(--btn-edge);
		cursor: pointer;
		font-family: inherit;
		padding: 12px;
		-webkit-tap-highlight-color: transparent;
		touch-action: manipulation;
		/* 복귀는 느리게(250ms) — 누름은 :active에서 80ms */
		transition:
			transform 250ms var(--ease-out-soft),
			box-shadow 250ms var(--ease-out-soft),
			filter 200ms;
	}
	.cta:active:not(:disabled) {
		transform: translateY(5px);
		box-shadow: 0 0 0 var(--btn-edge);
		transition-duration: var(--dur-press);
	}
	.cta:active:not(:disabled) .arr {
		animation: none;
		transform: translateX(6px);
	}
	@media (hover: hover) and (pointer: fine) {
		.cta:hover:not(:disabled) {
			filter: brightness(1.06);
		}
	}
	.cta:focus-visible {
		outline: none;
		box-shadow:
			0 5px 0 var(--btn-edge),
			0 0 0 2px var(--panel),
			0 0 0 5px var(--accent);
	}
	.cta:disabled {
		background: #d9cfbd;
		color: var(--muted);
		box-shadow: 0 5px 0 #bfb39d;
		cursor: default;
	}
	.cta-main {
		display: block;
		font-size: 18px;
	}
	/* 화살표 톡톡은 전역 .nudge-arrow — 이 화면의 주 CTA 하나에만 */
	/* 맛보기 카드 안에서 쓰는 전환 버튼 — .cta와 같은 색·눌림감, 크기만 카드에 맞춘다 */
	.tomorrow {
		margin-top: 22px;
		padding-top: 18px;
		border-top: 1px solid var(--border);
		text-align: center;
	}
	.peek {
		margin: 10px auto 0;
		max-width: 320px;
		padding: 12px 14px;
		border: 1px dashed var(--border-strong);
		border-radius: 14px;
		background: var(--panel-2);
	}
	.peek p {
		margin: 0;
	}
	.peek-h {
		font-size: 13px;
		font-weight: 600;
		color: var(--muted);
		word-break: keep-all;
	}
	.peek-h b {
		color: var(--accent-2);
		font-weight: 700;
	}
	.peek-line {
		margin-top: 6px !important;
		font-size: 19px;
		font-weight: 800;
		white-space: pre;
		overflow-x: auto;
		font-variant-numeric: tabular-nums;
	}
	.peek-more {
		margin-top: 4px !important;
		font-size: 12px;
		color: var(--muted-2);
	}
	.remind {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		margin-top: 14px;
		min-height: 44px;
		padding: 10px 18px;
		border-radius: var(--radius-sm);
		border: 2px solid var(--border-strong);
		background: var(--panel);
		color: var(--text);
		font-size: 14px;
		font-weight: 700;
		font-family: inherit;
		cursor: pointer;
		box-shadow: 0 3px 0 var(--border-strong);
		-webkit-tap-highlight-color: transparent;
		transition:
			transform 250ms var(--ease-out-soft),
			box-shadow 250ms var(--ease-out-soft);
	}
	.remind:active {
		transform: translateY(3px);
		box-shadow: 0 0 0 var(--border-strong);
		transition-duration: var(--dur-press);
	}
	.remind svg {
		width: 17px;
		height: 17px;
		color: var(--accent-text);
	}
	.remind:hover {
		background: var(--panel-2);
	}
	.accuracy {
		margin: 12px 0 0;
		text-align: center;
		font-size: 13px;
		font-weight: 600;
		color: var(--muted);
		word-break: keep-all;
	}
	.accuracy.hard {
		color: var(--accent-2);
	}
	/* 카운트다운을 접은 첫 화면에서는 날짜 아래 여백을 CTA가 대신 받는다 */
	.date.solo {
		margin-bottom: 18px;
	}
	.cta-sub {
		display: block;
		font-size: 12.5px;
		font-weight: 600;
		opacity: 0.85;
		margin-top: 2px;
	}

	/* ── 섹션 공통 ── */
	.hsec {
		margin-top: 26px;
	}
	.field-links {
		margin: 14px 0 0 2px;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		font-size: 14px;
		word-break: keep-all;
	}
	.fl-h {
		font-size: 13px;
		color: var(--muted);
		margin-right: 2px;
	}
	.field-links a {
		display: inline-flex;
		align-items: center;
		min-height: 36px;
		padding: 6px 14px;
		border-radius: var(--radius-pill);
		background: var(--green-tint);
		color: var(--green-tint-ink);
		font-weight: 700;
		text-decoration: none;
		-webkit-tap-highlight-color: transparent;
		transition: transform 160ms var(--ease-out);
	}
	.field-links a:active {
		transform: scale(0.95);
		transition-duration: var(--dur-press);
	}
	.new-fields {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 10px;
	}
	.tools-in {
		margin-top: 12px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 16px;
		border: 1px solid hsl(var(--shadow-color) / 0.06);
		border-radius: var(--radius-md);
		background: var(--panel);
		box-shadow: var(--shadow-1);
		color: var(--text);
		text-decoration: none;
	}
	.tools-in span:first-child {
		display: flex;
		flex-direction: column;
		gap: 3px;
		font-size: 13px;
		color: var(--muted);
		word-break: keep-all;
	}
	.tools-in b {
		font-size: 15px;
		color: var(--text);
	}
	.tools-in .ar {
		flex: none;
		display: grid;
		place-items: center;
		width: 30px;
		height: 30px;
		border-radius: 50%;
		background: var(--green-tint);
		color: var(--green-tint-ink);
		font-weight: 800;
	}
	.sec-h {
		display: flex;
		align-items: baseline;
		gap: 8px;
		font-size: 15px;
		font-weight: 800;
		margin: 0 0 10px 2px;
	}
	/* 여백은 AdSlot 내부(.ad-slot, dev 전용)가 갖는다 — 프로덕션 빈 공백 방지 */
	.adwrap {
		margin: 0;
	}
	/* main이 flex라 안쪽 여백이 바깥으로 빠지지 않는다 — 내용이 있을 때만 바깥 틀이 여백을 갖는다 */
	.adwrap:not(:empty) {
		margin-top: 24px;
	}
	.adwrap > :global(.ad-slot) {
		margin-top: 0;
	}

	/* ── 유형 소개 ── */

	/* 글 모양은 전역 .article(v2.css 5장) — 여기선 글 제목 목록만 */
	.intro h2 {
		font-size: 1.1875rem;
	}
	.reads {
		margin: 1.25rem 0 0;
		padding-top: 1rem;
		border-top: 1px solid var(--border);
	}
	.reads li:last-child {
		margin-bottom: 0;
	}
	.reads a {
		font-size: 15px;
		line-height: 1.55;
		word-break: keep-all;
	}


	@media (min-width: 768px) {
		.hero-card {
			padding: 44px 40px 38px;
		}
		.slogan {
			font-size: 32px;
		}
		.date {
			font-size: 22px;
		}
		.cta {
			min-height: 68px;
			font-size: 19px;
		}
	}

	.composition {
		text-align: center;
		margin-top: 16px;
		font-size: 13px;
		color: var(--muted);
		font-weight: 600;
	}
	.challenge {
		margin: 18px auto 0;
		max-width: 320px;
		padding: 12px 14px;
		border: 1px solid hsl(var(--shadow-color) / 0.08);
		border-radius: var(--radius-sm);
		background: var(--panel-2);
	}
	.challenge p {
		margin: 0;
	}
	.ch-h {
		font-size: 13px;
		font-weight: 700;
		color: var(--muted);
	}
	.ch-rec {
		margin-top: 2px !important;
		font-size: 18px;
		font-weight: 800;
	}
	.ch-rec b {
		color: var(--accent-text);
	}
	.ch-old {
		margin-top: 4px !important;
		font-size: 12.5px;
		font-weight: 600;
		color: var(--muted-2);
	}

	/* ── 진행 틱 ── */
	.ticks {
		display: flex;
		gap: 5px;
		margin-bottom: 18px;
	}
	.tick {
		flex: 1;
		height: 7px;
		border-radius: 3px;
		border: 1px solid var(--border);
		background: transparent;
		transition:
			background var(--dur-move) var(--ease-out-soft),
			border-color var(--dur-move) var(--ease-out-soft);
	}
	.tick.done {
		background: var(--accent);
		border: none;
	}
	.tick.current {
		border: 2px solid var(--accent-2);
	}

	/* ── 세션 ── */
	.topbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 14px;
	}
	/* 텍스트만 두면 버튼으로 안 읽히고 누를 자리도 좁다 — 테두리 있는 알약으로 */
	.exit {
		display: inline-flex;
		align-items: center;
		gap: 5px;
		min-height: 34px;
		padding: 0 13px;
		font-size: 13px;
		font-weight: 700;
		font-family: inherit;
		color: var(--muted);
		background: var(--panel);
		border: 1px solid hsl(var(--shadow-color) / 0.1);
		border-radius: var(--radius-pill);
		box-shadow: var(--shadow-1);
		cursor: pointer;
		transition:
			background var(--dur-move) ease,
			transform 250ms var(--ease-out-soft);
	}
	.exit:active {
		transform: scale(0.95);
		transition-duration: 80ms;
	}
	@media (hover: hover) and (pointer: fine) {
		.exit:hover {
			background: var(--panel-2);
			color: var(--text);
		}
	}
	.exit .ar {
		font-size: 14px;
		line-height: 1;
	}
	.type-chip {
		font-size: 12px;
		font-weight: 700;
		background: var(--panel-2);
		color: var(--text);
		padding: 4px 10px;
		border-radius: 7px;
	}
	.go-intro {
		margin: -4px 0 10px;
		text-align: center;
		font-size: 13px;
		font-weight: 700;
		color: var(--muted);
	}
	.type-chip.bonus {
		background: var(--gold-bg);
		color: var(--gold-text);
	}
	.card {
		border: 1px solid hsl(var(--shadow-color) / 0.06);
		background: var(--panel);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
		padding: 20px;
		/* 문제 길이에 따라 카드가 조각처럼 작아지거나 화면이 출렁이지 않도록 바닥을 깐다 */
		min-height: 380px;
		display: flex;
		flex-direction: column;
	}
	@media (min-width: 768px) {
		.card {
			min-height: 440px;
			padding: 26px;
		}
	}
	.card.bonus {
		border: 2px dashed var(--gold);
	}
	.chiprow {
		/* 카드가 flex column이라 그냥 두면 칩이 가로로 늘어난다 */
		align-self: flex-start;
		display: flex;
		gap: 6px;
	}
	.tier-chip {
		font-size: 12px;
		font-weight: 800;
		padding: 3px 9px;
		border-radius: 7px;
		color: var(--accent-text);
		background: var(--correct-bg);
	}
	.tier-chip.lv3 {
		color: var(--gold-text);
		background: var(--gold-bg);
	}
	.tier-chip.lv4,
	.tier-chip.lv5 {
		color: var(--danger);
		background: var(--danger-bg);
	}
	.reached {
		margin-top: 6px;
		text-align: center;
		font-size: 14.5px;
		color: var(--muted);
		word-break: keep-all;
	}
	.reached b {
		color: var(--accent-text);
	}
	.cat-chip {
		font-size: 12px;
		font-weight: 700;
		background: var(--panel-2);
		color: var(--muted);
		padding: 3px 9px;
		border-radius: 7px;
	}
	.q {
		margin-top: 14px;
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 12px;
	}
	.qtext {
		font-size: 18px;
		font-weight: 700;
		line-height: 1.5;
		word-break: keep-all;
	}
	.board-wrap {
		margin-top: 2px;
	}
	.guide {
		text-align: center;
		font-size: 14px;
		font-weight: 700;
		color: var(--muted);
		margin: 0;
	}
	.guide.on {
		color: var(--accent-2);
	}

	input[type='text'] {
		width: 100%;
		margin-top: 16px;
		min-height: 50px;
		flex: none;
		border-radius: var(--radius-md);
		border: 2px solid hsl(var(--shadow-color) / 0.12);
		padding: 0 14px;
		/* 16px 미만이면 모바일 사파리가 포커스 시 자동 확대해 레이아웃이 깨진다 */
		font-size: 16px;
		background: #fff;
		color: var(--text);
		font-family: inherit;
		box-shadow: inset 0 1px 2px hsl(var(--shadow-color) / 0.06);
		transition:
			border-color var(--dur-move) ease,
			box-shadow var(--dur-move) ease;
	}
	input[type='text']:focus {
		outline: none;
		border-color: var(--accent);
		box-shadow: 0 0 0 4px var(--green-tint);
	}

	.choices {
		display: flex;
		flex-direction: column;
		gap: 8px;
		margin-top: 16px;
		flex: none;
	}
	.choice {
		flex: none;
	}
	.choice {
		display: flex;
		align-items: center;
		gap: 10px;
		color: var(--text);
		-webkit-text-fill-color: currentColor;
		padding: 12px 14px;
		border-radius: var(--radius-md);
		border: 2px solid hsl(var(--shadow-color) / 0.1);
		background: var(--panel);
		box-shadow: var(--shadow-1);
		cursor: pointer;
		text-align: left;
		font-family: inherit;
		transition:
			background var(--dur-move) ease,
			border-color var(--dur-move) ease,
			transform 250ms var(--ease-out-soft);
	}
	.choice:active:not(:disabled) {
		transform: scale(0.97);
		transition-duration: 80ms;
	}
	@media (hover: hover) and (pointer: fine) {
		.choice:hover:not(:disabled) {
			border-color: hsl(var(--shadow-color) / 0.22);
		}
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
		font-size: 12px;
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
	.choice .mark {
		font-weight: 800;
		color: var(--accent-text);
	}
	.choice .mark.bad {
		color: var(--danger);
	}
	.choice.ok {
		border-color: var(--accent-text);
		background: var(--correct-bg);
	}
	.choice.bad {
		border-color: var(--danger);
		background: var(--danger-bg);
	}

	.hint-row {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-top: 14px;
		flex: none;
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
		border: 1px solid var(--gold);
		border-radius: var(--radius-pill);
		padding: 5px 12px;
		cursor: pointer;
		font-family: inherit;
		transition: transform 250ms var(--ease-out-soft);
	}
	.hint-btn:active:not(:disabled) {
		transform: scale(0.95);
		transition-duration: 80ms;
	}
	.hint-btn:disabled {
		color: var(--muted-2);
		background: var(--panel-2);
		border-color: var(--border);
		cursor: default;
	}
	.hint-box {
		margin-top: 10px;
		flex: none;
		background: var(--gold-bg);
		border: 1px solid var(--gold);
		border-radius: 12px;
		padding: 12px 14px;
		font-size: 13.5px;
		color: var(--gold-text);
		line-height: 1.6;
		animation: rise var(--dur-move) ease;
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(-8px);
		}
	}

	/* 정답: 스프링으로 한 번 부풀고 초록 링. 오답: 폭이 줄어드는 흔들림(보기 쪽 .shake와 겹쳐 작게) */
	.card.hit {
		border-color: var(--accent-text);
		box-shadow:
			0 0 0 3px var(--green-tint),
			var(--shadow-2);
		animation: pop var(--dur-spring) var(--ease-spring);
	}
	.card.miss {
		animation: nudge 400ms ease-in-out;
	}
	@keyframes pop {
		40% {
			transform: scale(1.015);
		}
	}
	@keyframes nudge {
		0%,
		100% {
			transform: translateX(0);
		}
		15% {
			transform: translateX(-5px);
		}
		35% {
			transform: translateX(4px);
		}
		55% {
			transform: translateX(-2px);
		}
		75% {
			transform: translateX(1px);
		}
	}
	.feedback {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-top: 14px;
		flex: none;
		animation: fb-in 320ms var(--ease-out) both;
		padding: 11px 14px;
		border-radius: var(--radius-md);
		border: 1px solid var(--danger);
		background: var(--danger-bg);
		color: var(--danger);
		font-size: 14px;
		font-weight: 700;
	}
	.feedback.ok {
		border-color: var(--accent-text);
		background: var(--correct-bg);
		color: var(--accent-text);
	}
	@keyframes fb-in {
		from {
			opacity: 0;
			transform: translateY(6px);
		}
	}
	/* 정답이면 안에 .burst 점 8개가 터진다 — 부모 기준점 */
	.fmark {
		position: relative;
		font-weight: 800;
		display: inline-flex;
		animation: mark-pop var(--dur-spring) var(--ease-spring) both;
	}
	@keyframes mark-pop {
		0% {
			transform: scale(0.9);
			opacity: 0;
		}
		60% {
			transform: scale(1.25);
			opacity: 1;
		}
		100% {
			transform: scale(1);
		}
	}

	/* 모르겠어요·오답 뒤 정답 공개 — 해설에 답이 없을 수 있어 정답을 따로 명시한다 */
	.answer-line {
		margin-top: 10px;
		flex: none;
		background: var(--correct-bg);
		border: 1px solid var(--accent);
		border-radius: 12px;
		padding: 11px 14px;
		font-size: 14px;
		font-weight: 700;
		color: var(--text);
		animation: fb-in 320ms var(--ease-out) both;
	}
	.answer-line b {
		color: var(--accent-text);
		font-weight: 800;
	}

	/* ── 전개도 ── */
	.netbox {
		display: flex;
		justify-content: center;
		padding: 6px 0 2px;
	}
	.cubeopts {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 9px;
		margin-top: 4px;
	}
	.cubeopt {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 124px;
		padding: 16px 8px 10px;
		background: var(--panel);
		border: 2px solid hsl(var(--shadow-color) / 0.1);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-1);
		font-family: inherit;
		cursor: pointer;
		transition:
			background var(--dur-move) ease,
			border-color var(--dur-move) ease,
			transform 250ms var(--ease-out-soft);
	}
	.cubeopt:active:not(:disabled) {
		transform: scale(0.97);
		transition-duration: 80ms;
	}
	.cubeopt:disabled {
		cursor: default;
	}
	.cubeopt .badge {
		position: absolute;
		top: 7px;
		left: 9px;
		font-size: 12px;
		font-weight: 800;
		color: var(--muted-2);
	}
	.cubeopt.ok {
		border-color: var(--accent-text);
		background: var(--correct-bg, var(--panel-2));
	}
	.cubeopt.ok .badge {
		color: var(--accent-text);
	}
	.cubeopt.bad {
		border-color: var(--accent-2);
	}
	.cubeopt.bad .badge {
		color: var(--accent-2);
	}
	.eqstep {
		display: block;
		margin-top: 4px;
	}
	.stackx :global(p) {
		margin: 4px 0;
	}
	.stackx :global(.fig) {
		display: flex;
		justify-content: center;
		align-items: flex-end;
		gap: 14px;
		flex-wrap: wrap;
		margin: 10px 0;
	}
	.stackx :global(figure) {
		margin: 0;
		text-align: center;
	}
	.stackx :global(figcaption) {
		font-size: 12px;
		color: var(--muted);
		margin-top: 4px;
		line-height: 1.35;
	}
	.oppair {
		font-weight: 700;
		color: var(--text);
		white-space: nowrap;
	}
	.foldbox {
		margin-top: 10px;
	}
	.foldbtn {
		width: 100%;
		padding: 11px;
		background: var(--panel-2);
		border: 1px solid var(--border-strong);
		border-radius: 12px;
		font-family: inherit;
		font-size: 13.5px;
		font-weight: 700;
		color: var(--text);
		cursor: pointer;
	}
	.foldstage {
		margin-top: 8px;
		background: var(--panel-2);
		border: 1px solid var(--border);
		border-radius: 12px;
		touch-action: none;
		cursor: grab;
		user-select: none;
	}
	.foldstage:active {
		cursor: grabbing;
	}
	.foldhint {
		margin: 6px 0 0;
		text-align: center;
		font-size: 12px;
		color: var(--muted-2);
	}

	.explain {
		margin-top: 14px;
		flex: none;
		background: var(--panel-2);
		border-radius: var(--radius-md);
		padding: 13px 14px;
		font-size: 13.5px;
		color: var(--muted);
		line-height: 1.7;
		word-break: keep-all;
	}
	.explain b {
		color: var(--text);
	}

	.submit {
		width: 100%;
		min-height: 52px;
		flex: none;
		border-radius: var(--radius-md);
		background: var(--btn-face);
		color: #fff;
		font-size: 16px;
		font-weight: 800;
		border: none;
		margin-top: 16px;
		cursor: pointer;
		box-shadow: 0 5px 0 var(--btn-edge);
		transition:
			transform 250ms var(--ease-out-soft),
			box-shadow 250ms var(--ease-out-soft),
			filter 160ms ease;
		font-family: inherit;
	}
	.submit:active:not(:disabled) {
		transform: translateY(5px);
		box-shadow: 0 0 0 var(--btn-edge);
		transition-duration: 80ms;
	}
	@media (hover: hover) and (pointer: fine) {
		.submit:hover:not(:disabled) {
			filter: brightness(1.06);
		}
	}
	.submit:focus-visible,
	.ghost:focus-visible {
		outline: 3px solid var(--accent);
		outline-offset: 3px;
	}
	.submit.inline {
		flex: 2;
		margin-top: 0;
	}
	.dual {
		display: flex;
		gap: 8px;
		margin-top: 16px;
		flex: none;
	}
	.ghost {
		flex: 1 0 auto;
		min-height: 52px;
		border-radius: var(--radius-md);
		background: var(--panel);
		border: 2px solid hsl(var(--shadow-color) / 0.12);
		color: var(--text);
		font-size: 14px;
		font-weight: 700;
		cursor: pointer;
		font-family: inherit;
		box-shadow: 0 4px 0 hsl(var(--shadow-color) / 0.14);
		transition:
			transform 250ms var(--ease-out-soft),
			box-shadow 250ms var(--ease-out-soft),
			background var(--dur-move) ease;
	}
	.ghost:active:not(:disabled) {
		transform: translateY(4px);
		box-shadow: 0 0 0 hsl(var(--shadow-color) / 0.14);
		transition-duration: 80ms;
	}
	@media (hover: hover) and (pointer: fine) {
		.ghost:hover:not(:disabled) {
			background: var(--panel-2);
		}
	}
	.ghost:disabled {
		color: var(--muted-2);
		cursor: default;
	}
	.ghost.wide {
		width: 100%;
		margin-top: 16px;
		flex: none;
	}

	/* ── 결과 ── */
	.title {
		text-align: center;
		font-size: 14px;
		font-weight: 700;
		color: var(--muted);
		margin-bottom: 6px;
	}
	.score {
		text-align: center;
		font-size: 46px;
		font-weight: 800;
		font-variant-numeric: tabular-nums;
	}
	.score .num {
		color: var(--accent-text);
		display: inline-block;
	}
	/* 완주 순간(11/5) — 점수가 끝 숫자에 닿으면 한 번 튀고, 아래 줄은 60ms씩 차례로 올라온다 */
	.score .num.landed {
		animation: score-pop var(--dur-spring) var(--ease-spring);
	}
	@keyframes score-pop {
		40% {
			transform: scale(1.18);
		}
	}
	.rise-in {
		animation: rise-in 320ms ease-out both;
		animation-delay: calc(var(--i) * 60ms + 100ms);
	}
	@keyframes rise-in {
		from {
			opacity: 0;
			transform: translateY(8px);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.score .num.landed,
		.rise-in {
			animation: none;
		}
	}
	.score .rest {
		color: var(--muted-2);
		font-size: 24px;
		font-weight: 700;
	}
	.took {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 6px;
		margin-top: 6px;
		font-size: 15px;
		color: var(--muted);
	}
	.took svg {
		width: 16px;
		height: 16px;
		color: var(--muted-2);
	}
	.took b {
		font-size: 17px;
		font-weight: 800;
		color: var(--text);
		font-variant-numeric: tabular-nums;
	}
	.took-note {
		margin: 5px 0 0;
		text-align: center;
		font-size: 13px;
		font-weight: 700;
		color: var(--muted-2);
	}
	.took-note.record {
		color: var(--accent-text);
	}
	.vs-line {
		margin: 8px 0 0;
		text-align: center;
		font-size: 14px;
		font-weight: 700;
		color: var(--muted);
	}
	.vs-line b {
		color: var(--text);
	}
	.vs-line.win b {
		color: var(--accent-text);
	}
	.rows {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 6px;
		margin-top: 16px;
	}
	.row {
		font-size: 13px;
		font-weight: 700;
		color: var(--muted);
		background: var(--panel);
		border: 1px solid hsl(var(--shadow-color) / 0.08);
		border-radius: var(--radius-sm);
		box-shadow: var(--shadow-1);
		padding: 5px 9px;
	}
	.row b {
		color: var(--danger);
		font-variant-numeric: tabular-nums;
	}
	.row.ok b {
		color: var(--accent-text);
	}
	/* 내 기록 한 줄 — 연속 · 누적 · 어제 비교, 다음 문제까지, 다시 보기 · 달력(v2 10/14 저녁) */
	.myrec {
		margin-top: 14px;
		padding: 14px 16px;
		border-radius: var(--radius-lg);
		background: var(--panel);
		border: 1px solid hsl(var(--shadow-color) / 0.06);
		box-shadow: var(--shadow-2);
		text-align: center;
	}
	.mr-line {
		font-size: 14.5px;
		color: var(--muted);
		word-break: keep-all;
	}
	.mr-line b {
		color: var(--text);
		font-weight: 800;
		font-variant-numeric: tabular-nums;
	}
	.mr-line b.up {
		color: var(--accent-text);
	}
	.mr-line b.down {
		color: var(--accent-2);
	}
	.mr-next {
		margin-top: 4px;
		font-size: 12.5px;
		color: var(--muted-2);
		font-variant-numeric: tabular-nums;
	}
	.mr-links {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 8px;
		margin-top: 12px;
	}
	.mr-links a {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 42px;
		border-radius: var(--radius-md);
		background: var(--panel-2);
		border: 1px solid var(--border);
		font-size: 13.5px;
		font-weight: 700;
		color: var(--text);
		text-decoration: none;
		transition: transform 250ms var(--ease-out-soft);
	}
	.mr-links a:active {
		transform: scale(0.96);
		transition-duration: 80ms;
	}
	.np-practice {
		display: block;
		margin-top: 10px;
		padding: 12px 14px;
		border-radius: var(--radius-md);
		border: 1px solid hsl(var(--shadow-color) / 0.06);
		background: var(--panel);
		box-shadow: var(--shadow-1);
		font-size: 13.5px;
		color: var(--muted);
		text-decoration: none;
		text-align: center;
		word-break: keep-all;
		transition: transform 250ms var(--ease-out-soft);
	}
	.np-practice:active {
		transform: scale(0.97);
		transition-duration: 80ms;
	}
	.np-practice b {
		color: var(--text);
	}
	.nextplay {
		margin-top: 22px;
	}
	.np-h {
		font-size: 17px;
		font-weight: 900;
		margin-bottom: 10px;
	}
	.np-try {
		margin: 0;
		font-size: 14px;
		font-weight: 800;
		color: var(--text);
	}
	.np-all {
		display: block;
		margin-top: 10px;
		text-align: center;
		font-size: 14px;
		font-weight: 800;
		color: var(--accent-text);
		text-decoration: none;
		padding: 8px;
	}



	.share-label {
		font-size: 13px;
		font-weight: 700;
		color: var(--muted);
		margin: 22px 0 10px;
	}
	.share-btns {
		display: flex;
		gap: 8px;
	}
	/* 데스크톱은 「결과 복사」가 1순위 — 순서만 바꾸고 마크업은 그대로 둔다 */
	.share-btns.copy-first {
		flex-direction: row-reverse;
	}
	/* 열 칸이 한 덩이로 읽혀야 한다(game.ts shareGrid 주석). 두 줄로 접히면 궤적이
	   안 보인다. 칸은 MarkRow가 그린다(12/3) — 1칸 1em + 사이 0.18em이라 열 칸이
	   약 11.6em, 화면 폭에 묶어 둔다. */
	.grid-row {
		font-size: min(28px, 6.6vw);
		line-height: 1.3;
		white-space: nowrap;
		margin-bottom: 6px;
	}
	.share-hint {
		font-size: 12px;
		color: var(--muted-2);
		margin: 0 0 10px;
	}
	.sh-btn {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 7px;
		min-height: 52px;
		border-radius: var(--radius-md);
		font-size: 14.5px;
		font-weight: 700;
		font-family: inherit;
		cursor: pointer;
		background: var(--panel);
		border: 2px solid hsl(var(--shadow-color) / 0.12);
		color: var(--text);
		box-shadow: 0 4px 0 hsl(var(--shadow-color) / 0.14);
		transition:
			background var(--dur-move) ease,
			transform 250ms var(--ease-out-soft),
			box-shadow 250ms var(--ease-out-soft);
	}
	.sh-btn:active {
		transform: translateY(4px);
		box-shadow: 0 0 0 hsl(var(--shadow-color) / 0.14);
		transition-duration: 80ms;
	}
	.sh-btn:focus-visible {
		outline: 3px solid var(--accent);
		outline-offset: 3px;
	}
	@media (hover: hover) and (pointer: fine) {
		.sh-btn:hover {
			background: var(--panel-2);
		}
	}
	.sh-btn svg {
		width: 18px;
		height: 18px;
		flex: none;
	}
	.sh-btn.primary {
		background: var(--btn-face);
		border: none;
		color: #fff;
		font-weight: 800;
		box-shadow: 0 5px 0 var(--btn-edge);
	}
	@media (hover: hover) and (pointer: fine) {
		.sh-btn.primary:hover {
			background: var(--btn-face);
			filter: brightness(1.06);
		}
	}
	.sh-btn.primary:active {
		transform: translateY(5px);
		box-shadow: 0 0 0 var(--btn-edge);
	}


	.toast {
		position: fixed;
		/* 휴대폰은 하단 탭 위(--tab-h, 레이아웃) */
		bottom: calc(24px + var(--tab-h, 0px));
		left: 50%;
		transform: translateX(-50%);
		background: var(--text);
		color: #fff;
		font-size: 13px;
		font-weight: 600;
		padding: 10px 18px;
		border-radius: var(--radius-pill);
		box-shadow: var(--shadow-3);
		z-index: 60;
	}
</style>
