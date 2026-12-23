<script lang="ts">
	import { track } from '$lib/analytics';
	import { GROUPS11, NETS11, PIP_SPOTS, upright, type Side } from '$lib/nets11';
	import { parseNet, type Cell } from '$lib/cubenet';
	import CubeFold from '$lib/components/CubeFold.svelte';
	import PrintSheet from '$lib/components/PrintSheet.svelte';
	import OtherGames from '$lib/components/OtherGames.svelte';

	/*
	 * 주사위 전개도 11가지(2026-12-23) — 골라서 접어 보고 도안으로 뽑는 도구.
	 * 왜: 「주사위 전개도」로는 네이버 첫 화면에 드는데 「정육면체 전개도 11가지 · 사이트」 「주사위 전개도 도안」에는 없다.
	 * 「왜 11가지인가」는 /read/eleven-nets, 「문제 푸는 법」은 /cubenet/guide가 맡는다. 여기는 만지고 뽑는 쪽이다.
	 * 계측: nets_pick · nets_fold · nets_mark · nets_print
	 */
	type Mode = 'pips' | 'pair' | 'blank';
	const MODES: { id: Mode; name: string }[] = [
		{ id: 'pips', name: '주사위 눈' },
		{ id: 'pair', name: '짝 색' },
		{ id: 'blank', name: '빈 칸' }
	];
	const PAIR_COLOR = ['#ffd3b0', '#c4dcf5', '#cfe8bd'];
	const pairOf = (pip: number) => Math.min(pip, 7 - pip) - 1;

	let cur = $state(0);
	let mode = $state<Mode>('pips');
	let t = $state(0);
	let smooth = $state(true);
	/** 손으로 돌린 각도. 안 돌렸으면 접히는 만큼 저절로 비스듬해진다 */
	let turned = $state<{ x: number; y: number } | null>(null);
	const net = $derived(NETS11[cur]);
	const rotX = $derived(turned ? turned.x : -24 * t);
	const rotY = $derived(turned ? turned.y : -36 * t);
	const folded = $derived(t > 0.5);

	function pick(i: number) {
		if (i === cur) return;
		cur = i;
		t = 0;
		turned = null;
		smooth = true;
		track('nets_pick', { n: i + 1 });
	}
	function toggle() {
		smooth = true;
		if (folded) turned = null;
		t = folded ? 0 : 1;
		if (t) track('nets_fold', { n: cur + 1 });
	}
	function setMode(m: Mode) {
		mode = m;
		track('nets_mark', { mode: m });
	}
	function print() {
		track('nets_print', { n: cur + 1, mode });
		window.print();
	}

	let drag: { x: number; y: number; rx: number; ry: number } | null = null;
	function down(e: PointerEvent) {
		drag = { x: e.clientX, y: e.clientY, rx: rotX, ry: rotY };
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	}
	function move(e: PointerEvent) {
		if (!drag) return;
		turned = { x: drag.rx - (e.clientY - drag.y) * 0.6, y: drag.ry + (e.clientX - drag.x) * 0.6 };
	}
	function up() {
		drag = null;
	}

	const NO: { rows: string[]; why: string }[] = [
		{ rows: ['######'], why: '다섯 칸 이상 한 줄이면 다섯째 칸이 첫 칸 자리로 돌아와 겹쳐요.' },
		{ rows: ['###', '###'], why: '네 칸이 2×2로 뭉치면 가운데 점에서 접을 수가 없어요.' },
		{ rows: ['#..#', '####'], why: '네 칸 띠에서 두 날개가 같은 쪽에 있어 뚜껑 하나가 겹치고 하나는 비어요.' }
	];
	const box = (cells: Cell[]) => `-0.06 -0.06 ${Math.max(...cells.map((c) => c.c)) + 1.12} ${Math.max(...cells.map((c) => c.r)) + 1.12}`;

	// 인쇄 — 한 칸 42mm. 붙는 변 일곱 쌍에 풀칠 날개 하나씩
	const MM = 42;
	const PAD = 0.26;
	const sheet = $derived(upright(net));
	const EDGE: Record<Side, [number, number, number, number]> = { n: [0, 0, 1, 0], e: [1, 0, 1, 1], s: [1, 1, 0, 1], w: [0, 1, 0, 0] };
	const OUT: Record<Side, [number, number]> = { n: [0, -1], e: [1, 0], s: [0, 1], w: [-1, 0] };
	function tabPath(side: Side): string {
		const [x1, y1, x2, y2] = EDGE[side];
		const [ox, oy] = OUT[side];
		const [dx, dy] = [x2 - x1, y2 - y1];
		// 옆 날개와 겹치지 않게 깊이(0.2)보다 안쪽 들임(0.23)을 크게
		return `M${x1} ${y1} L${x1 + dx * 0.23 + ox * 0.2} ${y1 + dy * 0.23 + oy * 0.2} L${x2 - dx * 0.23 + ox * 0.2} ${y2 - dy * 0.23 + oy * 0.2} L${x2} ${y2}`;
	}
	const outer = $derived(
		sheet.cells.flatMap((c, i) =>
			(['n', 'e', 's', 'w'] as Side[])
				.filter((s) => !sheet.cells.some((o) => o.r === c.r + OUT[s][1] && o.c === c.c + OUT[s][0]))
				.map((side) => ({ c, side, tab: sheet.tabs.some((x) => x.cell === i && x.side === side) }))
		)
	);

	const ld = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: '주사위 전개도 11가지',
		url: 'https://ddalkkak.app/cubenet/nets',
		applicationCategory: 'EducationalApplication',
		operatingSystem: 'Web',
		inLanguage: 'ko',
		isAccessibleForFree: true,
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
		description: '정육면체 전개도 11가지를 화면에서 접어 보고, 풀칠 날개가 달린 주사위 도안을 A4로 인쇄하는 무료 도구.'
	});
</script>

<svelte:head>
	<title>주사위 전개도 11가지 — 정육면체 접어 보기 · 도안 인쇄 | 딸깍</title>
	<meta
		name="description"
		content="정육면체 전개도 11가지 종류를 하나씩 골라 화면에서 접어 보세요. 마주 보는 면을 색으로 확인하고, 풀칠 날개가 달린 주사위 전개도 도안을 A4로 바로 인쇄할 수 있어요. 무료, 가입 없음."
	/>
	<link rel="canonical" href="https://ddalkkak.app/cubenet/nets" />
	<meta property="og:title" content="주사위 전개도 11가지 — 접어 보고 인쇄하기" />
	<meta property="og:description" content="정육면체 전개도 11가지를 화면에서 접어 보고 도안으로 뽑아요." />
	<meta property="og:url" content="https://ddalkkak.app/cubenet/nets" />
	{@html `<script type="application/ld+json">${ld}</` + `script>`}
</svelte:head>

{#snippet face(pip: number, m: Mode)}
	{#if m === 'pair'}<rect width="1" height="1" fill={PAIR_COLOR[pairOf(pip)]} />{/if}
	{#if m !== 'blank'}
		{#each PIP_SPOTS[pip] as [cx, cy], i (i)}<circle {cx} {cy} r={pip === 1 ? 0.13 : 0.085} fill={pip === 1 ? '#d9482b' : '#2b2620'} />{/each}
	{/if}
{/snippet}
{#snippet mark(pip: number)}{@render face(pip, mode)}{/snippet}

<article>
	<header class="cover">
		<nav class="crumb" aria-label="위치">
			<a href="/cubenet">전개도</a><span aria-hidden="true">›</span><span>11가지</span>
		</nav>
		<h1><span class="kicker">주사위 전개도 11가지</span>골라서 접어 보고<br /><b>종이로 뽑아요</b></h1>
		<p class="lead">정육면체를 펼치는 방법은 딱 11가지예요. 하나를 골라 화면에서 접어 보고, 마음에 드는 도안은 A4로 인쇄하세요.</p>
	</header>

	<section class="tool" aria-label="전개도 접어 보기">
		<div class="marks" role="group" aria-label="면 그림">
			{#each MODES as m (m.id)}
				<button class="tap" aria-pressed={mode === m.id} onclick={() => setMode(m.id)}>{m.name}</button>
			{/each}
		</div>
		<div
			class="stage"
			onpointerdown={down}
			onpointermove={move}
			onpointerup={up}
			onpointercancel={up}
			role="img"
			aria-label="{cur + 1}번 전개도가 접히는 모습. 끌어서 돌릴 수 있어요."
		>
			{#key cur}
				<div class="pop-in" class:instant={!smooth} style:transform="scale({1 + 0.75 * t})"><CubeFold cells={net.cells} faceOf={net.pips} {t} {rotX} {rotY} {smooth} size={48} {mark} /></div>
			{/key}
			<span class="no">{cur + 1}<small>/11</small></span>
		</div>
		<label class="slide">
			<span>펼침</span>
			<input type="range" min="0" max="1" step="0.01" bind:value={t} oninput={() => (smooth = false)} aria-label="접는 정도" />
			<span>접힘</span>
		</label>
		<p class="line" aria-live="polite">{net.line}</p>
		<div class="acts">
			<button class="press block" id="fold" onclick={toggle}>{folded ? '다시 펼치기' : '접어 보기'}</button>
			<button class="press white block" id="print" onclick={print}>도안 인쇄</button>
		</div>
	</section>

	<section class="picker" aria-label="전개도 고르기">
		{#each GROUPS11 as g (g.id)}
			<div class="grp g{g.id}">
				<h2>{g.name}<span>{g.desc}</span></h2>
				<div class="thumbs">
					{#each NETS11 as n, i (i)}
						{#if n.group === g.id}
							<button class="thumb tap" class:on={cur === i} aria-pressed={cur === i} aria-label="{i + 1}번 전개도" onclick={() => pick(i)}>
								<svg viewBox={box(n.cells)} aria-hidden="true">
									{#each n.cells as c, k (k)}<rect x={c.c} y={c.r} width="1" height="1" rx="0.08" />{/each}
								</svg>
							</button>
						{/if}
					{/each}
				</div>
			</div>
		{/each}
	</section>

	<section class="sec article">
		<h2>11가지를 빠뜨리지 않고 세는 순서</h2>
		<p>모양을 통째로 외우면 한두 개가 빠지기 쉬워요. <b>가장 긴 띠가 몇 칸인지</b>로 나누면 순서대로 나와요.</p>
		<ol class="steps">
			<li>
				<b>네 칸 띠 — 6가지.</b> 띠는 옆면 넷이 되고 위아래에 뚜껑이 하나씩 붙어요. 위 네 자리, 아래 네 자리를 짝지으면 16가지인데, 뒤집거나
				돌려서 같은 것을 묶으면 여섯이 남아요.
			</li>
			<li><b>세 칸 띠 — 3가지.</b> 띠의 한쪽 끝에 두 칸을 매달아 두고, 남은 한 칸을 반대편 세 자리 중 어디에 붙이느냐로 갈려요.</li>
			<li><b>두 칸씩 계단 — 1가지.</b> 두 칸, 두 칸, 두 칸이 한 칸씩 밀려 내려가요.</li>
			<li><b>세 칸씩 두 줄 — 1가지.</b> 세 칸 띠 둘이 끝에서만 맞물려요. 길쭉해서 안 접힐 것 같지만 접혀요.</li>
		</ol>
		<p>
			정사각형 여섯 개를 이어 붙인 모양은 돌리고 뒤집어 같은 것을 빼도 35가지예요. 그중 11가지만 정육면체가 돼요. 왜 하필 11인지, 방향까지
			따로 세면 왜 64가 되는지는 <a href="/read/eleven-nets">정육면체 전개도는 왜 11가지뿐일까</a>에 적어 두었어요.
		</p>
	</section>

	<section class="sec article">
		<h2>여섯 칸인데 접히지 않는 모양</h2>
		<p>「전개도가 아닌 것」을 고르는 문제라면 이 셋부터 보세요. 정사각형 여섯 개로 만든 35가지 중 접히지 않는 것은
			24가지인데, 아래 셋에 걸리는 것이 17가지예요.</p>
		<ul class="nos">
			{#each NO as x (x.why)}
				{@const cells = parseNet(x.rows)}
				<li>
					<svg viewBox={box(cells)} aria-hidden="true">{#each cells as c, k (k)}<rect x={c.c} y={c.r} width="1" height="1" rx="0.08" />{/each}</svg>
					<span>{x.why}</span>
				</li>
			{/each}
		</ul>
		<p class="after">
			남는 7가지는 모두 가장 긴 띠가 세 칸이에요. 그럴 땐 위의 2 · 3 · 1 셋과 3 · 3 하나, 네 그림과 견줘 보세요. 돌리고 뒤집어도 넷 중 하나와
			겹치지 않으면 접히지 않아요.
		</p>
	</section>

	<section class="sec article">
		<h2>도안으로 주사위 만들기</h2>
		<ol class="steps">
			<li><b>크기는 100%로.</b> 인쇄 창에서 「실제 크기」를 고르면 한 면이 4.2cm예요. 도톰한 종이가 좋아요.</li>
			<li><b>실선은 자르고 점선은 접어요.</b> 자를 대고 볼펜으로 점선을 한 번 그어 두면 모서리가 반듯하게 서요.</li>
			<li><b>날개 일곱 개에 풀칠해요.</b> 맞붙는 변마다 날개를 하나씩만 달아 두어서 남거나 모자라지 않아요. 마지막 뚜껑은 맨 나중에 붙이세요.</li>
		</ol>
		<p>
			주사위 눈은 <b>마주 보는 두 면을 더하면 7</b>이 되게 놓여 있어요. 「빈 칸」으로 뽑아 아이가 눈을 직접 그려 넣게 하면, 접기 전에 어느
			면끼리 마주 보는지 스스로 따져 보게 돼요. 다 그린 뒤 「짝 색」으로 바꿔 답을 맞춰 보세요.
		</p>
	</section>

	<nav class="next" aria-label="이어서 하기">
		<a class="press block" href="/cubenet">전개도 문제 풀러 가기 <span class="nudge-arrow" aria-hidden="true">→</span></a>
		<a class="press white block" href="/cubenet/guide">마주 보는 면 찾는 법</a>
	</nav>

	<OtherGames current="cube" />
</article>

<PrintSheet>
	<div class="paper">
		<h1>주사위 전개도 {cur + 1}번</h1>
		<p>실선은 자르고, 점선은 접고, 회색 날개에 풀칠하세요. 이름:</p>
		<svg
			class="net"
			viewBox="{-PAD} {-PAD} {sheet.cols + PAD * 2} {sheet.rows + PAD * 2}"
			style="width:{(sheet.cols + PAD * 2) * MM}mm;height:{(sheet.rows + PAD * 2) * MM}mm;max-width:none !important"
		>
			{#each outer.filter((o) => o.tab) as o, i (i)}
				<path class="glue" transform="translate({o.c.c},{o.c.r})" d={tabPath(o.side)} fill="#ececec" stroke="#000" stroke-width="0.012" />
			{/each}
			{#each sheet.cells as c, i (i)}
				<g class="pface" transform="translate({c.c},{c.r})">
					<rect width="1" height="1" fill="#fff" />
					{@render face(sheet.pips[i], mode)}
					<rect width="1" height="1" fill="none" stroke="#777" stroke-width="0.01" stroke-dasharray="0.04 0.03" />
				</g>
			{/each}
			{#each outer.filter((o) => !o.tab) as o, i (i)}
				{@const e = EDGE[o.side]}
				<line x1={o.c.c + e[0]} y1={o.c.r + e[1]} x2={o.c.c + e[2]} y2={o.c.r + e[3]} stroke="#000" stroke-width="0.016" stroke-linecap="round" />
			{/each}
		</svg>
		<p class="src">ddalkkak.app/cubenet/nets — 전개도 11가지 접어 보기</p>
	</div>
</PrintSheet>

<style>
	.tool {
		background: var(--panel);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
		padding: 14px;
		margin-top: 18px;
	}
	/* 면 그림 고르기 — 한 덩어리 전환 단추 */
	.marks {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 4px;
		padding: 4px;
		background: var(--panel-2);
		border-radius: var(--radius-pill);
	}
	.marks button {
		min-height: 40px;
		border: 0;
		border-radius: var(--radius-pill);
		background: transparent;
		font: inherit;
		font-size: 14px;
		font-weight: 700;
		color: var(--muted);
		cursor: pointer;
	}
	.marks button[aria-pressed='true'] {
		background: var(--panel);
		color: var(--ink-strong);
		box-shadow: var(--shadow-1);
	}
	.stage {
		position: relative;
		margin-top: 12px;
		background: radial-gradient(circle at 50% 40%, var(--panel) 0%, var(--panel-2) 75%);
		border-radius: var(--radius-md);
		box-shadow: inset 0 1px 3px hsl(var(--shadow-color) / 0.1);
		overflow: hidden;
		touch-action: pan-y;
		cursor: grab;
		user-select: none;
	}
	.stage:active {
		cursor: grabbing;
	}
	.pop-in {
		animation: pop-in 320ms var(--ease-out) both;
		/* 접으면 작아 보여서 접히는 만큼 다가간다 — 면이 접히는 1.8초에 맞춘다 */
		transition: transform 1.8s cubic-bezier(0.33, 0, 0.2, 1);
	}
	.pop-in.instant {
		transition: none;
	}
	@keyframes pop-in {
		from {
			opacity: 0;
			scale: 0.86;
		}
	}
	.no {
		position: absolute;
		top: 10px;
		left: 14px;
		font-size: 20px;
		font-weight: 900;
		color: var(--ink-strong);
	}
	.no small {
		font-size: 12px;
		font-weight: 700;
		color: var(--muted-2);
	}
	.slide {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-top: 12px;
		font-size: 12.5px;
		font-weight: 700;
		color: var(--muted);
	}
	.slide input {
		flex: 1;
		min-width: 0;
		height: 32px;
		accent-color: var(--accent);
	}
	.slide span {
		flex: none;
	}
	.line {
		margin: 8px 2px 14px;
		min-height: 3.1em;
		font-size: 14.5px;
		line-height: 1.55;
		color: var(--text);
		word-break: keep-all;
	}
	.acts {
		display: grid;
		grid-template-columns: 1.4fr 1fr;
		gap: 10px;
	}
	.acts .press {
		min-height: 52px;
		margin: 0;
	}

	.picker {
		display: grid;
		grid-template-columns: 3fr 1fr 1.15fr;
		gap: 16px 10px;
		margin: 22px 0 26px;
	}
	.g141 {
		grid-column: 1 / -1;
	}
	.picker h2 {
		margin: 0 0 8px;
		font-size: 14px;
		font-weight: 800;
		color: var(--ink-strong);
		white-space: nowrap;
	}
	.picker h2 span {
		margin-left: 6px;
		font-size: 12px;
		font-weight: 600;
		color: var(--muted-2);
	}
	.g222 h2 span,
	.g33 h2 span {
		display: none;
	}
	.thumbs {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 8px;
	}
	.g222 .thumbs,
	.g33 .thumbs {
		grid-template-columns: 1fr;
	}
	.thumb {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 68px;
		padding: 8px;
		background: var(--panel);
		border: 0;
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-1);
		cursor: pointer;
	}
	.thumb svg {
		width: 100%;
		height: 100%;
		max-width: 76px;
	}
	.thumb rect {
		fill: var(--panel-2);
		stroke: var(--muted-2);
		stroke-width: 0.07;
		transition: fill 160ms;
	}
	.thumb.on {
		box-shadow:
			0 0 0 2.5px var(--accent),
			var(--shadow-1);
	}
	.thumb.on rect {
		fill: var(--accent);
		stroke: var(--panel);
	}
	@media (min-width: 640px) {
		.g141 .thumbs {
			grid-template-columns: repeat(6, 1fr);
		}
	}

	.sec h2 {
		font-size: 19px;
		font-weight: 800;
		margin: 0 0 12px;
		word-break: keep-all;
	}
	.sec p {
		margin: 0 0 1em;
		font-size: 16px;
		line-height: 1.75;
		word-break: keep-all;
	}
	.sec p:last-child {
		margin-bottom: 0;
	}
	.nos {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 8px;
	}
	.nos li {
		display: flex;
		align-items: center;
		gap: 14px;
		margin: 0;
		padding: 12px 14px;
		background: var(--panel-2);
		border-radius: var(--radius-sm);
		font-size: 14.5px;
		line-height: 1.6;
		word-break: keep-all;
	}
	.nos li::before {
		display: none;
	}
	.nos svg {
		flex: none;
		width: 84px;
		height: 40px;
	}
	.nos rect {
		fill: var(--panel);
		stroke: var(--accent-2);
		stroke-width: 0.08;
	}
	.after {
		margin-top: 14px !important;
	}
	.next {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin: 22px 0 8px;
	}
	.next a {
		min-height: 54px;
		text-decoration: none;
	}
	@media (prefers-reduced-motion: reduce) {
		.pop-in {
			animation: none;
			transition: none;
		}
	}

	.paper h1 {
		margin: 0 0 2mm;
		font-size: 16pt;
	}
	.paper p {
		margin: 0 0 3mm;
		font-size: 10pt;
	}
	.paper .net {
		display: block;
		margin: 0 auto;
	}
	.paper .src {
		margin: 3mm 0 0;
		font-size: 8.5pt;
		color: #666;
	}
</style>
