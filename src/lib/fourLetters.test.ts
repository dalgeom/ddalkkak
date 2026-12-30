import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { AVOID_WORDS } from './avoidWords';
import { CHOSUNG_WORDS } from './chosung';
import { ALSO, COMMON, FACT, FOUR_TOTAL, MANY, PROVERBS, SETS, cardsOf, deal, fourCard, longest, whole } from './fourLetters';

const DICT: string[] = JSON.parse(readFileSync('static/kkeut/words.json', 'utf-8')).words;
const four = DICT.filter((x) => x.length === 4);
const by = new Map<string, string[]>();
for (const x of four) by.set(x.slice(0, 2), [...(by.get(x.slice(0, 2)) ?? []), x]);
const words = SETS.flatMap((s) => s.words);

describe('네 글자 이어 말하기', () => {
	it('모두 네 글자이고 앞 두 글자가 겹치지 않는다', () => {
		expect(words).toHaveLength(145);
		expect(FOUR_TOTAL).toBe(145);
		for (const x of words) expect(x, x).toMatch(/^[가-힣]{4}$/);
		expect(new Set(words.map((x) => x.slice(0, 2))).size).toBe(words.length);
	});
	it('함께 보기 어려운 낱말이 없다', () => {
		for (const x of [...words, ...Object.values(COMMON).flatMap((s) => s.split(' ')), ...Object.values(ALSO).flatMap((s) => s.split(' ')), ...MANY.flatMap((m) => m[1].split(' '))]) expect(AVOID_WORDS.has(x), x).toBe(false);
	});
	it('이것도 정답은 사전에 있는 다른 낱말 전부다', () => {
		for (const x of words) {
			const cue = x.slice(0, 2);
			const want = (by.get(cue) ?? []).filter((y) => y !== x && !AVOID_WORDS.has(y));
			expect(ALSO[cue]?.split(' ') ?? [], x).toEqual(want);
		}
		expect(Object.keys(ALSO).every((c) => words.some((x) => x.startsWith(c)))).toBe(true);
	});
	it('더한 말은 네 글자이고 제시어의 앞말로 시작하며 사전 목록과 겹치지 않는다', () => {
		const cues = new Set(words.map((x) => x.slice(0, 2)));
		const all = Object.entries(COMMON).flatMap(([cue, s]) => s.split(' ').map((x) => [cue, x]));
		for (const [cue, x] of all) {
			expect(x, x).toMatch(/^[가-힣]{4}$/);
			expect(x.slice(0, 2), x).toBe(cue);
			expect(cues.has(cue) && !DICT.includes(x) && !words.includes(x), x).toBe(true);
		}
		expect(new Set(all.map((a) => a[1])).size).toBe(all.length);
		expect(fourCard('고속버스').also).toEqual(['고속도로', '고속철도']);
		expect(fourCard('교통카드').also).toContain('교통체증');
	});
	it('글에 적은 수가 사전과 같다', () => {
		expect(FACT).toEqual({ nouns: four.length, cues: by.size, single: [...by.values()].filter((v) => v.length === 1).length });
		for (const [cue, s] of MANY) expect(s.split(' '), cue).toEqual(by.get(cue)!.filter((y) => !AVOID_WORDS.has(y)));
		expect(Math.max(...[...by.values()].map((v) => v.length))).toBe(MANY[0][1].split(' ').length);
		expect(MANY[0][0]).toBe('고무');
	});
	it('나라 · 사자성어 · 속담은 초성 은행에, 먹을거리는 은행이나 사전에 있다', () => {
		const bank = new Set(CHOSUNG_WORDS.flatMap((x) => [x.word, ...x.alts]));
		const has = new Set(DICT);
		for (const s of SETS) for (const x of s.words) if (s.key !== 'life') expect(bank.has(x) || (s.key === 'food' && has.has(x)), x).toBe(true);
		for (const c of cardsOf('proverb', 'all')) for (const r of [c.rest, ...c.also]) expect(bank.has((c.cue + r).replaceAll(' ', '')), c.cue + r).toBe(true);
	});
	it('속담은 앞토막이 겹치지 않는다', () => {
		expect(PROVERBS).toHaveLength(49);
		expect(new Set(PROVERBS.map((p) => p[0])).size).toBe(PROVERBS.length);
		expect(whole('proverb', cardsOf('proverb', 'all')[8])).toBe('티끌 모아 태산');
	});
	it('섞어 뽑기 — 열 장, 겹침 없음, 앞 판에 나온 것은 피한다', () => {
		const a = deal('four', 'nation', 10);
		expect(new Set(a.map((c) => c.cue)).size).toBe(10);
		const seen = new Set(deal('four', 'food', 10).map((c) => c.cue));
		for (const c of deal('four', 'food', 10, seen)) expect(seen.has(c.cue)).toBe(false);
		expect(deal('four', 'nation', 10, new Set(a.map((c) => c.cue)))).toHaveLength(10); // 15개뿐이라 다시 섞는다
	});
	it('이어서 맞힌 수', () => {
		expect(longest([true, true, false, true, true, true])).toBe(3);
		expect(longest([])).toBe(0);
	});
});
