/**
 * 정육면체 전개도 11가지(/cubenet/nets, 2026-12-23).
 *
 * 문제용 NETS(64종)는 방향까지 따로 센 것이고, 여기는 돌리고 뒤집어 같은 것을 하나로 묶은 11종이다.
 * 칸마다 바깥쪽 방향을 들고 이웃 칸으로 걸어가며 접는다 — 어느 칸이 어느 면이 되고, 바깥 변 14개가
 * 어느 변끼리 붙는지(7쌍)까지 여기서 나온다. 인쇄 도안의 풀칠 날개는 그 쌍마다 하나씩만 단다.
 */
import { parseNet, type Cell } from './cubenet';

type Vec = [number, number, number];
export type Side = 'e' | 'w' | 's' | 'n';
export type NetGroup = '141' | '231' | '222' | '33';
export type Net11 = {
	group: NetGroup;
	rows: string[];
	/** 첫 칸이 접을 때 제자리에 남는 바닥 — 이웃이 가장 많은 칸을 앞에 둔다 */
	cells: Cell[];
	/** 칸마다 주사위 눈(1~6). 마주 보는 면의 합은 7 */
	pips: number[];
	/** 풀칠 날개를 다는 변 — 붙는 변 일곱 쌍에 하나씩 */
	tabs: { cell: number; side: Side }[];
	line: string;
};

const neg = (v: Vec): Vec => v.map((x) => (x ? -x : 0)) as Vec;
const PIP: Record<string, number> = { '0,0,1': 1, '0,0,-1': 6, '1,0,0': 2, '-1,0,0': 5, '0,1,0': 3, '0,-1,0': 4 };
const pip = (v: Vec) => PIP[v.join(',')];
const STEP: Record<Side, [number, number]> = { e: [0, 1], w: [0, -1], s: [1, 0], n: [-1, 0] };

/** 접어서 여섯 면이 다 다르면 눈과 날개 자리를, 겹치거나 끊기면 null */
export function foldFaces(cells: Cell[]): { pips: number[]; pairs: { cell: number; side: Side }[][] } | null {
	const at = new Map(cells.map((c, i) => [`${c.r},${c.c}`, i]));
	/** n = 그림이 보이는 쪽, r = 오른쪽, d = 아래쪽 */
	const frame = new Map<number, { n: Vec; r: Vec; d: Vec }>([[0, { n: [0, 0, 1], r: [1, 0, 0], d: [0, 1, 0] }]]);
	const queue = [0];
	const near = (i: number, s: Side) => at.get(`${cells[i].r + STEP[s][0]},${cells[i].c + STEP[s][1]}`);
	for (let i = queue.shift(); i !== undefined; i = queue.shift()) {
		const { n, r, d } = frame.get(i)!;
		const next = {
			e: { n: r, r: neg(n), d },
			w: { n: neg(r), r: n, d },
			s: { n: d, r, d: neg(n) },
			n: { n: neg(d), r, d: n }
		};
		for (const s of ['e', 'w', 's', 'n'] as Side[]) {
			const j = near(i, s);
			if (j === undefined || frame.has(j)) continue;
			frame.set(j, next[s]);
			queue.push(j);
		}
	}
	if (frame.size !== 6 || cells.length !== 6) return null;
	const pips = cells.map((_, i) => pip(frame.get(i)!.n));
	if (new Set(pips).size !== 6) return null;

	const edges = new Map<string, { cell: number; side: Side }[]>();
	cells.forEach((_, i) => {
		const { n, r, d } = frame.get(i)!;
		const out: Record<Side, Vec> = { e: r, w: neg(r), s: d, n: neg(d) };
		for (const s of ['n', 'e', 's', 'w'] as Side[]) {
			if (near(i, s) !== undefined) continue;
			const key = [pip(n), pip(out[s])].sort().join('');
			edges.set(key, [...(edges.get(key) ?? []), { cell: i, side: s }]);
		}
	});
	return { pips, pairs: [...edges.values()] };
}

const RAW: [NetGroup, string[], string][] = [
	['141', ['..#.', '####', '..#.'], '십자 모양. 위아래 날개가 같은 칸에 붙어 있어 가장 먼저 떠오르는 전개도예요.'],
	['141', ['...#', '####', '...#'], '위아래 날개가 둘 다 띠의 끝 칸에 붙었어요. 옆으로 누운 T자예요.'],
	['141', ['...#', '####', '#...'], '날개가 띠의 양 끝에 하나씩, 위아래로 엇갈려 붙었어요.'],
	['141', ['..#.', '####', '.#..'], '날개가 가운데 두 칸에 하나씩, 위아래로 엇갈려 붙었어요.'],
	['141', ['...#', '####', '..#.'], '한 날개는 끝 칸, 다른 날개는 바로 옆 칸에 붙었어요.'],
	['141', ['...#', '####', '.#..'], '한 날개는 끝 칸, 다른 날개는 한 칸 건너에 붙었어요.'],
	['231', ['...#', '.###', '##..'], '세 칸 띠의 왼쪽 끝에 두 칸이 매달리고, 한 칸은 반대쪽 끝에 붙었어요.'],
	['231', ['..#.', '.###', '##..'], '세 칸 띠의 왼쪽 끝에 두 칸이 매달리고, 한 칸은 가운데에 붙었어요.'],
	['231', ['.#..', '.###', '##..'], '두 칸과 한 칸이 세 칸 띠의 같은 끝에 위아래로 붙었어요.'],
	['222', ['##..', '.##.', '..##'], '두 칸씩 세 번 내려가는 계단이에요. 네 칸 띠가 없어도 접혀요.'],
	['33', ['###..', '..###'], '세 칸 띠 두 개가 끝에서만 맞물렸어요. 가장 길쭉한 전개도예요.']
];

export const NETS11: Net11[] = RAW.map(([group, rows, line]) => {
	const raw = parseNet(rows);
	const touch = (a: Cell) => raw.filter((b) => Math.abs(a.r - b.r) + Math.abs(a.c - b.c) === 1).length;
	const root = raw.reduce((a, b) => (touch(b) > touch(a) ? b : a));
	const cells = [root, ...raw.filter((c) => c !== root)];
	const f = foldFaces(cells);
	if (!f) throw new Error(`접히지 않는 전개도: ${rows.join('/')}`);
	return { group, rows, cells, pips: f.pips, tabs: f.pairs.map((p) => p[0]), line };
});

export const GROUPS11: { id: NetGroup; name: string; desc: string }[] = [
	{ id: '141', name: '1 · 4 · 1', desc: '네 칸 띠' },
	{ id: '231', name: '2 · 3 · 1', desc: '세 칸 띠' },
	{ id: '222', name: '2 · 2 · 2', desc: '계단' },
	{ id: '33', name: '3 · 3', desc: '긴 계단' }
];

/** 인쇄용 — 가로로 긴 도안은 90도 돌려 세운다(A4 세로 폭 182mm 안). 뒤집지 않고 돌리기만 한다 */
export function upright(net: Net11): Pick<Net11, 'cells' | 'pips' | 'tabs'> & { rows: number; cols: number } {
	const rows = Math.max(...net.cells.map((c) => c.r)) + 1;
	const cols = Math.max(...net.cells.map((c) => c.c)) + 1;
	if (rows >= cols) return { cells: net.cells, pips: net.pips, tabs: net.tabs, rows, cols };
	const turn: Record<Side, Side> = { n: 'e', e: 's', s: 'w', w: 'n' };
	return {
		cells: net.cells.map((c) => ({ r: c.c, c: rows - 1 - c.r })),
		pips: net.pips,
		tabs: net.tabs.map((t) => ({ cell: t.cell, side: turn[t.side] })),
		rows: cols,
		cols: rows
	};
}

/** 주사위 눈 자리(한 칸을 1로 본 좌표) */
const A = 0.27, B = 0.5, C = 0.73;
export const PIP_SPOTS: Record<number, [number, number][]> = {
	1: [[B, B]],
	2: [[A, A], [C, C]],
	3: [[A, A], [B, B], [C, C]],
	4: [[A, A], [C, A], [A, C], [C, C]],
	5: [[A, A], [C, A], [B, B], [A, C], [C, C]],
	6: [[A, A], [C, A], [A, B], [C, B], [A, C], [C, C]]
};
