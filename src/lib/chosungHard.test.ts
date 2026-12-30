import { describe, it, expect } from 'vitest';
import { CHOSUNG_CATEGORIES } from './data/chosung';
import { CHOSUNG_HARD } from './data/chosungHard';
import { CHOSUNG_TIERS } from './chosungTiers';
import { chosungOf } from './chosung';
import { load } from '../routes/chosung/[slug]/+page.server';

/** 첫소리로 찾기 · 초성으로 내면 어려운 이름(12/30) — 이미 쪽에 실린 이름만 쓰고, 수는 분야 전체로 센다. */
const wordsOf = (slug: string) => CHOSUNG_CATEGORIES.find((c) => c.slug === slug)!.words.map((w) => w[0]);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const at = (slug: string) => load({ params: { slug } } as any)!;
/** 새 구역을 빼고 센, 원래 쪽에 실린 낱말 */
const before = (d: ReturnType<typeof at>) =>
	new Set([...d.items, ...d.byLength.flatMap((g) => g.words), ...[...d.regions, ...d.groups].flatMap((g) => g.picks)].map((x) => x.word).concat(d.openLen?.names ?? []));

describe('첫소리로 찾기', () => {
	it.each([['animal', 49], ['country', 54], ['fruit-vegetable', 41]] as const)('%s — 실리는 수 %i개 그대로, 수의 합은 분야 전체', (slug, n) => {
		const d = at(slug);
		const words = wordsOf(slug);
		const old = before(d);
		expect(old.size).toBe(n);
		const used = [...d.firsts, ...d.lasts].flatMap((r) => r.names).concat(d.hard.map((h) => h.word));
		expect(used.filter((w) => !old.has(w))).toEqual([]);
		expect(d.firsts.reduce((s, r) => s + r.count, 0)).toBe(words.length);
		for (const r of d.firsts) {
			expect(r.count).toBe(words.filter((w) => chosungOf(w)[0] === r.key).length);
			expect(r.names.every((w) => chosungOf(w)[0] === r.key)).toBe(true);
			expect(r.names.length + r.rest).toBe(r.count);
		}
		for (const r of d.lasts) {
			expect(r.count).toBe(words.filter((w) => w.endsWith(r.key)).length);
			expect(r.count).toBeGreaterThanOrEqual(3);
			expect(r.names.length).toBeGreaterThan(0);
		}
	});
	it('나라는 줄마다 이름이 세 개까지', () => {
		const d = at('country');
		expect(Math.max(...[...d.firsts, ...d.lasts].map((r) => r.names.length))).toBe(3);
	});
	it('다른 분야에는 없다', () => {
		for (const c of CHOSUNG_CATEGORIES.filter((c) => !['animal', 'country', 'fruit-vegetable'].includes(c.slug))) {
			const d = at(c.slug);
			expect([d.firsts, d.lasts, d.hard], c.slug).toEqual([[], [], []]);
		}
	});
});

describe('초성으로 내면 어려운 이름', () => {
	it('동물은 단계 3 이상, 나라는 4 이상에서 골랐고 뺀 낱말이 정해져 있다', () => {
		expect(Object.keys(CHOSUNG_HARD)).toEqual(['animal', 'country']);
		const left = (slug: string, min: number) => [...before(at(slug))].filter((w) => CHOSUNG_TIERS[w] >= min && !(w in CHOSUNG_HARD[slug])).sort();
		for (const w of Object.keys(CHOSUNG_HARD.animal)) expect(CHOSUNG_TIERS[w], w).toBeGreaterThanOrEqual(3);
		for (const w of Object.keys(CHOSUNG_HARD.country)) expect(CHOSUNG_TIERS[w], w).toBeGreaterThanOrEqual(4);
		expect(left('animal', 3)).toEqual(['불가사리']);
		expect(left('country', 4)).toEqual(['모로코', '자메이카', '캄보디아', '페루']);
		expect(at('animal').hard).toHaveLength(8);
		expect(at('country').hard).toHaveLength(10);
	});
	it('까닭에 적은 초성이 맞고, 쪽에 없는 정답을 흘리지 않는다', () => {
		let n = 0;
		for (const slug of ['animal', 'country']) {
			const old = before(at(slug));
			for (const [word, why] of Object.entries(CHOSUNG_HARD[slug])) {
				for (const [, w, cho] of why.matchAll(/([가-힣]+)\(([ㄱ-ㅎ]+)\)/g)) {
					expect(chosungOf(w), w).toBe(cho);
					n++;
				}
				expect(wordsOf(slug).filter((w) => w !== word && w.length > 2 && why.includes(w) && !old.has(w)), word).toEqual([]);
			}
		}
		expect(n).toBe(4);
		const [ice, ire] = ['아이슬란드', '아일랜드'].map(chosungOf);
		expect([ice.slice(0, 2), ice.slice(-2), ice[2]]).toEqual([ire.slice(0, 2), ire.slice(-2), 'ㅅ']);
		expect([...chosungOf('에티오피아')].filter((c) => c === 'ㅇ')).toHaveLength(3);
		expect(chosungOf('하이에나')).toBe('ㅎㅇㅇㄴ');
		expect(chosungOf('나이지리아')[1]).toBe('ㅇ');
		expect(chosungOf('우루과이')).toMatch(/^ㅇ.*ㅇ$/);
		expect([chosungOf('두루미')[2], chosungOf('악어'), chosungOf('이란')[0], chosungOf('염소')[0]]).toEqual(['ㅁ', 'ㅇㅇ', 'ㅇ', 'ㅇ']);
	});
	it('초성이 같은 이름은 세어서 붙인다', () => {
		const same = Object.fromEntries(at('animal').hard.map((h) => [h.word, h.same]));
		expect(same['기린']).toEqual(['고래']);
		expect(same['악어'].length).toBeGreaterThan(0);
		expect(same['두루미']).toEqual([]);
	});
});
