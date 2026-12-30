import { describe, it, expect } from 'vitest';
import { AVOID_WORDS } from './avoidWords';
import { CHOSUNG_WORDS, chosungOf, isCorrect } from './chosung';
import { CHOSUNG_ALSO } from './data/chosungAlso';

const w = (word: string, category: string) => CHOSUNG_WORDS.find((x) => x.word === word && x.category === category)!;

describe('초성 퀴즈 「이것도 정답」', () => {
	it('적어 둔 말마다 받아 줄 문제가 있고, 그 분야 은행에는 없고, 가릴 말이 아니다', () => {
		const avoid = new Set<string>(AVOID_WORDS);
		const all = Object.entries(CHOSUNG_ALSO).flatMap(([c, ws]) => ws.map((x) => [c, x] as const));
		expect(all).toHaveLength(59);
		expect(new Set(all.map(String)).size).toBe(all.length);
		for (const [c, word] of all) {
			const bank = CHOSUNG_WORDS.filter((x) => x.category === c);
			const q = bank.filter((x) => chosungOf(x.word) === chosungOf(word));
			expect(q.length, `${c} ${word}`).toBeGreaterThan(0);
			for (const x of q) expect(isCorrect(x, word), `${x.word} ← ${word}`).toBe(true);
			expect(bank.some((x) => x.word === word || x.alts.includes(word)), `${c} ${word} 은행에 있음`).toBe(false);
			expect(avoid.has(word), word).toBe(false);
		}
	});
	it('분야나 초성이 다르면 안 받는다', () => {
		expect(isCorrect(w('기린', 'animal'), '공룡')).toBe(true);
		expect(isCorrect(w('황소', 'animal'), '황 새')).toBe(true);
		expect(isCorrect(w('기린', 'animal'), '황새')).toBe(false);
		expect(isCorrect(w('나비', 'insect'), '꽃뱀')).toBe(false);
		expect(isCorrect(w('미국', 'country'), '모과')).toBe(false);
		expect(isCorrect(w('기린', 'animal'), '구름')).toBe(false);
	});
});
