import { describe, expect, it } from 'vitest';
import { foldNet, parseNet } from './cubenet';
import { foldFaces, GROUPS11, NETS11, PIP_SPOTS, upright } from './nets11';

const norm = (cells: { r: number; c: number }[]) => {
	const r0 = Math.min(...cells.map((x) => x.r)), c0 = Math.min(...cells.map((x) => x.c));
	return cells.map((x) => `${x.r - r0},${x.c - c0}`).sort().join(' ');
};
/** 돌리고 뒤집은 여덟 모양 가운데 사전순 첫째 — 같은 종류면 같은 글자가 된다 */
const canon = (cells: { r: number; c: number }[]) => {
	const out: string[] = [];
	let cur = cells;
	for (let f = 0; f < 2; f++) {
		for (let i = 0; i < 4; i++) { out.push(norm(cur)); cur = cur.map((x) => ({ r: x.c, c: -x.r })); }
		cur = cur.map((x) => ({ r: x.r, c: -x.c }));
	}
	return out.sort()[0];
};

describe('정육면체 전개도 11가지', () => {
	it('돌리고 뒤집어도 서로 다른 11가지이고 모두 접힌다', () => {
		expect(new Set(NETS11.map((n) => canon(n.cells))).size).toBe(11);
		for (const n of NETS11) expect(foldNet(n.cells), n.rows.join('/')).not.toBeNull();
	});
	it('같은 모양을 돌리면 하나로 세는 판별이 살아 있다', () => {
		expect(canon(parseNet(['.#..', '####', '.#..']))).toBe(canon(parseNet(['..#.', '####', '..#.'])));
	});
	it('무리는 6 · 3 · 1 · 1', () => {
		expect(GROUPS11.map((g) => NETS11.filter((n) => n.group === g.id).length)).toEqual([6, 3, 1, 1]);
	});
	it('바닥 칸이 붙은 이웃이 가장 많다 — 쪽 그림이 한쪽으로 쏠리지 않게', () => {
		const touch = (n: (typeof NETS11)[number], i: number) =>
			n.cells.filter((b) => Math.abs(n.cells[i].r - b.r) + Math.abs(n.cells[i].c - b.c) === 1).length;
		for (const n of NETS11) expect(touch(n, 0)).toBe(Math.max(...n.cells.map((_, i) => touch(n, i))));
	});
	it('마주 보는 눈의 합은 7 — 문제용 접기 계산(foldNet)과 짝이 같다', () => {
		for (const n of NETS11) {
			const q = foldNet(n.cells)!;
			for (const [a, b] of [[q.u, q.d], [q.n, q.s], [q.e, q.w]]) expect(n.pips[a] + n.pips[b]).toBe(7);
		}
	});
	it('바깥 변은 둘씩 일곱 쌍으로 붙고, 날개는 쌍마다 하나', () => {
		for (const n of NETS11) {
			const { pairs } = foldFaces(n.cells)!;
			expect(pairs.length).toBe(7);
			for (const p of pairs) expect(p.length).toBe(2);
			for (const p of pairs) expect(p.filter((e) => n.tabs.some((t) => t.cell === e.cell && t.side === e.side)).length).toBe(1);
			expect(n.tabs.length).toBe(7);
		}
	});
	it('접히지 않는 모양은 걸러 낸다', () => {
		for (const rows of [['######'], ['###', '###'], ['#..#', '####'], ['###.', '..##']]) expect(foldFaces(parseNet(rows))).toBeNull();
	});
	it('세운 도안도 같은 전개도다 — 날개 자리까지', () => {
		for (const n of NETS11) {
			const u = upright(n);
			expect(u.cols).toBeLessThanOrEqual(3);
			expect(canon(u.cells)).toBe(canon(n.cells));
			const { pairs } = foldFaces(u.cells)!;
			for (const p of pairs) expect(p.filter((e) => u.tabs.some((t) => t.cell === e.cell && t.side === e.side)).length).toBe(1);
		}
	});
	it('눈 그림의 점 수가 맞다', () => {
		for (let k = 1; k <= 6; k++) expect(PIP_SPOTS[k].length).toBe(k);
	});
});
