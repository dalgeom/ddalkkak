import { describe, it, expect } from 'vitest';
import { MATCH_PICKS } from './matchPicks';
import PROBLEMS from './data/matchstick-problems.json';
import { MATCH_KINDS } from './matchstickKinds';
import { MATCH_LEVELS, levelOf } from './matchstickLevels';
import { moveSentence } from './matchstick';
import { assembleDayQueue } from './dayview';
import { kstDayNumber } from './game';

describe('성냥개비 첫 쪽의 문제 모음 10개', () => {
	it('은행에 있는 식이고 정답이 같다', () => {
		expect(MATCH_PICKS).toHaveLength(10);
		for (const p of MATCH_PICKS) expect(PROBLEMS.find((x) => x.displayed === p.displayed)?.solution, p.displayed).toBe(p.solution);
	});
	it('해법별 · 난이도별 쪽이 이미 풀이한 식과 겹치지 않는다', () => {
		const used = new Set([...MATCH_KINDS, ...MATCH_LEVELS].flatMap((k) => [k.example.displayed, ...k.featured.map((f) => f.displayed)]));
		expect(used.size).toBeGreaterThan(40); // 견줄 목록이 비어 있지 않은지
		expect(MATCH_PICKS.filter((p) => used.has(p.displayed)).map((p) => p.displayed)).toEqual([]);
	});
	it('난이도 이름이 난이도별 쪽의 기준과 같다 — 쉬움 3 · 보통 4 · 어려움 3', () => {
		const name = { easy: '쉬움', hard: '어려움' } as const;
		for (const p of MATCH_PICKS) {
			const l = levelOf(p.displayed, p.solution);
			expect(l ? name[l] : '보통', p.displayed).toBe(p.level);
		}
		expect(['쉬움', '보통', '어려움'].map((l) => MATCH_PICKS.filter((p) => p.level === l).length)).toEqual([3, 4, 3]);
	});
	it('옮긴 자리 문장이 모두 나온다', () => {
		for (const p of MATCH_PICKS) expect(moveSentence(p), p.displayed).toMatch(/요\(.+→.+\)\.$/);
	});
	// 정답이 쪽에 그대로 실린다. 이 시험이 어느 날 빨개지면 그 식을 은행의 다른 식으로 바꾼다(이 파일의 다른 시험이 조건을 말해 준다).
	it('오늘부터 14일 동안 오늘의 10문제에 나오지 않는다', () => {
		const today = kstDayNumber(Date.now());
		const eqs: string[] = [];
		for (let d = today; d < today + 14; d++) for (const q of assembleDayQueue(d)) if (q.eq) eqs.push(q.eq.displayed);
		expect(eqs.length).toBeGreaterThanOrEqual(14);
		expect(MATCH_PICKS.filter((p) => eqs.includes(p.displayed)).map((p) => p.displayed)).toEqual([]);
	});
});
