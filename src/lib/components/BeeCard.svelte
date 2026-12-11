<script lang="ts">
	import { onDestroy } from 'svelte';
	import { beeTrace, BEE_FAIL, type BeePuzzle, type Mirror } from '$lib/bee';

	/**
	 * 꿀벌 배달 한 숲(2026-12-11, 단계 도전) — 빈칸을 누르면 잎이 / → \ → 없음으로 바뀐다. 「날려 보내기」로 붕붕이를 날려
	 * 꽃을 모두 들른 뒤 곰곰에게 닿으면 성공. 세 번 틀리면 「정답 보기」가 생긴다.
	 * 맞힘(onsettle true) = 정답을 보지 않고 세 번 안에 성공. 정답을 보면 onsettle(false).
	 */
	let { puzzle: P, onsettle }: { puzzle: BeePuzzle; onsettle: (ok: boolean) => void } = $props();

	const CS = 44,
		M = 36;
	let leaves = $state(new Map<number, Mirror>());
	let fails = $state(0);
	let busy = $state(false);
	let done = $state(false);
	let revealed = $state(false);
	let msg = $state('');
	let msgOk = $state(false);
	let got = $state<number[]>([]);
	let trail = $state<string[]>([]);
	let bee = $state<{ x: number; y: number } | null>(null);
	let timer: ReturnType<typeof setTimeout> | undefined;
	onDestroy(() => clearTimeout(timer));

	const n = $derived(P.n);
	const W = $derived(n * CS + 2 * M);
	const cx = (c: number) => M + c * CS + CS / 2;
	const cy = (r: number) => M + r * CS + CS / 2;

	function flowerSvg(x: number, y: number, o: number, done: boolean) {
		let p = '';
		for (let i = 0; i < 5; i++) {
			const a = (i * 72 * Math.PI) / 180;
			p += `<circle cx="${(x + Math.sin(a) * 9).toFixed(1)}" cy="${(y - Math.cos(a) * 9).toFixed(1)}" r="7" fill="${done ? '#e5e7eb' : '#f472b6'}"/>`;
		}
		return `${p}<circle cx="${x}" cy="${y}" r="6.5" fill="${done ? '#9ca3af' : '#fde047'}"/>${P.ordered ? `<text x="${x}" y="${y + 4}" font-size="11" font-weight="800" text-anchor="middle" fill="#7c2d12">${o + 1}</text>` : ''}`;
	}
	const rockSvg = (x: number, y: number) =>
		`<path d="M${x - 16} ${y + 11} L${x - 12} ${y - 6} L${x - 3} ${y - 13} L${x + 9} ${y - 10} L${x + 16} ${y + 1} L${x + 13} ${y + 12} Z" fill="#9ca3af" stroke="#6b7280" stroke-width="1.5"/><path d="M${x - 6} ${y - 6} L${x + 3} ${y - 8}" stroke="#d1d5db" stroke-width="2" stroke-linecap="round"/>`;
	const bearSvg = (x: number, y: number) =>
		`<circle cx="${x - 12}" cy="${y - 11}" r="6" fill="#92400e"/><circle cx="${x + 12}" cy="${y - 11}" r="6" fill="#92400e"/><circle cx="${x - 12}" cy="${y - 11}" r="3" fill="#fcd34d"/><circle cx="${x + 12}" cy="${y - 11}" r="3" fill="#fcd34d"/><circle cx="${x}" cy="${y + 1}" r="16" fill="#b45309"/><ellipse cx="${x}" cy="${y + 7}" rx="7.5" ry="5.5" fill="#fde68a"/><circle cx="${x - 6}" cy="${y - 3}" r="2" fill="#111"/><circle cx="${x + 6}" cy="${y - 3}" r="2" fill="#111"/><ellipse cx="${x}" cy="${y + 4.5}" rx="2.6" ry="1.8" fill="#111"/>`;
	const leafSvg = (x: number, y: number, m: Mirror, fixed: boolean) =>
		`<g transform="translate(${x} ${y}) rotate(${m === '/' ? -45 : 45})"><ellipse rx="19" ry="7.5" fill="${fixed ? '#166534' : '#4ade80'}" stroke="${fixed ? '#052e16' : '#15803d'}" stroke-width="1.5"/><line x1="-16" y1="0" x2="16" y2="0" stroke="${fixed ? '#86efac' : '#15803d'}" stroke-width="1.2"/></g>${fixed ? `<circle cx="${x}" cy="${y}" r="2.6" fill="#fef08a"/>` : ''}`;
	const hiveSvg = (x: number, y: number) =>
		`<g transform="translate(${x} ${y})"><path d="M-12 -12 Q0 -19 12 -12 Q16 0 12 12 Q0 18 -12 12 Q-16 0 -12 -12Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/><path d="M-13 -4 H13 M-13 4 H13" stroke="#b45309" stroke-width="1.5"/><circle cx="0" cy="8" r="3" fill="#78350f"/></g>`;
	const BEE = `<ellipse cx="-3" cy="-9" rx="6" ry="4.5" fill="#fff" stroke="#94a3b8" opacity=".95"/><ellipse cx="4" cy="-9" rx="6" ry="4.5" fill="#fff" stroke="#94a3b8" opacity=".95"/><ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#facc15" stroke="#111" stroke-width="1.2"/><path d="M-3 -7 V7 M3 -7 V7" stroke="#111" stroke-width="2.4"/><circle cx="7" cy="-1.5" r="1.5" fill="#111"/>`;

	const board = $derived.by(() => {
		let s = `<rect x="${M - 6}" y="${M - 6}" width="${n * CS + 12}" height="${n * CS + 12}" rx="14" fill="#bbf7d0"/>`;
		for (let r = 0; r < n; r++)
			for (let c = 0; c < n; c++)
				s += `<rect x="${M + c * CS + 1.5}" y="${M + r * CS + 1.5}" width="${CS - 3}" height="${CS - 3}" rx="7" fill="${(r + c) % 2 ? '#dcfce7' : '#ecfdf5'}"/>`;
		for (let r = 0; r < n; r++)
			for (let c = 0; c < n; c++) {
				const cell = P.g[r][c],
					x = cx(c),
					y = cy(r);
				if (cell.t === 'R') s += rockSvg(x, y);
				else if (cell.t === 'F') s += flowerSvg(x, y, cell.o, got.includes(cell.o));
				else if (cell.t === 'B') s += bearSvg(x, y);
				else if (cell.t === 'L') s += leafSvg(x, y, cell.m, true);
				const lm = leaves.get(r * n + c);
				if (lm) s += leafSvg(x, y, lm, false);
			}
		return s + hiveSvg(cx(P.hive.c), cy(P.hive.r));
	});
	const empties = $derived(
		P.g.flatMap((row, r) => row.map((cell, c) => ({ r, c, k: r * n + c, free: cell.t === '.' }))).filter((x) => x.free)
	);

	function tap(k: number) {
		if (busy || done) return;
		const cur = leaves.get(k);
		const next = new Map(leaves);
		if (!cur) {
			if (leaves.size >= P.limit) {
				msg = `잎은 ${P.limit}장까지만 놓을 수 있어요.`;
				msgOk = false;
				return;
			}
			next.set(k, '/');
		} else if (cur === '/') next.set(k, '\\');
		else next.delete(k);
		leaves = next;
		msg = '';
		got = [];
		trail = [];
		bee = null;
	}
	function clear() {
		if (busy || done) return;
		leaves = new Map();
		msg = '';
		got = [];
		trail = [];
		bee = null;
	}
	function fly() {
		if (busy || done) return;
		busy = true;
		msg = '';
		got = [];
		trail = [];
		const tr = beeTrace(P, leaves);
		let j = 0;
		const step = () => {
			const p = tr.path[j];
			const x = cx(p.c),
				y = cy(p.r);
			trail = [...trail, `${x},${y}`];
			bee = { x, y };
			if (p.flower !== undefined) got = [...got, p.flower];
			j++;
			if (j < tr.path.length) {
				timer = setTimeout(step, 130);
				return;
			}
			busy = false;
			if (tr.res === 'ok') {
				done = true;
				msgOk = true;
				msg = revealed ? '이렇게 놓으면 곰곰에게 닿아요.' : '냠냠! 고마워 붕붕아!';
				onsettle(!revealed && fails < 3);
			} else {
				fails++;
				msgOk = false;
				msg = BEE_FAIL[tr.res];
			}
		};
		step();
	}
	function reveal() {
		if (busy || done) return;
		revealed = true;
		leaves = new Map(P.sol.map((s) => [s.k, s.m]));
		fly();
	}
</script>

<div class="bar">
	<span>꽃 {P.nf}송이{P.ordered ? ' · 번호 순서대로' : ''}</span>
	<span class="cnt">잎 {leaves.size} / {P.limit}장</span>
</div>
<div class="wrap">
	<svg class="board" viewBox="0 0 {W} {W}" role="img" aria-label="꿀벌 배달 숲 {n}×{n}">
		{@html board}
		<polyline points={trail.join(' ')} fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="5 5" stroke-linecap="round" />
		{#if bee}<g transform="translate({bee.x} {bee.y})">{@html BEE}</g>{/if}
		{#each empties as e (e.k)}
			<rect
				class="hit"
				x={M + e.c * CS}
				y={M + e.r * CS}
				width={CS}
				height={CS}
				fill="transparent"
				role="button"
				tabindex="-1"
				aria-label="{e.r + 1}행 {e.c + 1}열 잎 바꾸기"
				onclick={() => tap(e.k)}
				onkeydown={() => {}}
			/>
		{/each}
	</svg>
</div>
<p class="msg" class:ok={msgOk} aria-live="polite">{msg || ' '}</p>
{#if !done}
	<div class="row">
		<button type="button" class="go" disabled={busy} onclick={fly}>날려 보내기</button>
		<button type="button" class="sub" disabled={busy} onclick={clear}>잎 치우기</button>
		{#if fails >= 3}<button type="button" class="sub" disabled={busy} onclick={reveal}>정답 보기</button>{/if}
	</div>
{/if}

<style>
	.bar {
		display: flex;
		justify-content: space-between;
		margin-top: 12px;
		font-size: 14px;
		font-weight: 700;
		color: var(--muted);
	}
	.cnt {
		color: var(--accent-text);
	}
	.wrap {
		display: flex;
		justify-content: center;
		margin-top: 8px;
	}
	.board {
		width: 100%;
		max-width: 420px;
		height: auto;
		touch-action: manipulation;
		user-select: none;
	}
	.hit {
		cursor: pointer;
	}
	.msg {
		min-height: 22px;
		margin-top: 8px;
		text-align: center;
		font-size: 15px;
		font-weight: 800;
		color: var(--danger);
		word-break: keep-all;
	}
	.msg.ok {
		color: var(--accent-text);
	}
	.row {
		display: flex;
		justify-content: center;
		gap: 8px;
		flex-wrap: wrap;
		margin-top: 8px;
	}
	.row button {
		padding: 12px 18px;
		font-size: 15px;
		font-weight: 800;
		border-radius: 12px;
		cursor: pointer;
	}
	.go {
		background: var(--accent);
		border: 1.5px solid var(--accent);
		color: #fff;
	}
	.sub {
		background: var(--panel);
		border: 1.5px solid var(--border-strong);
		color: var(--text);
	}
	.row button:disabled {
		opacity: 0.5;
		cursor: default;
	}
</style>
