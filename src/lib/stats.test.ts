import { describe, it, expect } from 'vitest';
import { tallyKey, parseTally, parsePicks, applyResult, accuracyOf, accuracyLabel, MIN_SAMPLE, aggregateSnapshot, sumGroups, compareToGroup } from './stats';

describe('정답률 집계', () => {
	it('키는 문제 id 하나당 한 칸', () => {
		expect(tallyKey('sh-seg-union')).toBe('p:sh-seg-union');
	});

	it('깨진 값·없는 값은 0에서 시작한다', () => {
		expect(parseTally(null)).toEqual({ n: 0, ok: 0 });
		expect(parseTally('not json')).toEqual({ n: 0, ok: 0 });
		expect(parseTally('{"n":-3,"ok":1}')).toEqual({ n: 0, ok: 0 });
		// 정답 수가 시도 수보다 클 수는 없다 — 조작된 값은 버린다
		expect(parseTally('{"n":2,"ok":5}')).toEqual({ n: 0, ok: 0 });
	});

	it('시도와 정답을 하나씩 쌓는다', () => {
		let t = { n: 0, ok: 0 };
		t = applyResult(t, true);
		t = applyResult(t, false);
		expect(t).toEqual({ n: 2, ok: 1 });
	});

	it('표본이 모자라면 숨긴다 — 3명 중 1명은 통계가 아니다', () => {
		expect(accuracyOf({ n: 3, ok: 1 })).toBeNull();
		expect(accuracyOf({ n: MIN_SAMPLE - 1, ok: 10 })).toBeNull();
		expect(accuracyOf({ n: MIN_SAMPLE, ok: 15 })).toBe(50);
	});

	it('어려운 문제일수록 자랑이 되게 말한다', () => {
		expect(accuracyLabel(12)).toContain('다섯 명 중 한 명도');
		expect(accuracyLabel(88)).toContain('대부분 맞히는');
		expect(accuracyLabel(50)).toBe('이 문제, 정답률 50%');
	});

	it('묶음 집계 — 은행에 없는 id는 빠지고 groups 합 = total', () => {
		const rows = [
			{ id: 'a1', tally: { n: 10, ok: 7 } },
			{ id: 'a2', tally: { n: 5, ok: 1 } },
			{ id: 'b1', tally: { n: 20, ok: 20 } },
			{ id: '__deploy-probe__', tally: { n: 34, ok: 34 } }
		];
		const s = aggregateSnapshot(rows, (id) => (id.startsWith('a') ? 'x:a' : id.startsWith('b') ? 'x:b' : null));
		expect(s.groups['x:a']).toEqual({ problems: 2, n: 15, ok: 8 });
		expect(s.groups['x:b']).toEqual({ problems: 1, n: 20, ok: 20 });
		expect(Object.keys(s.groups)).not.toContain('__deploy-probe__');
		const sum = Object.values(s.groups).reduce((t, g) => ({ n: t.n + g.n, ok: t.ok + g.ok }), { n: 0, ok: 0 });
		expect(s.total).toEqual(sum);
		expect(s.total).toEqual({ n: 35, ok: 28 });
		expect(sumGroups(s.groups, 'x:')).toEqual(s.total);
	});

	it('분야 비교 — 2SE 넘을 때만 높다 · 낮다, 오차 안이거나 표본 부족은 null', () => {
		// 66%(n=250) vs 나머지 74%(n=1175): 차이 8%p, 2SE ≈ 6.2%p → 낮다
		expect(compareToGroup({ n: 250, ok: 165 }, { n: 1425, ok: 1035 })).toBe('low');
		expect(compareToGroup({ n: 250, ok: 215 }, { n: 1425, ok: 1035 })).toBe('high');
		// 71% vs 나머지 약 72%: 오차 안
		expect(compareToGroup({ n: 221, ok: 157 }, { n: 1425, ok: 1035 })).toBeNull();
		// 표본 부족
		expect(compareToGroup({ n: 21, ok: 2 }, { n: 1425, ok: 1035 })).toBeNull();
	});

	it('오답 보기 칸 — 빈 칸(null)은 0, 깨진 값은 빈 배열', () => {
		expect(parsePicks(null)).toEqual([]);
		expect(parsePicks('oops')).toEqual([]);
		expect(parsePicks('[null,null,2]')).toEqual([0, 0, 2]);
		expect(parsePicks('[-1,"x",3]')).toEqual([0, 0, 3]);
	});
});
