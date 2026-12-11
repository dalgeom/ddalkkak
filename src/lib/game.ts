import type { Problem } from './problems';
import { encodeChallenge, type Challenge } from './challenge';
import { tierOf } from './discoverTiers';
import { problemAt } from './cubenet';

/** 힌트 사용 수(0~3)에 따른 획득 점수 */
export const HINT_SCORES = [100, 80, 50, 20] as const;

export const ROUND_SIZE = 3;

/** 답 비교용 정규화: 소문자화, 공백·구두점·연산 기호 제거.
 *  주의: 알파벳 x는 정답 문자일 수 있어 제거하지 않는다(곱셈은 유니코드 ×로 처리). */
export function normalize(s: string): string {
	return String(s)
		.toLowerCase()
		.replace(/[\s.,:·×*=+-]/g, '');
}

/** 답 입력칸 안내 — 「모두 고르시오」는 몇 개를 어떻게 적는지 몰라 헤맸다(11/12 점검). 판정은 번호 · 단어 · 순서 모두 받는다 */
export function answerPlaceholder(p: Problem | null | undefined): string {
	const multi = p?.blocks.some((b) => 'text' in b && /모두 고르/.test(String(b.text)));
	return multi ? '여러 개면 쉼표로 (예: 1, 3)' : '답을 입력하세요';
}

/** 「모두 고르시오」 문제의 보기(① 바다 ② 강 …)를 꺼낸다 — 휴대폰에서 「1, 3」을 쉼표로 치기가 번거로워
    눌러 고르는 칸을 붙인다(11/12 점검). 그런 문제가 아니면 null */
export function pickOptions(p: Problem | null | undefined): string[] | null {
	const text = p?.blocks.map((b) => ('text' in b ? String(b.text) : '')).find((t) => /모두 고르/.test(t));
	if (!text) return null;
	const tail = text.slice(text.search(/모두 고르/));
	const opts = [...tail.matchAll(/[①②③④⑤⑥⑦⑧⑨⑩]\s*([^①②③④⑤⑥⑦⑧⑨⑩\n]+)/g)].map((m) => m[1].trim());
	return opts.length >= 2 ? opts : null;
}

/** ①②③… 를 ' 1 ' ' 2 ' 로 풀어준다 — 보기 번호로 답하는 입력을 살리기 위해 */
function expandCircled(s: string): string {
	const CIRCLED = '①②③④⑤⑥⑦⑧⑨⑩';
	return String(s).replace(/[①②③④⑤⑥⑦⑧⑨⑩]/g, (m) => ` ${CIRCLED.indexOf(m) + 1} `);
}

/** 복수 답("FLY, TRY")을 순서 무관 집합 키로 — 토큰이 2개 이상일 때만 */
function tokenSetKey(s: string): string | null {
	const parts = expandCircled(s)
		.split(/[,\s·/]+/)
		.map(normalize)
		.filter(Boolean);
	if (parts.length < 2) return null;
	return parts.sort().join('|');
}

/**
 * 지문에 "① 456  ② 468 …"처럼 보기 번호가 적힌 문제의 번호 → 값 매핑.
 * 이런 문제들은 type이 text라 번호로 답하면 오답이 됐다("①③", "1, 3").
 * 보기가 없으면 null.
 */
function labelValues(p: Problem): string[] | null {
	const text = p.blocks
		.map((b) =>
			b.kind === 'pre' ? b.text : b.kind === 'text' ? b.html.replace(/<[^>]+>/g, '') : ''
		)
		.join('\n');
	if (!/[①②③④⑤⑥⑦⑧⑨⑩]/.test(text)) return null;
	const CIRCLED = '①②③④⑤⑥⑦⑧⑨⑩';
	const out: string[] = [];
	for (const chunk of text.split(/(?=[①②③④⑤⑥⑦⑧⑨⑩])/)) {
		const idx = CIRCLED.indexOf(chunk[0]);
		if (idx < 0) continue;
		const value = chunk.slice(1).split('\n')[0].trim();
		if (!value) continue;
		out[idx] = value;
	}
	return out.length ? out : null;
}

/** 번호로 쓴 답("①③", "1, 3")을 보기 값으로 옮긴다. 못 옮기면 null. */
function resolveByLabel(p: Problem, value: string): string | null {
	const labels = labelValues(p);
	if (!labels) return null;
	const tokens = expandCircled(value)
		.split(/[,\s·/]+/)
		.filter(Boolean);
	if (!tokens.length) return null;
	const picked: string[] = [];
	for (const t of tokens) {
		const i = Number(t);
		if (!Number.isInteger(i) || i < 1 || !labels[i - 1]) return null;
		picked.push(labels[i - 1]);
	}
	return picked.join(', ');
}

export function isCorrectText(p: Problem, value: string): boolean {
	const n = normalize(expandCircled(value));
	if (!n || !p.answers) return false;
	// 복수 정답은 어떤 순서·구분자로 써도 집합이 같으면 인정한다
	// (기존엔 나열된 순열 변형만 통과해, 세 단어 답을 다른 순서로 쓰면 억울하게 틀렸다)
	const vKey = tokenSetKey(value);
	if (vKey && p.answers.some((a) => a.includes(',') && tokenSetKey(a) === vKey)) return true;
	// 보기 번호로 답한 경우 값으로 옮겨 다시 본다 — 직접 비교가 실패했을 때만이라 오인정이 없다
	const byLabel = resolveByLabel(p, value);
	if (byLabel && byLabel !== value) {
		const lKey = tokenSetKey(byLabel);
		const lNorm = normalize(byLabel);
		if (
			p.answers.some(
				(a) => normalize(a) === lNorm || (lKey && a.includes(',') && tokenSetKey(a) === lKey)
			)
		)
			return true;
	}
	const inputNeg = /^\s*-/.test(value);
	return p.answers.some((a) => {
		if (normalize(a) !== n) return false;
		// 음수 정답 보호: normalize가 '-'를 지우므로 정답이 음수인데 입력에 부호가 없으면
		// '1'이 '-1'로 오판정된다. 부호가 규칙의 핵심인 문제(예: jungle=-1)를 지킨다.
		if (/^\s*-/.test(a) && !inputNeg) return false;
		return true;
	});
}

/** 문자열 → 32비트 해시(FNV-1a). 보기 셔플 시드용. */
function hashStr(s: string): number {
	let h = 2166136261;
	for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
	return h >>> 0;
}

/** 객관식 보기 순서를 문제 id로 시드해 고정 셔플한다(정답이 항상 1번에 몰리는 편향 제거).
 *  같은 문제는 항상 같은 순서 → 전 방문자 동일. text형·비객관식은 그대로 반환. */
export function displayChoices<T extends Problem>(p: T): T {
	if (!p || p.type !== 'choice' || !p.choices || p.answerIndex == null) return p;
	const perm = seededOrder(p.choices.length, hashStr(p.id));
	const choices = perm.map((i) => p.choices![i]);
	const answerIndex = perm.indexOf(p.answerIndex);
	return { ...p, choices, answerIndex };
}

/** 안 푼 문제 우선으로 라운드 구성. 다 풀었으면 처음부터 재순환. */
export function buildRound(
	all: Problem[],
	solvedIds: string[],
	size: number = ROUND_SIZE
): { round: Problem[]; poolReset: boolean } {
	let pool = all.filter((p) => !solvedIds.includes(p.id));
	let poolReset = false;
	if (pool.length === 0) {
		pool = all.slice();
		poolReset = true;
	}
	return { round: pool.slice(0, size), poolReset };
}

export function scoreFor(win: boolean, hintsUsed: number): number {
	if (!win) return 0;
	return HINT_SCORES[Math.min(hintsUsed, HINT_SCORES.length - 1)];
}

/** 고정 시드 셔플로 전체 문제의 '섞인 순서'를 만든다(매번 동일한 순열). */
export function seededOrder(n: number, seed = 20260101): number[] {
	const idx = Array.from({ length: n }, (_, i) => i);
	let s = seed >>> 0;
	const rand = () => {
		s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff;
		return s / 0x7fffffff;
	};
	for (let i = n - 1; i > 0; i--) {
		const j = Math.floor(rand() * (i + 1));
		[idx[i], idx[j]] = [idx[j], idx[i]];
	}
	return idx;
}

/** KST(UTC+9) 기준 epoch day 번호. 자정마다 1씩 증가, 전 세계 방문자 공통. */
export function kstDayNumber(nowMs: number): number {
	return Math.floor((nowMs + 9 * 3600 * 1000) / 86400000);
}

/** 데일리 모델 시작일(2026-07-15)의 epoch day. 공유 카드 회차 번호(딸깍 #N)용. */
export const SITE_START_DAY = 20649;
/** 그날이 몇 번째 '딸깍'인지 — Wordle의 회차 번호처럼 SNS 공유·비교를 유도한다. */
export function puzzleNumber(dayNum: number): number {
	return dayNum - SITE_START_DAY + 1;
}

/**
 * 힌트 해금 조건 — '방황'이 재미의 빌드업이므로 즉시 스킵을 막는다.
 * 힌트1은 항상 열려 있고, 2·3은 시간이 지나거나 시도해 본 뒤에 열린다(OR 조건).
 * 오답 3회부터는 다음 단계를 무료로 열어 이탈을 막는다(누를지는 사용자 선택).
 */
export function hintUnlocked(hintIndex: number, elapsedMs: number, wrongAttempts: number): boolean {
	if (hintIndex <= 0) return true;
	if (wrongAttempts >= 3) return true;
	if (hintIndex === 1) return elapsedMs >= 10000 || wrongAttempts >= 1;
	return elapsedMs >= 25000 || wrongAttempts >= 2;
}

/** 편집 거리(레벤슈타인) */
export function editDistance(a: string, b: string): number {
	const m = a.length;
	const n = b.length;
	if (!m) return n;
	if (!n) return m;
	let prev = Array.from({ length: n + 1 }, (_, j) => j);
	for (let i = 1; i <= m; i++) {
		const cur = [i];
		for (let j = 1; j <= n; j++) {
			cur[j] = Math.min(
				prev[j] + 1,
				cur[j - 1] + 1,
				prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
			);
		}
		prev = cur;
	}
	return prev[n];
}

/** 아깝게 빗나간 답인가 — "거의 다 왔어요" 피드백용 */
export function isCloseAnswer(p: Problem, value: string): boolean {
	const v = normalize(value);
	if (!v || !p.answers) return false;
	for (const a of p.answers) {
		const t = normalize(a);
		if (!t || t === v) continue;
		const na = Number(t);
		const nv = Number(v);
		if (Number.isFinite(na) && Number.isFinite(nv)) {
			const tol = Math.max(1, Math.abs(na) * 0.1);
			if (Math.abs(na - nv) <= tol) return true;
		} else if (t.length >= 2 && editDistance(t, v) <= 1) {
			return true;
		}
	}
	return false;
}

/** 힌트 없이 헤매다 맞힌 경우의 보너스(찍기 스팸 방지 위해 상한) */
export function wanderBonus(hintsUsed: number, wrongAttempts: number): number {
	if (hintsUsed > 0) return 0;
	return wrongAttempts >= 1 ? 10 : 0;
}

/** 연속 모드 세션: 풀에서 무작위 n개를 중복 없이 뽑는다(풀보다 크면 전체 셔플). */
export function buildSession<T>(pool: T[], size: number): T[] {
	const arr = pool.slice();
	for (let i = arr.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[arr[i], arr[j]] = [arr[j], arr[i]];
	}
	return arr.slice(0, Math.min(size, arr.length));
}

/** 연속 모드 콤보 점수: 기본 + 콤보 배율(연속 정답마다 +0.1, 최대 2.0배). */
export function comboScore(base: number, comboCount: number): number {
	const mult = Math.min(2, 1 + comboCount * 0.1);
	return Math.round(base * mult);
}

/** 그날의 데일리 문제 인덱스(전 방문자 동일, 매일 다음 세트로 진행). */
export function dailyIndices(total: number, dayNum: number, size: number = ROUND_SIZE): number[] {
	if (total <= 0) return [];
	const order = seededOrder(total);
	const start = ((dayNum % total) + total) % total;
	const out: number[] = [];
	for (let i = 0; i < Math.min(size, total); i++) out.push(order[(start * size + i) % total]);
	return out;
}

/** 성냥개비 문제 수. 홈에서 45KB짜리 JSON을 통째로 import하지 않으려고 상수로 둔다.
 *  matchstick.test.ts가 실제 데이터 길이와 일치하는지 검사한다. */
export const MATCH_TOTAL = 741;

/**
 * 전개도 문제 수.
 *
 * 전개도는 번호만 있으면 만들어져서 이론상 46,080가지(전개도 64종 × 기호 배치 6!)까지
 * 뽑을 수 있다. 그런데 그 숫자를 그대로 쓰니 발견형 200·상식 405·성냥개비 741 옆에서
 * 혼자 튀어 "이것만 왜 이렇게 많아?" 하는 그림이 됐고, 연습 '전체'에서도 화면을 차지했다.
 * 성냥개비와 같은 규모로 끊어 다른 유형과 나란히 놓이게 한다. 모자라면 그때 늘리면 된다.
 */
export const CUBE_TOTAL = 700;

/* ─────────────────────────── 오늘의 딸깍: 하루 10문제 ─────────────────────────── */

/**
 * 하루치 구성.
 *   2026-08-04(20669) 전: 발견형 3 + 상식 3 + 성냥개비 3 + 보너스 1
 *   그 이후          : 발견형 3 + 상식 2 + 성냥개비 2 + 전개도 2 + 보너스 1
 *
 * 구성을 바꾸면 그날의 문제가 통째로 달라진다. 이미 지나간 날과 오늘 풀던 사람의
 * 문제까지 바뀌면 아카이브가 거짓이 되고 진행 중이던 사람은 다른 문제를 만난다.
 * 그래서 새 구성은 정해진 날부터만 적용한다.
 */
export const CUBE_START_DAY = 20669;
export const DAILY_COUNTS_LEGACY = { discover: 3, trivia: 3, match: 3 } as const;
export const DAILY_COUNTS = { discover: 3, trivia: 2, match: 2, cube: 2 } as const;
export const DAILY_SIZE = 10;

export type DailyKind = 'discover' | 'trivia' | 'match' | 'cube' | 'scramble' | 'equation' | 'sudoku' | 'stack';
export type DailyPick = { kind: DailyKind; index: number; bonus?: boolean };

/**
 * 새 구성 — 2026-11-24(KST, 20781)부터. 그 앞날은 한 칸도 바뀌지 않는다(dailyFrozen.test.ts).
 *   1 글자 섞기 · 2~3 상식 · 4 그림 방정식 · 5 미니 스도쿠 · 6~7 발견형 · 8 성냥 · 9 전개도(십자) · 10 보너스
 *
 * 왜: 11/20~22 「전개도 너무 어려워요」 의견 둘, 1번 칸 이탈 34%. 규칙 찾기 · 공간 문제가 열 중 넷이라
 * 처음 온 사람에게 문턱이 높았다. 바로 손이 가는 세 유형(낱말 · 계산 · 숫자 채우기)을 앞쪽에 넣고,
 * 전개도는 하나 · 십자 모양만, 보너스에서는 뺀다.
 * 새 세 유형은 날짜 번호로 바로 만든다(은행 · 커서가 없다). 네 옛 유형은 커서를 이어서 쓴다 — 재출제 간격 유지.
 */
export const NEW_SET_DAY = 20781;
export const NEW_COUNTS = { discover: 2, trivia: 2, match: 1, cube: 1 } as const;
/**
 * 2026-12-02(KST, 20789)부터 5번 칸 미니 스도쿠를 뺀다 — 그 칸은 상식이 된다(상식 2 → 3).
 * 왜: 사용자 「한 문제에 너무 오래 걸린다」(12/1). /sudoku 쪽이 「2~5분」이라 적고, 정답률 52%(n=27).
 * 20788까지는 한 칸도 바뀌지 않는다(newSetFrozen.test.ts). 스도쿠는 놀이 /sudoku에 그대로 있다.
 */
export const NO_SUDOKU_DAY = 20789;
export const NO_SUDOKU_COUNTS = { discover: 2, trivia: 3, match: 1, cube: 1 } as const;
/**
 * 2026-12-15(KST, 20802)부터 5번 칸 상식을 쌓기나무로 바꾼다(상식 3 → 2).
 * 왜: 사용자 「쌓기나무는 '오늘의 10문제'에 포함」(12/10). 20801까지는 한 칸도 바뀌지 않는다(noSudokuFrozen.test.ts).
 * 쌓기나무는 날짜 번호로 바로 만든다(stack.ts stackDaily) — 은행 · 커서가 없다.
 */
export const STACK_DAY = 20802;
export const STACK_COUNTS = { discover: 2, trivia: 2, match: 1, cube: 1 } as const;
const NEW_BONUS: DailyKind[] = ['discover', 'trivia', 'match'];

/** 그날 네 옛 유형의 정규 칸 수 */
export function countsAt(d: number): Record<DailyKind, number> {
	const base = d >= STACK_DAY ? STACK_COUNTS : d >= NO_SUDOKU_DAY ? NO_SUDOKU_COUNTS : d >= NEW_SET_DAY ? NEW_COUNTS : d >= CUBE_START_DAY ? DAILY_COUNTS : { ...DAILY_COUNTS_LEGACY, cube: 0 };
	return { scramble: 0, equation: 0, sudoku: 0, stack: 0, ...base };
}

/** 그날 보너스 유형 */
export function bonusKindAt(d: number): DailyKind {
	if (d >= NEW_SET_DAY) return NEW_BONUS[d % NEW_BONUS.length];
	const ks = dailyKinds(d);
	return ks[d % ks.length];
}

/** 새 구성의 칸 순서(보너스 제외) */
const NEW_SLOTS: DailyKind[] = ['scramble', 'trivia', 'trivia', 'equation', 'sudoku', 'discover', 'discover', 'match', 'cube'];
/** 20789부터의 칸 순서 — 5번 칸이 상식 */
const NO_SUDOKU_SLOTS: DailyKind[] = ['scramble', 'trivia', 'trivia', 'equation', 'trivia', 'discover', 'discover', 'match', 'cube'];
/** 20802부터의 칸 순서 — 5번 칸이 쌓기나무 */
const STACK_SLOTS: DailyKind[] = ['scramble', 'trivia', 'trivia', 'equation', 'stack', 'discover', 'discover', 'match', 'cube'];
const slotsAt = (d: number) => (d >= STACK_DAY ? STACK_SLOTS : d >= NO_SUDOKU_DAY ? NO_SUDOKU_SLOTS : NEW_SLOTS);

/** 화면에 적는 그날 구성 한 줄 */
export function compositionShort(d: number): string {
	if (d >= STACK_DAY) return '글자 섞기 · 상식 2 · 그림 방정식 · 쌓기나무 · 발견형 2 · 성냥 · 전개도 · 보너스 1';
	if (d >= NO_SUDOKU_DAY) return '글자 섞기 · 상식 3 · 그림 방정식 · 발견형 2 · 성냥 · 전개도 · 보너스 1';
	return d >= NEW_SET_DAY
		? '글자 섞기 · 상식 2 · 그림 방정식 · 미니 스도쿠 · 발견형 2 · 성냥 · 전개도 · 보너스 1'
		: '발견형 3 · 상식 2 · 성냥 2 · 전개도 2 · 보너스 1';
}

/** 전개도 십자(1-4-1) 목록 — 새 구성은 이 안에서만 돈다 */
let crossListCache: number[] | null = null;
function crossList(): number[] {
	if (!crossListCache) crossListCache = Array.from({ length: CUBE_TOTAL }, (_, i) => i).filter((i) => crossNet(i));
	return crossListCache;
}

/** 새 구성의 전개도 — 20780까지 쓴 커서 다음의 십자부터 하루에 하나씩 */
export function newSetCube(d: number): number {
	const list = crossList();
	const base = cursorAt('cube', NEW_SET_DAY);
	let k0 = list.findIndex((i) => i >= base % CUBE_TOTAL);
	if (k0 < 0) k0 = 0;
	return list[(k0 + d - NEW_SET_DAY) % list.length];
}

/** 그날 어떤 유형들이 나오는지 — 결과 화면과 아카이브가 이 순서를 그대로 쓴다. */
export function dailyKinds(dayNum: number): DailyKind[] {
	return dayNum >= CUBE_START_DAY
		? ['discover', 'trivia', 'match', 'cube']
		: ['discover', 'trivia', 'match'];
}

/**
 * 상식 먼저 — 2026-10-21(KST)부터 1번이 상식(보기 고르기)이다. 오늘(20746) 세트는 건드리지 않는다.
 *
 * 왜: 시작한 사람 중 1번을 보자마자 떠나는 비율이 쉬운 문지기(10/8) 앞뒤로 37%(41/112) → 34%(34/99)로
 * 거의 그대로였다. 점수 1점 문지기도 5명 중 1명, 2점 clock-add도 38명 중 9명이 떠났다 — 발견형의 난이도보다
 * 「처음 보는 규칙 찾기」라는 형식이 문턱으로 보인다. 같은 기간 초등 보기 문제부터 여는 상식 대결은
 * 시작한 사람 대부분이 끝까지 갔다(10/18 8명 중 7, 10/19 7명 중 6 — 링크로 온 사람이라 집단은 다르다).
 *
 * 줄 세우는 순서만 바꾼다. 뽑기 · 보너스 유형(dailyKinds 기준) · 문지기는 그대로다. 판정은 promo/지표-기록.md 10/20.
 *
 * 같은 날부터 「계단」(딸깍 5단계, 10/20 승인): 종류마다 쉬운 문제가 앞에 선다 — 발견형 줄은 단계(discoverTiers.ts)
 * 오름차순, 상식 줄은 학년 오름차순. 종류 순서(상식 → 발견 → 성냥 → 전개도 반복)는 그대로라 dailyKindOrder와
 * 결과 화면 복원이 안 깨진다. 1번은 그날 가장 쉬운 상식, 발견형은 2 · 6 · 9번으로 갈수록 어려워진다.
 * 같은 단계끼리는 원래 순서(발견형은 문지기가 앞)를 지킨다.
 */
export const TRIVIA_FIRST_DAY = 20747;

/**
 * 1번은 늘 쉬운 상식 — 2026-10-22(KST)부터. 오늘(20747) 세트는 건드리지 않는다.
 *
 * 왜: 계단 첫날(10/21) 뽑힌 상식 둘이 모두 「어른」이라 정렬해도 1번이 어른 문제였다. 정렬만으로는 뽑힌 것이
 * 다 어려운 날을 못 막는다. 그런 날에는 더 어려운 상식 하나를 초등 · 중등 보기형 문제로 바꾼다 — 그 문제는
 * 날짜를 따라 정해진 순서로 돌고(같은 날이면 누구에게나 같다), 그날 이미 나온 문제는 건너뛴다.
 * 날짜별 비율: 정규 상식 둘이 다 보통 이상인 날만 바뀐다(dailyreal.test.ts가 1번 단계를 지킨다).
 */
export const EASY_FIRST_DAY = 20748;

/**
 * 전개도도 계단 — 2026-10-23(KST)부터. 오늘(20748) 세트는 건드리지 않는다.
 *
 * 왜: 10/22 직접 풀어 보니 4번(첫 전개도)이 십자 모양이 아닌 전개도에 거울상 보기 둘을 가르는 문제였고,
 * 8번(둘째 전개도)이 오히려 쉬운 십자 모양이었다. 1번을 쉽게 열어 놓고 4번에서 가장 높은 벽을 만난다.
 * 그날 전개도 둘 중 십자 모양(cubeStages.ts의 쉬움, 정답률 약 85%)을 앞에 세운다. 뽑기는 그대로다.
 */
export const CUBE_STAIR_DAY = 20749;
/**
 * 성냥 둘이 같은 답 — 2026-10-29(KST)부터 막는다. 오늘(20754) 세트는 건드리지 않는다.
 *
 * 왜: 10/28에 내일 것을 미리 풀어 보니 3번(8 + 3 = 15)과 7번(6 - 9 = 16)의 답이 둘 다 6 + 9 = 15였다.
 * 두 번째는 앞 문제의 답을 그대로 적으면 끝난다. 이날부터 뒤에 나온 같은 답을 순열에서 멀리(MATCH_SWAP_AHEAD칸)
 * 떨어진 다른 답 문제로 바꾼다. 커서 근처를 집으면 다음 날 문제와 겹친다. 답을 모르면(matchSolOf 없음) 그대로 둔다.
 */
export const MATCH_DEDUP_DAY = 20755;
const MATCH_SWAP_AHEAD = 185;
/**
 * 성냥 「x ± 0 = x」 꼴은 하루에 하나만 — 2026-11-17(KST)부터. 그 전 날은 그대로다.
 *
 * 왜: 11/16에 내일 것을 미리 풀어 보니 성냥 셋(9 + 0 = 9 · 9 - 0 = 9 · 2 + 0 = 2)이 모두 0을 더하고 빼는 꼴이었다.
 * 답 문자열이 달라 MATCH_DEDUP_DAY에 안 걸렸다. 0 꼴은 한 열쇠('±0')로 묶어 같은 답처럼 바꾼다.
 * 90일 안에 바뀌는 날: 20774 · 20834 · 20842 · 20855 (11/16 계산).
 */
export const MATCH_ZERO_DAY = 20774;
const MATCH_ZERO = /^(\d+) [+-] 0 = \1$|^0 \+ (\d+) = \2$/;
const crossNet = (i: number) => problemAt(i).net.rows.map((r) => (r.match(/#/g) || []).length).join('-') === '1-4-1';

function laneOrder(d: number, kinds: DailyKind[]): DailyKind[] {
	return d >= TRIVIA_FIRST_DAY ? ['trivia', ...kinds.filter((k) => k !== 'trivia')] : kinds;
}

/**
 * 그날 10문제가 어떤 유형 순서로 나오는지. 마지막 한 칸은 보너스다.
 *
 * 결과 화면은 다 푼 뒤 새로고침하면 문제은행이 없어 queue가 비는데, 그때도 유형별
 * 집계를 보여줘야 한다. i % 유형수 로 때우면 유형별 개수가 서로 다를 때(3·2·2·2)
 * 마지막 줄에서 어긋난다 — 그래서 실제 배치와 같은 방식으로 만든다.
 * buildDailySet과 같은 결과가 나오는지는 테스트가 지킨다.
 */
export function dailyKindOrder(dayNum: number): DailyKind[] {
	const d = Math.max(0, dayNum);
	if (d >= NEW_SET_DAY) return [...slotsAt(d), bonusKindAt(d)];
	const kinds = dailyKinds(d);
	const counts = countsAt(d);
	const lanes = laneOrder(d, kinds).map((k) => Array.from({ length: counts[k] }, () => k));
	const out: DailyKind[] = [];
	for (let r = 0; r < Math.max(...lanes.map((l) => l.length)); r++)
		for (const lane of lanes) if (lane[r]) out.push(lane[r]);
	out.push(kinds[d % kinds.length]); // 보너스
	return out;
}

/**
 * 하루치 문제를 고른다. 전 방문자·같은 날이면 항상 같은 결과.
 *
 * keyOf를 주면 그 값이 겹치지 않게 고른다(발견형=분야 중복 금지, 상식=카테고리 중복 금지).
 * 이때 단순히 순열을 걸으며 겹치는 걸 건너뛰면 날짜별 구간이 서로 겹쳐 같은 문제가 금방
 * 재출제되므로, 키별 레인을 만들어 레인을 돌아가며 고르고 각 레인 안에서는 자기 순번대로
 * 소진한다. 이렇게 하면 한 문제가 다시 나오기까지 (레인 크기 × 레인 수 ÷ count)일이 걸린다.
 */
export function pickDaily<T>(
	items: T[],
	count: number,
	dayNum: number,
	keyOf?: (item: T) => string,
	seed = 20260101
): number[] {
	return pickAtCursor(items, Math.max(0, dayNum) * count, count, keyOf, seed);
}

/**
 * 전역 커서(cursor)에서 count개를 집는다. 커서는 "지금까지 이 유형에서 몇 칸을 썼는가"로,
 * 날짜마다 끊기지 않고 이어져야 같은 문제가 금방 다시 나오지 않는다.
 */
export function pickAtCursor<T>(
	items: T[],
	cursor: number,
	count: number,
	keyOf?: (item: T) => string,
	seed = 20260101
): number[] {
	const n = items.length;
	if (n <= 0 || count <= 0) return [];
	const order = seededOrder(n, seed);
	const base = Math.max(0, Math.floor(cursor));

	// 키 없이 뽑을 때는 순열을 커서만큼 밀며 연속으로 집는다(한 바퀴 돌기 전엔 재출제 없음)
	if (!keyOf) {
		const out: number[] = [];
		for (let i = 0; i < Math.min(count, n); i++) out.push(order[(base + i) % n]);
		return out;
	}

	// 키별 레인 구성(순열 순서를 유지해 레인 내부도 섞여 있게)
	const lanes = new Map<string, number[]>();
	for (const idx of order) {
		const k = keyOf(items[idx]);
		const lane = lanes.get(k);
		if (lane) lane.push(idx);
		else lanes.set(k, [idx]);
	}
	const keys = [...lanes.keys()].sort();
	const laneOrder = seededOrder(keys.length, seed ^ 0x5bf03635).map((i) => keys[i]);
	const G = laneOrder.length;

	// L = dayNum*count + i 는 날짜를 넘어 0,1,2,… 로 이어지는 전역 카운터다.
	// 레인은 L % G, 그 레인 안에서의 순번은 floor(L / G) — 레인마다 고르게 소진된다.
	const out: number[] = [];
	const taken = new Set<number>();
	const want = Math.min(count, n);
	for (let i = 0; out.length < want && i < n + count; i++) {
		const L = base + i;
		const lane = lanes.get(laneOrder[L % G])!;
		const idx = lane[Math.floor(L / G) % lane.length];
		if (taken.has(idx)) continue;
		taken.add(idx);
		out.push(idx);
	}
	return out;
}

/**
 * 그날의 10문제를 만든다. 전 방문자가 같은 날 같은 문제를 푼다.
 * 발견형은 서로 다른 분야, 상식은 서로 다른 카테고리로 뽑는다.
 * 보너스 1문제는 날짜에 따라 세 유형을 돌아가며 하나 더 뽑은 것이라 앞의 9문제와 겹치지 않는다.
 */
export function buildDailySet<D, T>(
	discover: D[],
	trivia: T[],
	matchTotal: number,
	dayNum: number,
	fieldOf: (d: D) => string,
	catOf: (t: T) => string
): DailyPick[] {
	const d = Math.max(0, dayNum);
	const kinds = dailyKinds(d);
	const counts: Record<DailyKind, number> =
		d >= CUBE_START_DAY
			? { ...DAILY_COUNTS, scramble: 0, equation: 0, sudoku: 0, stack: 0 }
			: { ...DAILY_COUNTS_LEGACY, cube: 0, scramble: 0, equation: 0, sudoku: 0, stack: 0 };

	// 보너스는 유형을 하루씩 돌아가며 붙는다
	const bonusKind = kinds[d % kinds.length];

	/**
	 * 유형별 커서 = 지금까지 그 유형에서 쓴 칸 수 = 정규 칸/일 + 그 유형이 보너스였던 날 1칸.
	 * 이렇게 이어 붙여야 순열을 한 칸도 건너뛰거나 겹치지 않고 소비해 재출제가 최대한 늦춰진다.
	 * 구성이 바뀐 날(CUBE_START_DAY) 전후로 칸 수가 다르므로 두 구간을 나눠 더한다.
	 */
	// 보너스로 한 칸 더 쓴 날 세기 — 네 유형을 한 번에 센다(유형마다 훑으면 같은 일을 네 번 한다)
	const bonusUsed: Record<string, number> = { discover: 0, trivia: 0, match: 0, cube: 0 };
	for (let e = 0; e < d; e++) {
		const ks = dailyKinds(e);
		bonusUsed[ks[e % ks.length]] += 1;
	}
	const cursorOf = (kind: DailyKind): number => {
		const legacyDays = Math.min(d, CUBE_START_DAY);
		const newDays = Math.max(0, d - CUBE_START_DAY);
		const legacyPer = (DAILY_COUNTS_LEGACY as Record<string, number>)[kind] ?? 0;
		const per = (DAILY_COUNTS as Record<string, number>)[kind] ?? 0;
		return legacyPer * legacyDays + per * newDays + bonusUsed[kind];
	};

	const matchIdx = Array.from({ length: matchTotal }, (_, i) => i);
	const take = (kind: DailyKind) => counts[kind] + (bonusKind === kind ? 1 : 0);

	const dAll = pickAtCursor(discover, cursorOf('discover'), take('discover'), fieldOf);
	const tAll = pickAtCursor(trivia, cursorOf('trivia'), take('trivia'), catOf, 20260202);
	const mAll = pickAtCursor(matchIdx, cursorOf('match'), take('match'), undefined, 20260303);
	// 전개도는 번호만 있으면 만들어지지만, 다른 유형과 같은 규모(CUBE_TOTAL)로 끊어 돈다
	const cStart = cursorOf('cube');
	const cAll = Array.from({ length: take('cube') }, (_, i) => (cStart + i) % CUBE_TOTAL);

	const picked: Record<DailyKind, number[]> = {
		discover: dAll,
		trivia: tAll,
		match: mAll,
		cube: cAll,
		scramble: [],
		equation: [],
		sudoku: [],
		stack: []
	};

	const extra = picked[bonusKind][counts[bonusKind]];
	const bonus: DailyPick | null =
		extra === undefined ? null : { kind: bonusKind, index: extra, bonus: true };

	// 한 유형이 몰리면 지루하므로 유형을 번갈아 배치한다
	const lanes: DailyPick[][] = kinds.map((kind) =>
		picked[kind].slice(0, counts[kind]).map((index) => ({ kind, index }))
	);
	const out: DailyPick[] = [];
	for (let r = 0; r < Math.max(...lanes.map((l) => l.length)); r++) {
		for (const lane of lanes) if (lane[r]) out.push(lane[r]);
	}
	if (bonus) out.push(bonus);
	return out;
}

/* ─────────────── 안정 뽑기 v2 — 은행이 자라도 재출제 간격이 깨지지 않는다 ─────────────── */

/**
 * v1(pickAtCursor)의 순열은 은행 크기 n으로 섞여서, 문제를 추가할 때마다 미래 배정이
 * 통째로 재편된다. bankHistory가 "그날의 세트"는 고정해 주지만 날짜 사이의 간격은 못
 * 지켜서, 같은 문제가 닷새에 세 번 나가는 일이 실제로 있었다(cal-month-letters, 8월).
 *
 * v2는 이날부터: 레인(분야/카테고리)별로 배열 순서 그대로 포인터를 전진시키며 뽑는다.
 *   - 배열은 append-only, 하루의 은행 크기는 bankHistory로 고정 → 언제 계산해도 같은 세트
 *   - 은행이 자라면 새 문제는 레인 끝에 붙을 뿐 포인터는 제 갈 길을 간다 → 간격 유지
 * 이전 날짜는 영원히 v1으로 계산한다(아카이브 불변).
 */
export const PICK_V2_START_DAY = 20680; // 2026-08-15(KST)부터

export type BankSizesAt = (day: number) => { discover: number; trivia: number };

/** v1 cursorOf와 동일한 값 — 그날 시작 시점까지 그 유형이 쓴 슬롯 수 */
export function cursorAt(kind: DailyKind, d: number): number {
	const bonusUsed: Record<string, number> = { discover: 0, trivia: 0, match: 0, cube: 0 };
	for (let e = 0; e < d; e++) bonusUsed[bonusKindAt(e)] += 1;
	const legacyDays = Math.min(d, CUBE_START_DAY);
	const cubeDays = Math.max(0, Math.min(d, NEW_SET_DAY) - CUBE_START_DAY);
	const newDays = Math.max(0, Math.min(d, NO_SUDOKU_DAY) - NEW_SET_DAY);
	const noSudokuDays = Math.max(0, Math.min(d, STACK_DAY) - NO_SUDOKU_DAY);
	const stackDays = Math.max(0, d - STACK_DAY);
	const per = (o: Record<string, number>) => o[kind] ?? 0;
	return (
		per(DAILY_COUNTS_LEGACY) * legacyDays +
		per(DAILY_COUNTS) * cubeDays +
		per(NEW_COUNTS) * newDays +
		per(NO_SUDOKU_COUNTS) * noSudokuDays +
		per(STACK_COUNTS) * stackDays +
		(bonusUsed[kind] ?? 0)
	);
}

/** 그날 이 유형이 쓰는 슬롯 수(보너스 포함) */
function takeAt(kind: DailyKind, d: number): number {
	return countsAt(d)[kind] + (bonusKindAt(d) === kind ? 1 : 0);
}

/**
 * v2 뽑기: V2 시작일부터 targetDay까지 포인터를 하루씩 전진시켜 그날의 인덱스를 얻는다.
 * items는 전체 배열(최신), 하루치 은행은 sizeAt(day)로 앞에서 자른다.
 */
/**
 * 시뮬레이션 진행 상태. 하루씩 앞으로만 가므로 중간에 멈췄다가 이어서 갈 수 있다.
 *
 * 이게 없으면 매 호출이 전환일부터 다시 걸어온다 — 오늘은 3ms지만 6개월 뒤 21ms,
 * 아카이브 목록처럼 여러 날을 묻는 화면에서는 수백 ms가 된다(Cloudflare CPU 예산 초과).
 * 결과는 날짜로 결정되니 캐시해도 안전하고, 골든 스냅샷이 그 동일성을 지킨다.
 */
type SimState = {
	day: number; // 이 날까지 처리한 뒤의 상태
	ptr: Map<string, number>;
	cursor: number;
	recent: Set<number>;
};
type SimEntry = { state: SimState | null; results: Map<number, number[]> };

/** items 배열의 정체로 캐시를 가른다 — 합성 데이터로 도는 테스트끼리 섞이지 않는다 */
const simCache = new WeakMap<object, Map<string, SimEntry>>();

function simEntry<T>(items: T[], kind: DailyKind, seed: number): SimEntry {
	let byKind = simCache.get(items as unknown as object);
	if (!byKind) {
		byKind = new Map();
		simCache.set(items as unknown as object, byKind);
	}
	const key = `${kind}:${seed}`;
	let e = byKind.get(key);
	if (!e) {
		e = { state: null, results: new Map() };
		byKind.set(key, e);
	}
	return e;
}

function pickStable<T>(
	items: T[],
	sizeAt: (day: number) => number,
	keyOf: (item: T) => string,
	seed: number,
	kind: DailyKind,
	targetDay: number
): number[] {
	const entry = simEntry(items, kind, seed);
	const cached = entry.results.get(targetDay);
	if (cached) return cached.slice();

	// 앞서 계산해 둔 날이 있으면 거기서 이어 간다(앞으로만 간다)
	const resume = entry.state && entry.state.day < targetDay ? entry.state : null;
	const ptr = new Map<string, number>(resume ? resume.ptr : undefined);
	let cursor = resume ? resume.cursor : cursorAt(kind, PICK_V2_START_DAY);
	let initialized = !!resume;
	let result: number[] = [];
	// 컷오버 직전 3주간 v1이 실제로 낸 문제들 — 전환 초기 2주 동안은 이들을 피해서 뽑는다
	const recent = new Set<number>(resume ? resume.recent : undefined);
	const from = resume ? resume.day + 1 : PICK_V2_START_DAY;

	for (let d = from; d <= targetDay; d++) {
		const n = Math.min(sizeAt(d), items.length);
		// 레인: 그날의 프리픽스를 키별로, 배열 순서 그대로
		const lanes = new Map<string, number[]>();
		for (let i = 0; i < n; i++) {
			const k = keyOf(items[i]);
			const lane = lanes.get(k);
			if (lane) lane.push(i);
			else lanes.set(k, [i]);
		}
		const keys = [...lanes.keys()].sort();
		const laneOrder = seededOrder(keys.length, seed ^ 0x5bf03635).map((i) => keys[i]);
		const G = laneOrder.length;

		if (!initialized) {
			// 1회성 컷오버 완화: v1이 방금 냈던 문제를 피해 포인터를 놓는다
			for (let e = Math.max(0, PICK_V2_START_DAY - 21); e < PICK_V2_START_DAY; e++) {
				const ne = Math.min(sizeAt(e), items.length);
				for (const idx of pickAtCursor(items.slice(0, ne), cursorAt(kind, e), takeAt(kind, e), keyOf, seed))
					recent.add(idx);
			}
			for (const k of keys) {
				const lane = lanes.get(k)!;
				let pos = Math.floor(cursor / G) % lane.length;
				let guard = 0;
				while (recent.has(lane[pos]) && guard++ < lane.length) pos = (pos + 1) % lane.length;
				ptr.set(k, pos);
			}
			initialized = true;
		}

		const take = takeAt(kind, d);
		const picked: number[] = [];
		const today = new Set<number>();
		// 전환 초기 2주 동안은 일일 선택도 recent를 피한다 — 이후엔 v2 자체가 간격을 보장
		const avoidRecent = d < PICK_V2_START_DAY + 14;
		for (let i = 0; i < take; i++) {
			const key = laneOrder[(cursor + i) % G];
			const lane = lanes.get(key)!;
			let pos = (ptr.get(key) ?? 0) % lane.length;
			let guard = 0;
			while (
				(today.has(lane[pos]) || (avoidRecent && recent.has(lane[pos]))) &&
				guard++ < lane.length
			)
				pos = (pos + 1) % lane.length;
			today.add(lane[pos]);
			picked.push(lane[pos]);
			ptr.set(key, (pos + 1) % lane.length);
		}
		cursor += take;
		entry.results.set(d, picked);
		if (d === targetDay) result = picked;
	}
	// 가장 멀리 간 상태만 남긴다 — 과거 날짜 조회가 진행을 되돌리지 않게
	if (!entry.state || entry.state.day < targetDay) {
		entry.state = { day: targetDay, ptr: new Map(ptr), cursor, recent: new Set(recent) };
	}
	return result.slice();
}

/**
 * 문지기 규칙이 서는 날 — 2026-09-17(KST)부터. 오늘(20712) 세트는 건드리지 않는다.
 *
 * 이 날부터 그날 뽑힌 발견형 세 문제 중 **예시가 보이는 문제**를 1번으로 올린다(opener.ts).
 * 뽑기 자체는 그대로다 — 세 문제의 구성도, 상식·성냥·전개도의 자리도 안 바뀌고
 * 발견형 레인 안의 순서만 돈다. 그래서 재출제 간격도 골든 스냅샷(과거 날짜)도 무사하다.
 */
export const OPENER_START_DAY = 20713;

/**
 * 그날의 10문제 — 안정 뽑기 버전. 모든 호출처는 이 함수를 쓴다.
 * v2 시작일 전(과거·아카이브)은 기존 buildDailySet(v1)에 그대로 위임하고,
 * 그 후는 발견형·상식만 v2로 뽑는다(성냥·전개도는 은행이 고정이라 v1 공식이 이미 안정).
 *
 * openerOf는 선택이 아니라 필수다 — 호출처가 일곱 군데라 하나라도 빠뜨리면 홈과
 * 아카이브가 서로 다른 순서를 내놓는다. 타입이 그걸 막는다.
 */
export function buildDailySetStable<D, T>(
	discoverAll: D[],
	triviaAll: T[],
	matchTotal: number,
	dayNum: number,
	fieldOf: (d: D) => string,
	catOf: (t: T) => string,
	sizesAt: BankSizesAt,
	openerOf: (d: D, day?: number, maxScore?: number) => boolean,
	matchSolOf?: (i: number) => string
): DailyPick[] {
	const sizes = sizesAt(dayNum);
	if (dayNum < PICK_V2_START_DAY) {
		return buildDailySet(
			discoverAll.slice(0, sizes.discover),
			triviaAll.slice(0, sizes.trivia),
			matchTotal,
			dayNum,
			fieldOf,
			catOf
		);
	}

	const d = Math.max(0, dayNum);
	const kinds = dailyKinds(d);
	const counts = countsAt(d);
	const bonusKind = bonusKindAt(d);

	const dAll = pickStable(discoverAll, (e) => sizesAt(e).discover, fieldOf, 20260101, 'discover', d);
	// 문지기: 정규 발견형 안에서만 자리를 돌린다(보너스 칸은 마지막이라 건드리지 않는다).
	// 셋 다 산문이면 그대로 둔다 — 그런 날은 두 달에 이틀쯤이고, 억지로 바꾸면 뽑기가 흔들린다.
	if (d >= OPENER_START_DAY) {
		const head = dAll.slice(0, counts.discover);
		// day를 넘기면 쉬운 문지기부터 찾는다(opener.ts OPENER_EASY_START_DAY). 없으면 모양만 본다.
		let at = -1;
		for (const maxScore of [1, 2, 3, 4]) {
			at = head.findIndex((i) => openerOf(discoverAll[i], d, maxScore));
			if (at >= 0) break;
		}
		// 모양만 보는 예비 판정. maxScore -1은 점수를 안 보되 10/15부터 1번에서 빼는 문제는 지킨다(opener.ts)
		if (at < 0) at = head.findIndex((i) => openerOf(discoverAll[i], d, -1));
		if (at > 0) {
			const [opener] = head.splice(at, 1);
			head.unshift(opener);
			for (let i = 0; i < head.length; i++) dAll[i] = head[i];
		}
	}
	const tAll = pickStable(triviaAll, (e) => sizesAt(e).trivia, catOf, 20260202, 'trivia', d);
	// 계단(TRIVIA_FIRST_DAY 주석) — 정규 칸 안에서만 쉬운 것부터. 보너스 칸(counts 다음)은 건드리지 않는다
	// 1번은 늘 쉬운 상식(EASY_FIRST_DAY 주석) — 정규 상식이 다 보통 이상이면 더 어려운 쪽을 초등 · 중등 보기형으로 바꾼다
	if (d >= EASY_FIRST_DAY) {
		const t = (i: number) => tierOf(triviaAll[i] as Parameters<typeof tierOf>[0]) ?? 3;
		const reg = tAll.slice(0, counts.trivia);
		if (reg.length && !reg.some((i) => t(i) <= 2)) {
			const size = Math.min(triviaAll.length, sizesAt(d).trivia);
			const pool: number[] = [];
			for (let i = 0; i < size; i++) if (t(i) <= 2 && (triviaAll[i] as { type?: string }).type === 'choice') pool.push(i);
			const order = seededOrder(pool.length, 20261022);
			const used = new Set(tAll);
			for (let k = 0; k < pool.length; k++) {
				const cand = pool[order[(d + k) % pool.length]];
				if (used.has(cand)) continue;
				let hard = 0;
				for (let j = 1; j < reg.length; j++) if (t(tAll[j]) >= t(tAll[hard])) hard = j;
				tAll[hard] = cand;
				break;
			}
		}
	}
	if (d >= TRIVIA_FIRST_DAY) {
		const stair = (lane: number[], n: number, all: unknown[]) => {
			const head = lane
				.slice(0, n)
				.map((i, k) => ({ i, k, t: tierOf(all[i] as Parameters<typeof tierOf>[0]) ?? 3 }))
				.sort((a, b) => a.t - b.t || a.k - b.k);
			head.forEach((h, k) => (lane[k] = h.i));
		};
		stair(dAll, counts.discover, discoverAll);
		stair(tAll, counts.trivia, triviaAll);
	}
	const mAll = pickAtCursor(
		Array.from({ length: matchTotal }, (_, i) => i),
		cursorAt('match', d),
		takeAt('match', d),
		undefined,
		20260303
	);
	// 성냥 같은 답(MATCH_DEDUP_DAY 주석) — 뒤에 나온 쪽을 멀리 떨어진 다른 답으로
	if (d >= MATCH_DEDUP_DAY && matchSolOf) {
		const order = seededOrder(matchTotal, 20260303);
		const solOf = matchSolOf;
		// 0 꼴 묶기(MATCH_ZERO_DAY 주석)
		const mKey = (i: number) => {
			const s = solOf(i);
			return d >= MATCH_ZERO_DAY && MATCH_ZERO.test(s) ? '±0' : s;
		};
		const seen = new Set<string>();
		let p = cursorAt('match', d) + MATCH_SWAP_AHEAD;
		for (let k = 0; k < mAll.length; k++) {
			if (!seen.has(mKey(mAll[k]))) {
				seen.add(mKey(mAll[k]));
				continue;
			}
			while (seen.has(mKey(order[p % matchTotal])) || mAll.includes(order[p % matchTotal])) p++;
			mAll[k] = order[p % matchTotal];
			seen.add(mKey(mAll[k]));
		}
	}
	if (d >= NEW_SET_DAY) {
		// 새 구성 — 칸 순서는 slotsAt(d). 새 세 유형은 날짜 번호가 곧 문제다(scramble · equation · sudoku.ts)
		const take: Record<string, number[]> = {
			discover: dAll.slice(0, counts.discover),
			trivia: tAll.slice(0, counts.trivia),
			match: mAll.slice(0, counts.match),
			cube: [newSetCube(d)],
			scramble: [d],
			equation: [d],
			sudoku: [d],
			stack: [d]
		};
		const used: Record<string, number> = {};
		const out: DailyPick[] = slotsAt(d).map((kind) => {
			const k = used[kind] ?? 0;
			used[kind] = k + 1;
			return { kind, index: take[kind][k] };
		});
		const extra = ({ discover: dAll, trivia: tAll, match: mAll } as Record<string, number[]>)[bonusKind][counts[bonusKind]];
		if (extra !== undefined) out.push({ kind: bonusKind, index: extra, bonus: true });
		return out;
	}
	const cStart = cursorAt('cube', d);
	const cAll = Array.from({ length: takeAt('cube', d) }, (_, i) => (cStart + i) % CUBE_TOTAL);
	// 전개도 계단(CUBE_STAIR_DAY 주석) — 정규 칸 안에서만 십자 모양을 앞으로. 같은 모양끼리는 원래 순서
	if (d >= CUBE_STAIR_DAY) {
		const head = cAll
			.slice(0, counts.cube)
			.map((i, k) => ({ i, k, t: crossNet(i) ? 0 : 1 }))
			.sort((a, b) => a.t - b.t || a.k - b.k);
		head.forEach((h, k) => (cAll[k] = h.i));
	}

	const picked: Record<DailyKind, number[]> = {
		discover: dAll,
		trivia: tAll,
		match: mAll,
		cube: cAll,
		scramble: [],
		equation: [],
		sudoku: [],
		stack: []
	};
	const extra = picked[bonusKind][counts[bonusKind]];
	const bonus: DailyPick | null =
		extra === undefined ? null : { kind: bonusKind, index: extra, bonus: true };

	const lanes: DailyPick[][] = laneOrder(d, kinds).map((kind) =>
		picked[kind].slice(0, counts[kind]).map((index) => ({ kind, index }))
	);
	const out: DailyPick[] = [];
	for (let r = 0; r < Math.max(...lanes.map((l) => l.length)); r++) {
		for (const lane of lanes) if (lane[r]) out.push(lane[r]);
	}
	if (bonus) out.push(bonus);
	return out;
}

/** 아카이브에 노출하는 지난 날짜 수. 발견형 재순환 주기(104÷3≈35일)보다 짧게 둬 반복을 피한다. */
export const ARCHIVE_DAYS = 30;

/**
 * 아카이브가 다룰 지난 날짜 목록(오늘 제외, 최신순).
 * 사이트 개설(SITE_START_DAY) 이전으로는 내려가지 않는다 — 문제 선택이 날짜 결정론적이라
 * 개설 전 날짜도 계산은 되지만, 아무도 그날 풀지 않았으므로 "지난 문제"라고 내보내면 거짓이다.
 */
export function archiveDays(todayNum: number): number[] {
	const out: number[] = [];
	const oldest = Math.max(todayNum - ARCHIVE_DAYS, SITE_START_DAY);
	for (let d = todayNum - 1; d >= oldest; d--) out.push(d);
	return out;
}

/** epoch day → "YYYY. M. D" 라벨 (KST 정오 기준으로 안전하게 변환) */
export function dayLabel(dayNum: number): string {
	const ms = dayNum * 86400000 - 9 * 3600 * 1000 + 43200000;
	const d = new Date(ms);
	return `${d.getUTCFullYear()}. ${d.getUTCMonth() + 1}. ${d.getUTCDate()}`;
}

/** 데일리 트랙 정의 — 하루 분량을 개수가 아니라 '유형'으로 늘린다. */
export type TrackKey = 'discover' | 'trivia' | 'match';
export const TRACKS: {
	key: TrackKey;
	name: string;
	desc: string;
	size: number;
	icon: 'search' | 'book' | 'match';
}[] = [
	{ key: 'discover', name: '오늘의 발견', desc: '숨은 규칙을 스스로 찾아냅니다', size: 3, icon: 'search' },
	{ key: 'trivia', name: '오늘의 상식', desc: '22개 분야 · 초등부터 어른까지', size: 5, icon: 'book' },
	{ key: 'match', name: '오늘의 성냥개비', desc: '성냥 하나만 옮겨 식을 참으로', size: 3, icon: 'match' }
];

export function emojiFor(win: boolean, hintsUsed: number): string {
	if (!win) return '🔓';
	return hintsUsed === 0 ? '✅' : '💡';
}

/**
 * 랜딩에 띄울 '오늘의 맛보기' 한 문제를 고른다.
 * 오늘의 10문제와 겹치면 세션 전에 답을 알아버리므로 exclude에 든 인덱스는 건너뛴다.
 * 날짜마다 한 칸씩 전진해 매일 다른 문제가 걸린다.
 */
export function dailySample(
	total: number,
	dayNum: number,
	exclude: number[] = [],
	seed = 20260505
): number {
	if (total <= 0) return -1;
	const order = seededOrder(total, seed);
	const skip = new Set(exclude);
	const start = Math.max(0, dayNum);
	for (let k = 0; k < total; k++) {
		const idx = order[(start + k) % total];
		if (!skip.has(idx)) return idx;
	}
	return order[start % total];
}

/* ───────────── 오늘의 딸깍 진행 상태(10문제 한 세션) ───────────── */

/** 문제 하나의 결과. 기호는 이 세 가지 + 보너스뿐이다(예전엔 상태 표기가 6종이라 아무도 못 읽었다). */
export type Mark = 'clean' | 'hinted' | 'miss';
export const MARK_EMOJI: Record<Mark, string> = { clean: '🟩', hinted: '🟨', miss: '⬜' };

/**
 * 공유용 이모지 줄 — 워들 그리드의 딸깍판.
 *
 * 점수("8/10")만으로는 받는 사람이 잘한 건지조차 모른다. 이 줄은 스포일러 없이
 * "어디서 막혔는지"의 궤적을 보여주고, 텍스트라서 대화방에 그대로 녹는다.
 * 4·8번째 뒤에 옅은 칸 구분을 두지 않는 건 열 칸이 한 덩이로 읽혀야 하기 때문이다.
 */
export function shareGrid(marks: Mark[]): string {
	return marks.map((m) => MARK_EMOJI[m] ?? '').join('');
}

/**
 * 공유 문구 전체 — 회차·그리드·점수·시간·링크. 회차가 "같은 문제를 풀었다"는 공통 화폐가 된다.
 *
 * 링크에는 내 기록을 도전장으로 싣는다(challenge.ts). 예전의 `?ref=daily`는 GA가 읽지 못하는
 * 파라미터라 공유로 온 사람이 `(direct)`에 섞였다 — `utm_source=share`로 출처를 남긴다.
 * vs는 내가 받은 도전장이다. 거기에 응한 결과라면 그 사실을 한 줄로 밝혀 되받아 보내게 한다.
 */
export function shareMessage(o: {
	puzzleNo: number;
	marks: Mark[];
	correct: number;
	total: number;
	elapsedMs?: number;
	streak?: number;
	origin?: string;
	vs?: Challenge | null;
}): string {
	const time = o.elapsedMs && o.elapsedMs > 0 ? ` · ${formatDuration(o.elapsedMs)}` : '';
	const streak = o.streak && o.streak > 1 ? ` · 🔥${o.streak}일째` : '';
	const secs = o.elapsedMs && o.elapsedMs > 0 ? Math.round(o.elapsedMs / 1000) : undefined;
	const c = encodeChallenge({ no: o.puzzleNo, correct: o.correct, secs });
	const lines = [`딸깍 #${o.puzzleNo} — ${o.correct}/${o.total}${time}${streak}`, shareGrid(o.marks)];
	if (o.vs) {
		const vsTime = o.vs.secs ? ` · ${formatDuration(o.vs.secs * 1000)}` : '';
		lines.push(`⚔️ 친구 ${o.vs.correct}/${o.total}${vsTime}에 도전`);
	}
	lines.push(`${o.origin ?? ''}/?c=${c}&utm_source=share`);
	return lines.join('\n');
}

/** elapsedMs는 화면을 보고 있던 시간의 누적치. 이 기능 이전에 푼 날에는 없다(undefined). */
export type DailyProgress = { pos: number; marks: Mark[]; done: boolean; elapsedMs?: number; set?: 2 | 3 };

/** 그날 진행 기록에 다는 구성 표시 — 20802(STACK_DAY)부터 3, 11/24(NEW_SET_DAY)부터 2 */
const setAt = (dayNum: number): 2 | 3 | undefined =>
	dayNum >= STACK_DAY ? 3 : dayNum >= NEW_SET_DAY ? 2 : undefined;

/**
 * 11/24(NEW_SET_DAY)부터의 진행은 set:2를 달고 저장한다. 새 구성 전에 열어 둔 탭(옛 JS)은
 * /api/day에서 안내 한 칸만 받아 그걸 풀면 「1/1 완주」를 남긴다. set:2가 없는 기록은 빈 것으로 본다.
 * 20802(STACK_DAY)부터는 set:3만 유효하다 — 쌓기나무를 못 그리는 옛 JS(v=2)의 기록을 버린다.
 * 20781~20801은 2와 3 둘 다 유효하다(새 JS가 지난날을 열어도 기존 기록이 살아 있게).
 */
export function isStaleProgress(dayNum: number, raw: unknown): boolean {
	if (dayNum < NEW_SET_DAY) return false;
	const set = (raw as { set?: unknown } | null)?.set;
	return dayNum >= STACK_DAY ? set !== 3 : set !== 2 && set !== 3;
}

export function dailyProgressKey(dayNum: number): string {
	return `ddal.day.${dayNum}`;
}

export function readDailyProgress(dayNum: number): DailyProgress {
	const empty: DailyProgress = { pos: 0, marks: [], done: false };
	if (typeof localStorage === 'undefined') return empty;
	try {
		const raw = JSON.parse(localStorage.getItem(dailyProgressKey(dayNum)) || 'null');
		if (!raw || typeof raw.pos !== 'number' || !Array.isArray(raw.marks)) return empty;
		if (isStaleProgress(dayNum, raw)) return empty;
		const p: DailyProgress = { pos: raw.pos, marks: raw.marks, done: !!raw.done };
		if (raw.set === 2 || raw.set === 3) p.set = raw.set;
		if (typeof raw.elapsedMs === 'number' && Number.isFinite(raw.elapsedMs) && raw.elapsedMs >= 0) {
			p.elapsedMs = raw.elapsedMs;
		}
		return p;
	} catch {
		return empty;
	}
}

/** ms → '10분 32초'. 1분 미만은 초만, 1시간 넘으면 분까지만 읽는다. */
export function formatDuration(ms: number): string {
	const total = Math.max(0, Math.round(ms / 1000));
	const h = Math.floor(total / 3600);
	const m = Math.floor((total % 3600) / 60);
	const s = total % 60;
	if (h > 0) return m > 0 ? `${h}시간 ${m}분` : `${h}시간`;
	if (m > 0) return s > 0 ? `${m}분 ${s}초` : `${m}분`;
	return `${s}초`;
}

/**
 * 오늘 이전에 완주한 날 중 가장 빨랐던 기록(ms). 없으면 null.
 * 기록이 없던 시절에 푼 날은 elapsedMs가 없어 자연히 제외된다.
 */
export function bestDailyTime(todayNum: number): number | null {
	if (typeof localStorage === 'undefined') return null;
	const prefix = 'ddal.day.';
	let best: number | null = null;
	try {
		for (let i = 0; i < localStorage.length; i++) {
			const k = localStorage.key(i);
			if (!k?.startsWith(prefix)) continue;
			const d = Number(k.slice(prefix.length));
			if (!Number.isFinite(d) || d >= todayNum) continue;
			const p = readDailyProgress(d);
			if (!p.done || !p.elapsedMs) continue;
			if (best === null || p.elapsedMs < best) best = p.elapsedMs;
		}
	} catch {
		/* 저장소 접근이 막히면 비교할 기록이 없는 것으로 본다 */
	}
	return best;
}

/**
 * 오늘 이전에 푼 흔적이 있는가 = 재방문자인가.
 * 연속 일수(dayStreak)는 10문제를 완주해야 올라가서, 며칠째 들어와 몇 문제만 풀고
 * 나가는 사람을 재방문자로 못 잡는다. 그런 사람에게야말로 홈 화면 추가가 필요하다.
 */
/**
 * 지금까지 하루라도 푼 적이 있는가 — 오늘 것도 센다.
 * hasPlayedBefore는 '어제까지'를 보지만, 지킬 기록이 있느냐를 물을 때는 오늘 푼 것도
 * 똑같이 지킬 기록이다.
 */
export function hasAnyRecord(): boolean {
	if (typeof localStorage === 'undefined') return false;
	try {
		for (let i = 0; i < localStorage.length; i++) {
			if (localStorage.key(i)?.startsWith('ddal.day.')) return true;
		}
	} catch {
		/* 저장소 접근이 막히면 알 수 없다 */
	}
	return false;
}

export function hasPlayedBefore(todayNum: number): boolean {
	if (typeof localStorage === 'undefined') return false;
	const prefix = 'ddal.day.';
	try {
		for (let i = 0; i < localStorage.length; i++) {
			const k = localStorage.key(i);
			if (!k?.startsWith(prefix)) continue;
			const d = Number(k.slice(prefix.length));
			if (Number.isFinite(d) && d < todayNum) return true;
		}
	} catch {
		/* 저장소 접근이 막히면 재방문 여부를 알 수 없다 */
	}
	return false;
}

export function writeDailyProgress(dayNum: number, p: DailyProgress): void {
	if (typeof localStorage === 'undefined') return;
	try {
		const set = setAt(dayNum);
		const v = set ? { ...p, set } : p;
		localStorage.setItem(dailyProgressKey(dayNum), JSON.stringify(v));
	} catch {
		/* 저장 실패는 무시 — 진행은 메모리로 이어진다 */
	}
}

/**
 * 오늘 10문제를 끝냈을 때 연속 일수를 갱신한다.
 * 하루에 한 번만 반영되며, 어제도 완주했으면 이어지고 아니면 1일부터 다시 센다.
 */
export function completeDailySession(dayNum: number): DailyStats | null {
	if (typeof localStorage === 'undefined') return null;
	let stats: DailyStats;
	try {
		stats = JSON.parse(localStorage.getItem('ddal.stats') || 'null') || {
			score: 0,
			dayStreak: 0,
			maxStreak: 0,
			played: 0,
			lastDay: -1
		};
	} catch {
		stats = { score: 0, dayStreak: 0, maxStreak: 0, played: 0, lastDay: -1 };
	}
	if (stats.lastDay === dayNum) return stats; // 오늘 이미 반영됨
	stats.dayStreak = stats.lastDay === dayNum - 1 ? (stats.dayStreak || 0) + 1 : 1;
	stats.maxStreak = Math.max(stats.maxStreak || 0, stats.dayStreak);
	stats.played = (stats.played || 0) + 1;
	stats.lastDay = dayNum;
	try {
		localStorage.setItem('ddal.stats', JSON.stringify(stats));
	} catch {
		/* 무시 */
	}
	return stats;
}

type DailyStats = {
	score: number;
	dayStreak: number;
	maxStreak: number;
	played: number;
	lastDay: number;
};

/**
 * 오늘 3트랙(발견·상식·성냥개비)을 모두 done 했으면 연속(streak)을 갱신한다.
 * localStorage를 직접 읽고 쓰므로 홈·성냥개비 어느 라우트에서 마지막 트랙을 끝내든 동작한다.
 * (기존엔 홈 next() 안에서만 갱신돼, 성냥개비를 마지막에 풀면 스트릭이 영영 안 올랐다.)
 * 갱신이 일어났으면 새 stats를 반환하고, 아니면 null.
 */
export function advanceStreakIfComplete(dayNum: number): DailyStats | null {
	if (typeof localStorage === 'undefined') return null;
	const allDone = TRACKS.every((t) => {
		try {
			const rec = JSON.parse(localStorage.getItem(`ddal.daily.${dayNum}.${t.key}`) || 'null');
			return !!rec && rec.phase === 'done';
		} catch {
			return false;
		}
	});
	if (!allDone) return null;
	let stats: DailyStats;
	try {
		stats = JSON.parse(localStorage.getItem('ddal.stats') || 'null') || {
			score: 0,
			dayStreak: 0,
			maxStreak: 0,
			played: 0,
			lastDay: -1
		};
	} catch {
		stats = { score: 0, dayStreak: 0, maxStreak: 0, played: 0, lastDay: -1 };
	}
	if (stats.lastDay === dayNum) return null; // 오늘 이미 갱신함
	stats.dayStreak = stats.lastDay === dayNum - 1 ? (stats.dayStreak || 0) + 1 : 1;
	stats.maxStreak = Math.max(stats.maxStreak || 0, stats.dayStreak);
	stats.played = (stats.played || 0) + 1;
	stats.lastDay = dayNum;
	try {
		localStorage.setItem('ddal.stats', JSON.stringify(stats));
	} catch {
		/* 저장 실패는 무시 */
	}
	return stats;
}

/** 풀이 통계 — 힌트 사용 분포(0~3단)·정답 수·포기 수. '내 실력' 히스토그램(통계 모달)용. */
export type SolveStats = { hintDist: [number, number, number, number]; solved: number; gaveUp: number };

const EMPTY_SOLVE_STATS = (): SolveStats => ({ hintDist: [0, 0, 0, 0], solved: 0, gaveUp: 0 });

export function readSolveStats(): SolveStats {
	if (typeof localStorage === 'undefined') return EMPTY_SOLVE_STATS();
	try {
		const s = JSON.parse(localStorage.getItem('ddal.solveStats') || 'null');
		if (s && Array.isArray(s.hintDist) && s.hintDist.length === 4)
			return { hintDist: s.hintDist, solved: s.solved || 0, gaveUp: s.gaveUp || 0 };
	} catch {
		/* 무시 */
	}
	return EMPTY_SOLVE_STATS();
}

/** 문제 하나를 끝낼 때마다 호출 — 맞히면 힌트 단계별 카운트+정답 수, 못 맞히면 포기 수를 쌓는다.
 *  홈 데일리·연속 모드 양쪽에서 호출한다. 오늘부터 쌓이므로 히스토그램은 시간이 지나며 채워진다. */
export function recordSolve(win: boolean, hintsUsed: number): void {
	if (typeof localStorage === 'undefined') return;
	const s = readSolveStats();
	if (win) {
		s.solved += 1;
		s.hintDist[Math.min(Math.max(hintsUsed, 0), 3)] += 1;
	} else {
		s.gaveUp += 1;
	}
	try {
		localStorage.setItem('ddal.solveStats', JSON.stringify(s));
	} catch {
		/* 무시 */
	}
}
