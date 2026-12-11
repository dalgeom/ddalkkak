import { describe, it, expect } from 'vitest';
import { beeStage, beeTrace, type Mirror } from './bee';

const PER_TIER = 20;

describe('꿀벌 배달 생성기', () => {
	it('100판 모두 만들어지고, 판마다 다섯 숲 · 정답 잎으로 날리면 곰곰에게 닿는다', () => {
		for (let tier = 1; tier <= 5; tier++)
			for (let i = 1; i <= PER_TIER; i++) {
				const ps = beeStage(tier, i);
				expect(ps.length).toBe(5);
				for (const P of ps) {
					const leaves = new Map<number, Mirror>(P.sol.map((s) => [s.k, s.m]));
					expect(P.sol.length, `${tier}-${i}`).toBe(P.min);
					expect(P.min).toBeLessThanOrEqual(P.limit);
					expect(beeTrace(P, leaves).res, `${tier}-${i}`).toBe('ok');
					// 양성 대조 — 잎 없이 날리면 성공하지 않는다(판정기가 실제로 길을 따진다)
					expect(beeTrace(P, new Map()).res, `${tier}-${i} 잎 없이`).not.toBe('ok');
				}
			}
	}, 120000);

	it('같은 판은 늘 같다', () => {
		expect(beeStage(3, 7)).toEqual(beeStage(3, 7));
	});

	it('고수는 8×8 · 꽃 4송이 · 번호 순서', () => {
		for (const P of beeStage(5, 1)) {
			expect(P.n).toBe(8);
			expect(P.nf).toBe(4);
			expect(P.ordered).toBe(true);
		}
	});
});
