import { describe, expect, it } from 'vitest';
import { FIGURES, ROUND, ROUNDS, pointOf, roundOf } from './figureHints';
import { categoryBySlug } from './triviaCategories';

const bare = (s: string) => s.replace(/\s/g, '');

describe('힌트 셋 인물 퀴즈', () => {
	it('30명, 이름이 겹치지 않고 열 명씩 세 판', () => {
		expect(FIGURES).toHaveLength(30);
		expect(new Set(FIGURES.map((f) => f.name)).size).toBe(30);
		expect(ROUNDS).toBe(3);
		for (let n = 0; n < ROUNDS; n++) expect(roundOf(n)).toHaveLength(ROUND);
	});
	it('힌트에 답이 들어 있지 않다', () => {
		const leak = FIGURES.flatMap((f) => {
			const keys = [bare(f.name), ...f.name.split(' '), f.name.replace(/(대왕|여왕)$/, '')].filter((k) => k.length > 1);
			return f.hints.filter((h) => keys.some((k) => bare(h).includes(k))).map((h) => `${f.name}: ${h}`);
		});
		expect(leak).toEqual([]);
	});
	it('힌트와 뒷이야기가 서로 겹치지 않고 해요체로 끝난다', () => {
		const all = FIGURES.flatMap((f) => [...f.hints, f.story]);
		expect(new Set(all).size).toBe(all.length);
		expect(all.filter((s) => !/요\.$/.test(s))).toEqual([]);
		expect(all.filter((s) => s.length > 110)).toEqual([]);
	});
	it('첫 힌트에 맞히면 3점, 세 번째면 1점', () => {
		expect([1, 2, 3].map(pointOf)).toEqual([3, 2, 1]);
	});
	it('쪽 제목에 적은 사람 수가 실제와 같다', () => {
		expect(categoryBySlug('figures')?.pageTitle).toContain(`${FIGURES.length}명`);
	});
});
