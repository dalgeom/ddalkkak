import { TRIVIA } from './trivia';
import { seededOrder } from './game';
import { assembleDayQueue } from './dayview';

/**
 * /trivia 한가운데의 20문제를 한국 날짜마다 바꾼다(2026-12-30).
 * 그전에는 코드에 박힌 같은 20문제라, 다시 와도 새로 풀 것이 없었다.
 *
 * 난이도마다 객관식을 고정 순열로 섞어 「분야가 안 겹치는 다섯 문제」 묶음을 미리 만들고, 날짜로 묶음을 고른다.
 * 정답이 쪽에 그대로 실리므로 오늘 · 내일 「오늘의 10문제」에 나오는 문제는 다른 문제로 갈아 끼운다.
 */
type Trivia = (typeof TRIVIA)[number];

export const GRADES = ['초등', '중등', '고등', '어른'] as const;
export const PER_GRADE = 5;
const RESERVE = 4;

/** true = 날마다 바뀐다(지금). false로 바꾸면 12/30 이전의 고정 20문제로 되돌아간다. */
export const ROTATE_DAILY = true;

const choiceOf = (g: string) => TRIVIA.filter((t) => t.grade === g && t.type === 'choice');

/** 분야가 겹치지 않게 앞에서부터 다섯 개 */
function takeFive(list: Trivia[]): Trivia[] {
	const out: Trivia[] = [];
	for (const t of list) {
		if (out.length === PER_GRADE) break;
		if (!out.some((x) => x.category === t.category)) out.push(t);
	}
	return out;
}

const POOLS = GRADES.map((g, gi) => {
	const all = choiceOf(g);
	let left = seededOrder(all.length, 20261230 + gi).map((i) => all[i]);
	const blocks: Trivia[][] = [];
	for (let b = takeFive(left); b.length === PER_GRADE; b = takeFive(left)) {
		blocks.push(b);
		left = left.filter((t) => !b.includes(t));
	}
	// 뒤쪽 묶음 넷은 날짜에 쓰지 않고 갈아 끼울 때만 쓴다 — 다른 날의 묶음에서 빌리면 그 문제가 며칠 만에 다시 나온다
	return { blocks: blocks.slice(0, -RESERVE), spare: [...blocks.slice(-RESERVE).flat(), ...left] };
});

/** 그날 낼 20문제. banned에 든 문제는 같은 난이도의 다른 문제로 갈아 끼운다. */
export function pickTrivia(day: number, banned: Set<string>): Trivia[] {
	if (!ROTATE_DAILY) return GRADES.flatMap((g) => takeFive(choiceOf(g)));
	return POOLS.flatMap(({ blocks, spare }) => {
		const out = blocks[day % blocks.length].filter((t) => !banned.has(t.id));
		// 갈아 끼울 문제는 날마다 다른 자리에서부터 찾는다 — 늘 같은 자리에서 찾으면 같은 문제만 되풀이된다
		const at = day % spare.length;
		for (const t of [...spare.slice(at), ...spare.slice(0, at)]) {
			if (out.length === PER_GRADE) break;
			if (!banned.has(t.id) && !out.some((x) => x.category === t.category)) out.push(t);
		}
		return out;
	});
}

/** 오늘 · 내일 「오늘의 10문제」에 나오는 상식 문제 */
export const bannedOn = (day: number): Set<string> =>
	new Set([day, day + 1].flatMap((d) => assembleDayQueue(d).flatMap((q) => (q.kind === 'trivia' && q.problem ? [q.problem.id] : []))));

// 요청마다 이틀 치 10문제를 다시 조립하지 않게 마지막 하루만 기억한다
let memo: { day: number; picks: Trivia[] } | null = null;
export function triviaToday(day: number): Trivia[] {
	if (memo?.day !== day) memo = { day, picks: pickTrivia(day, bannedOn(day)) };
	return memo.picks;
}
