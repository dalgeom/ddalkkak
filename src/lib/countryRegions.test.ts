import { describe, it, expect } from 'vitest';
import { CHOSUNG_CATEGORIES } from './data/chosung';
import { chosungOf } from './chosung';
import { COUNTRY_REGION, REGION_ORDER } from './data/countryRegions';
import { load } from '../routes/chosung/[slug]/+page.server';

/**
 * /chosung/country 「대륙으로 풀어 보기」(12/9 구글 보강). 문장의 숫자는 데이터로 센 값이어야 하고,
 * 쪽에 실리는 낱말은 늘리지 않는다 — 대륙당 3개 · 합 12개 · 쪽 전체 54/68을 넘으면 깨진다.
 * 나머지 낱말은 게임 화면이 맡는다(+page.server.ts 상한 8 주석).
 */
const country = CHOSUNG_CATEGORIES.find((c) => c.slug === 'country')!;
const words = country.words.map((w) => w[0]);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const data = load({ params: { slug: 'country' } } as any)!;

describe('나라 대륙 구역', () => {
	it('나라 낱말 모두 대륙이 있고 남는 키가 없다', () => {
		expect(words.filter((w) => !COUNTRY_REGION[w])).toEqual([]);
		expect(Object.keys(COUNTRY_REGION).filter((w) => !words.includes(w))).toEqual([]);
	});

	it('대륙별 수의 합이 나라 수와 같고, 각 수가 분류로 센 값과 같다', () => {
		expect(data.regions.reduce((s, r) => s + r.count, 0)).toBe(words.length);
		for (const r of data.regions) {
			expect(r.count).toBe(words.filter((w) => COUNTRY_REGION[w] === r.name).length);
		}
		expect(data.regions.map((r) => r.name)).toEqual(REGION_ORDER);
	});

	it('가장 많은 첫 초성과 그 수가 데이터로 센 값과 같다', () => {
		for (const r of data.regions) {
			const tally = new Map<string, number>();
			for (const w of words.filter((x) => COUNTRY_REGION[x] === r.name)) {
				const f = chosungOf(w)[0];
				tally.set(f, (tally.get(f) ?? 0) + 1);
			}
			const max = Math.max(...tally.values());
			expect(r.topCount).toBe(max);
			expect([...r.top].sort()).toEqual([...tally].filter(([, n]) => n === max).map(([f]) => f).sort());
		}
	});

	it('대륙 목록은 대표 · 글자 수 목록과 겹치지 않고, 상한을 넘지 않는다', () => {
		const shown = new Set([...data.items.map((x) => x.word), ...data.byLength.flatMap((g) => g.words.map((x) => x.word))]);
		const picks = data.regions.flatMap((r) => r.picks.map((x) => x.word));
		expect(picks.filter((w) => shown.has(w))).toEqual([]);
		for (const r of data.regions) expect(r.picks.length).toBeLessThanOrEqual(3);
		expect(picks.length).toBeLessThanOrEqual(12);
		expect(new Set([...shown, ...picks]).size).toBe(54);
		expect(words.length).toBe(68);
	});

	it('다른 분야에는 대륙 구역이 없다', () => {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		expect(load({ params: { slug: 'animal' } } as any)!.regions).toEqual([]);
	});
});
