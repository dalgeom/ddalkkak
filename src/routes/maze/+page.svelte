<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import { track } from '$lib/analytics';
	import { swallowTapClick } from '$lib/tapGuard';

	/**
	 * 미로찾기(2026-12-16). 「미로찾기」로 찾아오는 사람의 입구.
	 * 시작 버튼을 누르면 클라이언트에서 깊이 우선 되돌아가기로 완전 미로(출발 → 도착 길이 하나)를 새로 만든다.
	 * 왼쪽 위 출발 · 오른쪽 아래 도착. 방향 버튼 · 칸 누르기 · 손가락 끌기 · 화살표 키로 움직인다.
	 * 설명 구역은 서버에서 그려진다.
	 */

	const SIZES = [7, 9, 11, 13, 15];
	const DIRS = [
		{ k: 'up', dr: -1, dc: 0, bit: 1 },
		{ k: 'right', dr: 0, dc: 1, bit: 2 },
		{ k: 'down', dr: 1, dc: 0, bit: 4 },
		{ k: 'left', dr: 0, dc: -1, bit: 8 }
	] as const;
	type Dir = (typeof DIRS)[number]['k'];
	type Phase = 'cover' | 'play' | 'done';

	let phase = $state<Phase>('cover');
	let level = $state(0);
	let n = $state(7);
	let open = $state<number[]>([]); // 칸마다 열린 쪽 비트(위1 오른2 아래4 왼8)
	let path = $state<number[]>([0]); // 지나온 칸, 끝이 지금 자리
	let solution = $state<number[]>([]);
	let showWay = $state(false);
	let usedWay = $state(false);
	let steps = $state(0);
	let sec = $state(0);
	let t0 = 0;
	let tick: ReturnType<typeof setInterval> | undefined;

	// 단계별 최고 기록(초) — 이 기기에만, 길 보기를 쓴 판은 빼고(12/17)
	const BEST_KEY = 'ddal.maze.best';
	let best = $state<Record<number, number>>({});
	let isNew = $state(false);
	onMount(() => {
		try {
			best = JSON.parse(localStorage.getItem(BEST_KEY) || '{}');
		} catch {
			best = {};
		}
	});

	let here = $derived(path[path.length - 1]);

	function build(size: number) {
		const cells = new Array(size * size).fill(0);
		const seen = new Array(size * size).fill(false);
		const stack = [0];
		seen[0] = true;
		while (stack.length) {
			const cur = stack[stack.length - 1];
			const r = Math.floor(cur / size);
			const c = cur % size;
			const nexts = DIRS.map((d, i) => ({ i, nr: r + d.dr, nc: c + d.dc })).filter(
				(x) => x.nr >= 0 && x.nr < size && x.nc >= 0 && x.nc < size && !seen[x.nr * size + x.nc]
			);
			if (!nexts.length) {
				stack.pop();
				continue;
			}
			const pick = nexts[Math.floor(Math.random() * nexts.length)];
			const nxt = pick.nr * size + pick.nc;
			cells[cur] |= DIRS[pick.i].bit;
			cells[nxt] |= DIRS[(pick.i + 2) % 4].bit;
			seen[nxt] = true;
			stack.push(nxt);
		}
		return cells;
	}

	function solve(cells: number[], size: number) {
		const prev = new Array(size * size).fill(-1);
		const q = [0];
		prev[0] = 0;
		for (let h = 0; h < q.length; h++) {
			const cur = q[h];
			const r = Math.floor(cur / size);
			const c = cur % size;
			for (const d of DIRS) {
				if (!(cells[cur] & d.bit)) continue;
				const nxt = (r + d.dr) * size + c + d.dc;
				if (prev[nxt] === -1) {
					prev[nxt] = cur;
					q.push(nxt);
				}
			}
		}
		const way = [size * size - 1];
		while (way[way.length - 1] !== 0) way.push(prev[way[way.length - 1]]);
		return way.reverse();
	}

	function stopTick() {
		clearInterval(tick);
		tick = undefined;
	}

	function begin(lv: number) {
		stopTick();
		level = lv;
		n = SIZES[lv];
		open = build(n);
		solution = solve(open, n);
		path = [0];
		steps = 0;
		sec = 0;
		showWay = false;
		usedWay = false;
		phase = 'play';
		t0 = Date.now();
		tick = setInterval(() => (sec = Math.floor((Date.now() - t0) / 1000)), 500);
		track('maze_start', { level: lv + 1 });
		window.scrollTo({ top: 0 });
	}

	// a에서 b로 가는 방향(옆 칸일 때만)
	function dirTo(a: number, b: number) {
		const dr = Math.floor(b / n) - Math.floor(a / n);
		const dc = (b % n) - (a % n);
		return DIRS.find((d) => d.dr === dr && d.dc === dc);
	}

	function moveTo(cell: number) {
		if (phase !== 'play') return;
		const d = dirTo(here, cell);
		if (!d) return;
		if (!(open[here] & d.bit)) {
			bump(d.dr, d.dc);
			return;
		}
		if (path.length > 1 && path[path.length - 2] === cell) path = path.slice(0, -1);
		else path = [...path, cell];
		steps++;
		if (cell === n * n - 1) finish();
	}

	// 벽에 부딪히면 그쪽으로 살짝 튕겼다 돌아온다(보이는 것만, 자리는 그대로)
	let meEl = $state<SVGCircleElement>();
	function bump(dr: number, dc: number) {
		meEl?.animate(
			[{ translate: '0 0' }, { translate: `${dc * 0.12}px ${dr * 0.12}px` }, { translate: '0 0' }],
			{ duration: 120, easing: 'ease-out' }
		);
	}

	// 결과 숫자 올라가기 — Svelte가 그린 글자 노드의 값만 바꾼다
	function countUp(node: HTMLElement, to: number) {
		const t = node.firstChild;
		if (!t || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const t0 = performance.now() + 150;
		let raf = 0;
		const step = (now: number) => {
			const k = Math.min(1, Math.max(0, (now - t0) / 600));
			t.nodeValue = String(Math.round(to * (1 - (1 - k) ** 3)));
			if (k < 1) raf = requestAnimationFrame(step);
		};
		raf = requestAnimationFrame(step);
		return { destroy: () => cancelAnimationFrame(raf) };
	}

	function go(k: Dir) {
		const d = DIRS.find((x) => x.k === k)!;
		const r = Math.floor(here / n) + d.dr;
		const c = (here % n) + d.dc;
		if (r < 0 || r >= n || c < 0 || c >= n) return;
		moveTo(r * n + c);
	}

	function finish() {
		stopTick();
		sec = Math.max(1, Math.round((Date.now() - t0) / 1000));
		phase = 'done';
		isNew = false;
		const lv = level + 1;
		if (!usedWay && (!best[lv] || sec < best[lv])) {
			best = { ...best, [lv]: sec };
			isNew = true;
			try {
				localStorage.setItem(BEST_KEY, JSON.stringify(best));
			} catch {
				/* 저장 못 해도 판은 끝난다 */
			}
		}
		track('maze_done', { level: lv, sec, steps, way: usedWay ? 1 : 0, best: isNew ? 1 : 0 });
	}

	function cellAt(e: PointerEvent) {
		const box = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
		const c = Math.floor(((e.clientX - box.left) / box.width) * n);
		const r = Math.floor(((e.clientY - box.top) / box.height) * n);
		if (r < 0 || r >= n || c < 0 || c >= n) return -1;
		return r * n + c;
	}

	let dragging = false;
	function down(e: PointerEvent) {
		dragging = true;
		(e.currentTarget as Element).setPointerCapture?.(e.pointerId);
		const cell = cellAt(e);
		if (cell >= 0) moveTo(cell);
		if (phase === 'done') swallowTapClick();
	}
	function drag(e: PointerEvent) {
		if (!dragging) return;
		const cell = cellAt(e);
		if (cell >= 0 && cell !== here) moveTo(cell);
		if (phase === 'done') swallowTapClick();
	}
	function up() {
		dragging = false;
	}

	function onkeydown(e: KeyboardEvent) {
		if (phase !== 'play') return;
		const m: Record<string, Dir> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
		if (m[e.key]) {
			e.preventDefault();
			go(m[e.key]);
		}
	}

	function way() {
		showWay = !showWay;
		usedWay = true;
	}

	function back() {
		stopTick();
		phase = 'cover';
	}

	const pt = (cell: number) => `${(cell % n) + 0.5},${Math.floor(cell / n) + 0.5}`;
	let walls = $derived.by(() => {
		let d = '';
		for (let i = 0; i < open.length; i++) {
			const r = Math.floor(i / n);
			const c = i % n;
			if (!(open[i] & 2) && c < n - 1) d += `M${c + 1} ${r}v1`;
			if (!(open[i] & 4) && r < n - 1) d += `M${c} ${r + 1}h1`;
		}
		return d;
	});

	onDestroy(stopTick);
</script>

<svelte:window {onkeydown} />

<svelte:head>
	<title>미로찾기 — 휴대폰으로 바로 푸는 미로 게임 | 딸깍</title>
	<meta
		name="description"
		content="판마다 새로 만들어지는 미로를 손가락이나 방향 버튼으로 바로 푸는 무료 미로찾기. 7×7부터 15×15까지 다섯 단계, 막히면 길 보기. 벽 짚고 가기(오른손 법칙) · 막다른 길 지우기 · 거꾸로 풀기 요령도 설명합니다."
	/>
	<link rel="canonical" href="https://ddalkkak.app/maze" />
	<meta property="og:title" content="미로찾기 — 휴대폰으로 바로 푸는 미로 | 딸깍" />
	<meta property="og:description" content="판마다 새 미로. 왼쪽 위에서 오른쪽 아래 깃발까지 몇 초 걸려요?" />
	<meta property="og:url" content="https://ddalkkak.app/maze" />
</svelte:head>

<div class="proot">
	{#if phase === 'cover'}
		<header class="cover">
			<h1>미로찾기</h1>
			<p class="lead">
				<b>왼쪽 위</b>에서 출발해 <b>오른쪽 아래</b> 깃발까지 가세요. 손가락으로 길을 따라 끌거나, 옆 칸을
				누르거나, 아래 방향 버튼을 써도 돼요. 미로는 판마다 새로 만들어져요.
			</p>
			<div class="levels">
				{#each SIZES as s, i (s)}
					<button class="lv press white rise" style="--i:{i}" onclick={() => begin(i)}>{i + 1}단계 <small>{s}×{s}{best[i + 1] ? ` · 최고 ${best[i + 1]}초` : ''}</small></button>
				{/each}
			</div>
		</header>

		<section class="article about">
			<h2>이 미로는 이렇게 만들어요</h2>
			<p class="lead">
				판을 열 때마다 미로를 새로 짭니다. 출발 칸에서 아직 안 가 본 옆 칸을 무작위로 골라 벽을 허물며
				나아가고, 더 갈 곳이 없으면 왔던 길을 되짚어 갈 곳이 남은 칸으로 돌아가는 방식(깊이 우선
				되돌아가기)이에요. 모든 칸을 다 돌면 끝나는데, 이렇게 만든 미로는 <b>어느 두 칸 사이에도 길이 딱
				하나</b>뿐이에요. 그래서 출발에서 도착까지 정답 길도 하나이고, 빙빙 도는 고리가 없어요.
			</p>
			<p>
				1단계 7×7에서 5단계 15×15까지 다섯 크기가 있어요. 칸이 늘면 막다른 길도 많아지고 정답 길도
				길어져요. 막히면 <b>길 보기</b>로 정답 길을 켤 수 있고, 지나온 길을 거꾸로 밟으면 그만큼 지워져요.
				최고 기록은 이 기기(브라우저)에만 남고 서버로 보내지 않아요. 길 보기를 쓴 판은 기록에 안 들어가니 몇 번이든 다시 해도 돼요.
			</p>
			<div class="qa">
				<h3>벽만 짚고 가도 나갈 수 있나요?</h3>
				<p>
					길이 하나로 이어진 미로라면 그래요. 한 손을 벽에 댄 채 떼지 않고 걸으면(<b>오른손 법칙</b> ·
					왼손 법칙) 언젠가 출구에 닿아요. 위키백과 「Maze-solving algorithm」 문서는 이 방법(wall
					follower)이 미로 벽이 모두 이어져 있을 때 통한다고 설명해요. 딸깍 미로는 고리가 없어 늘 이
					조건에 맞아요. 다만 가장 짧은 길은 아니라서 막다른 길을 여러 번 들어갔다 나오게 돼요.
				</p>
			</div>
			<div class="qa">
				<h3>더 빨리 푸는 요령이 있나요?</h3>
				<p>
					움직이기 전에 눈으로 먼저 훑어보세요. <b>막다른 길 지우기</b> — 세 면이 막힌 칸에서 시작해
					갈림길까지 거꾸로 따라가며 「여긴 아니다」 하고 지우면 남는 길이 줄어요. <b>거꾸로 풀기</b>도 잘
					통해요. 도착 깃발에서 출발 쪽으로 길을 더듬으면 갈림길이 적은 쪽부터 풀리는 경우가 많아요. 큰
					미로는 판을 넷으로 나눠 「도착 쪽 길이 어느 구역으로 들어오나」부터 찾으면 덜 헤매요.
				</p>
			</div>
			<div class="qa">
				<h3>단계는 어떻게 고르면 좋을까요?</h3>
				<p>
					처음이면 1단계로 조작에 손을 익히고, 30초 안에 풀리면 한 단계씩 올려 보세요. 15×15는 정답 길이
					수십 칸이 넘어 한눈에 잘 안 보여요. 길 보기를 켜지 않고 푼 판이 진짜 기록이에요.
				</p>
			</div>
			<div class="qa">
				<h3>다른 공간 놀이도 해 보고 싶다면</h3>
				<p>
					머릿속으로 입체를 돌리는 <a href="/space-test">공간지각 테스트</a>, 블록 개수를 세는
					<a href="/stack">쌓기나무</a>, 풀숲에 숨은 동물 자리를 기억하는 <a href="/hide">동물 숨바꼭질</a>,
					매일 새로 나오는 <a href="/">오늘의 10문제</a>도 있어요.
				</p>
			</div>
		</section>
	{:else}
		<div class="topbar">
			<button class="tback" onclick={back}>← 처음</button>
			<span class="tno">{level + 1}단계 {n}×{n} · {sec}초 · {steps}걸음</span>
		</div>
		{#if phase === 'play'}
			<div class="board play-card rise-soft">
				<svg
					viewBox="-0.1 -0.1 {n + 0.2} {n + 0.2}"
					role="img"
					aria-label="{n}×{n} 미로"
					onpointerdown={down}
					onpointermove={drag}
					onpointerup={up}
					onpointercancel={up}
				>
					<rect x="0" y="0" width={n} height={n} class="floor" />
					<rect x={n - 1} y={n - 1} width="1" height="1" class="goal" />
					{#if showWay}
						<polyline points={solution.map(pt).join(' ')} class="way" />
					{/if}
					<polyline points={path.map(pt).join(' ')} class="trail" />
					<path d={walls} class="wall" />
					<rect x="0" y="0" width={n} height={n} class="frame" />
					<text x={n - 0.5} y={n - 0.3} class="flag">🏁</text>
					<circle cx={(here % n) + 0.5} cy={Math.floor(here / n) + 0.5} r="0.32" class="me" bind:this={meEl} />
				</svg>
			</div>
			<div class="pad">
				<span></span><button class="key press white" aria-label="위" onclick={() => go('up')}>↑</button><span></span>
				<button class="key press white" aria-label="왼쪽" onclick={() => go('left')}>←</button>
				<button class="key sub press white" onclick={way}>{showWay ? '길 숨기기' : '길 보기'}</button>
				<button class="key press white" aria-label="오른쪽" onclick={() => go('right')}>→</button>
				<span></span><button class="key press white" aria-label="아래" onclick={() => go('down')}>↓</button><span></span>
			</div>
		{:else}
			<div class="card result play-card rise-soft">
				<p class="score"><b use:countUp={sec}>{sec}</b>초<span class="burst" aria-hidden="true">{#each Array(8) as _, i (i)}<i style="--i:{i}"></i>{/each}</span></p>
				<p class="sub">{level + 1}단계 {n}×{n} · {steps}걸음{usedWay ? ' · 길 보기 씀' : ''}</p>
				<h2 class="ptitle stamp">도착했어요!</h2>
				<p class="best pop-ok">
					{#if usedWay}길 보기를 쓴 판은 기록에 안 들어가요.{:else if isNew}새 최고 기록이에요!{:else}이 단계 최고 기록은 {best[level + 1]}초예요.{/if}
				</p>
				{#if level < SIZES.length - 1}
					<button class="press block wide" onclick={() => begin(level + 1)}
						>{level + 2}단계 {SIZES[level + 1]}×{SIZES[level + 1]} 하기 <span class="nudge-arrow" aria-hidden="true">→</span></button
					>
				{/if}
				<button class="press white block wide" onclick={() => begin(level)}>같은 단계 새 미로</button>
				<a class="press white block wide alink" href="/space-test">공간지각 테스트 하러 가기 →</a>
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
		grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
		gap: 8px;
		margin-top: 12px;
	}
	.lv {
		flex-direction: column;
		gap: 2px;
		padding: 12px 8px;
		font-size: 16px;
		font-weight: 800;
	}
	.lv small {
		display: block;
		font-size: 12px;
		font-weight: 700;
		color: var(--muted);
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
		margin-top: 28px;
		word-break: keep-all;
	}
	/* 질문 묶음은 상자 없이 h3 + p로 글 흐름에 녹인다 */
	.about .qa {
		display: contents;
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
	}
	.board {
		padding: 10px;
	}
	@media (max-width: 400px) {
		.board {
			margin: 0 -8px;
			padding: 6px;
		}
	}
	.board svg {
		display: block;
		width: 100%;
		height: auto;
		touch-action: none;
		user-select: none;
		-webkit-user-select: none;
	}
	.floor {
		fill: var(--panel);
	}
	.goal {
		fill: var(--accent);
		opacity: 0.18;
	}
	/* 6-3: 진한 갈색 둥근 벽 · 금빛 지나온 길 */
	.wall,
	.frame {
		fill: none;
		stroke: #5a4632;
		stroke-width: 0.14;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.trail {
		fill: none;
		stroke: #f2c14e;
		stroke-width: 0.3;
		stroke-linecap: round;
		stroke-linejoin: round;
		opacity: 0.7;
	}
	.way {
		fill: none;
		stroke: #e0a100;
		stroke-width: 0.16;
		stroke-dasharray: 0.3 0.2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	/* 칸 사이를 미끄러지듯(cx · cy 보간), 자리 값은 속성 그대로 */
	.me {
		fill: var(--accent);
		stroke: #fff;
		stroke-width: 0.06;
		transition:
			cx 140ms var(--ease-out),
			cy 140ms var(--ease-out);
	}
	.flag {
		font-size: 0.62px;
		text-anchor: middle;
		transform-box: fill-box;
		transform-origin: 50% 100%;
		animation: bob 1.4s var(--ease-std) infinite;
	}
	@keyframes bob {
		0%,
		100% {
			transform: translateY(0) scale(1);
		}
		50% {
			transform: translateY(-0.08px) scale(1.1);
		}
	}
	.pad {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 8px;
		margin: 12px auto 0;
		max-width: 300px;
	}
	.key {
		min-height: 56px;
		padding: 8px;
		font-size: 24px;
		font-weight: 800;
	}
	.key.sub {
		font-size: 14px;
		color: var(--muted);
	}
	.card {
		padding: 24px 18px 20px;
	}
	.result {
		text-align: center;
	}
	.score {
		position: relative;
		margin: 0;
		font-size: 18px;
		font-weight: 800;
		color: var(--muted);
	}
	.score b {
		font-size: 56px;
		font-weight: 900;
		line-height: 1.1;
		color: var(--accent-text);
		font-variant-numeric: tabular-nums;
	}
	.sub {
		margin: 2px 0 0;
		font-size: 13px;
		color: var(--muted);
	}
	/* 도장처럼 찍히는 제목 */
	.ptitle {
		display: inline-block;
		margin: 14px 0 12px;
		padding: 4px 16px;
		font-size: 20px;
		font-weight: 900;
		color: var(--accent-text);
		border: 2.5px solid var(--accent);
		border-radius: var(--radius-sm);
	}
	.best {
		margin: 0 0 6px;
		font-size: 14px;
		font-weight: 700;
		color: var(--accent-text);
	}
	.wide {
		box-sizing: border-box;
		margin-top: 12px;
	}
	.alink {
		text-align: center;
	}
</style>
