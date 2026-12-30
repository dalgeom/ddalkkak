import { describe, it, expect } from 'vitest';
import { CUBE_PICKS, CORNER_COUNT } from './cubePicks';
import { FACES, problemAt, whyWrong, type CubeNetProblem } from './cubenet';
import { CUBE_STAGES, netShape } from './cubeStages';
import { assembleDayQueue } from './dayview';
import { CUBE_TOTAL, kstDayNumber } from './game';

const name = (i: number) => FACES[i].name.split(' ')[1];
const key = (a: string, b: string) => [a, b].sort().join('·');
/** 「고리와 십자」 「원과 사각」처럼 글에 나란히 적은 두 면 */
const pairsIn = (s: string) => [...s.matchAll(/(원|고리|사각|테두리|십자|네점)(?:과|와)(?: 띠 아래의)? (원|고리|사각|테두리|십자|네점)/g)].map((m) => key(m[1], m[2]));

/** 전개도에서 ㄱ자로 모인 세 칸(2×2 자리에 셋) — 그림 쪽에서 본 시계 방향 */
function corners(p: CubeNetProblem): number[][] {
	const at = new Map(p.net.cells.map((c, i) => [`${c.r},${c.c}`, p.net.faceOf[i]]));
	const out: number[][] = [];
	for (let r = -1; r < 6; r++)
		for (let c = -1; c < 6; c++) {
			const f = [[r, c], [r, c + 1], [r + 1, c + 1], [r + 1, c]].map(([a, b]) => at.get(`${a},${b}`)).filter((x) => x !== undefined) as number[];
			if (f.length === 3) out.push(f);
		}
	return out;
}
const sameSet = (a: number[], b: number[]) => [...a].sort().join() === [...b].sort().join();
const sameTurn = (a: number[], b: number[]) => [0, 1, 2].some((k) => a.every((x, i) => x === b[(i + k) % 3]));
/** 보기는 [윗면, 왼면, 오른면] — 앞 꼭짓점을 시계 방향으로 돌면 위 → 오른 → 왼 */
const turnOf = (p: CubeNetProblem, i: number) => [p.options[i][0], p.options[i][2], p.options[i][1]];

describe('전개도 첫 쪽의 문제 6개', () => {
	it('ㄱ자로 모인 세 칸의 시계 방향은 접어도 그대로다 — 700문제에서 어긋남 0', () => {
		let same = 0;
		let off = 0;
		for (let i = 0; i < CUBE_TOTAL; i++) {
			const p = problemAt(i);
			const v = turnOf(p, p.answer);
			for (const c of corners(p)) if (sameSet(c, v)) sameTurn(c, v) ? same++ : off++;
		}
		expect([same, off]).toEqual([CORNER_COUNT, 0]);
	});
	it('모양이 여섯 가지로 다 다르다', () => {
		expect(new Set(CUBE_PICKS.map((c) => netShape(problemAt(c.no)))).size).toBe(6);
	});
	it('단계 도전 판에 있는 문제는 쓰지 않는다', () => {
		const inStage = new Set(CUBE_STAGES.flatMap((s) => s.ids));
		expect(inStage.size).toBeGreaterThan(300);
		expect(CUBE_PICKS.filter((c) => inStage.has(c.no)).map((c) => c.no)).toEqual([]);
	});
	for (const c of CUBE_PICKS) {
		const p = problemAt(c.no);
		const L = ['A', 'B', 'C', 'D'];
		it(`${c.no}번 — 짝 · 지우는 보기 · 도는 순서가 문제와 같다`, () => {
			expect([...new Set(pairsIn(c.pairs))].sort()).toEqual(p.opposites.map(([a, b]) => key(name(a), name(b))).sort());

			// 「A에는 테두리와 원이, C에는 …」 — 짝이 같이 보이는 보기와 그 짝
			const said = [...c.cut.matchAll(/([A-D])에는 (\S+) (\S+?)(?:이|가)[ ,]/g)].map((m) => `${m[1]} ${key(m[2].replace(/[과와]$/, ''), m[3])}`);
			const real = p.options.flatMap((o, i) => {
				const w = whyWrong(p, o);
				return i !== p.answer && w.kind === 'opp' ? [`${L[i]} ${key(name(w.a), name(w.b))}`] : [];
			});
			expect(said).toEqual(real);

			const order = c.turn.match(/(\S+) → (\S+) → (원|고리|사각|테두리|십자|네점)/)!.slice(1, 4).map((n) => FACES.findIndex((_, i) => name(i) === n));
			expect(corners(p).some((x) => sameTurn(x, order))).toBe(true);
			expect(sameTurn(order, turnOf(p, p.answer))).toBe(true);
			// 남은 둘(정답과 거울상)을 순서대로 적었고, 마지막에 말하는 글자가 정답이다
			const left = p.options.flatMap((o, i) => (i === p.answer || whyWrong(p, o).kind === 'mirror' ? [L[i]] : []));
			const letters = c.turn.match(/[A-D]/g)!;
			expect(letters.slice(0, 2)).toEqual(left);
			expect(letters.at(-1)).toBe(L[p.answer]);
		});
	}
	// 정답이 쪽에 그대로 실린다. 빨개지면 그 번호를 다른 문제로 바꾼다.
	it('오늘부터 14일 동안 오늘의 10문제에 나오지 않는다', () => {
		const today = kstDayNumber(Date.now());
		const seen: number[] = [];
		for (let d = today; d < today + 14; d++) for (const q of assembleDayQueue(d)) if (q.kind === 'cube') seen.push(q.index);
		expect(seen.length).toBeGreaterThanOrEqual(7);
		expect(CUBE_PICKS.filter((c) => seen.includes(c.no)).map((c) => c.no)).toEqual([]);
	});
});
