import { describe, it, expect } from 'vitest';
import { CHOSUNG_CATEGORIES } from './data/chosung';
import { fruitKind } from './data/fruitGroups';
import { load } from '../routes/chosung/[slug]/+page.server';

/** /chosung/fruit-vegetable 글자 수 구역 — 과일과 채소를 가른다(12/28) */
const words = CHOSUNG_CATEGORIES.find((c) => c.slug === 'fruit-vegetable')!.words.map((w) => w[0]);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const data = load({ params: { slug: 'fruit-vegetable' } } as any)!;

describe('과일 · 채소 글자 수 구역', () => {
	it('분야 글과 같이 과일 37 · 채소 44 · 헷갈리는 둘이다', () => {
		expect(words.filter((w) => fruitKind(w) === '과일').length).toBe(37);
		expect(words.filter((w) => fruitKind(w) === '채소').length).toBe(44);
		expect(words.filter((w) => !fruitKind(w))).toEqual(['토마토', '방울토마토']);
	});

	it('제목의 수는 데이터로 센 값이고, 구역마다 그 갈래 · 그 글자 수 낱말만 있다', () => {
		expect(data.byLength.map((g) => g.label)).toEqual(['두 글자 과일 이름 23개', '세 글자 과일 이름 10개', '두 글자 채소 이름 25개', '세 글자 채소 이름 16개']);
		for (const g of data.byLength) {
			const kind = g.label.includes('과일') ? '과일' : '채소';
			expect(g.words.filter((x) => x.word.length !== g.len || fruitKind(x.word) !== kind)).toEqual([]);
		}
	});

	it('쪽에 실리는 낱말은 예전과 같은 26개(절반 이하)이고 대표와 겹치지 않는다', () => {
		const picks = data.byLength.flatMap((g) => g.words.map((x) => x.word));
		expect(picks.length).toBe(16);
		expect(new Set([...data.items.map((x) => x.word), ...picks]).size).toBe(26);
	});
});
