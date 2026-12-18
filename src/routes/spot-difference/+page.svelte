<script lang="ts">
	import { onDestroy } from 'svelte';
	import { track } from '$lib/analytics';
	import { SCENES, RECIPES, hitR, pickDiffs } from './scenes';

	/**
	 * 틀린그림찾기(2026-12-17 → 12/18 장면형, docs/design-system.md 6-1).
	 * 시작 버튼을 누르면 장면 다섯(부엌 · 공원 · 내 방 · 바닷가 · 교실) 중 하나를 고르고, 그 장면의 바뀔 수 있는 자리 가운데
	 * 단계 수만큼(3 · 5 · 7) 뽑아 아래 그림에서만 바꾼다(scenes.ts). 두 그림 어느 쪽이든 다른 곳 반경(시각 반경 + 8, 최소 22) 안을
	 * 누르면 찾은 것으로 센다. 이미 찾은 곳만 닿으면 아무것도 안 세고, 그 밖은 헛짚음으로 센다.
	 * 각 자리의 g에 data-i · data-v(a/b) · data-x · data-y · data-r(판정 반경)를 둔다 — scripts/qa/flow.mjs가 읽는다.
	 */

	const NAMES = ['쉬움', '보통', '어려움'];
	type Phase = 'cover' | 'play' | 'done';
	type Side = 'top' | 'bottom';

	let phase = $state<Phase>('cover');
	let level = $state(0);
	let si = $state(1); // 장면 번호 — 표지 미리보기는 공원
	let diffs = $state<number[]>([]); // 바뀐 자리 번호
	let found = $state<number[]>([]);
	let miss = $state(0);
	let missAt = $state<{ x: number; y: number; k: number; side: Side } | null>(null);
	let shakeSide = $state<Side | null>(null);
	let pop = $state<{ i: number; side: Side; k: number } | null>(null);
	let hintAt = $state<number | null>(null);
	let usedHint = $state(false);
	let sec = $state(0);
	let t0 = 0;
	let tick: ReturnType<typeof setInterval> | undefined;
	let shakeT: ReturnType<typeof setTimeout> | undefined;
	let popT: ReturnType<typeof setTimeout> | undefined;

	const sc = $derived(SCENES[si]);

	function stopTick() {
		clearInterval(tick);
		tick = undefined;
	}

	function begin(lv: number) {
		stopTick();
		level = lv;
		let n = si;
		while (n === si) n = Math.floor(Math.random() * SCENES.length);
		si = n;
		diffs = pickDiffs(SCENES[n], lv);
		found = [];
		miss = 0;
		missAt = null;
		shakeSide = null;
		pop = null;
		hintAt = null;
		usedHint = false;
		sec = 0;
		phase = 'play';
		t0 = Date.now();
		tick = setInterval(() => (sec = Math.floor((Date.now() - t0) / 1000)), 500);
		track('spot_start', { level: lv + 1 });
		window.scrollTo({ top: 0 });
	}

	function tap(e: MouseEvent, side: Side) {
		if (phase !== 'play') return;
		const box = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
		const x = ((e.clientX - box.left) / box.width) * 320;
		const y = ((e.clientY - box.top) / box.height) * 240;
		const near = diffs
			.map((i) => ({ i, d: Math.hypot(sc.spots[i].x - x, sc.spots[i].y - y) }))
			.filter((h) => h.d <= hitR(sc.spots[h.i]));
		const hit = near.filter((h) => !found.includes(h.i)).sort((a, b) => a.d - b.d)[0];
		if (!hit) {
			if (near.length) return; // 이미 찾은 곳만 닿음 — 세지 않는다
			miss++;
			missAt = { x, y, k: miss, side };
			shakeSide = null;
			clearTimeout(shakeT);
			requestAnimationFrame(() => {
				shakeSide = side;
				shakeT = setTimeout(() => (shakeSide = null), 340);
			});
			return;
		}
		found = [...found, hit.i];
		pop = { i: hit.i, side, k: found.length };
		clearTimeout(popT);
		popT = setTimeout(() => (pop = null), 600);
		if (hintAt === hit.i) hintAt = null;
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

	onDestroy(() => {
		stopTick();
		clearTimeout(shakeT);
		clearTimeout(popT);
	});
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

{#snippet pic(side: Side, play: boolean)}
	<div class="pic" class:miss={play && shakeSide === side}>
		<svg
			viewBox="0 0 320 240"
			role="img"
			aria-label={side === 'top' ? '위 그림' : '아래 그림'}
			onclick={play ? (e) => tap(e, side) : undefined}
		>
			{@html sc.bg}
			{#each sc.spots as s, i (i)}
				{@const v = play && side === 'bottom' && diffs.includes(i) ? 'b' : 'a'}
				<g
					class="spot"
					class:pop-ok={play && found.includes(i)}
					data-i={i}
					data-v={v}
					data-x={s.x}
					data-y={s.y}
					data-r={hitR(s)}>{@html v === 'b' ? s.b : s.a}</g
				>
			{/each}
			{#if play}
				{#each found as i (i)}
					{@const s = sc.spots[i]}
					<circle class="found-ring" cx={s.x} cy={s.y} r={s.r + 6} />
					<circle class="found" cx={s.x} cy={s.y} r={s.r + 6} pathLength="1" />
				{/each}
				{#if hintAt !== null}
					{@const s = sc.spots[hintAt]}
					<circle class="hint-ring" cx={s.x} cy={s.y} r={hitR(s)} />
				{/if}
				{#if missAt && missAt.side === side}
					{#key missAt.k}
						<path class="miss-x" d="M{missAt.x - 7} {missAt.y - 7}l14 14m0-14l-14 14" />
					{/key}
				{/if}
			{/if}
		</svg>
		{#if play && pop && pop.side === side}
			{#key pop.k}
				<span
					class="burst"
					aria-hidden="true"
					style="left:{(sc.spots[pop.i].x / 320) * 100}%;top:{(sc.spots[pop.i].y / 240) * 100}%"
					>{#each Array(8) as _, j (j)}<i style="--i:{j}"></i>{/each}</span
				>
			{/key}
		{/if}
	</div>
{/snippet}

<div class="proot">
	{#if phase === 'cover'}
		<header class="cover">
			<h1>틀린그림찾기</h1>
			<p class="lead">
				위아래 두 그림은 거의 같지만 <b>몇 곳이 달라요</b>. 다른 곳을 찾으면 두 그림 어느 쪽이든 그 자리를
				누르세요. 다른 곳은 판마다 새로 뽑혀요.
			</p>
			<div class="preview" aria-hidden="true">
				{@render pic('top', false)}
			</div>
			<div class="levels">
				{#each RECIPES as r, i (i)}
					<button class="press lv" class:white={i > 0} onclick={() => begin(i)}
						>{NAMES[i]} <small>다른 곳 {r.length}개</small>{#if i === 0}<span class="nudge-arrow once" aria-hidden="true"
								>→</span
							>{/if}</button
					>
				{/each}
			</div>
		</header>

		<section class="article about">
			<p class="lead">
				이 틀린그림찾기는 <b>그림 다섯 장면</b>으로 놀아요. 부엌 · 공원 · 내 방 · 바닷가 · 교실을 손으로 그리듯
				굵은 갈색 선으로 그렸고, 판을 열 때마다 그중 한 장면을 고른 뒤 바꿀 곳을 새로 뽑아요.
			</p>
			<h2>판은 이렇게 만들어져요</h2>
			<p>
				장면마다 바뀔 수 있는 자리가 여덟아홉 곳씩 정해져 있어요. 부엌이라면 컵 · 냄비 · 사과 · 벽시계 · 고양이
				꼬리 · 털실 뭉치 · 접시 · 화분 잎 같은 것들이에요. 시작 버튼을 누르면 이 가운데에서 단계 수만큼을 골라
				<b>아래 그림에서만</b> 바꿔요. 위 그림과 아래 그림은 그 몇 곳만 빼고 선 하나까지 똑같아요.
			</p>
			<p>
				바뀌는 방법은 다섯 가지예요. <b>색</b>이 달라지거나, 물건 하나가 <b>빠지거나</b>, 시계 바늘 · 꼬리
				방향처럼 <b>모양</b>이 바뀌거나, 구름 · 털실처럼 <b>자리나 크기</b>가 살짝 달라지거나, 접시 · 꽃 · 책처럼
				<b>개수</b>가 하나 늘거나 줄어요. 같은 장면이 다시 나와도 고르는 곳이 매번 달라서 앞 판의 답이 그대로
				맞지는 않아요.
			</p>
			<h2>단계와 세는 법</h2>
			<ul>
				<li>쉬움은 다른 곳 3개 — 색 하나 · 빠진 것 하나 · 모양 하나예요.</li>
				<li>보통은 5개 — 색 둘에 자리 옮김이 더해져요.</li>
				<li>어려움은 7개 — 개수 바뀜 두 곳까지 들어가 꼼꼼히 세어야 해요.</li>
			</ul>
			<p>
				다른 곳 둘레를 조금 넉넉하게 잡아 두어서 손가락 끝이 살짝 빗나가도 찾은 것으로 세요. 다른 곳이 아닌 자리를
				누르면 그 자리에 ✕가 잠깐 뜨고 헛짚음이 하나 늘어요. 이미 찾은 곳을 다시 누르는 것은 헛짚음으로 세지
				않아요. 막히면 <b>힌트</b>로 남은 곳 하나에 주황 동그라미를 띄울 수 있어요. 걸린 시간과 헛짚음은 어디에도
				남기지 않으니 몇 번이든 다시 해도 돼요.
			</p>
		</section>

		<section class="article about">
			<h2>왜 바로 옆에 있는데도 안 보일까요?</h2>
			<p>
				두 그림 사이로 눈을 옮기는 사이에 앞 그림의 자잘한 것은 기억에서 금방 흐려져요. 심리학에서는 이렇게 눈앞의
				변화를 놓치는 일을 <b>변화맹</b>(change blindness)이라고 불러요. 위키백과 「Change blindness」 문서는 장면이
				바뀌는 순간 사이에 끊김이 있으면 큰 변화도 잘 못 알아챈다고 설명해요. 그래서 그림 전체를 한 번에 비교하기보다
				작은 구역을 정해 왔다 갔다 하는 편이 잘 찾혀요.
			</p>
			<h2>더 빨리 찾는 요령</h2>
			<ol class="steps">
				<li>
					<b>구역 나눠 훑기</b> — 그림을 왼쪽 위 · 오른쪽 위 · 왼쪽 아래 · 오른쪽 아래 넷으로 나누고, 한 구역씩
					위아래를 번갈아 봐요.
				</li>
				<li>
					<b>색 먼저</b> — 색이 바뀐 곳은 눈에 잘 띄니 첫 바퀴는 색만 보고, 두 번째 바퀴에 모양과 방향을 봐요.
				</li>
				<li>
					<b>빈자리 찾기</b> — 물건 하나가 빠진 곳은 위 그림에서 「아래에도 이게 있나」를 물어야 보여요.
				</li>
				<li>
					<b>세어 보기</b> — 접시 · 꽃잎 · 책처럼 같은 것이 여럿 놓인 곳은 눈으로 훑지 말고 하나씩 세어 봐요.
				</li>
			</ol>
			<div class="tip">
				<span class="label">이럴 땐</span>
				<p>
					다 찾은 줄 알았는데 남았다면 거의 늘 빠진 물건이거나 개수가 바뀐 곳이에요. 그림 가장자리와 작은 물건부터
					다시 보세요.
				</p>
			</div>
			<h2>단계는 어떻게 고르면 좋을까요?</h2>
			<p>
				처음이면 쉬움으로 누르는 법을 익히고, 헛짚음 없이 30초 안에 끝나면 보통으로 올려 보세요. 어려움은 개수가
				바뀐 곳이 섞여 있어 세어 보기를 쓰지 않으면 오래 걸려요. 힌트를 쓰지 않고 헛짚음 0으로 끝낸 판이 진짜
				기록이에요.
			</p>
			<h2>다른 눈 놀이도 해 보고 싶다면</h2>
			<p>
				풀숲에 숨은 동물 자리를 기억하는 <a href="/hide">동물 숨바꼭질</a>, 판마다 새로 만드는
				<a href="/maze">미로찾기</a>, 블록 개수를 세는 <a href="/stack">쌓기나무</a>, 매일 새로 나오는
				<a href="/">오늘의 10문제</a>도 있어요.
			</p>
		</section>
	{:else}
		<div class="topbar">
			<button class="tback" onclick={back}>← 처음</button>
			<span class="tno"
				>{NAMES[level]} · {sec}초 · 찾음 {found.length}/{diffs.length} · 헛짚음 {miss}</span
			>
		</div>
		{#if phase === 'play'}
			<p class="dots" aria-hidden="true">
				{#each diffs as _, j (j)}<i class:on={j < found.length}></i>{/each}
			</p>
			<div class="board">
				{@render pic('top', true)}
				{@render pic('bottom', true)}
			</div>
			<div class="tools">
				<button class="press white sm" onclick={hint}>힌트</button>
			</div>
		{:else}
			<div class="play-card result rise-soft">
				<p class="score">
					<b class="pop-ok">{sec}</b>초
					<span class="burst" aria-hidden="true">{#each Array(8) as _, j (j)}<i style="--i:{j}"></i>{/each}</span>
				</p>
				<p class="sub">
					{NAMES[level]} · 다른 곳 {diffs.length}개 · 헛짚음 {miss}{usedHint ? ' · 힌트 씀' : ''}
				</p>
				<h2 class="ptitle stamp">다 찾았어요!</h2>
				{#if level < RECIPES.length - 1}
					<button class="press block" onclick={() => begin(level + 1)}
						>{NAMES[level + 1]} 하기 (다른 곳 {RECIPES[level + 1].length}개)<span
							class="nudge-arrow once"
							aria-hidden="true">→</span
						></button
					>
				{/if}
				<button class="press white block" onclick={() => begin(level)}>같은 단계 새 그림</button>
				<a class="press white block alink" href="/hide">동물 숨바꼭질 하러 가기 →</a>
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
		margin-bottom: 16px;
	}
	.cover h1 {
		margin: 0 0 6px;
	}
	.preview {
		max-width: 440px;
		margin: 14px auto 0;
		pointer-events: none;
	}
	.levels {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 10px;
		margin-top: 16px;
	}
	.press.lv {
		flex-direction: column;
		gap: 2px;
		padding: 10px 6px;
		font-size: 16px;
		line-height: 1.2;
	}
	.press.lv small {
		display: block;
		font-size: 12px;
		font-weight: 700;
		opacity: 0.9;
	}
	.press.lv .nudge-arrow {
		position: absolute;
		right: 8px;
		top: 8px;
		font-size: 13px;
	}

	.about {
		margin-top: 16px;
	}

	.topbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		margin-bottom: 8px;
	}
	.tback {
		min-height: 44px;
		font-size: 14px;
		font-weight: 700;
		color: var(--muted);
		background: none;
		border: none;
		padding: 0 4px;
		cursor: pointer;
		font-family: inherit;
	}
	.tno {
		font-size: 13px;
		font-weight: 700;
		color: var(--muted);
		font-variant-numeric: tabular-nums;
		text-align: right;
	}
	.dots {
		display: flex;
		justify-content: center;
		gap: 6px;
		margin: 0 0 8px;
	}
	.dots i {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: var(--panel-2);
		box-shadow: inset 0 0 0 2px hsl(var(--shadow-color) / 0.25);
		transition: background-color 200ms var(--ease-out);
	}
	.dots i.on {
		background: var(--accent);
		box-shadow: none;
	}

	.board {
		display: grid;
		gap: 8px;
		max-width: 440px;
		margin: 0 auto;
	}
	.pic {
		position: relative;
		border-radius: 14px;
		background: var(--panel);
		box-shadow: var(--shadow-2);
		overflow: hidden;
	}
	.pic svg {
		display: block;
		width: 100%;
		height: auto;
		touch-action: manipulation;
		-webkit-tap-highlight-color: transparent;
		user-select: none;
	}
	.board .pic svg {
		cursor: pointer;
	}
	.pic.miss {
		animation: miss 320ms ease-in-out;
	}
	@keyframes miss {
		25% {
			transform: translateX(6px);
		}
		50% {
			transform: translateX(-4px);
		}
		75% {
			transform: translateX(2px);
		}
	}
	.pic .burst {
		z-index: 1;
	}

	/* 장면 선 — scenes.ts의 문자열 클래스 */
	.pic :global(.o),
	.pic :global(.t),
	.pic :global(.l),
	.pic :global(.lt) {
		stroke: #5a4632;
		stroke-linejoin: round;
		stroke-linecap: round;
	}
	.pic :global(.o),
	.pic :global(.l) {
		stroke-width: 2.5;
	}
	.pic :global(.t),
	.pic :global(.lt) {
		stroke-width: 1.6;
	}
	.pic :global(.l),
	.pic :global(.lt) {
		fill: none;
	}
	.pic :global(.sh) {
		fill: #000;
		opacity: 0.1;
	}
	.pic :global(.ck) {
		fill: #f4a6a0;
		opacity: 0.6;
	}
	.pic :global(.e) {
		fill: #5a4632;
	}
	.spot {
		transform-box: fill-box;
		transform-origin: center;
	}

	.found {
		fill: none;
		stroke: var(--accent);
		stroke-width: 3.5;
		stroke-dasharray: 1;
		stroke-dashoffset: 0;
		transform: rotate(-90deg);
		transform-box: fill-box;
		transform-origin: center;
		animation: draw 420ms var(--ease-enter) both;
	}
	@keyframes draw {
		from {
			stroke-dashoffset: 1;
		}
	}
	.found-ring {
		fill: none;
		stroke: var(--accent);
		stroke-width: 2;
		transform-box: fill-box;
		transform-origin: center;
		opacity: 0;
		animation: ring 520ms var(--ease-out) both;
	}
	@keyframes ring {
		from {
			transform: scale(1);
			opacity: 0.7;
		}
		to {
			transform: scale(1.8);
			opacity: 0;
		}
	}
	.miss-x {
		fill: none;
		stroke: var(--accent-2);
		stroke-width: 3.5;
		stroke-linecap: round;
		opacity: 0;
		animation: fade 600ms ease-out both;
	}
	@keyframes fade {
		from {
			opacity: 1;
		}
		70% {
			opacity: 1;
		}
	}
	.hint-ring {
		fill: rgba(192, 99, 46, 0.12);
		stroke: var(--accent-2);
		stroke-width: 2.5;
		stroke-dasharray: 6 5;
		transform-box: fill-box;
		transform-origin: center;
		animation: pulse 1.1s ease-in-out 3;
	}
	@keyframes pulse {
		50% {
			transform: scale(1.12);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.pic.miss,
		.found-ring,
		.hint-ring {
			animation: none;
		}
		.found {
			animation: none;
			stroke-dashoffset: 0;
		}
		.miss-x {
			animation: fade 600ms step-end both;
		}
	}

	.tools {
		display: flex;
		justify-content: center;
		margin-top: 12px;
	}

	.result {
		padding: 24px 20px 20px;
		display: grid;
		gap: 10px;
		text-align: center;
	}
	.score {
		position: relative;
		margin: 0;
		font-size: 18px;
		font-weight: 700;
	}
	.score b {
		display: inline-block;
		font-size: 48px;
		color: var(--accent-text);
		font-variant-numeric: tabular-nums;
	}
	.sub {
		margin: 0;
		font-size: 14px;
		color: var(--muted);
	}
	.ptitle {
		justify-self: center;
		display: inline-block;
		margin: 6px 0 8px;
		font-size: 22px;
	}
	.alink {
		text-decoration: none;
	}
</style>
