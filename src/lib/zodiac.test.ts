import { describe, expect, it } from 'vitest';
import { FIRST_YEAR, LAST_YEAR, eveOf, ganjiOf, sameAnimal, seollal, zodiacYear } from './zodiac';
import { articleBySlug } from './articles';

const years = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);

describe('띠 계산', () => {
	it('알려진 해의 간지 · 띠', () => {
		const g = (y: number) => `${ganjiOf(y).name} ${ganjiOf(y).animal}`;
		expect([1592, 1636, 1884, 1894, 1905, 1950, 1984, 2026, 2027].map(g)).toEqual([
			'임진 용', '병자 쥐', '갑신 원숭이', '갑오 말', '을사 뱀', '경인 호랑이', '갑자 쥐', '병오 말', '정미 양'
		]);
		expect(ganjiOf(2027)).toMatchObject({ hanja: '丁未', color: '붉은' });
	});

	it('설날표가 131해 모두 1월 21일~2월 21일이고, 이웃한 해의 간격이 음력 열두 달 · 열세 달', () => {
		const at = (y: number) => Date.UTC(y, seollal(y)!.m - 1, seollal(y)!.d) / 864e5;
		for (const y of years) {
			const n = seollal(y)!.m * 100 + seollal(y)!.d;
			expect(n >= 121 && n <= 221, String(y)).toBe(true);
			if (y > FIRST_YEAR) expect([353, 354, 355, 383, 384, 385]).toContain(at(y) - at(y - 1));
		}
		expect(seollal(FIRST_YEAR - 1)).toBeNull();
		expect(seollal(LAST_YEAR + 1)).toBeNull();
	});

	it('나라마다 하루 갈리는 해도 우리나라 날짜', () => {
		expect([1954, 1966, 1988, 1997, 2027, 2028].map((y) => seollal(y))).toEqual([
			{ m: 2, d: 4 }, { m: 1, d: 22 }, { m: 2, d: 18 }, { m: 2, d: 8 }, { m: 2, d: 7 }, { m: 1, d: 27 }
		]);
	});

	it('설날 앞에 태어나면 앞 해의 띠', () => {
		expect(ganjiOf(zodiacYear(1985, true)).animal).toBe('쥐');
		expect(ganjiOf(zodiacYear(1985, false)).animal).toBe('소');
		expect(eveOf(2003)).toEqual({ m: 1, d: 31 });
		expect(eveOf(2027)).toEqual({ m: 2, d: 6 });
	});

	it('같은 띠의 해는 열두 해마다', () => {
		expect(sameAnimal(2027)).toEqual([1931, 1943, 1955, 1967, 1979, 1991, 2003, 2015, 2027, 2039]);
	});

	it('글에 적은 숫자가 표와 같다', () => {
		const body = articleBySlug('zodiac-year')!.body;
		const before = years.reduce((s, y) => s + (Date.UTC(y, seollal(y)!.m - 1, seollal(y)!.d) - Date.UTC(y, 0, 1)) / 864e5, 0);
		const days = years.reduce((s, y) => s + (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1)) / 864e5, 0);
		expect(body).toContain(`열에 하나`);
		expect(Math.round((before / days) * 100)).toBe(10);
		const md = years.map((y) => seollal(y)!.m * 100 + seollal(y)!.d);
		expect([Math.min(...md), Math.max(...md)]).toEqual([122, 220]);
		expect(body).toContain('1월 22일');
		expect(body).toContain('2월 20일');
		// 육십갑자표 — 띠마다 다섯, 모두 60개가 서로 다르다
		const cells = [...body.matchAll(/<td>([가-힣]{2})<small>(\d{4})<\/small><\/td>/g)];
		expect(cells.length).toBe(60);
		expect(new Set(cells.map((c) => c[1])).size).toBe(60);
		for (const c of cells) expect(ganjiOf(Number(c[2])).name).toBe(c[1]);
	});
});
