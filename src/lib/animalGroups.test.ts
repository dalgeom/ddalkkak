import { describe, it, expect } from 'vitest';
import { CHOSUNG_CATEGORIES } from './data/chosung';
import { chosungOf } from './chosung';
import { ANIMAL_GROUP, ANIMAL_GROUP_ORDER } from './data/animalGroups';
import { load } from '../routes/chosung/[slug]/+page.server';

/** /chosung/animal 「무리로 풀어 보기」(12/23). 문장의 숫자는 데이터로 센 값이고, 쪽에 실리는 낱말은 상한을 넘지 않는다. */
const words = CHOSUNG_CATEGORIES.find((c) => c.slug === 'animal')!.words.map((w) => w[0]);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const at = (slug: string) => load({ params: { slug } } as any)!;
const data = at('animal');

describe('동물 무리 구역', () => {
	it('동물 낱말 모두 무리가 있고 남는 키가 없다', () => {
		expect(words.filter((w) => !ANIMAL_GROUP[w])).toEqual([]);
		expect(Object.keys(ANIMAL_GROUP).filter((w) => !words.includes(w))).toEqual([]);
	});

	it('무리별 수의 합이 동물 수와 같고, 가장 많은 첫 초성이 센 값과 같다', () => {
		expect(data.groups.map((g) => g.name)).toEqual(ANIMAL_GROUP_ORDER);
		expect(data.groups.map((g) => g.count)).toEqual([46, 20, 18, 13, 6]);
		expect(data.groups.reduce((s, g) => s + g.count, 0)).toBe(words.length);
		for (const g of data.groups) {
			const ws = words.filter((w) => ANIMAL_GROUP[w] === g.name);
			for (const k of g.top) expect(ws.filter((w) => chosungOf(w)[0] === k).length).toBe(g.topCount);
		}
	});

	it('무리 목록은 위 목록과 겹치지 않고, 쪽에 실리는 낱말은 절반을 넘지 않는다', () => {
		const shown = new Set([...data.items.map((x) => x.word), ...data.byLength.flatMap((g) => g.words.map((x) => x.word))]);
		const picks = data.groups.flatMap((g) => g.picks.map((x) => x.word));
		expect(picks.filter((w) => shown.has(w))).toEqual([]);
		for (const g of data.groups) expect(g.picks.length).toBeLessThanOrEqual(3);
		expect(new Set([...shown, ...picks]).size).toBeLessThanOrEqual(words.length / 2);
	});

	it('다른 분야에는 무리 구역이 없다', () => {
		expect(at('country').groups).toEqual([]);
		expect(at('snack').groups).toEqual([]);
	});
});
