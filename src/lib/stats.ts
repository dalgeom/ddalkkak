/**
 * 문제별 정답률 집계 — Cloudflare KV에 "숫자만" 쌓는다.
 *
 * 왜: 지금은 모두가 서로를 모른다. 8점을 맞아도 그게 잘한 건지 알 수 없고,
 * 어떤 문제에서 다들 막히는지도 알 수 없다. "이 문제, 정답률 31%"가 붙는 순간
 * 어려운 문제를 맞힌 것이 자랑이 되고, 나에게는 감이 아닌 실측이 생긴다.
 *
 * 개인을 식별하는 것은 저장하지 않는다. 키는 문제 id, 값은 시도/정답 수뿐이다.
 */

/** 한 문제의 누적 집계 */
export type Tally = { n: number; ok: number };

/** 정답률을 화면에 보여줄 최소 표본. 3명 중 1명은 통계가 아니라 한산해 보일 뿐이다. */
export const MIN_SAMPLE = 30;

/** KV 키 — 문제 id 하나당 한 칸. 날짜를 섞지 않아 표본이 빨리 모인다. */
export function tallyKey(problemId: string): string {
	return `p:${problemId}`;
}

export function parseTally(raw: string | null): Tally {
	if (!raw) return { n: 0, ok: 0 };
	try {
		const v = JSON.parse(raw);
		const n = Number(v?.n);
		const ok = Number(v?.ok);
		if (!Number.isFinite(n) || !Number.isFinite(ok) || n < 0 || ok < 0 || ok > n) {
			return { n: 0, ok: 0 };
		}
		return { n, ok };
	} catch {
		return { n: 0, ok: 0 };
	}
}

/** 보기 번호별 첫 오답 수(c:<id>). 깨진 값은 빈 칸으로 — 숫자 아닌 것은 0 */
export function parsePicks(raw: string | null): number[] {
	try {
		const v = JSON.parse(raw ?? '[]');
		return Array.isArray(v) ? v.slice(0, 10).map((x) => (Number.isFinite(Number(x)) && Number(x) > 0 ? Number(x) : 0)) : [];
	} catch {
		return [];
	}
}

export function applyResult(t: Tally, correct: boolean): Tally {
	return { n: t.n + 1, ok: t.ok + (correct ? 1 : 0) };
}

/** 표본이 모자라면 null — 숨긴다 */
export function accuracyOf(t: Tally, minSample = MIN_SAMPLE): number | null {
	if (t.n < minSample) return null;
	return Math.round((t.ok / t.n) * 100);
}

/** 묶음(분야) 하나의 합 — 문제 수 · 풀이 횟수 · 맞힌 수 */
export type GroupTally = { problems: number; n: number; ok: number };
export type Snapshot = { total: Tally; groups: Record<string, GroupTally> };

/**
 * 문제별 집계를 묶음별 합으로 모은다. classify가 null을 주는 id(은행에 없는 것 · 배포 확인용)는 뺀다.
 * total은 묶음에 들어간 것만 합한 값이라 늘 groups 합과 같다.
 */
export function aggregateSnapshot(rows: { id: string; tally: Tally }[], classify: (id: string) => string | null): Snapshot {
	const groups: Record<string, GroupTally> = {};
	const total: Tally = { n: 0, ok: 0 };
	for (const { id, tally } of rows) {
		const g = classify(id);
		if (!g || tally.n <= 0) continue;
		const cur = (groups[g] ??= { problems: 0, n: 0, ok: 0 });
		cur.problems++;
		cur.n += tally.n;
		cur.ok += tally.ok;
		total.n += tally.n;
		total.ok += tally.ok;
	}
	return { total, groups };
}

/** 이름이 prefix로 시작하는 묶음들의 합 — 발견형 전체 · 상식 전체 평균에 쓴다 */
export function sumGroups(groups: Record<string, GroupTally>, prefix: string): Tally {
	const t: Tally = { n: 0, ok: 0 };
	for (const [k, g] of Object.entries(groups)) {
		if (!k.startsWith(prefix)) continue;
		t.n += g.n;
		t.ok += g.ok;
	}
	return t;
}

/**
 * 한 분야(part)를 같은 묶음의 나머지(whole − part)와 견준다.
 * 차이가 표준오차 두 배 이상일 때만 'high' · 'low', 오차 안이거나 어느 쪽이든 표본이 모자라면 null.
 */
export function compareToGroup(part: Tally, whole: Tally, minSample = MIN_SAMPLE): 'high' | 'low' | null {
	const rest = { n: whole.n - part.n, ok: whole.ok - part.ok };
	if (part.n < minSample || rest.n < minSample) return null;
	const p1 = part.ok / part.n;
	const p2 = rest.ok / rest.n;
	const se = Math.sqrt((p1 * (1 - p1)) / part.n + (p2 * (1 - p2)) / rest.n);
	const diff = p1 - p2;
	if (se === 0 || Math.abs(diff) < 2 * se) return null;
	return diff > 0 ? 'high' : 'low';
}

/** 정답률을 사람 말로. 낮을수록 자랑거리라 그 결을 살린다. */
export function accuracyLabel(pct: number): string {
	if (pct <= 20) return `이 문제, 정답률 ${pct}% — 다섯 명 중 한 명도 못 맞힙니다`;
	if (pct <= 40) return `이 문제, 정답률 ${pct}%`;
	if (pct <= 70) return `이 문제, 정답률 ${pct}%`;
	return `이 문제, 정답률 ${pct}% — 대부분 맞히는 문제예요`;
}
