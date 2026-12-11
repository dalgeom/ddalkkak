/**
 * 12/15(20802)부터 오늘의 10문제 5번 칸 상식 → 쌓기나무 — 경계 시험.
 * /api/day는 v=3 화면에만 새 구성을 주고, 진행 기록은 set:3이어야 그날 진행으로 읽힌다.
 */
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { dayQueueForClient, assembleDayQueue, assembleDayView, NOTICE_ITEM } from './dayview';
import { readDailyProgress, writeDailyProgress, dailyKindOrder, STACK_DAY, NEW_SET_DAY } from './game';

function mockStore(): Storage {
	const m = new Map<string, string>();
	return {
		get length() {
			return m.size;
		},
		key: (i: number) => [...m.keys()][i] ?? null,
		getItem: (k: string) => m.get(k) ?? null,
		setItem: (k: string, v: string) => void m.set(k, String(v)),
		removeItem: (k: string) => void m.delete(k),
		clear: () => m.clear()
	};
}

describe('/api/day v=3 경계', () => {
	it('쌓기나무 날에 v=2면 안내 한 칸, v=3이면 10칸에 쌓기나무 하나', () => {
		expect(dayQueueForClient(STACK_DAY, '2')).toEqual([NOTICE_ITEM]);
		const q = dayQueueForClient(STACK_DAY, '3');
		expect(q).toHaveLength(10);
		const st = q.filter((p) => p.kind === 'stack');
		expect(st).toHaveLength(1);
		expect(st[0].stack?.ans).toBeGreaterThan(0);
		expect(q[4].kind).toBe('stack');
		expect(q.filter((p) => p.kind === 'trivia' && !p.bonus)).toHaveLength(2);
	});
	it('20801까지는 v=2 · v=3 모두 쌓기나무 없이 그대로(양성 대조)', () => {
		const old = assembleDayQueue(STACK_DAY - 1);
		expect(old.some((p) => p.kind === 'stack')).toBe(false);
		expect(dayQueueForClient(STACK_DAY - 1, '2')).toEqual(old);
		expect(dayQueueForClient(STACK_DAY - 1, '3')).toEqual(old);
		expect(dayQueueForClient(NEW_SET_DAY, '3')).toEqual(dayQueueForClient(NEW_SET_DAY, '2'));
	});
	it('보기용 묶음에 쌓기나무가 하나 담긴다', () => {
		expect(assembleDayView(STACK_DAY).stack).toHaveLength(1);
		expect(assembleDayView(STACK_DAY - 1).stack).toHaveLength(0);
	});
	it('배치 순서 5번 칸이 쌓기나무', () => {
		expect(dailyKindOrder(STACK_DAY)[4]).toBe('stack');
		expect(dailyKindOrder(STACK_DAY - 1)[4]).not.toBe('stack');
	});
	it('7일 동안 상식이 겹치지 않는다', () => {
		const seen = new Set<string>();
		for (let d = STACK_DAY; d < STACK_DAY + 7; d++)
			for (const p of assembleDayQueue(d))
				if (p.kind === 'trivia' && p.problem) {
					expect(seen.has(p.problem.id)).toBe(false);
					seen.add(p.problem.id);
				}
		expect(seen.size).toBeGreaterThanOrEqual(14);
	});
});

describe('진행 기록 set:3', () => {
	beforeEach(() => vi.stubGlobal('localStorage', mockStore()));
	afterEach(() => vi.unstubAllGlobals());
	const rec = (set?: number) => JSON.stringify({ pos: 2, marks: ['clean', 'clean'], done: false, ...(set ? { set } : {}) });

	it('쌓기나무 날의 set:2 기록은 빈 것으로 읽는다', () => {
		localStorage.setItem(`ddal.day.${STACK_DAY}`, rec(2));
		expect(readDailyProgress(STACK_DAY).pos).toBe(0);
	});
	it('쌓기나무 날에 쓰면 set:3이 붙고 다시 읽힌다', () => {
		writeDailyProgress(STACK_DAY, { pos: 2, marks: ['clean', 'clean'], done: false });
		expect(JSON.parse(localStorage.getItem(`ddal.day.${STACK_DAY}`)!).set).toBe(3);
		expect(readDailyProgress(STACK_DAY).pos).toBe(2);
	});
	it('20801은 set:2 그대로 읽고 set:2로 쓴다(양성 대조)', () => {
		localStorage.setItem(`ddal.day.${STACK_DAY - 1}`, rec(2));
		expect(readDailyProgress(STACK_DAY - 1).pos).toBe(2);
		writeDailyProgress(STACK_DAY - 1, { pos: 1, marks: [], done: false });
		expect(JSON.parse(localStorage.getItem(`ddal.day.${STACK_DAY - 1}`)!).set).toBe(2);
	});
});
