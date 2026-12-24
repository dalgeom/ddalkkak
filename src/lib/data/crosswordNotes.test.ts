import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CROSSWORD_NOTES } from './crosswordNotes';
import { CROSSWORD_PUZZLES } from './crosswordPuzzles';

const words = new Set<string>(JSON.parse(readFileSync('static/kkeut/words.json', 'utf8')).words);
const quoted = (t: string) => [...t.matchAll(/「([가-힣]+)」/g)].map((m) => m[1]);
/** 사전에 없지만 일부러 드는 말(틀린 표기 · 줄임말 · 견줄 말) */
const OK = new Set(['악세사리', '가스렌지', '소가죽', '흉몽', '생고기', '발레리노', '일인극']);
/** 낱말 · 글자를 지운 문장 틀 */
const frames = (t: string) =>
	t
		.split(/(?<=[요지세]\.)\s+/)
		.map((s) => s.replace(/「[^」]+」|‘[^’]+’/g, '_').trim())
		.filter((s) => s.replace(/[_\s·,.]/g, '').length > 6);

describe('지난 낱말퍼즐 「막히기 쉬운 칸」 해설', () => {
	it('11/17~12/23 서른일곱 편이 모두 있고 180자 이상이다', () => {
		const past = CROSSWORD_PUZZLES.filter((p) => p.date <= '2026-12-23');
		expect(past.length).toBe(37);
		for (const p of past) expect(CROSSWORD_NOTES[p.date]?.length ?? 0, p.date).toBeGreaterThanOrEqual(180);
		const dates = new Set(CROSSWORD_PUZZLES.map((p) => p.date));
		expect(Object.keys(CROSSWORD_NOTES).filter((d) => !dates.has(d))).toEqual([]);
	});

	it('그날 판의 낱말을 넷 이상 다루고, 「」 낱말은 그날 판이나 사전에 있다', () => {
		const bad: string[] = [];
		for (const p of CROSSWORD_PUZZLES) {
			const note = CROSSWORD_NOTES[p.date];
			if (!note) continue;
			const day = new Set(Object.keys(p.clues));
			const q = quoted(note);
			expect(new Set(q.filter((w) => day.has(w))).size, p.date).toBeGreaterThanOrEqual(4);
			for (const w of q) if (!day.has(w) && !words.has(w) && !OK.has(w)) bad.push(`${p.date} ${w}`);
		}
		expect(bad).toEqual([]);
	});

	it('낱말만 바꾼 같은 문장이 없다', () => {
		const seen = new Map<string, string>();
		const dup: string[] = [];
		for (const [d, t] of Object.entries(CROSSWORD_NOTES))
			for (const s of frames(t)) {
				if (seen.has(s)) dup.push(`${seen.get(s)} · ${d}: ${s}`);
				seen.set(s, d);
			}
		expect(dup).toEqual([]);
		// 양성 대조: 낱말만 다른 두 문장은 같은 틀로 본다
		expect(frames('「사과」와 「사전」은 첫 글자를 함께 써요.')).toEqual(frames('「전국」와 「전기」은 첫 글자를 함께 써요.'));
	});

	it('놀이 화면이 해설을 불러오지 않는다', () => {
		for (const f of ['src/lib/data/crosswordPuzzles.ts', 'src/routes/crossword/+page.svelte'])
			expect(readFileSync(f, 'utf8')).not.toMatch(/import[^\n]*crosswordNotes/);
	});
});
