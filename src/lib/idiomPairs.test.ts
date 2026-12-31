// 사자성어 쪽 「헷갈리는 사자성어」 짝(12/29) — 상식 은행 · 초성 정답에 있는 성어를 풀이해 답을 흘리지 않게 막는다.
import { describe, expect, it } from 'vitest';
import { TRIVIA_CATEGORIES } from './triviaCategories';
import { CHOSUNG_CATEGORIES } from './data/chosung';
import { TRIVIA } from './trivia';

const idiom = TRIVIA_CATEGORIES.find((c) => c.slug === 'idiom')!;
const pairs = idiom.pairs ?? [];
const words = pairs.flatMap((p) => [p.a, p.b]);

describe('헷갈리는 사자성어 짝', () => {
	it('일곱 쌍, 성어 · 한자 네 글자, 겹침 없음', () => {
		expect(pairs.length).toBe(7);
		for (const [w, h] of words) {
			expect([...w].length, w).toBe(4);
			expect([...h].length, h).toBe(4);
		}
		expect(new Set(words.map((w) => w[0])).size).toBe(14);
	});

	it('상식 · 초성 정답과 겹치지 않음', () => {
		const answers = new Set(
			TRIVIA.flatMap((q) => [...(q.answers ?? []), ...(q.choices && q.answerIndex !== undefined ? [q.choices[q.answerIndex]] : [])])
		);
		const cho = new Set(CHOSUNG_CATEGORIES.find((c) => c.slug === 'idiom')!.words.map(([w]) => w));
		expect(answers.has('새옹지마') && cho.has('타산지석')).toBe(true); // 양성: 빠진 까닭이 된 정답이 잡힌다
		for (const [w] of words) expect(answers.has(w) || cho.has(w), w).toBe(false);
	});

	it('검색 제목의 문제 수가 실제와 같다', () => {
		const n = TRIVIA.filter((t) => t.category === idiom.name).length;
		expect(idiom.pageTitle).toContain(`${n}문제`);
		expect(TRIVIA_CATEGORIES.filter((c) => c.pageTitle).map((c) => c.slug)).toEqual(['world-history', 'idiom', 'figures']);
		const world = TRIVIA_CATEGORIES.find((c) => c.slug === 'world-history')!;
		expect(world.pageTitle).toContain(`${TRIVIA.filter((t) => t.category === world.name).length}문제`);
	});
});
