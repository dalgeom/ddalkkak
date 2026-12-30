/**
 * 구구단 게임(/gugudan, 2026-12-30) — 문제 뽑기 · 보기 만들기 · 일의 자리 별 · 쪽 글에 쓰는 수.
 * 글의 숫자는 여기서 세고 gugudan.test.ts가 묶는다.
 */
export const DANS = [2, 3, 4, 5, 6, 7, 8, 9] as const;
export const ROUND = 10;
export type Fact = { a: number; b: number };
/** 0은 섞어서 */
export type Dan = 0 | (typeof DANS)[number];

function shuffle<T>(list: T[], rnd: () => number): T[] {
	const x = [...list];
	for (let i = x.length - 1; i > 0; i--) {
		const j = Math.floor(rnd() * (i + 1));
		[x[i], x[j]] = [x[j], x[i]];
	}
	return x;
}

/** 열 문제. 한 단은 아홉 칸뿐이라 앞쪽 하나를 끝에 한 번 더, 섞어서는 ×1을 빼고 겹치지 않게 */
export function makeRound(dan: Dan, rnd: () => number = Math.random): Fact[] {
	if (dan) {
		const nine = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9], rnd).map((b) => ({ a: dan, b }));
		return [...nine, nine[Math.floor(rnd() * 5)]];
	}
	return shuffle(DANS.flatMap((a) => DANS.map((b) => ({ a, b }))), rnd).slice(0, ROUND);
}

/** 보기 넷 — 옆 칸 답(한 번 더 · 덜 더한 값)과 십의 자리만 틀린 값으로 만든다 */
export function choicesFor({ a, b }: Fact, rnd: () => number = Math.random): number[] {
	const ans = a * b;
	const near = [a * (b - 1), a * (b + 1), (a - 1) * b, (a + 1) * b, ans - 10, ans + 10].filter((x) => x > 0 && x !== ans);
	return shuffle([ans, ...shuffle([...new Set(near)], rnd).slice(0, 3)], rnd);
}

const batchim = (n: number) => [0, 1, 3, 6, 7, 8].includes(n % 10);

/** 틀린 칸을 다시 떠올리는 길 — 바로 앞 칸에 한 번 더 더하기 */
export function tipFor({ a, b }: Fact): string {
	if (b === 1) return `${a}${batchim(a) ? '이' : '가'} 하나면 그대로 ${a}`;
	return `${a} × ${b - 1} = ${a * (b - 1)}에 ${a}${batchim(a) ? '을' : '를'} 한 번 더 더하면 ${a * b}`;
}

/** 단의 일의 자리를 0부터 이어 처음 자리로 돌아올 때까지. 3단이면 0 3 6 9 2 5 8 1 4 7 0 */
export function onesLoop(dan: number): number[] {
	const out = [0];
	for (let k = 1; ; k++) {
		const d = (dan * k) % 10;
		out.push(d);
		if (d === 0) return out;
	}
}

/** 0~9를 시계 방향으로 놓은 원 위의 자리(가운데 100,100) */
export function onCircle(d: number, r = 74): [number, number] {
	const t = (d / 10) * 2 * Math.PI - Math.PI / 2;
	return [Math.round((100 + r * Math.cos(t)) * 10) / 10, Math.round((100 + r * Math.sin(t)) * 10) / 10];
}

export const STAR_NOTE: Record<number, string> = {
	2: '오각형이에요. 8단이 같은 길을 거꾸로 돌아요.',
	3: '열 자리를 모두 지나는 뾰족한 별이에요. 7단이 같은 별을 거꾸로 그려요.',
	4: '꼭짓점이 다섯인 별이에요. 6단이 같은 별을 거꾸로 그려요.',
	5: '0과 5를 오가는 선 하나뿐이에요. 그래서 5단이 가장 쉬워요.',
	6: '꼭짓점이 다섯인 별이에요. 4단이 같은 별을 거꾸로 그려요.',
	7: '열 자리를 모두 지나는 뾰족한 별이에요. 3단이 같은 별을 거꾸로 그려요.',
	8: '오각형이에요. 2단이 같은 길을 거꾸로 돌아요.',
	9: '십각형이에요. 일의 자리가 9, 8, 7 하고 하나씩 줄어서 1단을 거꾸로 돌아요.'
};

const cells = DANS.flatMap((a) => DANS.map((b) => ({ a, b, v: a * b })));
/** 글에 쓰는 수 — 2~9 × 2~9 */
export const FACTS = {
	cells: cells.length,
	pairs: cells.filter((c) => c.a <= c.b).length,
	answers: new Set(cells.map((c) => c.v)).size,
	/** 네 번씩 나오는 답 */
	four: [...new Set(cells.map((c) => c.v))].filter((v) => cells.filter((c) => c.v === v).length === 4).sort((x, y) => x - y)
};

/** 기록 견주기 — 처음에 맞힌 수가 먼저, 같으면 빠른 쪽 */
export type Best = { right: number; ms: number };
export const better = (a: Best, b: Best | undefined) => !b || a.right > b.right || (a.right === b.right && a.ms < b.ms);
