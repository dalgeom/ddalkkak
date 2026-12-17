<script lang="ts">
	import { onDestroy } from 'svelte';
	import { track } from '$lib/analytics';

	/**
	 * 틀린그림찾기(2026-12-17). 「틀린그림찾기」로 찾아오는 사람의 입구.
	 * 시작 버튼을 누르면 클라이언트에서 도형 장면을 새로 짜고, 그중 몇 개를 바꿔(색 · 모양 · 빠짐) 아래 그림을 만든다.
	 * 두 그림 어느 쪽이든 다른 곳을 누르면 찾은 것으로 센다. 다른 곳이 아닌 데를 누르면 헛짚음으로 센다.
	 * 설명 구역은 서버에서 그려진다.
	 */

	const LEVELS = [
		{ cols: 4, rows: 3, diffs: 3 },
		{ cols: 5, rows: 4, diffs: 5 },
		{ cols: 6, rows: 5, diffs: 7 }
	];
	const W = 100;
	const H = 75;
	const KINDS = ['circle', 'square', 'triangle', 'diamond', 'star'] as const;
	const COLORS = ['#e8543f', '#f2a33a', '#3fa34d', '#3a7bd5', '#8e5bd6', '#e86aa6'];
	type Kind = (typeof KINDS)[number];
	type Shape = { i: number; x: number; y: number; r: number; rot: number; kind: Kind; color: string; gone?: boolean };
	type Phase = 'cover' | 'play' | 'done';

	let phase = $state<Phase>('cover');
	let level = $state(0);
	let top = $state<Shape[]>([]);
	let bottom = $state<Shape[]>([]);
	let diffs = $state<number[]>([]); // 바뀐 도형 번호
	let found = $state<number[]>([]);
	let miss = $state(0);
	let missAt = $state<{ x: number; y: number; k: number } | null>(null);
	let hintAt = $state<number | null>(null);
	let usedHint = $state(false);
	let sec = $state(0);
	let t0 = 0;
	let tick: ReturnType<typeof setInterval> | undefined;

	const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];

	function scene(lv: number) {
		const { cols, rows, diffs: nd } = LEVELS[lv];
		const cw = W / cols;
		const ch = H / rows;
		const out: Shape[] = [];
		for (let r = 0; r < rows; r++)
			for (let c = 0; c < cols; c++) {
				if (Math.random() < 0.12) continue;
				const base = Math.min(cw, ch) * 0.3;
				out.push({
					i: out.length,
					x: (c + 0.5 + (Math.random() - 0.5) * 0.2) * cw,
					y: (r + 0.5 + (Math.random() - 0.5) * 0.2) * ch,
					r: base * (0.8 + Math.random() * 0.3),
					rot: Math.floor(Math.random() * 4) * 15,
					kind: pick(KINDS),
					color: pick(COLORS)
				});
			}
		const order = out.map((s) => s.i).sort(() => Math.random() - 0.5);
		const chosen = order.slice(0, nd);
		const changed = out.map((s) => ({ ...s }));
		for (const i of chosen) {
			const s = changed[i];
			const how = pick(['color', 'kind', 'gone'] as const);
			if (how === 'color') s.color = pick(COLORS.filter((x) => x !== s.color));
			else if (how === 'kind') s.kind = pick(KINDS.filter((x) => x !== s.kind));
			else s.gone = true;
		}
		return { out, changed, chosen };
	}

	function stopTick() {
		clearInterval(tick);
		tick = undefined;
	}

	function begin(lv: number) {
		stopTick();
		level = lv;
		const s = scene(lv);
		top = s.out;
		bottom = s.changed;
		diffs = s.chosen;
		found = [];
		miss = 0;
		missAt = null;
		hintAt = null;
		usedHint = false;
		sec = 0;
		phase = 'play';
		t0 = Date.now();
		tick = setInterval(() => (sec = Math.floor((Date.now() - t0) / 1000)), 500);
		track('spot_start', { level: lv + 1 });
		window.scrollTo({ top: 0 });
	}

	function tap(e: MouseEvent) {
		if (phase !== 'play') return;
		const box = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
		const x = ((e.clientX - box.left) / box.width) * W;
		const y = ((e.clientY - box.top) / box.height) * H;
		const { cols, rows } = LEVELS[level];
		const reach = Math.min(W / cols, H / rows) * 0.45;
		const hit = diffs.find((i) => Math.hypot(top[i].x - x, top[i].y - y) <= Math.max(reach, top[i].r * 1.4));
		if (hit === undefined) {
			miss++;
			missAt = { x, y, k: miss };
			return;
		}
		if (found.includes(hit)) return;
		found = [...found, hit];
		if (hintAt === hit) hintAt = null;
		if (found.length === diffs.length) finish();
	}

	function hint() {
		const left = diffs.filter((i) => !found.includes(i));
		if (!left.length) return;
		hintAt = left[0];
		usedHint = true;
	}

	function finish() {
		stopTick();
		sec = Math.max(1, Math.round((Date.now() - t0) / 1000));
		phase = 'done';
		track('spot_done', { level: level + 1, sec, miss, hint: usedHint ? 1 : 0 });
	}

	function back() {
		stopTick();
		phase = 'cover';
	}

	function star(r: number) {
		const p: string[] = [];
		for (let k = 0; k < 10; k++) {
			const a = (Math.PI / 5) * k - Math.PI / 2;
			const rr = k % 2 ? r * 0.45 : r;
			p.push(`${(Math.cos(a) * rr).toFixed(2)},${(Math.sin(a) * rr).toFixed(2)}`);
		}
		return p.join(' ');
	}

	onDestroy(stopTick);
</script>

<svelte:head>
	<title>틀린그림찾기 — 휴대폰으로 바로 하는 다른 그림 찾기 | 딸깍</title>
	<meta
		name="description"
		content="위아래 두 그림에서 다른 곳을 찾아 누르는 무료 틀린그림찾기. 판마다 새 그림이 만들어지고 쉬움 3곳 · 보통 5곳 · 어려움 7곳 세 단계예요. 구역 나눠 훑기 · 색 먼저 보기 같은 찾는 요령도 설명합니다."
	/>
	<link rel="canonical" href="https://ddalkkak.app/spot-difference" />
	<meta property="og:title" content="틀린그림찾기 — 휴대폰으로 바로 하는 다른 그림 찾기 | 딸깍" />
	<meta property="og:description" content="판마다 새 그림. 위아래 두 그림에서 다른 곳을 모두 찾는 데 몇 초 걸려요?" />
	<meta property="og:url" content="https://ddalkkak.app/spot-difference" />
</svelte:head>

{#snippet pic(list: Shape[], label: string)}
	<svg viewBox="0 0 {W} {H}" role="img" aria-label={label} onclick={tap}>
		<rect x="0" y="0" width={W} height={H} class="floor" />
		{#each list as s (s.i)}
			{#if !s.gone}
				<g transform="translate({s.x} {s.y}) rotate({s.rot})" fill={s.color} data-i={s.i} data-k={s.kind} data-c={s.color}>
					{#if s.kind === 'circle'}
						<circle r={s.r} />
					{:else if s.kind === 'square'}
						<rect x={-s.r * 0.85} y={-s.r * 0.85} width={s.r * 1.7} height={s.r * 1.7} rx={s.r * 0.15} />
					{:else if s.kind === 'triangle'}
						<polygon points="0,{-s.r} {s.r * 0.95},{s.r * 0.7} {-s.r * 0.95},{s.r * 0.7}" />
					{:else if s.kind === 'diamond'}
						<polygon points="0,{-s.r * 1.1} {s.r * 0.8},0 0,{s.r * 1.1} {-s.r * 0.8},0" />
					{:else}
						<polygon points={star(s.r * 1.1)} />
					{/if}
				</g>
			{/if}
		{/each}
		{#each found as i (i)}
			<circle cx={top[i].x} cy={top[i].y} r={top[i].r * 1.5} class="ring" />
		{/each}
		{#if hintAt !== null}
			<circle cx={top[hintAt].x} cy={top[hintAt].y} r={top[hintAt].r * 1.9} class="hint" />
		{/if}
		{#if missAt}
			{#key missAt.k}
				<text x={missAt.x} y={missAt.y + 2} class="miss">✕</text>
			{/key}
		{/if}
	</svg>
{/snippet}

<div class="proot">
	{#if phase === 'cover'}
		<header class="cover">
			<h1>틀린그림찾기</h1>
			<p class="lead">
				위아래 두 그림은 거의 같지만 <b>몇 곳이 달라요</b>. 다른 곳을 찾으면 두 그림 어느 쪽이든 그 자리를
				누르세요. 그림은 판마다 새로 만들어져요.
			</p>
			<div class="levels">
				{#each LEVELS as l, i (i)}
					<button class="btn lv" onclick={() => begin(i)}
						>{['쉬움', '보통', '어려움'][i]} <small>다른 곳 {l.diffs}개</small></button
					>
				{/each}
			</div>
		</header>

		<section class="about">
			<h2 class="mh">이 틀린그림찾기는 이렇게 만들어요</h2>
			<p class="mp long">
				판을 열 때마다 그림을 새로 짭니다. 판을 칸으로 나누고 칸마다 동그라미 · 네모 · 세모 · 마름모 · 별 중
				하나를 여섯 가지 색 중 하나로 조금씩 어긋나게 놓아요. 그다음 도형 몇 개를 골라 아래 그림에서만
				<b>색을 바꾸거나, 모양을 바꾸거나, 아예 빼요</b>. 위 그림과 아래 그림은 이 몇 곳만 빼고 자리 · 크기 ·
				기울기가 모두 같아요. 같은 그림이 두 번 나오지 않으니 답을 외울 수 없어요.
			</p>
			<p class="mp long">
				쉬움은 도형 열 개 안팎에 다른 곳 3개, 보통은 스무 개 안팎에 5개, 어려움은 서른 개 안팎에 7개예요.
				다른 곳이 아닌 자리를 누르면 ✕가 뜨고 헛짚음으로 세요. 막히면 <b>힌트</b>로 남은 곳 하나에 점선
				동그라미를 띄울 수 있어요. 걸린 시간과 헛짚음은 어디에도 남기지 않으니 몇 번이든 다시 해도 돼요.
			</p>
			<div class="qa">
				<h3>왜 바로 옆에 있는데도 안 보일까요?</h3>
				<p>
					두 그림 사이로 눈을 옮기는 사이에 앞 그림의 자잘한 것은 기억에서 금방 흐려져요. 심리학에서는 이렇게
					눈앞의 변화를 놓치는 일을 <b>변화맹</b>(change blindness)이라고 불러요. 위키백과 「Change
					blindness」 문서는 장면이 바뀌는 순간 사이에 끊김이 있으면 큰 변화도 잘 못 알아챈다고 설명해요.
					그래서 그림 전체를 한 번에 비교하기보다 작은 구역을 정해 왔다 갔다 하는 편이 잘 찾혀요.
				</p>
			</div>
			<div class="qa">
				<h3>더 빨리 찾는 요령이 있나요?</h3>
				<p>
					<b>구역 나눠 훑기</b> — 그림을 왼쪽 위 · 오른쪽 위 · 왼쪽 아래 · 오른쪽 아래 넷으로 나누고, 한
					구역씩 위아래를 번갈아 봐요. <b>색 먼저</b> — 색이 바뀐 곳은 눈에 잘 띄니 첫 바퀴는 색만 보고, 두
					번째 바퀴에 모양을 봐요. <b>빈자리 찾기</b> — 도형 하나가 빠진 곳은 위 그림에서 「아래에 이게
					있나」를 물어야 보여요. 다 찾은 줄 알았는데 남았다면 거의 늘 빠진 도형이에요.
				</p>
			</div>
			<div class="qa">
				<h3>단계는 어떻게 고르면 좋을까요?</h3>
				<p>
					처음이면 쉬움으로 누르는 법을 익히고, 헛짚음 없이 30초 안에 끝나면 보통으로 올려 보세요. 어려움은
					도형이 서른 개쯤이라 구역 나눠 훑기를 쓰지 않으면 오래 걸려요. 힌트를 쓰지 않고 헛짚음 0으로 끝낸
					판이 진짜 기록이에요.
				</p>
			</div>
			<div class="qa">
				<h3>다른 눈 놀이도 해 보고 싶다면</h3>
				<p>
					풀숲에 숨은 동물 자리를 기억하는 <a href="/hide">동물 숨바꼭질</a>, 판마다 새로 만드는
					<a href="/maze">미로찾기</a>, 블록 개수를 세는 <a href="/stack">쌓기나무</a>, 매일 새로 나오는
					<a href="/">오늘의 10문제</a>도 있어요.
				</p>
			</div>
		</section>
	{:else}
		<div class="topbar">
			<button class="tback" onclick={back}>← 처음</button>
			<span class="tno"
				>{['쉬움', '보통', '어려움'][level]} · {sec}초 · 찾음 {found.length}/{diffs.length} · 헛짚음 {miss}</span
			>
		</div>
		{#if phase === 'play'}
			<div class="board">
				{@render pic(top, '위 그림')}
				{@render pic(bottom, '아래 그림')}
			</div>
			<div class="tools">
				<button class="btn ghost" onclick={hint}>힌트</button>
			</div>
		{:else}
			<div class="card result">
				<p class="score"><b>{sec}</b>초</p>
				<p class="sub">
					{['쉬움', '보통', '어려움'][level]} · 다른 곳 {diffs.length}개 · 헛짚음 {miss}{usedHint ? ' · 힌트 씀' : ''}
				</p>
				<h2 class="ptitle">다 찾았어요!</h2>
				{#if level < LEVELS.length - 1}
					<button class="btn wide" onclick={() => begin(level + 1)}
						>{['쉬움', '보통', '어려움'][level + 1]} 하기 (다른 곳 {LEVELS[level + 1].diffs}개)</button
					>
				{/if}
				<button class="btn ghost wide" onclick={() => begin(level)}>같은 단계 새 그림</button>
				<a class="btn ghost wide alink" href="/hide">동물 숨바꼭질 하러 가기 →</a>
			</div>
		{/if}
	{/if}
</div>

<style>
	.proot {
		width: 100%;
		box-sizing: border-box;
		max-width: 560px;
		margin: 0 auto;
		padding: 16px;
	}
	.cover {
		margin-bottom: 14px;
	}
	.levels {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 8px;
		margin-top: 12px;
	}
	.btn.lv {
		padding: 12px 8px;
		font-size: 15px;
	}
	.btn.lv small {
		display: block;
		font-size: 12px;
		font-weight: 700;
		opacity: 0.85;
	}
	.tback {
		font-size: 13px;
		font-weight: 700;
		color: var(--muted);
		background: none;
		border: none;
		padding: 0;
		cursor: pointer;
		font-family: inherit;
	}
	.about {
		margin-top: 22px;
		background: var(--panel);
		border: 1px solid var(--border-strong);
		border-radius: var(--radius);
		padding: 18px 16px;
	}
	.mh {
		font-size: 16px;
		font-weight: 800;
		margin: 0 0 8px;
	}
	.mp.long {
		font-size: 13.5px;
		line-height: 1.8;
		color: var(--muted);
		margin: 0 0 12px;
		word-break: keep-all;
	}
	.mp.long b {
		color: var(--text);
		font-weight: 700;
	}
	.about .qa {
		background: var(--panel-2);
		border: 1px solid var(--border);
		border-radius: 12px;
		padding: 13px 15px;
		margin-bottom: 12px;
	}
	.about .qa:last-child {
		margin-bottom: 0;
	}
	.about .qa h3 {
		margin: 0 0 6px;
		font-size: 13.5px;
		font-weight: 800;
		word-break: keep-all;
	}
	.about .qa p {
		margin: 0;
		font-size: 13px;
		line-height: 1.8;
		color: var(--muted);
		word-break: keep-all;
	}
	.about .qa b {
		color: var(--text);
	}
	.about .qa a {
		color: var(--accent-text);
		font-weight: 700;
	}
	.topbar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
		margin-bottom: 10px;
	}
	.tno {
		font-size: 13px;
		font-weight: 800;
		color: var(--muted);
		font-variant-numeric: tabular-nums;
		text-align: right;
	}
	.board {
		display: grid;
		gap: 8px;
		background: var(--panel);
		border: 1px solid var(--border-strong);
		border-radius: var(--radius);
		padding: 8px;
	}
	@media (max-width: 400px) {
		.board {
			margin: 0 -16px;
			padding: 4px;
			gap: 6px;
		}
	}
	.board svg {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 10px;
		touch-action: manipulation;
		user-select: none;
		-webkit-user-select: none;
		-webkit-tap-highlight-color: transparent;
		cursor: pointer;
	}
	.floor {
		fill: #fbf7ee;
	}
	.ring {
		fill: none;
		stroke: #111;
		stroke-width: 0.9;
	}
	.hint {
		fill: none;
		stroke: #e0a100;
		stroke-width: 0.7;
		stroke-dasharray: 2 1.4;
	}
	.miss {
		font-size: 7px;
		font-weight: 900;
		fill: #d22;
		text-anchor: middle;
		animation: fade 0.9s forwards;
	}
	@keyframes fade {
		to {
			opacity: 0;
		}
	}
	.tools {
		display: flex;
		justify-content: center;
		margin-top: 12px;
	}
	.card {
		background: var(--panel);
		border: 1px solid var(--border-strong);
		border-radius: var(--radius);
		padding: 20px 16px;
	}
	.result {
		text-align: center;
	}
	.score {
		margin: 0;
		font-size: 18px;
		color: var(--muted);
	}
	.score b {
		font-size: 40px;
		font-weight: 900;
		color: var(--accent-text);
	}
	.sub {
		margin: 2px 0 0;
		font-size: 13px;
		color: var(--muted);
	}
	.ptitle {
		margin: 8px 0 10px;
		font-size: 19px;
		font-weight: 900;
	}
	.btn {
		background: var(--accent);
		color: #fff;
		border: none;
		border-radius: 12px;
		font-size: 16px;
		font-weight: 800;
		padding: 15px 20px;
		cursor: pointer;
		font-family: inherit;
	}
	.btn.ghost {
		background: transparent;
		color: var(--muted);
		border: 1px solid var(--border);
	}
	.btn.wide {
		width: 100%;
		margin-top: 12px;
	}
	.alink {
		display: block;
		box-sizing: border-box;
		text-align: center;
		text-decoration: none;
	}
</style>
