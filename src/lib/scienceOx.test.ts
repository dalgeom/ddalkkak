// 과학 쪽 「과학 OX 퀴즈」(12/24) · 생활 상식 쪽 「일반상식 OX 퀴즈」(12/29) — 문장과 풀이가 상식 은행의 답을 흘리지 않게 막는다.
import { describe, expect, it } from 'vitest';
import { TRIVIA_CATEGORIES } from './triviaCategories';
import { TRIVIA } from './trivia';

const oxOf = (slug: string) => TRIVIA_CATEGORIES.find((c) => c.slug === slug)!.trueFalse ?? [];
const ox = oxOf('science');
const plain = (h: string) => h.replace(/<[^>]+>/g, '').replace(/[^가-힣a-zA-Z0-9 ]/g, ' ');
/** 조사를 떼어 낸 두 글자 이상 토막. 흔한 말은 뺀다 */
const STOP = new Set(['무엇', '어떤', '다음', '가운데', '얼마', '어떻', '우리', '사람', '정도', '언제', '어디', '가장', '이름']);
const stems = (t: string) => new Set(plain(t).split(/\s+/).map((w) => w.slice(0, 2)).filter((w) => w.length === 2 && !STOP.has(w)));

/** 문제에 나온 낱말 둘 이상과 정답의 낱말이 함께 나오면 그 문제의 답을 흘린 것으로 본다 */
const leaks = (text: string) => {
	const t = stems(text);
	return TRIVIA.filter((q) => {
		const ans = [...(q.answers ?? []), ...(q.choices && q.answerIndex !== undefined ? [q.choices[q.answerIndex]] : [])];
		const ask = [...stems(q.blocks.map((b) => (b.kind === 'text' ? b.html : '')).join(' '))].filter((w) => t.has(w));
		return ask.length >= 2 && ans.some((a) => { const s = [...stems(a)]; return s.length > 0 && s.every((w) => t.has(w)); });
	}).map((q) => q.id);
};

describe('과학 OX', () => {
	it('여덟 문장, 겹침 없음, O와 X가 섞여 있다', () => {
		expect(ox.length).toBe(8);
		expect(new Set(ox.map((o) => o.line)).size).toBe(8);
		expect(ox.filter((o) => o.ok).length).toBe(3);
	});

	it('상식 은행의 답을 흘리지 않음', () => {
		// 양성: 은행과 겹쳐서 뺀 문장은 실제로 걸린다
		expect(leaks('소리는 공기 속보다 물속에서 약 4배 빠르다').length).toBeGreaterThan(0);
		expect(leaks('금성은 하루가 1년보다 긴 행성이다').length).toBeGreaterThan(0);
		for (const o of ox) expect(leaks(`${o.line} ${o.why}`), o.line).toEqual([]);
	});

	it('다른 분야에는 없음', () => {
		expect(TRIVIA_CATEGORIES.filter((c) => c.trueFalse).map((c) => c.slug)).toEqual(['general', 'science']);
	});

	it('일반상식 OX — 여덟 문장, O 셋, 은행 답을 흘리지 않고 과학 OX와 안 겹침', () => {
		const g = oxOf('general');
		expect(g.length).toBe(8);
		expect(g.filter((o) => o.ok).length).toBe(3);
		// 양성: 은행에 있는 블랙박스 문장은 걸린다
		expect(leaks('비행기 블랙박스는 사고가 나면 찾기 쉽게 주황색이다').length).toBeGreaterThan(0);
		for (const o of g) {
			expect(leaks(`${o.line} ${o.why}`), o.line).toEqual([]);
			expect(ox.some((x) => x.line === o.line)).toBe(false);
		}
	});
});
