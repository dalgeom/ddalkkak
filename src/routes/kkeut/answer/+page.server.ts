import { kstDayNumber } from '$lib/game';
import { KKEUT_FIRST_DAY, KKEUT_PUZZLES } from '$lib/data/kkeutPuzzles';

// 지난 끝말잇기 해설 목록(2026-12-07) — 날마다 흩어진 해설 쪽을 한곳에 모은다. 오늘 · 앞날 퍼즐은 빼고 최신순.
export const prerender = true;

const past = () => KKEUT_PUZZLES.filter((_, i) => KKEUT_FIRST_DAY + i < kstDayNumber(Date.now()));

export function load() {
	return { list: past().map((p) => ({ date: p.date, start: p.start, n: (p.line.length + 1) / 2 })).reverse() };
}
