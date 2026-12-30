import { describe, it, expect } from 'vitest';
import { AVOID_WORDS } from './avoidWords';
import { quizMatches } from './chosungFind';
import { CHOSUNG_WORDS, chosungOf } from './chosung';

/** 초성 찾기가 퀴즈 정답을 「없어요」라고 하던 것(12/30) */
const find = (q: string, c = '') => quizMatches(CHOSUNG_WORDS, q, c).map((w) => w.word);

describe('초성 퀴즈 정답에서 찾기', () => {
	it('많이 찾는 초성에 답이 나온다', () => {
		expect(find('ㅇㄹㅁ', 'animal')).toEqual(['얼룩말']);
		expect(find('ㄷㅅㄹ', 'animal')).toEqual(['독수리']);
		expect(find('ㅋㄱㄹ', 'animal')).toEqual(['캥거루']);
		expect(find('ㅅㄹ', 'fruit-vegetable')).toEqual(['석류']);
		expect(find('ㅅㄱ', 'fruit-vegetable').sort()).toEqual(['사과', '살구', '생강']);
		expect(find('ㅂㅂㅂ', 'food')).toContain('비빔밥');
		expect(find('ㅇㄱ', 'country')).toContain('영국');
	});
	it('분야를 주면 그 분야만, 안 주면 같은 낱말은 한 번만', () => {
		expect(find('ㅅㄹ')).toContain('석류');
		expect(find('ㅅㄹ').length).toBeGreaterThan(1);
		const all = CHOSUNG_WORDS.map((w) => w.word);
		const twice = all.filter((w, i) => all.indexOf(w) !== i);
		expect(twice.length).toBeGreaterThan(0);
		for (const w of twice) expect(find(chosungOf(w)).filter((x) => x === w), w).toHaveLength(1);
	});
	it('아는 글자를 섞을 수 있고, 초성이 없거나 맞는 말이 없으면 빈 목록', () => {
		expect(find('얼ㄹㅁ', 'animal')).toEqual(['얼룩말']);
		expect(find('얼룩말')).toEqual([]);
		expect(find('')).toEqual([]);
		expect(find('ㅃㅉㄸ')).toEqual([]);
	});
	it('함께 보기 어려운 말은 퀴즈에도 없다', () => {
		const avoid = new Set<string>(AVOID_WORDS);
		expect(avoid.size).toBeGreaterThan(50);
		expect(CHOSUNG_WORDS.filter((w) => avoid.has(w.word)).map((w) => w.word)).toEqual([]);
	});
});
