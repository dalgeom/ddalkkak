import { describe, it, expect } from 'vitest';
import { parseEq, isTrue, isSolved, eqString, moveDiff, moveHints, judgeRule, ruleHints, missNote, altShapeNote, toMask, type Board } from './matchstick';
import V from './data/matchstick-variants.json';
import problems from './data/matchstick-problems.json';
import { MATCH_TOTAL } from './game';

describe('matchstick 로직', () => {
	it('파싱과 문자열 왕복', () => {
		expect(eqString(parseEq('8 - 0 = 8'))).toBe('8 - 0 = 8');
		expect(eqString(parseEq('1 + 5 = 18'))).toBe('1 + 5 = 18');
	});

	it('등식 판정', () => {
		expect(isTrue(parseEq('8 - 0 = 8'))).toBe(true);
		expect(isTrue(parseEq('2 + 6 = 8'))).toBe(true);
		expect(isTrue(parseEq('0 + 0 = 8'))).toBe(false);
	});
});

describe('문제 은행 무결성 (741문제 전수)', () => {
	it('모든 문제: 표시식은 거짓, 해답식은 참, 정확히 성냥 하나 차이', () => {
		for (const p of problems) {
			const disp = parseEq(p.displayed);
			const sol = parseEq(p.solution);
			expect(isTrue(disp), `표시식이 참임: ${p.displayed}`).toBe(false);
			expect(isTrue(sol), `해답식이 거짓임: ${p.solution}`).toBe(true);
			const { removed, added } = moveDiff(disp, sol);
			expect(removed === 1 && added === 1, `이동량 오류: ${p.displayed} → ${p.solution}`).toBe(
				true
			);
			expect(isSolved(disp, sol), `isSolved 실패: ${p.displayed}`).toBe(true);
		}
	});
});

/**
 * 유일해 검증.
 * 위 테스트는 "제시된 해가 성립하는가"만 보고, 다른 해가 또 있는지는 보지 않는다.
 * 해가 둘이면 정답을 맞혀도 오답 처리되는 문제가 된다.
 * 생성기·앱의 구현을 재사용하지 않고 세그먼트 집합으로 독립 구현해,
 * 같은 버그가 양쪽에서 함께 통과하는 일을 막는다.
 */
const SEG: Record<number, string[]> = {
	0: ['a', 'b', 'c', 'd', 'e', 'f'],
	1: ['b', 'c'],
	2: ['a', 'b', 'd', 'e', 'g'],
	3: ['a', 'b', 'c', 'd', 'g'],
	4: ['b', 'c', 'f', 'g'],
	5: ['a', 'c', 'd', 'f', 'g'],
	6: ['a', 'c', 'd', 'e', 'f', 'g'],
	7: ['a', 'b', 'c'],
	8: ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
	9: ['a', 'b', 'c', 'd', 'f', 'g']
};
const ALL = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
const segKey = (s: Iterable<string>) => [...s].sort().join('');
const SEG2D = new Map(Object.entries(SEG).map(([d, s]) => [segKey(s), Number(d)]));

type Parts = { a: string; op: string; b: string; c: string };
const split = (s: string): Parts | null => {
	const m = s.match(/^(\d) ([+-]) (\d) = (\d+)$/);
	return m ? { a: m[1], op: m[2], b: m[3], c: m[4] } : null;
};
const holds = (e: Parts) => (e.op === '+' ? +e.a + +e.b : +e.a - +e.b) === Number(e.c);

/** 성냥 1개를 떼어 다른 빈 자리에 붙여 도달 가능한 모든 등식 ('=' 는 불변) */
function reachable(e: Parts): Set<string> {
	const digits = [e.a, e.b, ...e.c.split('')].map((d) => new Set(SEG[Number(d)]));
	const plus0 = e.op === '+';
	const cLen = e.c.length;

	const rem: [number | 'OP', string][] = [];
	const add: [number | 'OP', string][] = [];
	digits.forEach((set, i) => {
		for (const s of ALL) (set.has(s) ? rem : add).push([i, s]);
	});
	if (plus0) rem.push(['OP', '']);
	else add.push(['OP', '']);

	const out = new Set<string>();
	for (const [ri, rs] of rem) {
		for (const [ai, as] of add) {
			if (ri === ai && rs === as) continue;
			const next = digits.map((s) => new Set(s));
			let plus = plus0;
			if (ri === 'OP') plus = false;
			else next[ri as number].delete(rs);
			if (ai === 'OP') plus = true;
			else next[ai as number].add(as);

			const ds: number[] = [];
			let ok = true;
			for (const s of next) {
				const d = SEG2D.get(segKey(s));
				if (d === undefined) {
					ok = false;
					break;
				}
				ds.push(d);
			}
			if (!ok) continue;
			const c = cLen === 1 ? `${ds[2]}` : `${ds[2]}${ds[3]}`;
			out.add(`${ds[0]} ${plus ? '+' : '-'} ${ds[1]} = ${c}`);
		}
	}
	return out;
}

describe('유일해 (독립 구현 재검산)', () => {
	it('성냥 1개를 옮겨 참이 되는 식은 제시된 해 하나뿐이다', () => {
		for (const p of problems) {
			const trues = [...reachable(split(p.displayed)!)].filter((x) => holds(split(x)!));
			expect(trues, `${p.displayed} 의 참인 해`).toEqual([p.solution]);
		}
	});

	it('해에 0으로 시작하는 두 자리 수가 없다', () => {
		for (const p of problems) {
			expect(/^0\d/.test(split(p.solution)!.c), `선행 0: ${p.solution}`).toBe(false);
		}
	});

	it('표시식이 중복되지 않는다', () => {
		const seen = new Set(problems.map((p) => p.displayed));
		expect(seen.size).toBe(problems.length);
	});

	it('game.ts의 MATCH_TOTAL이 실제 데이터 개수와 같다', () => {
		// 홈은 45KB JSON을 import하지 않고 이 상수만 쓴다 — 어긋나면 화면에 틀린 수가 뜬다
		expect(MATCH_TOTAL).toBe(problems.length);
	});
});

describe('moveHints — 빼는 곳·꽂는 곳', () => {
	it('숫자 사이로 옮기는 문제', () => {
		// 0 + 0 = 8 → 8 - 0 = 8 : + 의 세로 성냥을 빼서 맨 앞 0에 꽂는다
		expect(moveHints({ displayed: '0 + 0 = 8', solution: '8 - 0 = 8' })).toEqual([
			'성냥을 빼는 곳: 기호 「+」',
			'꽂는 곳: 맨 앞 숫자 「0」'
		]);
	});
	it('같은 숫자 안에서 옮기는 문제', () => {
		// 3 → 2 는 같은 칸 안에서 하나를 옮긴다
		expect(moveHints({ displayed: '1 + 1 = 3', solution: '1 + 1 = 2' })).toEqual([
			'성냥을 빼는 곳: = 뒤 숫자 「3」',
			'뺀 성냥을 같은 숫자 안에 다시 꽂아요'
		]);
	});
	it('두 자리 답은 앞자리·뒷자리로 가른다', () => {
		const [a, b] = moveHints({ displayed: '1 + 9 = 16', solution: '1 + 9 = 10' });
		expect(a).toBe('성냥을 빼는 곳: = 뒤 「16」의 뒷자리 「6」');
		expect(b).toBe('뺀 성냥을 같은 숫자 안에 다시 꽂아요');
	});
	it('모든 문제에 빼는 곳·꽂는 곳이 정확히 하나씩 있다', () => {
		for (const p of problems as { displayed: string; solution: string }[]) {
			// 둘 다 정확히 하나여야 findIndex가 엉뚱한 칸(-1)을 짚지 않는다
			expect(moveDiff(parseEq(p.displayed), parseEq(p.solution)), p.displayed).toEqual({ removed: 1, added: 1 });
			expect(moveHints(p).join(' '), p.displayed).not.toMatch(/undefined/);
		}
	});
});

describe('judgeRule — 규칙별 판정', () => {
	it('1개 옮기기는 기존 isSolved와 같다', () => {
		const o = parseEq('0 + 0 = 8');
		expect(judgeRule(o, parseEq('8 - 0 = 8'), 'move1')).toBe('solved');
		expect(judgeRule(o, parseEq('0 + 0 = 8'), 'move1')).toBe('more');
	});
	it('2개 옮기기는 하나만 옮긴 상태면 계속, 둘 옮겨 참이면 정답', () => {
		const o = parseEq('0 - 0 = 7');
		expect(judgeRule(o, o, 'move2')).toBe('more');
		expect(judgeRule(o, parseEq('9 - 8 = 1'), 'move2')).toBe('solved');
	});
	it('빼기·더하기는 한 번에 판정', () => {
		expect(judgeRule(parseEq('8 + 1 = 9'), parseEq('8 + 1 = 9'), 'remove1')).toBe('more');
		expect(judgeRule(parseEq('9 - 1 = 9'), parseEq('9 - 1 = 8'), 'add1')).toBe('solved');
		expect(judgeRule(parseEq('9 - 1 = 9'), parseEq('9 - 7 = 9'), 'add1')).toBe('wrong');
	});
});

describe('ruleHints — 규칙별 힌트', () => {
	it('1개 옮기기는 moveHints와 같다', () => {
		const p = { displayed: '0 + 0 = 8', solution: '8 - 0 = 8' };
		expect(ruleHints(p, 'move1')).toEqual(moveHints(p));
	});
	it('빼기는 빼는 곳 하나, 더하기는 꽂는 곳 하나', () => {
		expect(ruleHints({ displayed: '9 - 1 = 9', solution: '9 - 1 = 8' }, 'add1')).toEqual(['성냥을 꽂는 곳: = 뒤 숫자 「9」']);
		expect(ruleHints({ displayed: '0 + 5 = 6', solution: '0 + 5 = 5' }, 'remove1')).toEqual(['성냥을 빼는 곳: = 뒤 숫자 「6」']);
	});
	it('2개 옮기기는 빼는 곳 → 꽂는 곳, 같은 숫자에서 둘이면 묶는다', () => {
		expect(ruleHints({ displayed: '0 - 0 = 7', solution: '9 - 8 = 1' }, 'move2')).toEqual([
			'성냥을 빼는 곳: 맨 앞 숫자 「0」, = 뒤 숫자 「7」',
			'꽂는 곳: 맨 앞 숫자 「0」, 기호 뒤 숫자 「0」'
		]);
		expect(ruleHints({ displayed: '0 + 1 = 4', solution: '0 + 7 = 7' }, 'move2')).toEqual([
			'성냥을 빼는 곳: = 뒤 숫자 「4」에서 2개',
			'꽂는 곳: 기호 뒤 숫자 「1」, = 뒤 숫자 「4」'
		]);
	});
	it('새 규칙 문제 전부 — 빈칸·undefined 없이 규칙 개수만큼', () => {
		for (const rule of ['move2', 'remove1', 'add1'] as const) {
			for (const p of (V as Record<string, { displayed: string; solution: string }[]>)[rule]) {
				const h = ruleHints(p, rule);
				expect(h, p.displayed).toHaveLength(rule === 'move2' ? 2 : 1);
				expect(h.join(' '), p.displayed).not.toMatch(/undefined|: $/);
			}
		}
	});
});

describe('방금 만든 식이 왜 안 맞는지(12/30)', () => {
	const made = (eq: string) => missNote(parseEq(eq));
	it('만든 식과 왼쪽 값을 말하고 조사가 맞다', () => {
		expect(made('6 - 1 = 8')).toBe('만든 식은 6 − 1 = 8 — 그런데 6 − 1은 5예요.');
		expect(made('9 + 4 = 12')).toBe('만든 식은 9 + 4 = 12 — 그런데 9 + 4는 13이에요.');
		expect(made('1 - 5 = 3')).toBe('만든 식은 1 − 5 = 3 — 그런데 1 − 5는 0보다 작아요.');
	});
	it('숫자가 안 되는 모양은 그렇게 말하고, 참인 식에는 안 붙는다', () => {
		const b = parseEq('9 - 2 = 4');
		expect(missNote({ ...b, glyphs: [b.glyphs[0], b.glyphs[1], toMask('bcef')] })).toBe('숫자가 아닌 모양이 생겼어요.');
		for (const p of problems) expect(missNote(parseEq(p.solution))).toBeNull();
	});
});

describe('다르게 그린 숫자 안내(12/28 의견)', () => {
	const put = (eq: string, gi: number, segs: string): [Board, Board] => {
		const o = parseEq(eq);
		return [o, { ...o, glyphs: o.glyphs.map((m, i) => (i === gi ? toMask(segs) : m)) }];
	};
	it('9 − 2 = 4에서 4의 가운데를 위로 옮긴 네 개짜리 7은 까닭을 알려 주고, 정답은 아니다', () => {
		const [o, c] = put('9 - 2 = 4', 2, 'abcf');
		expect(judgeRule(o, c, 'move1')).toBe('wrong');
		expect(altShapeNote(o, c)).toBe('9 − 2 = 7로 보이지만, 여기서는 7을 성냥 세 개로 만들어요. 다른 답을 찾아보세요.');
	});
	it('아래 획 없는 9, 위 획 없는 6도 알려 준다', () => {
		// 5(acdfg)에서 아래 d를 빼 오른쪽 위 b에 놓으면 abcfg
		const [o9, c9] = put('4 + 5 = 5', 2, 'abcfg');
		expect(altShapeNote(o9, c9)).toContain('4 + 5 = 9로 보이지만, 여기서는 9를 성냥 여섯 개로');
		// 5(acdfg)에서 위 a를 빼 왼쪽 아래 e에 놓으면 cdefg
		const [o6, c6] = put('8 - 2 = 5', 2, 'cdefg');
		expect(altShapeNote(o6, c6)).toContain('8 − 2 = 6으로 보이지만, 여기서는 6을 성냥 여섯 개로');
	});
	it('그냥 틀린 식 · 이동 수가 다른 것 · 표준 모양 정답에는 뜨지 않는다', () => {
		expect(altShapeNote(...put('9 - 3 = 4', 2, 'abcf'))).toBeNull();
		expect(altShapeNote(...put('9 - 2 = 7', 2, 'abcf'))).toBeNull();
		for (const p of problems) expect(altShapeNote(parseEq(p.displayed), parseEq(p.solution))).toBeNull();
	});
});
