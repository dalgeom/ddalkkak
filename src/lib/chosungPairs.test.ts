import { describe, it, expect } from 'vitest';
import { CHOSUNG_PAIRS, CHO_COUNT } from './chosungPairs';
import { chosungOf } from './chosung';

describe('초성 첫 쪽 「같은 초성, 다른 분야」', () => {
	it('묶음 안은 초성이 모두 같고 분야가 모두 다르다', () => {
		for (const p of CHOSUNG_PAIRS) {
			expect(p.words.length, p.cho).toBeGreaterThanOrEqual(2);
			for (const w of p.words) expect(chosungOf(w.word), w.word).toBe(p.cho);
			expect(new Set(p.words.map((w) => w.field)).size, p.cho).toBe(p.words.length);
		}
	});
	it('열 묶음의 초성이 겹치지 않고 힌트에 답이 없다', () => {
		expect(new Set(CHOSUNG_PAIRS.map((p) => p.cho)).size).toBe(10);
		for (const p of CHOSUNG_PAIRS) for (const w of p.words) expect(w.hint.includes(w.word), w.word).toBe(false);
	});
	it('글에 적는 수 — 겹치는 초성은 대부분 두 글자다', () => {
		expect(CHO_COUNT.shared).toBeGreaterThan(50);
		expect(CHO_COUNT.two / CHO_COUNT.shared).toBeGreaterThan(0.6);
	});
});
