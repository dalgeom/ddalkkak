import { describe, expect, it } from 'vitest';
import { TIME_CARDS, TIME_FIELDS, SURPRISES, SIDE_BY_SIDE, cardById, fits, rightSlot, nextCard, sortedCards, yearsBetween, yearLabel } from './timeline';

const at = (id: string) => cardById(id);

describe('연표 카드', () => {
	it('id가 겹치지 않고 0년이 없다', () => {
		expect(new Set(TIME_CARDS.map((c) => c.id)).size).toBe(TIME_CARDS.length);
		expect(TIME_CARDS.filter((c) => c.year === 0 || !Number.isInteger(c.year))).toEqual([]);
	});

	it('갈래마다 서른 장 넘게 있고, 갈래 안에서 연도 순으로 적혀 있다', () => {
		for (const f of TIME_FIELDS) {
			const ys = TIME_CARDS.filter((c) => c.field === f.key).map((c) => c.year);
			expect(ys.length, f.name).toBeGreaterThan(30);
			expect(ys, f.name).toEqual([...ys].sort((a, b) => a - b));
		}
	});

	it('제목에 연도를 흘리지 않는다', () => {
		for (const c of TIME_CARDS) expect(/\d{3,4}/.test(c.title), c.title).toBe(false);
	});

	it('카드 글은 한 줄이다', () => {
		for (const c of TIME_CARDS) {
			expect(c.title.length, c.title).toBeLessThanOrEqual(28);
			expect(c.note.length, c.id).toBeGreaterThan(12);
			expect(c.note.length, c.id).toBeLessThanOrEqual(75);
		}
	});

	it('뜻밖의 앞뒤 · 나란히 짝은 카드에 있는 사건이고 앞뒤가 맞다', () => {
		for (const s of SURPRISES) expect(at(s.first).year, s.first).toBeLessThan(at(s.second).year);
		for (const s of SIDE_BY_SIDE) {
			expect(at(s.world).field, s.world).not.toBe('korea');
			expect(at(s.korea).field, s.korea).toBe('korea');
			expect(Math.abs(at(s.world).year - at(s.korea).year), s.world).toBeLessThan(10);
		}
	});

	it('본문에 손으로 적은 연도가 카드와 같다', () => {
		const y = (id: string) => at(id).year;
		expect([y('silla'), y('goryeo'), y('joseon'), y('empire')]).toEqual([676, 918, 1392, 1897]);
		expect([y('columbus') - y('joseon'), y('hansando') - y('columbus')]).toEqual([100, 100]);
		expect([y('usa'), y('gyujanggak'), y('athens'), y('dongnip')]).toEqual([1776, 1776, 1896, 1896]);
		expect(y('bulb') - y('phone')).toBe(3);
	});
});

describe('연표 놀이', () => {
	const line = [at('joseon'), at('columbus'), at('usa')];

	it('사이 · 맨 앞 · 맨 뒤 자리를 가린다', () => {
		expect([0, 1, 2, 3].map((s) => fits(line, s, at('hangul')))).toEqual([false, true, false, false]);
		expect(fits(line, 0, at('qin'))).toBe(true);
		expect(fits(line, 3, at('moon'))).toBe(true);
	});

	it('같은 해는 앞뒤 어디에 놓아도 맞다', () => {
		expect([0, 1, 2, 3].map((s) => fits(line, s, at('gyujanggak')))).toEqual([false, false, true, true]);
	});

	it('옮겨 놓는 자리는 늘 맞는 자리다', () => {
		for (const c of TIME_CARDS) expect(fits(line, rightSlot(line, c), c), c.id).toBe(true);
	});

	it('처음에는 멀리, 많이 맞히면 가까이 붙은 카드를 낸다', () => {
		const deck = TIME_CARDS.filter((c) => c.id !== 'joseon');
		const gap = (s: number) => Math.abs(nextCard(deck, [at('joseon')], s)!.year - 1392);
		expect(gap(0)).toBeGreaterThanOrEqual(120);
		expect(nextCard([at('jikji'), at('ming')], [at('joseon')], 0)!.id).toBe('ming');
		expect(nextCard([at('jikji'), at('moon')], [at('joseon')], 9)!.id).toBe('moon');
		expect(nextCard([at('jikji'), at('moon')], [at('joseon')], 12)!.id).toBe('jikji');
		expect(nextCard([], [at('joseon')], 0)).toBeNull();
	});

	it('기원전과 기원후 사이는 0년을 빼고 센다', () => {
		expect(yearsBetween(-1, 1)).toBe(1);
		expect(yearsBetween(-221, 80)).toBe(300);
		expect(yearsBetween(1492, 1392)).toBe(100);
		expect(yearLabel(-221)).toBe('기원전 221년');
	});

	it('정렬해도 카드를 잃지 않는다', () => {
		expect(sortedCards().length).toBe(TIME_CARDS.length);
	});
});
