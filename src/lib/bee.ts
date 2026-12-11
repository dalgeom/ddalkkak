import { rngOf } from './stack';

/**
 * 꿀벌 배달(2026-12-11) — 꿀벌 붕붕은 벌집에서 나와 곧게만 날다가 잎(/ \)을 만나면 꺾인다. 빈칸에 잎을 놓아
 * 꽃을 모두 들른 뒤 아기곰 곰곰에게 닿게 한다. 판은 씨앗 `bee-단계-번째`에서 만들어 늘 같다.
 * 생성기는 「잎 최소 수」를 풀이기로 구해 잎 한도를 정하고, 한도 안의 풀이 수가 많은 판은 버린다(견본 v2 그대로).
 */
type Rng = () => number;
export type Mirror = '/' | '\\';
export type BeeCell =
	| { t: '.' }
	| { t: 'R' }
	| { t: 'B' }
	| { t: 'F'; o: number }
	| { t: 'L'; m: Mirror };
export type BeePuzzle = {
	n: number;
	g: BeeCell[][];
	hive: { r: number; c: number; d: number };
	nf: number;
	ordered: boolean;
	fixed: number;
	min: number;
	limit: number;
	sol: { k: number; m: Mirror }[];
};
export type BeeResult = 'ok' | 'out' | 'rock' | 'early' | 'order' | 'loop';
export type BeeStep = { r: number; c: number; flower?: number };

const DIRS = [
	[-1, 0],
	[0, 1],
	[1, 0],
	[0, -1]
];
export const MIR: Record<Mirror, number[]> = { '/': [1, 0, 3, 2], '\\': [3, 2, 1, 0] };
type Cfg = { n: number; f: [number, number]; rk: [number, number]; K: [number, number]; extra: number; maxSol: number; minK: number; fixed: [number, number]; cross?: boolean; ordered?: boolean };
const BEE_CFG: Cfg[] = [
	{ n: 5, f: [1, 1], rk: [0, 1], K: [1, 2], extra: 1, maxSol: 999, minK: 1, fixed: [0, 0] },
	{ n: 6, f: [2, 2], rk: [2, 2], K: [2, 3], extra: 1, maxSol: 4, minK: 2, fixed: [0, 0] },
	{ n: 6, f: [2, 3], rk: [2, 2], K: [3, 4], extra: 0, maxSol: 2, minK: 2, fixed: [1, 2] },
	{ n: 7, f: [3, 3], rk: [3, 3], K: [3, 4], extra: 0, maxSol: 2, minK: 3, fixed: [0, 0], cross: true },
	{ n: 8, f: [4, 4], rk: [3, 4], K: [4, 5], extra: 0, maxSol: 2, minK: 4, fixed: [0, 0], ordered: true }
];
/** 단계 설명(새싹~고수) */
export const BEE_TIER_DESC = ['5×5 숲, 꽃 1송이', '6×6 숲, 꽃 2송이', '잎이 딱 맞아요 · 진한 잎은 못 움직여요', '7×7 숲 · 길이 한 번 엇갈려요', '8×8 숲 · 꽃을 번호 순서대로'];
export const BEE_FAIL: Record<Exclude<BeeResult, 'ok'>, string> = {
	out: '붕붕이가 숲 밖으로 날아가 버렸어요.',
	rock: '쿵! 붕붕이가 바위에 부딪혔어요.',
	early: '꽃이 아직 남았는데 곰곰이 집에 먼저 왔어요.',
	order: '꽃 순서가 틀렸어요. 1번 꽃부터 차례로 들러야 해요.',
	loop: '붕붕이가 같은 길을 맴돌아요.'
};

const ri = (R: Rng, a: number, b: number) => a + Math.floor(R() * (b - a + 1));
function shuffle<T>(R: Rng, a: T[]): T[] {
	a = a.slice();
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(R() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

/** 놓인 잎으로 붕붕이를 날려 본다 — 지나간 칸과 결과 */
export function beeTrace(P: BeePuzzle, leaves: Map<number, Mirror>): { res: BeeResult; path: BeeStep[]; got: number[] } {
	let { r, c, d } = P.hive;
	const path: BeeStep[] = [{ r, c }];
	const got: number[] = [];
	for (let step = 0; step < 500; step++) {
		r += DIRS[d][0];
		c += DIRS[d][1];
		if (r < 0 || c < 0 || r >= P.n || c >= P.n) {
			path.push({ r, c });
			return { res: 'out', path, got };
		}
		const pt: BeeStep = { r, c };
		path.push(pt);
		const cell = P.g[r][c];
		if (cell.t === 'R') return { res: 'rock', path, got };
		if (cell.t === 'B') return { res: got.length === P.nf ? 'ok' : 'early', path, got };
		if (cell.t === 'F' && !got.includes(cell.o)) {
			if (P.ordered && cell.o !== got.length) return { res: 'order', path, got };
			got.push(cell.o);
			pt.flower = cell.o;
		}
		const m = cell.t === 'L' ? cell.m : leaves.get(r * P.n + c);
		if (m) d = MIR[m][d];
	}
	return { res: 'loop', path, got };
}

type Draft = Omit<BeePuzzle, 'min' | 'limit' | 'sol'>;
function beeSolve(P: Draft, limit: number, cap: number) {
	const n = P.n;
	const dec = new Int8Array(n * n).fill(-1);
	let count = 0,
		nodes = 0,
		stop = false,
		aborted = false;
	let sol: { k: number; m: Mirror }[] | null = null;
	function go(r: number, c: number, d: number, used: number, mask: number, gotN: number): void {
		for (;;) {
			if (stop) return;
			if (++nodes > 400000) {
				stop = true;
				aborted = true;
				return;
			}
			r += DIRS[d][0];
			c += DIRS[d][1];
			if (r < 0 || c < 0 || r >= n || c >= n) return;
			const cell = P.g[r][c];
			if (cell.t === 'R') return;
			if (cell.t === 'B') {
				if (gotN === P.nf) {
					count++;
					if (!sol) {
						sol = [];
						for (let k = 0; k < n * n; k++) if (dec[k] > 0) sol.push({ k, m: dec[k] === 1 ? '/' : '\\' });
					}
					if (count > cap) stop = true;
				}
				return;
			}
			if (cell.t === 'F') {
				const bit = 1 << cell.o;
				if (!(mask & bit)) {
					if (P.ordered && cell.o !== gotN) return;
					mask |= bit;
					gotN++;
				}
				continue;
			}
			if (cell.t === 'L') {
				d = MIR[cell.m][d];
				continue;
			}
			const k = r * n + c,
				v = dec[k];
			if (v === -1) {
				dec[k] = 0;
				go(r, c, d, used, mask, gotN);
				if (used < limit) {
					dec[k] = 1;
					go(r, c, MIR['/'][d], used + 1, mask, gotN);
					dec[k] = 2;
					go(r, c, MIR['\\'][d], used + 1, mask, gotN);
				}
				dec[k] = -1;
				return;
			}
			if (v === 1) d = MIR['/'][d];
			else if (v === 2) d = MIR['\\'][d];
		}
	}
	go(P.hive.r, P.hive.c, P.hive.d, 0, 0, 0);
	return { count, sol: sol as { k: number; m: Mirror }[] | null, aborted };
}

type Role = { t: 's'; ax: number; cross?: boolean } | { t: 't'; m: Mirror } | { t: 'B' };
function beeTry(R: Rng, cfg: Cfg): BeePuzzle | null {
	const n = cfg.n,
		K = ri(R, cfg.K[0], cfg.K[1]);
	const side = ri(R, 0, 3),
		idx = ri(R, 0, n - 1);
	let r: number, c: number, d: number;
	if (side === 0) [r, c, d] = [-1, idx, 2];
	else if (side === 1) [r, c, d] = [idx, n, 3];
	else if (side === 2) [r, c, d] = [n, idx, 0];
	else [r, c, d] = [idx, -1, 1];
	const hive = { r, c, d };
	const role = new Map<number, Role>();
	const order: number[] = [];
	const turns: { k: number; m: Mirror }[] = [];
	let crossings = 0;
	let bear = -1;
	for (let seg = 0; seg <= K; seg++) {
		const len = ri(R, 1, n - 2);
		for (let i = 0; i < len; i++) {
			r += DIRS[d][0];
			c += DIRS[d][1];
			if (r < 0 || c < 0 || r >= n || c >= n) return null;
			const k = r * n + c,
				ex = role.get(k),
				last = i === len - 1;
			if (last) {
				if (ex) return null;
				if (seg < K) {
					const nd = R() < 0.5 ? (d + 1) % 4 : (d + 3) % 4;
					const m: Mirror = MIR['/'][d] === nd ? '/' : '\\';
					role.set(k, { t: 't', m });
					turns.push({ k, m });
					d = nd;
				} else {
					role.set(k, { t: 'B' });
					bear = k;
				}
			} else if (ex) {
				if (ex.t !== 's' || ex.ax === d % 2) return null;
				ex.cross = true;
				crossings++;
			} else {
				role.set(k, { t: 's', ax: d % 2 });
				order.push(k);
			}
		}
	}
	if (cfg.cross && !crossings) return null;
	const nf = ri(R, cfg.f[0], cfg.f[1]);
	const cand = order.filter((k) => !(role.get(k) as { cross?: boolean }).cross);
	if (cand.length < nf) return null;
	const fl = shuffle(R, cand)
		.slice(0, nf)
		.sort((a, b) => order.indexOf(a) - order.indexOf(b));
	const g: BeeCell[][] = Array.from({ length: n }, () => Array.from({ length: n }, () => ({ t: '.' }) as BeeCell));
	const put = (k: number, cell: BeeCell) => (g[Math.floor(k / n)][k % n] = cell);
	fl.forEach((k, o) => put(k, { t: 'F', o }));
	put(bear, { t: 'B' });
	const free: number[] = [];
	for (let k = 0; k < n * n; k++) if (!role.has(k)) free.push(k);
	const nr = ri(R, cfg.rk[0], cfg.rk[1]);
	shuffle(R, free)
		.slice(0, nr)
		.forEach((k) => put(k, { t: 'R' }));
	const nfix = ri(R, cfg.fixed[0], cfg.fixed[1]);
	if (nfix >= turns.length) return null;
	shuffle(R, turns)
		.slice(0, nfix)
		.forEach((tn) => put(tn.k, { t: 'L', m: tn.m }));
	const P: Draft = { n, g, hive, nf, ordered: !!cfg.ordered, fixed: nfix };
	const kk = K - nfix;
	if (kk < cfg.minK) return null;
	if (beeSolve(P, cfg.minK - 1, 0).count > 0) return null;
	let min = -1;
	for (let L = cfg.minK; L <= kk; L++) {
		const s = beeSolve(P, L, 0);
		if (s.aborted) return null;
		if (s.count > 0) {
			min = L;
			break;
		}
	}
	if (min < 0) return null;
	const limit = min + cfg.extra;
	const all = beeSolve(P, limit, cfg.maxSol);
	if (all.aborted || all.count > cfg.maxSol) return null;
	return { ...P, min, limit, sol: beeSolve(P, min, 0).sol! };
}

export function beeGen(R: Rng, tier: number): BeePuzzle {
	const cfg = BEE_CFG[tier - 1];
	for (let t = 0; t < 3000; t++) {
		const P = beeTry(R, cfg);
		if (P) return P;
	}
	throw new Error('bee gen failed');
}

/** 한 판 다섯 숲 — tier 1~5 */
export function beeStage(tier: number, inTier: number): BeePuzzle[] {
	const R = rngOf(`bee-${tier}-${inTier}`);
	return [0, 1, 2, 3, 4].map(() => beeGen(R, tier));
}
