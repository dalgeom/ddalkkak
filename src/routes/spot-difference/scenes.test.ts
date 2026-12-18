import { describe, expect, it } from 'vitest';
import { SCENES, RECIPES, hitR, pickDiffs } from './scenes';

describe('틀린그림찾기 장면', () => {
	it('장면 다섯 · 자리마다 a와 b가 다르고 그림 안에 있다', () => {
		expect(SCENES.map((s) => s.name)).toEqual(['부엌', '공원', '내 방', '바닷가', '교실']);
		for (const s of SCENES)
			for (const p of s.spots) {
				expect(p.a, s.name).not.toBe(p.b);
				expect(p.x - p.r >= 0 && p.x + p.r <= 320 && p.y - p.r >= 0 && p.y + p.r <= 240, `${s.name} ${p.x},${p.y}`).toBe(true);
				expect(hitR(p)).toBeGreaterThanOrEqual(22);
			}
	});

	it('같은 장면의 자리끼리 중심 18px 이상', () => {
		for (const s of SCENES)
			s.spots.forEach((p, i) =>
				s.spots.slice(i + 1).forEach((q) => {
					expect(Math.hypot(p.x - q.x, p.y - q.y), `${s.name} (${p.x},${p.y})-(${q.x},${q.y})`).toBeGreaterThanOrEqual(18);
				})
			);
	});

	it('장면마다 어려움(7곳) 종류를 모두 채울 수 있다', () => {
		for (const s of SCENES) {
			expect(s.spots.length).toBeGreaterThanOrEqual(7);
			const need: Record<string, number> = {};
			for (const k of RECIPES[2]) need[k] = (need[k] ?? 0) + 1;
			for (const [k, n] of Object.entries(need))
				expect(s.spots.filter((p) => p.kind === k).length, `${s.name} ${k}`).toBeGreaterThanOrEqual(n);
		}
	});

	it('pickDiffs는 겹치지 않게 단계 수만큼 고른다', () => {
		for (const s of SCENES)
			for (let lv = 0; lv < 3; lv++)
				for (let t = 0; t < 30; t++) {
					const d = pickDiffs(s, lv);
					expect(d.length).toBe(RECIPES[lv].length);
					expect(new Set(d).size).toBe(d.length);
					d.forEach((i) => expect(s.spots[i]).toBeTruthy());
				}
	});
});
