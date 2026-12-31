import { describe, expect, it } from 'vitest';
import { hiddenCount, isoKey, isoSignature, minMax, STACK_TWIN_FIRST_DAY, stackDaily, stackRound, stackStage, rngOf, twinTower, views, wrongStackNote, type Grid } from './stack';
import { STACK_STAGES } from './stackStages';

/** 작은 판 전수 — 같은 세 그림을 내는 모든 쌓기 중 가장 적은 · 많은 개수 */
function brute(T: boolean[][], F: number[], S: number[]) {
	const cells: [number, number][] = [];
	T.forEach((row, r) => row.forEach((t, c) => t && cells.push([r, c])));
	const R = T.length,
		C = T[0].length;
	let lo = Infinity,
		hi = -Infinity;
	const H: Grid = T.map((row) => row.map(() => 0));
	const go = (k: number) => {
		if (k === cells.length) {
			const v = views(H);
			if (v.F.every((x, i) => x === F[i]) && v.S.every((x, i) => x === S[i])) {
				const n = H.flat().reduce((a, b) => a + b, 0);
				lo = Math.min(lo, n);
				hi = Math.max(hi, n);
			}
			return;
		}
		const [r, c] = cells[k];
		for (let h = 1; h <= Math.min(F[c], S[r]); h++) {
			H[r][c] = h;
			go(k + 1);
		}
		H[r][c] = 0;
	};
	go(0);
	void R;
	void C;
	return { lo, hi };
}

describe('쌓기나무', () => {
	it('양성 대조 — 앞이 높으면 뒤 칸의 나무가 숨는다', () => {
		expect(hiddenCount([[1, 1], [1, 3]])).toBeGreaterThan(0);
		// 화면이 같은 다른 모양이 실제로 있다(서명 도구가 살아 있다)
		expect(isoSignature([[1, 1], [1, 3]])).toBe(isoSignature([[0, 1], [1, 3]]));
	});

	it('입체 그림 판에는 숨은 나무가 없다', () => {
		for (const s of STACK_STAGES.filter((s) => s.tier <= 2))
			for (const q of stackStage(s.tier, s.inTier)) if (q.kind === 'iso') expect(hiddenCount(q.H), s.key).toBe(0);
	});

	it('입체 그림 판 — 화면이 같은 다른 숨은 나무 없는 모양이 없다(3×3 이하 · 3층 이하 전수)', () => {
		const table = new Map<string, number>();
		for (const [rows, cols] of [[2, 2], [2, 3], [3, 2], [3, 3]]) {
			const N = rows * cols;
			for (let v = 0; v < 4 ** N; v++) {
				let x = v;
				const H: Grid = Array.from({ length: rows }, () => Array(cols).fill(0));
				for (let i = 0; i < N; i++) {
					H[(i / cols) | 0][i % cols] = x % 4;
					x = (x / 4) | 0;
				}
				if (hiddenCount(H)) continue;
				const k = `${rows}x${cols}:${isoSignature(H)}`;
				table.set(k, (table.get(k) ?? 0) + 1);
			}
		}
		for (const s of STACK_STAGES.filter((s) => s.tier <= 2))
			for (const q of stackStage(s.tier, s.inTier))
				if (q.kind === 'iso') expect(table.get(`${q.H.length}x${q.H[0].length}:${isoSignature(q.H)}`), s.key).toBe(1);
	}, 120000);

	it('세 방향 판 — 가장 적게 · 많이가 전수 검산과 같다', () => {
		for (const s of STACK_STAGES.filter((s) => s.tier >= 3))
			for (const q of stackStage(s.tier, s.inTier)) {
				if (q.kind !== 'views') continue;
				// 최소 · 최대 배치가 실제로 같은 세 그림을 내고 개수가 맞다
				for (const [arr, n] of [[q.minArr, q.min], [q.maxArr, q.max]] as const) {
					const v = views(arr);
					expect([v.F, v.S, arr.flat().reduce((a, b) => a + b, 0)], s.key).toEqual([q.F, q.S, n]);
				}
				if (q.sz > 3) continue; // 4×4 전수는 경우가 너무 많다
				const b = brute(q.T, q.F, q.S);
				expect([q.min, q.max], s.key).toEqual([b.lo, b.hi]);
				expect(minMax(q.T, q.F, q.S).min).toBe(b.lo);
			}
	}, 120000);

	it('양성 대조 — 12/30에 나갈 뻔한 그림은 11개로도 12개로도 보인다', () => {
		const H: Grid = [[3, 0, 0], [0, 0, 3], [3, 1, 1]];
		const X = twinTower(H);
		expect(X).toEqual([[0, 0, 0], [0, 4, 3], [3, 1, 1]]);
		expect(isoSignature(X!)).toBe(isoSignature(H));
	});

	it('두 가지로 보이는 그림이 없다 — 단계 판 · 12/30부터 1년', () => {
		for (const s of STACK_STAGES.filter((s) => s.tier <= 2))
			for (const q of stackStage(s.tier, s.inTier)) if (q.kind === 'iso') expect(twinTower(q.H), s.key).toBeNull();
		for (let d = STACK_TWIN_FIRST_DAY; d < STACK_TWIN_FIRST_DAY + 365; d++) {
			const q = stackDaily(d);
			if (q.kind === 'iso') expect(twinTower(q.H), String(d)).toBeNull();
		}
	});

	it('다시 뽑아도 나머지는 그대로다 — 걸린 문제만 바뀐다', () => {
		let twin = 0,
			same = 0;
		for (const s of STACK_STAGES) {
			const R = rngOf(`stack-${s.tier}-${s.inTier}`);
			const now = stackStage(s.tier, s.inTier);
			const seen = new Set<string>();
			for (let k = 0; k < 5; k++) {
				const was = stackRound(R, s.tier, k);
				if (was.kind === 'iso' && twinTower(was.H)) twin++;
				else if (was.kind === 'iso' && seen.has(isoKey(was.H))) same++;
				else expect(now[k], `${s.key}-${k}`).toEqual(was);
				if (was.kind === 'iso') seen.add(isoKey(was.H));
			}
			// 한 판 안 어느 두 문제도 같은 그림이 아니다
			const keys = now.flatMap((q) => (q.kind === 'iso' ? [isoKey(q.H)] : []));
			expect(new Set(keys).size, s.key).toBe(keys.length);
		}
		expect([twin, same]).toEqual([8, 6]);
	});

	it('오늘의 10문제 칸 — 날마다 만들어진다', () => {
		for (let d = 20802; d < 20802 + 60; d++) expect(stackDaily(d).ans).toBeGreaterThan(0);
	});
});

describe('흔한 오답의 까닭(12/31)', () => {
	const days = Array.from({ length: 60 }, (_, i) => stackDaily(20819 + i));

	it('앞으로 60일 — 정답에는 말하지 않고, 까닭에 숫자가 없다', () => {
		for (const p of days) {
			expect(wrongStackNote(p, p.ans)).toBeNull();
			for (let v = 0; v <= 40; v++) expect(wrongStackNote(p, v) ?? '').not.toMatch(/\d/);
		}
	});

	it('입체 — 바닥 칸만 센 답 · 빈칸을 채워 센 답 · 덜 센 답을 가린다', () => {
		const iso = days.flatMap((p) => (p.kind === 'iso' ? [p] : []));
		expect(iso.length).toBeGreaterThan(10);
		for (const p of iso) {
			const floor = p.H.flat().filter((v) => v > 0).length;
			if (floor !== p.ans) expect(wrongStackNote(p, floor)).toMatch(/바닥/);
			if (p.H.flat().includes(0)) expect(wrongStackNote(p, p.ans + 1)).toMatch(/비어 있는/);
			if (p.ans - 1 !== floor) expect(wrongStackNote(p, p.ans - 1)).toMatch(/덜 세었어요/);
			expect(wrongStackNote(p, p.ans + 9)).toBeNull();
		}
	});

	it('세 그림 — 가장 적게와 가장 많이를 바꿔 낸 답 · 차이 대신 한쪽을 낸 답을 가린다', () => {
		const vw = days.flatMap((p) => (p.kind === 'views' ? [p] : []));
		const seen = new Set<string>();
		for (const p of vw) {
			if (p.ask === 'min' && p.max > p.min) (seen.add('min'), expect(wrongStackNote(p, p.max)).toMatch(/더 적게도/));
			if (p.ask === 'max' && p.max > p.min) (seen.add('max'), expect(wrongStackNote(p, p.min)).toMatch(/더 많이도/));
			if (p.ask === 'diff' && p.max !== p.ans) (seen.add('diff'), expect(wrongStackNote(p, p.max)).toMatch(/가장 많이 쌓았을 때/));
			if (p.ask !== 'diff') expect(wrongStackNote(p, p.max + 5)).toBeNull();
		}
		expect(seen.size).toBeGreaterThan(0);
	});
});
