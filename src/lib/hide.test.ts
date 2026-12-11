import { describe, it, expect } from 'vitest';
import { hideStage, ANIMALS } from './hide';

describe('동물 숨바꼭질 생성기', () => {
	it('100판 모두 칸이 겹치지 않고, 어려움 · 고수는 동물이 서로 다르다', () => {
		for (let t = 1; t <= 5; t++)
			for (let s = 1; s <= 20; s++) {
				const rs = hideStage(t, s);
				expect(rs.length).toBe(5);
				for (const r of rs) {
					expect(new Set(r.cells).size).toBe(r.cells.length);
					expect(r.cells.every((k) => k >= 0 && k < r.g * r.g)).toBe(true);
					expect(r.animals.length).toBe(r.cells.length);
					expect(r.animals.every((a) => a >= 0 && a < ANIMALS.length)).toBe(true);
					if (r.mode !== 'pos') expect(new Set(r.animals).size).toBe(r.animals.length);
					if (r.mode === 'kind') expect([...r.ask!].sort()).toEqual([...r.cells.keys()]);
					expect(r.ms).toBeGreaterThan(0);
				}
			}
	});
	it('같은 판은 늘 같고, 판이 오르면 빨라진다', () => {
		expect(hideStage(3, 7)).toEqual(hideStage(3, 7));
		expect(hideStage(2, 5)[0].ms).toBeLessThan(hideStage(2, 1)[0].ms);
		expect(hideStage(2, 15)[0].ms).toBe(hideStage(2, 11)[0].ms);
	});
	it('단계 모양: 새싹 3×3 · 보통 5×5 · 어려움 이름 · 고수 순서', () => {
		expect(hideStage(1, 1)[0].g).toBe(3);
		expect(hideStage(3, 1)[0].g).toBe(5);
		expect(hideStage(4, 1)[0].mode).toBe('kind');
		expect(hideStage(5, 1)[0].mode).toBe('order');
	});
});
