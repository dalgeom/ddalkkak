/**
 * 낱말퍼즐 만들기(2026-12-11) — 사용자가 넣은 낱말로 가로세로 판을 짠다. 브라우저 안에서만 돈다.
 * 오늘의 낱말퍼즐(crossword.ts)은 5×5 판을 사전으로 채우지만, 여기는 정해진 낱말을 자유롭게 엇갈려 놓는다.
 * 긴 낱말부터, 이미 놓인 같은 글자에서 수직으로 엇갈리게 놓고, 다른 낱말과 옆으로 붙지 않게 한다.
 * 한글은 낱말끼리 같은 음절이 드물다(과일 15개를 넣으면 엇갈려 놓이는 것이 1개뿐이었다) — 엇갈릴 곳이 없는 낱말은
 * 한 칸 띄워 따로 놓아 넣은 낱말이 모두 판에 들어가게 한다.
 * 순서를 조금씩 흔들어 여러 번 짠 뒤 엇갈림이 가장 많고 판이 가장 작은 것을 고른다. checkLayout은 테스트와 화면 검사가 같이 쓴다.
 */
export type Dir = 'across' | 'down';
export type MadeWord = { num: number; dir: Dir; word: string; cells: number[] };
export type Layout = { rows: number; cols: number; cells: (string | null)[]; numbers: (number | null)[]; words: MadeWord[]; crosses: number };

export const MAX_WORDS = 15;
const WORD_RE = /^[가-힣]{2,8}$/;

function mulberry32(a: number) {
	return () => {
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

type P = { word: string; r: number; c: number; dir: Dir };
const key = (r: number, c: number) => `${r},${c}`;

/** 한 번 짜기 — 좌표 제한 없는 판에 order 순서로 놓는다 */
function build(order: string[]) {
	const grid = new Map<string, { ch: string; dirs: Set<Dir> }>();
	const placed: P[] = [];
	const at = (r: number, c: number) => grid.get(key(r, c));
	const put = (p: P) => {
		[...p.word].forEach((ch, k) => {
			const r = p.dir === 'down' ? p.r + k : p.r;
			const c = p.dir === 'across' ? p.c + k : p.c;
			const g = grid.get(key(r, c)) ?? { ch, dirs: new Set<Dir>() };
			g.dirs.add(p.dir);
			grid.set(key(r, c), g);
		});
		placed.push(p);
	};
	/** 놓을 수 있으면 엇갈림 수, 없으면 -1 */
	const fits = (p: P) => {
		const dr = p.dir === 'down' ? 1 : 0;
		const dc = p.dir === 'across' ? 1 : 0;
		const n = p.word.length;
		if (at(p.r - dr, p.c - dc) || at(p.r + dr * n, p.c + dc * n)) return -1;
		let cross = 0;
		for (let k = 0; k < n; k++) {
			const r = p.r + dr * k;
			const c = p.c + dc * k;
			const g = at(r, c);
			if (g) {
				if (g.ch !== p.word[k] || g.dirs.has(p.dir)) return -1;
				cross++;
			} else if (at(r + dc, c + dr) || at(r - dc, c - dr)) return -1;
		}
		return cross;
	};
	const bounds = () => {
		let r0 = Infinity, r1 = -Infinity, c0 = Infinity, c1 = -Infinity;
		for (const k of grid.keys()) {
			const [r, c] = k.split(',').map(Number);
			r0 = Math.min(r0, r); r1 = Math.max(r1, r); c0 = Math.min(c0, c); c1 = Math.max(c1, c);
		}
		return { r0, r1, c0, c1 };
	};
	/** 엇갈림이 많고, 판이 작고 정사각형에 가까울수록 좋다 */
	const score = (p: P, cross: number, b: ReturnType<typeof bounds>) => {
		const er = p.dir === 'down' ? p.r + p.word.length - 1 : p.r;
		const ec = p.dir === 'across' ? p.c + p.word.length - 1 : p.c;
		const h = Math.max(b.r1, er) - Math.min(b.r0, p.r) + 1;
		const wd = Math.max(b.c1, ec) - Math.min(b.c0, p.c) + 1;
		return cross * 100 - h * wd - Math.abs(h - wd) * 2;
	};
	/** 엇갈려 놓을 수 있으면 놓는다 */
	const tryCross = (w: string) => {
		let best: { p: P; s: number } | null = null;
		const b = bounds();
		for (const [k, g] of grid) {
			const [r, c] = k.split(',').map(Number);
			for (let i = 0; i < w.length; i++) {
				if (w[i] !== g.ch) continue;
				for (const dir of ['across', 'down'] as Dir[]) {
					if (g.dirs.has(dir)) continue;
					const p: P = { word: w, dir, r: dir === 'down' ? r - i : r, c: dir === 'across' ? c - i : c };
					const cross = fits(p);
					if (cross < 1) continue;
					const s = score(p, cross, b);
					if (!best || s > best.s) best = { p, s };
				}
			}
		}
		if (best) put(best.p);
		return !!best;
	};
	/** 엇갈릴 곳이 없으면 다른 낱말과 한 칸 띄워 판이 가장 작아지는 자리에 놓는다(바깥 둘레는 늘 비어 있어 항상 놓인다) */
	const putApart = (w: string) => {
		if (!placed.length) return put({ word: w, r: 0, c: 0, dir: 'across' });
		const b = bounds();
		const n = w.length;
		let best: { p: P; s: number } | null = null;
		for (const dir of ['across', 'down'] as Dir[])
			for (let r = b.r0 - (dir === 'down' ? n + 1 : 2); r <= b.r1 + 2; r++)
				for (let c = b.c0 - (dir === 'across' ? n + 1 : 2); c <= b.c1 + 2; c++) {
					const p: P = { word: w, dir, r, c };
					if (fits(p) !== 0) continue;
					// 한 칸 띄움 — 대각선으로도 닿지 않게 해 따로 놓인 낱말이 다른 낱말에 붙어 보이지 않게 한다
					let near = false;
					for (let k = 0; k < n && !near; k++) {
						const rr = r + (dir === 'down' ? k : 0);
						const cc = c + (dir === 'across' ? k : 0);
						for (let dr = -1; dr <= 1 && !near; dr++) for (let dc = -1; dc <= 1; dc++) if (at(rr + dr, cc + dc)) near = true;
					}
					if (near) continue;
					const s = score(p, 0, b);
					if (!best || s > best.s) best = { p, s };
				}
		put(best!.p);
	};
	let rest = order;
	// 엇갈려 놓을 수 있는 것을 다 놓은 뒤에야 하나를 따로 놓는다 — 따로 놓인 낱말에 다시 엇갈릴 수 있다
	while (rest.length) {
		const left = rest.filter((w) => !tryCross(w));
		if (left.length === rest.length) putApart(left.shift()!);
		rest = left;
	}
	let crosses = 0;
	for (const g of grid.values()) if (g.dirs.size === 2) crosses++;
	return { placed, crosses, b: bounds() };
}

/** 낱말 목록으로 판을 짠다(같은 낱말 · 시드면 늘 같은 판) */
export function makeLayout(input: string[], seed = 1, tries = 40): Layout {
	const uniq = [...new Set(input)];
	let best: ReturnType<typeof build> | null = null;
	let bestKey: number[] = [];
	for (let t = 0; t < tries; t++) {
		const rnd = mulberry32(seed * 1000 + t);
		// 첫 시도는 긴 낱말부터 그대로, 뒤 시도는 길이에 흔들림을 섞는다
		const order = uniq
			.map((w) => ({ w, k: w.length + (t ? rnd() * 3 : 0) }))
			.sort((a, b) => b.k - a.k || (a.w < b.w ? -1 : 1))
			.map((x) => x.w);
		const r = build(order);
		const area = r.placed.length ? (r.b.r1 - r.b.r0 + 1) * (r.b.c1 - r.b.c0 + 1) : 0;
		const k = [r.crosses, -area];
		if (!best || k[0] > bestKey[0] || (k[0] === bestKey[0] && k[1] > bestKey[1])) {
			best = r;
			bestKey = k;
		}
	}
	const { placed, crosses, b } = best!;
	if (!placed.length) return { rows: 0, cols: 0, cells: [], numbers: [], words: [], crosses };
	const rows = b.r1 - b.r0 + 1;
	const cols = b.c1 - b.c0 + 1;
	const cells: (string | null)[] = Array(rows * cols).fill(null);
	const numbers: (number | null)[] = Array(rows * cols).fill(null);
	const words = placed.map((p) => {
		const cs = [...p.word].map((ch, k) => {
			const i = (p.r - b.r0 + (p.dir === 'down' ? k : 0)) * cols + (p.c - b.c0 + (p.dir === 'across' ? k : 0));
			cells[i] = ch;
			return i;
		});
		return { num: 0, dir: p.dir, word: p.word, cells: cs };
	});
	const starts = [...new Set(words.map((w) => w.cells[0]))].sort((a, b) => a - b);
	starts.forEach((i, k) => (numbers[i] = k + 1));
	for (const w of words) w.num = numbers[w.cells[0]]!;
	words.sort((a, b) => (a.dir === b.dir ? a.num - b.num : a.dir === 'across' ? -1 : 1));
	return { rows, cols, cells, numbers, words, crosses };
}

/** 판 하나의 규칙 위반 목록(빈 배열 = 통과) — 판을 다시 읽어 2칸 이상 이어진 글자가 모두 놓인 낱말과 같은지 본다.
 * 엇갈릴 곳 없는 낱말은 따로 놓이므로 판이 이어져 있는지는 보지 않는다 */
export function checkLayout(l: Layout): string[] {
	const why: string[] = [];
	const runs: string[] = [];
	const fill = (i: number) => l.cells[i] !== null;
	for (let r = 0; r < l.rows; r++)
		for (let c = 0; c < l.cols; c++) {
			const i = r * l.cols + c;
			if (!fill(i)) continue;
			if ((c === 0 || !fill(i - 1)) && c + 1 < l.cols && fill(i + 1)) {
				const cs: number[] = [];
				for (let k = c; k < l.cols && fill(r * l.cols + k); k++) cs.push(r * l.cols + k);
				runs.push(`across:${cs.join('.')}`);
			}
			if ((r === 0 || !fill(i - l.cols)) && r + 1 < l.rows && fill(i + l.cols)) {
				const cs: number[] = [];
				for (let k = r; k < l.rows && fill(k * l.cols + c); k++) cs.push(k * l.cols + c);
				runs.push(`down:${cs.join('.')}`);
			}
		}
	const mine = new Set(l.words.map((w) => `${w.dir}:${w.cells.join('.')}`));
	for (const x of runs) if (!mine.has(x)) why.push(`놓지 않은 낱말이 생김 ${x}`);
	for (const w of l.words) {
		if (!runs.includes(`${w.dir}:${w.cells.join('.')}`)) why.push(`${w.word} 자리가 끊기거나 이어짐`);
		if (w.cells.map((i) => l.cells[i]).join('') !== w.word) why.push(`${w.word} 글자 다름`);
	}
	return why;
}

/** 입력 글 → 낱말 · 열쇠 목록. 한 줄에 하나, 「낱말: 열쇠」면 열쇠를 함께 받는다 */
export function parseInput(text: string) {
	const items: { word: string; clue: string }[] = [];
	const bad: string[] = [];
	let over = 0;
	for (const line of text.split('\n')) {
		const s = line.trim();
		if (!s) continue;
		const m = s.indexOf(':');
		const word = (m < 0 ? s : s.slice(0, m)).trim();
		const clue = m < 0 ? '' : s.slice(m + 1).trim();
		if (!WORD_RE.test(word)) bad.push(word || s);
		else if (items.some((x) => x.word === word)) continue;
		else if (items.length >= MAX_WORDS) over++;
		else items.push({ word, clue });
	}
	return { items, bad, over };
}

/** 뜻풀이 속에 답 낱말이 그대로 있으면 ○로 가린다(글자로만 다룬다 — HTML로 넣지 않는다) */
export function hideAnswer(def: string, word: string) {
	return def.split(word).join('○'.repeat(word.length));
}
