import { kstDayNumber } from '$lib/game';
import { parseGrid } from '$lib/crossword';
import { CROSSWORD_FIRST_DAY, CROSSWORD_PUZZLES } from '$lib/data/crosswordPuzzles';

// 지난 낱말퍼즐 해설 목록(2026-12-07) — 날마다 흩어진 해설 쪽을 한곳에 모은다. 오늘 · 앞날 판은 빼고 최신순.
export const prerender = true;

const past = () => CROSSWORD_PUZZLES.filter((_, i) => CROSSWORD_FIRST_DAY + i < kstDayNumber(Date.now()));

export function load() {
	return {
		list: past()
			.map((p) => {
				const g = parseGrid(p.rows);
				return { date: p.date, across: g.words.filter((w) => w.dir === 'across').map((w) => w.answer), count: g.words.length };
			})
			.reverse()
	};
}
