// 문학 쪽 「첫 문장으로 푸는 문학 퀴즈」(12/22) — 여기 적힌 작품 · 작가가 상식 은행의 답을 흘리지 않게 막는다.
import { describe, expect, it } from 'vitest';
import { TRIVIA_CATEGORIES } from './triviaCategories';
import { TRIVIA } from './trivia';

const lines = TRIVIA_CATEGORIES.find((c) => c.slug === 'literature')!.firstLines ?? [];

const answersOf = (q: (typeof TRIVIA)[number]) => [
	...(q.answers ?? []),
	...(q.choices && q.answerIndex !== undefined ? [q.choices[q.answerIndex]] : [])
];

/** 제목이 정답이거나, 문제에 제목이 나오고 정답이 그 작가인 은행 문제 id */
const leaks = (title: string, author: string) =>
	TRIVIA.filter((q) => {
		const a = answersOf(q);
		const text = q.blocks.map((b) => (b.kind === 'text' ? b.html : '')).join(' ');
		return a.includes(title) || (text.includes(title) && a.includes(author));
	}).map((q) => q.id);

describe('문학 첫 문장', () => {
	it('여덟 편, 작품 · 문장 중복 없음', () => {
		expect(lines.length).toBe(8);
		expect(new Set(lines.map((l) => l.title)).size).toBe(8);
		expect(new Set(lines.map((l) => l.line)).size).toBe(8);
	});

	it('상식 은행의 답을 흘리지 않음', () => {
		// 양성: 작가를 묻는 문제와 제목을 묻는 문제가 실제로 걸린다
		expect(leaks('크리스마스 캐럴', '찰스 디킨스')).toContain('tv-752');
		expect(leaks('노인과 바다', '')).toContain('tv-212');
		for (const l of lines) expect(leaks(l.title, l.author), l.title).toEqual([]);
	});

	it('다른 분야에는 없음', () => {
		expect(TRIVIA_CATEGORIES.filter((c) => c.firstLines).map((c) => c.slug)).toEqual(['literature']);
	});
});
