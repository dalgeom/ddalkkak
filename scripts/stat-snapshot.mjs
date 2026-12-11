/**
 * KV(ddalkkak-stats)에 쌓인 문제별 정답률을 분야별 합으로 묶어 src/lib/data/statSnapshot.ts로 쓴다.
 * 분야 쪽의 「딸깍 사람들의 풀이 기록」 단락이 이 파일을 읽는다. 문제 하나의 숫자는 내보내지 않는다.
 *
 *   npx vite-node scripts/stat-snapshot.mjs -- --ns <namespace id>
 *
 * namespace id는 인자로만 받는다(wrangler.toml · Cloudflare 대시보드에 있다). 이 파일에 적지 않는다.
 * KV는 읽기만 한다 — key list 와 bulk get(100개씩).
 *
 * 묶음 판정:
 *   발견형  PROBLEMS에 있는 id → d:<fieldOfChip(chip)>
 *   상식    TRIVIA에 있는 id → t:<category>
 *   성냥 · 전개도  은행 id가 없어 홈(src/routes/+page.svelte)이 `${kind}-${index}`로 보낸다
 *                → /^match-\d+$/ 는 match, /^cube-\d+$/ 는 cube (생성기를 다시 돌리지 않고 접두어로 본다)
 *   그 밖(배포 확인용 __deploy-probe__, 단어 섞기 · 수식 등)은 뺀다.
 */
import { execSync } from 'node:child_process';
import { writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PROBLEMS, fieldOfChip } from '../src/lib/problems';
import { TRIVIA } from '../src/lib/trivia';
import { aggregateSnapshot, parseTally } from '../src/lib/stats';

const i = process.argv.indexOf('--ns');
const ns = i > 0 ? process.argv[i + 1] : '';
if (!ns) {
	console.error('--ns <namespace id> 가 필요하다');
	process.exit(1);
}

/** wrangler 출력에서 경고 줄을 떼고 JSON만 */
function jsonOf(out, open, close) {
	return JSON.parse(out.slice(out.indexOf(open), out.lastIndexOf(close) + 1));
}
const run = (args) => execSync(`npx wrangler ${args} --namespace-id ${ns} --remote`, { encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'pipe'] });

const keys = jsonOf(run('kv key list --prefix p:'), '[', ']').map((k) => k.name);
const dir = mkdtempSync(join(tmpdir(), 'stat-snap-'));
const values = {};
try {
	for (let s = 0; s < keys.length; s += 100) {
		const f = join(dir, `k${s}.json`);
		writeFileSync(f, JSON.stringify(keys.slice(s, s + 100)));
		Object.assign(values, jsonOf(run(`kv bulk get "${f}"`), '{', '}'));
	}
} finally {
	rmSync(dir, { recursive: true, force: true });
}

const disc = new Map(PROBLEMS.map((p) => [p.id, `d:${fieldOfChip(p.chip)}`]));
const triv = new Map(TRIVIA.map((t) => [t.id, `t:${t.category}`]));
const classify = (id) => disc.get(id) ?? triv.get(id) ?? (/^match-\d+$/.test(id) ? 'match' : /^cube-\d+$/.test(id) ? 'cube' : null);

const rows = Object.entries(values).map(([k, v]) => ({ id: k.slice(2), tally: parseTally(v) }));
const snap = aggregateSnapshot(rows, classify);

const d = new Date();
const asOf = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const body = `// scripts/stat-snapshot.mjs가 만든다 — 손으로 고치지 않는다.
// 오늘의 10문제에서 쌓인 풀이 기록(KV p:<id>)의 분야별 합. 문제 하나의 숫자는 담지 않는다.
import type { Snapshot } from '../stats';

export const STAT_SINCE = '2026-08-19';
export const STAT_AS_OF = '${asOf}';
export const STAT_SNAPSHOT: Snapshot = ${JSON.stringify(snap, null, '\t')};
`;
writeFileSync(new URL('../src/lib/data/statSnapshot.ts', import.meta.url), body);
console.log(`키 ${keys.length} · 묶음 ${Object.keys(snap.groups).length} · 풀이 ${snap.total.n}`);
for (const [k, g] of Object.entries(snap.groups).sort((a, b) => b[1].n - a[1].n)) console.log(k.padEnd(12), g.problems, g.n, Math.round((g.ok / g.n) * 100) + '%');
