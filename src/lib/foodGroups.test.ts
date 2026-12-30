import { describe, it, expect } from 'vitest';
import { CHOSUNG_CATEGORIES } from './data/chosung';
import { chosungOf } from './chosung';
import { FOOD_GROUP, FOOD_GROUP_ORDER } from './data/foodGroups';
import { load } from '../routes/chosung/[slug]/+page.server';

/** /chosung/food 「갈래로 풀어 보기」(12/24). 동물 무리 구역(animalGroups.test.ts)과 같은 규칙이고 갈래마다 2개까지다. */
const words = CHOSUNG_CATEGORIES.find((c) => c.slug === 'food')!.words.map((w) => w[0]);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const data = load({ params: { slug: 'food' } } as any)!;

describe('음식 갈래 구역', () => {
	it('음식 낱말 모두 갈래가 있고 남는 키가 없다', () => {
		expect(words.filter((w) => !FOOD_GROUP[w])).toEqual([]);
		expect(Object.keys(FOOD_GROUP).filter((w) => !words.includes(w))).toEqual([]);
	});

	it('갈래별 수의 합이 음식 수와 같고, 가장 많은 첫 초성이 센 값과 같다', () => {
		expect(data.groups.map((g) => g.name)).toEqual(FOOD_GROUP_ORDER);
		expect(data.groups.map((g) => g.count)).toEqual([10, 12, 13, 18, 13, 33]);
		expect(data.groups.reduce((s, g) => s + g.count, 0)).toBe(words.length);
		for (const g of data.groups) {
			const ws = words.filter((w) => FOOD_GROUP[w] === g.name);
			for (const k of g.top) expect(ws.filter((w) => chosungOf(w)[0] === k).length).toBe(g.topCount);
		}
	});

	it('갈래 목록은 위 목록과 겹치지 않고, 쪽에 실리는 낱말은 절반을 넘지 않는다', () => {
		const shown = new Set([...data.items.map((x) => x.word), ...data.byLength.flatMap((g) => g.words.map((x) => x.word))]);
		const picks = data.groups.flatMap((g) => g.picks.map((x) => x.word));
		expect(picks.filter((w) => shown.has(w))).toEqual([]);
		for (const g of data.groups) expect(g.picks.length).toBe(2);
		expect(new Set([...shown, ...picks]).size).toBeLessThanOrEqual(words.length / 2);
	});

	it('두 글자 음식은 이름을 바로 보여 주되, 이미 쪽에 실린 이름만 쓴다(12/30)', () => {
		const two = words.filter((w) => w.length === 2);
		const shown = new Set([...data.items.map((x) => x.word), ...data.byLength.flatMap((g) => g.words.map((x) => x.word))]);
		expect(data.openLen!.names).toEqual(two.filter((w) => shown.has(w)));
		expect(data.openLen!.text).toContain(`${two.length}개 있습니다`);
		expect(data.openLen!.text).toContain(`${two.length - data.openLen!.names.length}개는 퀴즈에서`);
	});
});
