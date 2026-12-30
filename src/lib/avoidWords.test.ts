import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { AVOID_WORDS, polite } from './avoidWords';
import { KKEUT_PUZZLES } from './data/kkeutPuzzles';
import { bestMoves, charTable, last, makeDict, movesFrom, pickMove } from './kkeut';
import { firstWord, giveUp, newDuel, newPuzzle, play } from './kkeutGame';
import type { Tier } from './tiers';

const j = JSON.parse(readFileSync('static/kkeut/words.json', 'utf8'));
const d = makeDict(j.words, j.easy);
const t = charTable(d);
const ends = [...new Set(d.words.map(last))];
const RS = Array.from({ length: 25 }, (_, i) => i / 25);

describe('사이트가 먼저 꺼내지 않을 낱말', () => {
	it('모두 사전에 있는 말이고 멀쩡한 말은 섞이지 않는다', () => {
		expect(AVOID_WORDS.size).toBe(99);
		expect([...AVOID_WORDS].filter((w) => !d.has.has(w))).toEqual([]);
		for (const w of ['축구', '유방암', '성교육', '바보', '정사각형', '전성기', '노른자위', '결자해지', '사형', '폭탄']) {
			expect(d.has.has(w), w).toBe(true);
			expect(AVOID_WORDS.has(w), w).toBe(false);
		}
	});
	it('다 빠지면 원래 목록을 쓴다 — 그런 끝 글자는 사전 전체에서 「꼽」 하나뿐이다', () => {
		const only = (ms: string[]) => ms.length > 0 && ms.every((w) => AVOID_WORDS.has(w));
		expect(ends.filter((c) => only(movesFrom(d, c)))).toEqual(['꼽']);
		expect(ends.filter((c) => only(movesFrom(d, c).filter((w) => d.easy.has(w))))).toEqual([]);
		expect(ends.filter((c) => movesFrom(d, c).length && only(bestMoves(t, movesFrom(d, c))))).toEqual(['꼽']);
		expect(polite(['꼽추'])).toEqual(['꼽추']);
	});
	it('컴퓨터는 어느 단계에서도 그 말을 고르지 않는다(「꼽」 빼고)', () => {
		const said = new Set<string>();
		for (const c of ends) if (c !== '꼽') for (const tier of [1, 2, 3, 4, 5] as Tier[]) for (const r of RS) said.add(pickMove(d, t, tier, c, new Set(), () => r) ?? '');
		expect(said.size).toBeGreaterThan(5000);
		expect([...said].filter((w) => AVOID_WORDS.has(w))).toEqual([]);
	});
	it('양성 대조 — 거르지 않으면 쉬운 말에서도 나올 수 있다', () => {
		const raw = ends.flatMap((c) => movesFrom(d, c)).filter((w) => d.easy.has(w) && AVOID_WORDS.has(w));
		expect(new Set(raw).size).toBeGreaterThanOrEqual(3);
	});
	it('대결 첫 단어와 힌트에도 나오지 않는다', () => {
		// 거르지 않은 후보에서 가린 말이 있던 자리 언저리를 골라 부른다(전부 돌리면 오래 걸린다)
		const pool = d.words.filter((w) => d.easy.has(w) && !t.lose.has(last(w)) && movesFrom(d, last(w)).length > 5);
		const at = pool.flatMap((w, i) => (AVOID_WORDS.has(w) ? [i] : []));
		expect(at.length).toBeGreaterThanOrEqual(2);
		for (const i of at) for (let k = -4; k <= 4; k++) expect(AVOID_WORDS.has(firstWord(d, t, 3, () => (i + k + 0.5) / pool.length))).toBe(false);
		for (const w of d.words.filter((x) => d.easy.has(x) && last(x) !== '꼽')) expect(giveUp(newDuel(1, w), d).filter((x) => AVOID_WORDS.has(x)), w).toEqual([]);
	});
	it('사람이 내는 것은 그대로 받는다', () => {
		const w = [...AVOID_WORDS].find((x) => d.easy.has(x))!;
		const start = d.words.find((x) => last(x) === w[0] && x !== w)!;
		expect(play(newDuel(3, start), d, t, w)).toBeNull();
	});
});

describe('끝말잇기 퍼즐 판정은 바뀌지 않는다', () => {
	it('한 수 판 — 이기는 첫 수는 받을 말이 없는 말 그대로다', () => {
		for (const p of KKEUT_PUZZLES.filter((x) => x.line.length === 1)) {
			const ms = movesFrom(d, last(p.start), new Set([p.start]));
			const rule = ms.filter((w) => !movesFrom(d, last(w), new Set([p.start, w])).length);
			const now = ms.filter((w) => {
				const g = newPuzzle(p.start, 1, p.line);
				play(g, d, t, w, () => 0.5);
				return g.end === 'win';
			});
			expect(now, p.date).toEqual(rule);
		}
	});
	it('컴퓨터의 최선 수 점수는 거른 뒤에도 같다', () => {
		for (const c of ends) {
			const ms = movesFrom(d, c);
			if (!ms.length) continue;
			const top = new Set(bestMoves(t, ms));
			for (const w of bestMoves(t, polite(ms))) expect(top.has(w), `${c} → ${w}`).toBe(true);
		}
	});
	it('정답 길에는 그 말이 없다', () => {
		expect(KKEUT_PUZZLES.filter((p) => [p.start, ...p.line].some((w) => AVOID_WORDS.has(w)))).toEqual([]);
	});
});
