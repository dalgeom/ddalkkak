import { describe, expect, it } from 'vitest';
import { DANS, FACTS, ROUND, STAR_NOTE, better, choicesFor, makeRound, onesLoop, tipFor, type Dan } from './gugudan';

function rng(seed: number) {
	let s = seed;
	return () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff) * 0.999999;
}
const key = (f: { a: number; b: number }) => `${f.a}x${f.b}`;

describe('구구단 게임', () => {
	it('한 판은 열 문제 — 한 단은 아홉 칸이 다 나오고, 섞어서는 겹치지 않는다', () => {
		for (let s = 1; s <= 50; s++) {
			for (const d of DANS) {
				const r = makeRound(d as Dan, rng(s));
				expect(r.length).toBe(ROUND);
				expect(r.every((f) => f.a === d)).toBe(true);
				expect(new Set(r.map(key)).size).toBe(9);
				expect(key(r[8])).not.toBe(key(r[9]));
			}
			const mix = makeRound(0, rng(s));
			expect(new Set(mix.map(key)).size).toBe(ROUND);
		}
	});

	it('보기는 늘 서로 다른 넷이고 정답이 하나 들어 있다', () => {
		for (const a of DANS)
			for (let b = 1; b <= 9; b++)
				for (let s = 1; s <= 20; s++) {
					const c = choicesFor({ a, b }, rng(s));
					expect(new Set(c).size, `${a}x${b}`).toBe(4);
					expect(c.filter((x) => x === a * b)).toHaveLength(1);
					expect(c.every((x) => x > 0)).toBe(true);
				}
	});

	it('글에 쓰는 수', () => {
		expect(FACTS).toEqual({ cells: 64, pairs: 36, answers: 31, four: [12, 18, 24] });
		// 6단에 짝수를 곱하면 일의 자리가 곱한 수, 9단은 두 자리를 더하면 9
		for (const b of [2, 4, 6, 8]) expect((6 * b) % 10).toBe(b);
		for (let b = 2; b <= 9; b++) expect(Math.floor((9 * b) / 10) + ((9 * b) % 10)).toBe(9);
	});

	it('일의 자리 별 — 더해서 10이 되는 두 단은 같은 길을 거꾸로 돈다', () => {
		expect(onesLoop(3)).toEqual([0, 3, 6, 9, 2, 5, 8, 1, 4, 7, 0]);
		expect(onesLoop(5)).toEqual([0, 5, 0]);
		for (const d of [2, 3, 4, 6, 7, 8]) {
			expect(onesLoop(10 - d)).toEqual([...onesLoop(d)].reverse());
			expect(STAR_NOTE[d]).toContain(`${10 - d}단이`);
		}
		expect(DANS.map((d) => onesLoop(d).length - 1)).toEqual([5, 10, 5, 2, 5, 10, 5, 10]);
		expect(onesLoop(9)).toEqual([...onesLoop(1)].reverse());
	});

	it('틀린 칸 도움말과 기록 견주기', () => {
		expect(tipFor({ a: 7, b: 8 })).toBe('7 × 7 = 49에 7을 한 번 더 더하면 56');
		expect(tipFor({ a: 9, b: 6 })).toBe('9 × 5 = 45에 9를 한 번 더 더하면 54');
		expect(better({ right: 10, ms: 30000 }, undefined)).toBe(true);
		expect(better({ right: 10, ms: 30000 }, { right: 9, ms: 10000 })).toBe(true);
		expect(better({ right: 9, ms: 10000 }, { right: 10, ms: 30000 })).toBe(false);
		expect(better({ right: 10, ms: 20000 }, { right: 10, ms: 30000 })).toBe(true);
	});
});
