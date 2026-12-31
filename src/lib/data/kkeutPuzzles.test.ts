import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { kstDayNumber } from '$lib/game';
import { charTable, last, makeDict, movesFrom, puzzleMoves, startsFor } from '$lib/kkeut';
import { newPuzzle, play } from '$lib/kkeutGame';
import { KKEUT_FIRST_DAY, KKEUT_PUZZLES, puzzleFor } from './kkeutPuzzles';

const j = JSON.parse(readFileSync('static/kkeut/words.json', 'utf8'));
const d = makeDict(j.words, j.easy);
const dateOf = (day: number) => new Date(day * 86400000).toISOString().slice(0, 10);

describe('오늘의 끝말잇기 퍼즐', () => {
	it('첫날부터 하루도 빠짐없이 이어진다', () => {
		KKEUT_PUZZLES.forEach((p, i) => expect(p.date).toBe(dateOf(KKEUT_FIRST_DAY + i)));
	});
	it('요일별 수와 정답 길 길이가 맞는다', () => {
		KKEUT_PUZZLES.forEach((p, i) => expect((p.line.length + 1) / 2, p.date).toBe(puzzleMoves(KKEUT_FIRST_DAY + i)));
	});
	it('시작 단어는 쉬운 말, 정답 길은 사전 명사로 이어진다', () => {
		for (const p of KKEUT_PUZZLES) {
			expect(d.easy.has(p.start), p.start).toBe(true);
			let prev = p.start;
			for (const w of p.line) {
				expect(d.has.has(w), w).toBe(true);
				expect(startsFor(last(prev)).includes(w[0]), `${prev} → ${w}`).toBe(true);
				prev = w;
			}
			expect(movesFrom(d, last(prev), new Set([p.start, ...p.line])), `${p.date} 마지막 말`).toEqual([]);
		}
	});
	it('정답 길대로 두면 컴퓨터도 길대로 받고 사람이 이긴다(rand와 무관)', () => {
		const t = charTable(d);
		for (const p of KKEUT_PUZZLES)
			for (const r of [0, 0.999]) {
				const g = newPuzzle(p.start, (p.line.length + 1) / 2, p.line);
				for (let i = 0; i < p.line.length; i += 2) play(g, d, t, p.line[i], () => r);
				expect(g.chain.map((x) => x.word), `${p.date} rand=${r}`).toEqual([p.start, ...p.line]);
				expect(g.end, `${p.date} rand=${r}`).toBe('win');
			}
	});
	/**
	 * 12/24 이후 판 가운데 시작 낱말이 앞서 나왔거나, 정답 첫 수가 앞 28일 안에 나온 날(12/23 — 12/8 판이 12/24에 그대로 다시 들어가 있었다).
	 * 첫 수는 처음엔 영영 되풀이하지 않게 했는데, 주말 3수 판의 이기는 첫 수가 사전 전체에서 열몇 개뿐이라 12/31에 28일로 좁혔다.
	 */
	const repeats = (list: { date: string; start: string; line: string[] }[]) =>
		list.filter((p, i) => p.date >= '2026-12-24' && list.slice(0, i).some((q, j) => q.start === p.start || (i - j < 28 && q.line[0] === p.line[0]))).map((p) => p.date);
	it('12/24부터는 시작 낱말을 되풀이하지 않고, 정답 첫 수는 28일 안에 되풀이하지 않는다', () => {
		expect(repeats(KKEUT_PUZZLES)).toEqual([]);
	});
	it('1/3부터 3수 판의 둘째 낱말부터 끝까지는 앞 60일 판과 하나도 겹치지 않는다', () => {
		const same = (list: { date: string; line: string[] }[]) =>
			list.filter((p, i) => p.date >= '2027-01-03' && p.line.length === 5 && list.slice(Math.max(0, i - 60), i).some((q) => q.line.slice(1).some((w) => p.line.slice(1).includes(w)))).map((p) => p.date);
		expect(same(KKEUT_PUZZLES)).toEqual([]);
		// 양성 대조 — 12/27 판과 길이 같던 옛 1/3 판을 넣으면 잡힌다
		expect(same(KKEUT_PUZZLES.map((p) => (p.date === '2027-01-03' ? { ...p, line: ['현혹', '혹평', '평균값', '값어치', '치킨'] } : p)))).toEqual(['2027-01-03']);
		// 11/8 판을 통째로 옮긴 1/3 판은 시작 낱말로도, 뒤 낱말로도 잡힌다
		const copy = KKEUT_PUZZLES.map((p) => (p.date === '2027-01-03' ? { ...KKEUT_PUZZLES.find((q) => q.date === '2026-11-08')!, date: p.date } : p));
		expect(repeats(copy)).toContain('2027-01-03');
		expect(same(copy)).toContain('2027-01-03');
	});
	it('양성 대조 — 옛 12/24 · 12/29 판을 넣으면 되풀이로 잡힌다', () => {
		const put = (date: string, start: string, w: string) => KKEUT_PUZZLES.map((p) => (p.date === date ? { date, start, line: [w] } : p));
		expect(repeats(put('2026-12-24', '가마솥', '솥뚜껑'))).toEqual(['2026-12-24']);
		expect(repeats(put('2026-12-29', '검정콩', '콩기름'))).toEqual(['2026-12-29']);
	});
	it('오늘부터 7일치가 늘 준비되어 있다', () => {
		const from = Math.max(kstDayNumber(Date.now()), KKEUT_FIRST_DAY);
		for (let k = 0; k < 7; k++) expect(puzzleFor(from + k), dateOf(from + k)).not.toBeNull();
	});
});
