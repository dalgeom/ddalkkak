/**
 * 쌓기나무 세기(2026-12-10 사용자 승인) — 생성기 · 그림 · 해설.
 *
 * 새싹 · 쉬움은 입체 그림(위에서 비스듬히)을 보고 센다. 보통부터는 위 · 앞 · 오른쪽에서 본 그림만 보고
 * 개수 · 가장 적게 · 가장 많이 · 차이를 맞힌다. 문제는 시드 문자열에서 바로 만든다(은행 없음).
 *
 * 입체 그림의 약속: 「보이지 않는 뒤쪽에 숨은 나무는 없다」. 그래도 숨은 나무가 생기는 모양은 아예 내지 않는다
 * (hiddenCount) — 화면이 같은 다른 모양은 모두 숨은 나무가 있었다(12/10 전수 확인), 그래서 답이 하나로 정해진다.
 */

export type StackAsk = 'count' | 'min' | 'max' | 'diff';
export type Grid = number[][];

export type StackProblem =
	| { kind: 'iso'; H: Grid; ask: 'count'; ans: number }
	| {
			kind: 'views';
			sz: number;
			mh: number;
			T: boolean[][];
			F: number[];
			S: number[];
			minArr: Grid;
			maxArr: Grid;
			min: number;
			max: number;
			ask: StackAsk;
			ans: number;
	  };

function fnv(s: string) {
	let h = 2166136261 >>> 0;
	for (let i = 0; i < s.length; i++) {
		h ^= s.charCodeAt(i);
		h = Math.imul(h, 16777619) >>> 0;
	}
	return h;
}
function mulberry32(a: number) {
	return function () {
		a |= 0;
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}
type Rng = () => number;
export const rngOf = (s: string): Rng => mulberry32(fnv(s));
const ri = (R: Rng, a: number, b: number) => a + Math.floor(R() * (b - a + 1));

/** 위(T) · 앞(F, 열마다 가장 높은 것) · 오른쪽(S, 줄마다 가장 높은 것) */
export function views(H: Grid) {
	const C = H[0].length;
	const T = H.map((r) => r.map((v) => v > 0));
	const F: number[] = [];
	for (let c = 0; c < C; c++) F.push(Math.max(...H.map((r) => r[c])));
	const S = H.map((r) => Math.max(...r));
	return { T, F, S };
}

const sum = (a: Grid) => a.reduce((x, r) => x + r.reduce((y, v) => y + v, 0), 0);

/** 세 그림이 맞는 쌓기 중 가장 적은 · 가장 많은 개수(가장 적게는 앞 줄 · 옆 줄의 같은 높이를 한 칸에 겹친다) */
export function minMax(T: boolean[][], F: number[], S: number[]) {
	const R = T.length,
		C = T[0].length;
	const maxArr = T.map((row, r) => row.map((t, c) => (t ? Math.min(F[c], S[r]) : 0)));
	const matchR = Array(R).fill(-1),
		matchC = Array(C).fill(-1);
	function tryCol(c: number, seen: boolean[]): boolean {
		for (let r = 0; r < R; r++) {
			if (T[r][c] && F[c] === S[r] && F[c] > 1 && !seen[r]) {
				seen[r] = true;
				if (matchR[r] < 0 || tryCol(matchR[r], seen)) {
					matchR[r] = c;
					matchC[c] = r;
					return true;
				}
			}
		}
		return false;
	}
	for (let c = 0; c < C; c++) tryCol(c, []);
	const minArr: number[][] = T.map((row) => row.map((t) => (t ? 1 : 0)));
	for (let c = 0; c < C; c++) if (matchC[c] >= 0) minArr[matchC[c]][c] = F[c];
	for (let c = 0; c < C; c++)
		if (matchC[c] < 0 && F[c] > 1) {
			let rr = -1;
			for (let r = 0; r < R; r++)
				if (T[r][c] && S[r] >= F[c]) {
					if (rr < 0 || S[r] > F[c]) rr = r;
					if (S[r] > F[c]) break;
				}
			minArr[rr][c] = Math.max(minArr[rr][c], F[c]);
		}
	for (let r = 0; r < R; r++)
		if (matchR[r] < 0 && S[r] > 1) {
			let cc = -1;
			for (let c = 0; c < C; c++)
				if (T[r][c] && F[c] >= S[r]) {
					if (cc < 0 || F[c] > S[r]) cc = c;
					if (F[c] > S[r]) break;
				}
			minArr[r][cc] = Math.max(minArr[r][cc], S[r]);
		}
	return { min: sum(minArr), max: sum(maxArr), minArr, maxArr };
}

/**
 * 입체 그림을 삼각형 칸으로 칠한 결과 — 화면에 보이는 그대로의 서명.
 * 점 (x,y,z)는 X=x−y, Y=x+y−2z로 옮기고, 한 칸은 아래 넷 삼각형(A · B)으로 나뉜다. 나중에 칠한 큐브가 덮는다.
 */
function paint(H: Grid) {
	const R = H.length,
		C = H[0].length;
	const col = new Map<string, string>();
	const own = new Map<string, number>();
	const put = (t: string, k: number, Y: number, c: string, id: number) => {
		const key = `${t}${k},${Y}`;
		col.set(key, c);
		own.set(key, id);
	};
	for (let r = 0; r < R; r++)
		for (let c = 0; c < C; c++) {
			put('A', c - r, c + r, 'f', -1);
			put('B', c - r - 1, c + r, 'f', -1);
		}
	const cubes: [number, number, number][] = [];
	for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) for (let z = 0; z < H[r][c]; z++) cubes.push([c, r, z]);
	cubes.sort((p, q) => p[0] + p[1] + p[2] - (q[0] + q[1] + q[2]) || p[2] - q[2]);
	cubes.forEach(([x, y, z], i) => {
		const c = x - y,
			e = x + y - 2 * z,
			d = e - 2;
		put('A', c - 1, e - 1, 'F', i);
		put('B', c - 1, e, 'F', i);
		put('B', c, e - 1, 'R', i);
		put('A', c, e, 'R', i);
		put('A', c, d, 'T', i);
		put('B', c - 1, d, 'T', i);
	});
	return { col, own, n: cubes.length };
}

/** 입체 그림에서 한 면도 안 보이는 나무 수 */
export function hiddenCount(H: Grid): number {
	const { own, n } = paint(H);
	const seen = new Set(own.values());
	let h = 0;
	for (let i = 0; i < n; i++) if (!seen.has(i)) h++;
	return h;
}

/** 입체 그림의 화면 서명 — 둘이 같으면 화면이 똑같다 */
export function isoSignature(H: Grid): string {
	const { col } = paint(H);
	return [...col.entries()]
		.sort((a, b) => (a[0] < b[0] ? -1 : 1))
		.map((e) => e[0] + e[1])
		.join('|');
}

/**
 * 뒤에 떨어져 선 탑을 바로 앞 대각선 칸으로 옮기고 한 층 높여도 화면이 똑같은가(12/29).
 * 그러면 그림 하나에 답이 둘로 보인다 — 12/30 문제가 11개로도 12개로도 보였다. 있으면 그 다른 모양, 없으면 null.
 */
export function twinTower(H: Grid): Grid | null {
	const s = isoSignature(H);
	for (let r = 0; r + 1 < H.length; r++)
		for (let c = 0; c + 1 < H[0].length; c++) {
			if (!H[r][c] || H[r + 1][c + 1] > H[r][c]) continue;
			for (let k = 0; k < H[r][c]; k++) {
				const X = H.map((x) => [...x]);
				X[r + 1][c + 1] = H[r][c] + 1;
				X[r][c] = k;
				if (isoSignature(X) === s) return X;
			}
		}
	return null;
}

/** 크기까지 넣은 화면 서명 — 한 판 안에서 같은 그림인지 볼 때 쓴다 */
export const isoKey = (H: Grid) => `${H.length}x${H[0].length}:${isoSignature(H)}`;

/**
 * 두 가지로 보이는 그림이거나 같은 판 앞 문제(used)와 똑같은 그림이면 다른 씨앗으로 다시 뽑는다.
 * 원래 난수는 건드리지 않아 나머지 문제는 그대로다.
 */
function redraw(p: StackProblem, seed: string, tier: number, round: number, used = new Set<string>()): StackProblem {
	for (let k = 1; p.kind === 'iso' && (twinTower(p.H) || used.has(isoKey(p.H))); k++) {
		if (k > 50) throw new Error(`stack redraw failed: ${seed}`);
		p = stackRound(rngOf(`${seed}-alt${k}`), tier, round);
	}
	if (p.kind === 'iso') used.add(isoKey(p.H));
	return p;
}

/** 한 문제 — tier 1~5, round 0~4 */
export function stackRound(R: Rng, tier: number, round: number): StackProblem {
	if (tier <= 2) {
		const easy = tier === 1;
		for (let t = 0; t < 20000; t++) {
			const rows = easy ? ri(R, 2, 3) : 3,
				cols = easy ? ri(R, 2, 3) : 3,
				mh = easy ? 2 : 3;
			const H: Grid = [];
			for (let r = 0; r < rows; r++) {
				H.push([]);
				for (let c = 0; c < cols; c++) {
					let cap = mh;
					for (let r2 = 0; r2 <= r; r2++)
						for (let c2 = 0; c2 <= c; c2++) {
							if (r2 === r && c2 === c) continue;
							if (H[r2][c2] > 0) cap = Math.min(cap, H[r2][c2]);
						}
					H[r].push(r + c > 0 && R() < 0.22 ? 0 : ri(R, 1, cap));
				}
			}
			const { F, S } = views(H);
			if (F.some((v) => !v) || S.some((v) => !v)) continue;
			const n = sum(H);
			const [lo, hi] = easy ? [3, 8] : [8, 16];
			if (n < lo || n > hi) continue;
			if (!easy && Math.max(...H.flat()) < 3) continue;
			if (hiddenCount(H)) continue;
			return { kind: 'iso', H, ask: 'count', ans: n };
		}
		throw new Error('stack iso gen failed');
	}
	const sz = tier === 3 ? 3 : tier === 4 ? (round < 3 ? 3 : 4) : 4;
	const mh = tier === 5 ? 4 : 3;
	const ask: StackAsk = tier === 3 ? 'count' : tier === 4 ? 'min' : (['min', 'max', 'min', 'max', 'diff'] as const)[round];
	for (let t = 0; t < 40000; t++) {
		const H: Grid = [];
		for (let r = 0; r < sz; r++) {
			H.push([]);
			for (let c = 0; c < sz; c++) H[r].push(R() < 0.2 ? 0 : tier === 3 && R() < 0.45 ? 1 : ri(R, 1, mh));
		}
		const { T, F, S } = views(H);
		if (F.some((v) => !v) || S.some((v) => !v)) continue;
		const mm = minMax(T, F, S);
		if (tier === 3) {
			if (mm.min !== mm.max || mm.max < 6 || Math.max(...F) < 2) continue;
		} else if (mm.max - mm.min < 2) continue;
		const ans = ask === 'count' ? mm.max : ask === 'min' ? mm.min : ask === 'max' ? mm.max : mm.max - mm.min;
		return { kind: 'views', sz, mh, T, F, S, minArr: mm.minArr, maxArr: mm.maxArr, min: mm.min, max: mm.max, ask, ans };
	}
	throw new Error('stack views gen failed');
}

/** 단계 판 하나의 다섯 문제 */
export function stackStage(tier: number, inTier: number): StackProblem[] {
	const R = rngOf(`stack-${tier}-${inTier}`);
	const used = new Set<string>();
	return [0, 1, 2, 3, 4].map((k) => redraw(stackRound(R, tier, k), `stack-${tier}-${inTier}-${k}`, tier, k, used));
}

/** 두 가지로 보이는 그림을 거르기 시작한 날(12/30) — 그 앞은 이미 공개된 문제라 그대로 둔다 */
export const STACK_TWIN_FIRST_DAY = 20817;

/**
 * 오늘의 10문제 한 칸(STACK_DAY부터) — 날짜 번호가 곧 문제다. 요일마다 단계를 돌린다:
 * 월 쉬움(입체) · 화 보통 · 수 쉬움 · 목 보통 · 금 어려움 · 토 쉬움 · 일 보통
 */
export function stackDaily(day: number): StackProblem {
	// 1970-01-01(day 0)은 목요일 → (day+3)%7: 월0 화1 수2 목3 금4 토5 일6
	const tier = [2, 3, 2, 3, 4, 2, 3][(day + 3) % 7];
	const p = stackRound(rngOf(`stack-daily-${day}`), tier, 0);
	return day >= STACK_TWIN_FIRST_DAY ? redraw(p, `stack-daily-${day}`, tier, 0) : p;
}

export const STACK_Q: Record<StackAsk, string> = {
	count: '쌓기나무는 모두 몇 개일까요?',
	min: '쌓기나무를 가장 적게 쓰면 몇 개일까요?',
	max: '쌓기나무를 가장 많이 쓰면 몇 개일까요?',
	diff: '가장 많이 쓸 때와 가장 적게 쓸 때의 차이는 몇 개일까요?'
};

/** 입체 그림 SVG */
export function isoSvg(H: Grid, s = 30): string {
	const R = H.length,
		C = H[0].length,
		a = s * 0.866,
		b = s * 0.5;
	const mh = Math.max(1, ...H.flat());
	const P = (x: number, y: number, z: number) => [(x - y) * a, (x + y) * b - z * s];
	const minX = -R * a - 26,
		maxX = C * a + 26,
		minY = -mh * s - 6,
		maxY = (C + R) * b + 24;
	const w = Math.ceil(maxX - minX),
		h = Math.ceil(maxY - minY);
	const pt = (p: number[]) => `${(p[0] - minX).toFixed(1)},${(p[1] - minY).toFixed(1)}`;
	const poly = (ps: number[][], fill: string, stroke: string, sw: number) =>
		`<polygon points="${ps.map(pt).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
	let out = '';
	for (let r = 0; r < R; r++)
		for (let c = 0; c < C; c++)
			out += poly([P(c, r, 0), P(c + 1, r, 0), P(c + 1, r + 1, 0), P(c, r + 1, 0)], '#eef2f7', '#cbd5e1', 1);
	const cubes: [number, number, number][] = [];
	for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) for (let z = 0; z < H[r][c]; z++) cubes.push([c, r, z]);
	cubes.sort((p, q) => p[0] + p[1] + p[2] - (q[0] + q[1] + q[2]) || p[2] - q[2]);
	for (const [x, y, z] of cubes) {
		out += poly([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#e0b277', '#7a4f24', 1.3);
		out += poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], '#c8925a', '#7a4f24', 1.3);
		out += poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#f6d7a7', '#7a4f24', 1.3);
	}
	const lab = (x: number, y: number, dx: number, dy: number, t: string) => {
		const p = P(x, y, 0);
		return `<text x="${(p[0] - minX + dx).toFixed(1)}" y="${(p[1] - minY + dy).toFixed(1)}" font-size="13" font-weight="700" fill="#64748b" text-anchor="middle">${t}</text>`;
	};
	out += lab(C / 2, R, -14, 20, '앞') + lab(C, R / 2, 14, 20, '옆');
	return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:100%;height:auto" role="img" aria-label="쌓기나무 입체 그림">${out}</svg>`;
}

function cellGrid(rows: number, cols: number, fill: (r: number, c: number) => boolean, opt: { u?: number; nums?: Grid | null; color?: string } = {}) {
	const u = opt.u ?? 22,
		nums = opt.nums ?? null,
		color = opt.color ?? '#93c5fd';
	const w = cols * u + 2,
		h = rows * u + 2;
	let out = '';
	for (let r = 0; r < rows; r++)
		for (let c = 0; c < cols; c++) {
			out += `<rect x="${1 + c * u}" y="${1 + r * u}" width="${u}" height="${u}" fill="${fill(r, c) ? color : '#fff'}" stroke="#94a3b8"/>`;
			if (nums && nums[r][c])
				out += `<text x="${1 + c * u + u / 2}" y="${1 + r * u + u / 2 + 5}" font-size="${u * 0.55}" font-weight="800" fill="#1e3a8a" text-anchor="middle">${nums[r][c]}</text>`;
		}
	return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${out}</svg>`;
}

const fig = (svg: string, cap: string) => `<figure>${svg}<figcaption>${cap}</figcaption></figure>`;

/** 위 · 앞 · 오른쪽에서 본 그림 */
export function threeViews(q: Extract<StackProblem, { kind: 'views' }>): string {
	const { sz, mh, T, F, S } = q;
	const u = sz === 3 ? 24 : 20;
	return (
		fig(cellGrid(sz, sz, (r, c) => T[r][c], { u }), '위에서 본 모양<br>(아래쪽이 앞)') +
		fig(cellGrid(mh, sz, (r, c) => F[c] >= mh - r, { u, color: '#fdba74' }), '앞에서 본 모양') +
		fig(cellGrid(mh, sz, (r, j) => S[sz - 1 - j] >= mh - r, { u, color: '#86efac' }), '오른쪽에서 본 모양<br>(왼쪽이 앞)')
	);
}

const topNums = (arr: Grid, cap: string) => fig(cellGrid(arr.length, arr[0].length, (r, c) => arr[r][c] > 0, { u: 28, nums: arr, color: '#dbeafe' }), cap);

/** 해설 HTML(그림 포함) */
export function stackExplain(q: StackProblem): string {
	if (q.kind === 'iso') {
		const mh = Math.max(...q.H.flat());
		const layers: number[] = [];
		for (let z = 1; z <= mh; z++) layers.push(q.H.flat().filter((v) => v >= z).length);
		return (
			`<p>층마다 세면 ${layers.map((n, i) => `${i + 1}층 ${n}개`).join(' + ')} = <b>${q.ans}개</b>예요. 위에서 본 칸마다 몇 층인지 적으면 이래요.</p>` +
			`<div class="fig">${topNums(q.H, '칸마다 쌓인 수 (아래쪽이 앞)')}</div>`
		);
	}
	const mx = topNums(q.maxArr, q.ask === 'diff' ? '가장 많이' : q.ask === 'count' ? '칸마다 쌓인 수' : '가장 많이 쌓은 모양');
	const mn = topNums(q.minArr, q.ask === 'diff' ? '가장 적게 (예)' : '가장 적게 쌓은 예');
	if (q.ask === 'count')
		return `<p>칸마다 앞에서 본 높이와 옆에서 본 높이 중 <b>낮은 쪽</b>까지만 쌓을 수 있어요. 이 판은 그만큼 다 쌓아야 세 그림이 맞아서 답이 하나로 정해져요 — <b>${q.ans}개</b>.</p><div class="fig">${mx}</div>`;
	if (q.ask === 'min')
		return `<p>높이가 같은 앞 줄과 옆 줄은 <b>한 칸에 겹쳐</b> 세우고, 나머지 칸은 1개씩만 두면 가장 적어요 — <b>${q.min}개</b>.</p><div class="fig">${mn}</div>`;
	if (q.ask === 'max')
		return `<p>칸마다 앞 · 옆 그림 중 <b>낮은 쪽 높이</b>까지 꽉 채우면 가장 많아요 — <b>${q.max}개</b>.</p><div class="fig">${mx}</div>`;
	return `<p>가장 많을 때 ${q.max}개 − 가장 적을 때 ${q.min}개 = <b>${q.ans}개</b>.</p><div class="fig">${mx}${mn}</div>`;
}

/**
 * 흔한 오답의 까닭(12/31) — 오늘의 10문제 5번 칸. 까닭이 정해지는 오답만 말하고 정답 수는 말하지 않는다.
 * 가장 적게 · 가장 많이 사이의 수는 모두 세 그림에 맞는다(minArr에서 maxArr까지 하나씩 얹으면 된다).
 */
export function wrongStackNote(p: StackProblem, value: number): string | null {
	if (!Number.isInteger(value) || value === p.ans) return null;
	if (p.kind === 'iso') {
		const cells = p.H.flat();
		if (value === cells.filter((v) => v > 0).length) return '바닥에 닿은 칸만 센 수예요 — 위에 쌓인 나무도 더해 보세요';
		if (Math.abs(value - p.ans) > 3) return null;
		if (value < p.ans) return '덜 세었어요 — 높은 기둥은 맨 아래층까지 모두 세어 보세요';
		return cells.includes(0) ? '더 세었어요 — 비어 있는 칸을 채워 센 곳은 없나요?' : null;
	}
	const { min, max, ask } = p;
	if (ask === 'diff')
		return value === max
			? '가장 많이 쌓았을 때의 수예요 — 거기서 가장 적게 쌓았을 때의 수를 빼 보세요'
			: value === min
				? '가장 적게 쌓았을 때의 수예요 — 가장 많이 쌓았을 때의 수에서 빼 보세요'
				: null;
	if (ask === 'min' && value > min && value <= max) return '세 그림에 맞는 수예요 — 그런데 더 적게도 쌓을 수 있어요';
	if (ask === 'max' && value < max && value >= min) return '세 그림에 맞는 수예요 — 그런데 더 많이도 쌓을 수 있어요';
	return null;
}
