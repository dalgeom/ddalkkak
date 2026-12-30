<script lang="ts">
	/**
	 * 시계 각도 계산기(12/30) — /read/clock-angle 맨 위. 네이버 90일 시계 각도 말 95가지가 996번 보이고
	 * 60번만 눌렸다. 글만 있고 바로 재 볼 것이 없었다. 바늘을 끌거나 시각을 고르면 계산 과정이 함께 나온다.
	 */
	import { track } from '$lib/analytics';
	import { anglesAt, timesFor, timeText, degText, CLOCK_PICKS, HALF_DAY } from '$lib/clockAngle';

	let t = $state(390);
	let want = $state<number | null>(15);
	let svg: SVGSVGElement | undefined = $state();
	let dragging = $state(false);
	let used = false;

	const a = $derived(anglesAt(t));
	const num = (d: number) => Number(d.toFixed(1));
	/** 두 바늘 사이 작은 쪽 부채꼴 */
	const arc = $derived.by(() => {
		const from = (a.minute - a.hour + 360) % 360 <= 180 ? a.hour : a.minute;
		const p = (deg: number) => `${100 + 30 * Math.sin((deg * Math.PI) / 180)} ${100 - 30 * Math.cos((deg * Math.PI) / 180)}`;
		return `M100 100 L${p(from)} A30 30 0 0 1 ${p(from + a.gap)} Z`;
	});
	const okWant = $derived(want !== null && want >= 0 && want <= 180);
	const found = $derived(okWant ? timesFor(want!) : []);

	function touch(how: string) {
		if (used) return;
		used = true;
		track('clock_use', { how });
	}
	function set(v: number, how: string) {
		t = ((v % HALF_DAY) + HALF_DAY) % HALF_DAY;
		touch(how);
	}
	/** 아래 목록에서 누르면 시계가 화면 밖에 있다 — 시계로 데려간다 */
	function show(v: number, how: string) {
		set(v, how);
		if (svg && svg.getBoundingClientRect().top < 0)
			svg.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
	}
	/** 분침을 끌면 12를 지날 때마다 시침도 한 시간씩 넘어간다 */
	function drag(e: PointerEvent) {
		if (!dragging || !svg) return;
		const r = svg.getBoundingClientRect();
		const deg = (Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 180) / Math.PI;
		const m = Math.round(((deg + 360) % 360) / 6) % 60;
		const step = ((m - (t % 60) + 90) % 60) - 30;
		if (step) set(t + step, 'drag');
	}
	function grab(e: PointerEvent) {
		dragging = true;
		(e.currentTarget as Element).setPointerCapture(e.pointerId);
	}
	const key = (e: KeyboardEvent) => {
		const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
		if (!d) return;
		e.preventDefault();
		set(t + d, 'key');
	};
</script>

<section class="clk" aria-labelledby="clk-h">
	<h2 id="clk-h">시계 각도 계산기</h2>
	<p class="how">초록 분침을 끌거나 시각을 고르세요. 두 바늘 사이 각도와 계산 과정이 바로 나와요.</p>

	<div class="face">
		<svg bind:this={svg} viewBox="0 0 200 200" role="group" aria-label="{timeText(t * 60)}, 두 바늘 사이 {degText(a.gap)}">
			<circle cx="100" cy="100" r="94" class="rim" />
			{#each Array(60) as _, i (i)}<line x1="100" y1="10" x2="100" y2={i % 5 ? 13 : 17} class="tick" class:big={i % 5 === 0} transform="rotate({i * 6} 100 100)" />{/each}
			<path d={arc} class="arc" />
			<line x1="100" y1="106" x2="100" y2="56" class="hh" transform="rotate({a.hour} 100 100)" />
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<g
				class="mhand"
				class:dragging
				transform="rotate({a.minute} 100 100)"
				role="slider"
				tabindex="0"
				aria-label="분침"
				aria-valuemin="0"
				aria-valuemax="719"
				aria-valuenow={t}
				aria-valuetext={timeText(t * 60)}
				onpointerdown={grab}
				onpointermove={drag}
				onpointerup={() => (dragging = false)}
				onpointercancel={() => (dragging = false)}
				onkeydown={key}
			>
				<line x1="100" y1="110" x2="100" y2="8" class="hit" />
				<line x1="100" y1="108" x2="100" y2="18" class="hand" />
				<circle cx="100" cy="14" r="8" class="knob" />
			</g>
			<circle cx="100" cy="100" r="5" class="pin" />
			{#each Array(12) as _, i (i)}<text x={100 + 68 * Math.sin((i * Math.PI) / 6)} y={100 - 68 * Math.cos((i * Math.PI) / 6)} class="n">{i || 12}</text>{/each}
		</svg>
	</div>

	<div class="pick">
		<label><select value={a.h} onchange={(e) => set(Number(e.currentTarget.value) * 60 + a.m, 'select')}>{#each Array(12) as _, i (i)}<option value={i}>{i || 12}</option>{/each}</select>시</label>
		<label><select value={a.m} onchange={(e) => set(a.h * 60 + Number(e.currentTarget.value), 'select')}>{#each Array(60) as _, i (i)}<option value={i}>{i}</option>{/each}</select>분</label>
		<output class="ans" aria-live="polite">{degText(a.gap)}</output>
	</div>

	<ol class="calc">
		<li><b>시침</b><span>30 × {a.h} + 0.5 × {a.m} = {num(a.hour)}도{a.h === 0 ? ' (12시는 0으로 세요)' : ''}</span></li>
		<li><b>분침</b><span>6 × {a.m} = {a.minute}도</span></li>
		<li>
			<b>사이</b><span
				>{num(Math.max(a.hour, a.minute))} − {num(Math.min(a.hour, a.minute))} = {num(a.diff)}도{#if a.diff > 180}, 180도가 넘으니 360 − {num(a.diff)} = <strong>{degText(a.gap)}</strong>{/if}</span
			>
		</li>
	</ol>

	<h3>자주 찾는 시각</h3>
	<div class="chips grid">
		{#each CLOCK_PICKS as p (p)}<button class="chip tap" class:on={p === t} onclick={() => show(p, 'pick')}>{timeText(p * 60)} <b>{degText(anglesAt(p).gap)}</b></button>{/each}
	</div>

	<h3>거꾸로, 이 각도가 되는 시각은?</h3>
	<div class="back">
		<label><input type="number" min="0" max="180" step="0.5" inputmode="decimal" bind:value={want} oninput={() => touch('angle')} aria-label="찾을 각도" />도</label>
		<span>{okWant ? `12시간에 ${found.length}번이에요. 누르면 시계가 가장 가까운 분으로 가요.` : '0부터 180 사이로 넣어 주세요.'}</span>
	</div>
	<div class="chips quick">
		{#each [[0, '겹칠 때'], [90, '직각'], [180, '정반대']] as [d, name] (d)}<button class="chip tap" class:on={want === d} onclick={() => { want = Number(d); touch('angle'); }}>{name} <b>{d}도</b></button>{/each}
	</div>
	{#if okWant}
		<div class="chips grid times">
			{#each found as s (s)}<button class="chip tap" onclick={() => show(Math.round(s / 60), 'found')}>{timeText(s)}</button>{/each}
		</div>
	{/if}
</section>

<style>
	.clk {
		margin-top: 20px;
		padding: 20px 18px 22px;
		background: var(--panel);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
		word-break: keep-all;
	}
	h2 {
		margin: 0 0 4px;
		font-size: 1.25rem;
		font-weight: 800;
	}
	h3 {
		margin: 22px 0 10px;
		font-size: 1rem;
		font-weight: 800;
	}
	.how {
		margin: 0 0 14px;
		font-size: 0.9375rem;
		line-height: 1.6;
		color: var(--muted);
	}
	.face {
		display: flex;
		justify-content: center;
	}
	svg {
		width: min(264px, 100%);
		height: auto;
		overflow: visible;
	}
	.rim {
		fill: var(--panel-2);
		stroke: var(--border-strong);
		stroke-width: 3;
	}
	.tick {
		stroke: var(--border-strong);
		stroke-width: 1;
	}
	.tick.big {
		stroke: var(--muted-2);
		stroke-width: 2;
	}
	.n {
		font-size: 13px;
		font-weight: 700;
		fill: var(--muted);
		text-anchor: middle;
		dominant-baseline: central;
		paint-order: stroke;
		stroke: var(--panel-2);
		stroke-width: 4px;
		pointer-events: none;
	}
	.arc {
		fill: var(--accent);
		opacity: 0.22;
	}
	.hh {
		stroke: var(--text);
		stroke-width: 6;
		stroke-linecap: round;
	}
	.mhand {
		cursor: grab;
		touch-action: none;
		outline: none;
	}
	.mhand.dragging {
		cursor: grabbing;
	}
	.mhand .hit {
		stroke: transparent;
		stroke-width: 34;
	}
	.mhand .hand {
		stroke: var(--accent);
		stroke-width: 4;
		stroke-linecap: round;
	}
	.mhand .knob {
		fill: var(--accent);
		stroke: var(--panel);
		stroke-width: 3;
		transition: r 0.15s;
	}
	.mhand.dragging .knob,
	.mhand:hover .knob {
		r: 10px;
	}
	.mhand:focus-visible .knob {
		stroke: var(--text);
	}
	.pin {
		fill: var(--text);
	}
	.pick {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 14px;
	}
	label {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		font-size: 1rem;
		font-weight: 700;
	}
	select,
	input {
		min-height: 48px;
		padding: 0 12px;
		font: inherit;
		font-size: 1.0625rem;
		font-weight: 800;
		font-variant-numeric: tabular-nums;
		color: var(--text);
		background: var(--panel);
		border: 2px solid var(--border-strong);
		border-radius: var(--radius-sm);
	}
	input {
		width: 92px;
	}
	.ans {
		min-width: 100px;
		text-align: center;
		font-size: 1.75rem;
		font-weight: 900;
		letter-spacing: -0.02em;
		font-variant-numeric: tabular-nums;
		color: var(--accent-text);
	}
	.calc {
		margin: 14px 0 0;
		padding: 12px 14px;
		list-style: none;
		background: var(--panel-2);
		border-radius: var(--radius-sm);
	}
	.calc li {
		display: flex;
		gap: 12px;
		font-size: 0.9375rem;
		line-height: 1.8;
		font-variant-numeric: tabular-nums;
	}
	.calc li > b {
		flex: none;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(116px, 1fr));
	}
	.times {
		grid-template-columns: repeat(auto-fill, minmax(98px, 1fr));
	}
	.chip {
		min-height: 44px;
		padding: 6px 12px;
		font: inherit;
		font-size: 0.875rem;
		font-weight: 600;
		font-variant-numeric: tabular-nums;
		color: var(--text);
		background: var(--panel);
		border: 2px solid var(--border-strong);
		border-radius: var(--radius-pill);
		cursor: pointer;
	}
	.grid .chip {
		padding: 6px 2px;
		white-space: nowrap;
	}
	.times .chip {
		font-size: 0.8125rem;
	}
	@media (max-width: 359px) {
		.grid .chip {
			font-size: 0.8125rem;
		}
	}
	.chip b {
		color: var(--accent-text);
	}
	.chip.on {
		border-color: var(--accent);
		background: var(--green-tint);
	}
	.back {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 8px 14px;
		margin-bottom: 12px;
		font-size: 0.875rem;
		line-height: 1.6;
		color: var(--muted);
	}
	.back label {
		color: var(--text);
	}
	.quick {
		margin-bottom: 14px;
		padding-bottom: 14px;
		border-bottom: 1px solid var(--border);
	}
	@media (prefers-reduced-motion: reduce) {
		.knob {
			transition: none;
		}
	}
</style>
