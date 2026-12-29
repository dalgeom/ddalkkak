<script lang="ts">
	/* /read/zodiac-year 맨 위 띠 계산기(2026-12-29). 연도만 고르면 되고, 설날 앞에 태어났는지만 한 번 더 묻는다.
	   값은 이 화면에서만 셈한다 — 저장도 전송도 하지 않는다(통계에는 「한 번 써 봤다」만 남긴다). */
	import { seenOnce, track } from '$lib/analytics';
	import { ANIMALS, FACES, FIRST_YEAR, LAST_YEAR, eveOf, ganjiOf, inRange, sameAnimal, seollal, zodiacYear } from '$lib/zodiac';

	let year = $state(2027);
	let text = $state('2027');
	let before = $state(false);
	let used = false;

	const bad = $derived(text.length >= 4 && !inRange(Number(text)));
	const y = $derived(zodiacYear(year, before));
	const g = $derived(ganjiOf(y));
	const s = $derived(seollal(year)!);
	const eve = $derived(eveOf(year)!);
	const same = $derived(sameAnimal(y));

	function use() {
		if (used) return;
		used = true;
		track('zodiac_use');
	}
	function set(v: number) {
		if (!inRange(v)) return;
		year = v;
		text = String(v);
		before = false;
		use();
	}
	// bind라야 한다 — 느린 휴대폰에서 화면이 준비되기 전에 적은 해도 버려지지 않는다
	function typed(v: string) {
		text = v.replace(/\D/g, '').slice(0, 4);
		if (text.length === 4) set(Number(text));
	}
</script>

<section class="sec zplay" use:seenOnce={'zodiac_seen'} aria-label="띠 계산기">
	<div class="year">
		<button type="button" class="press white sm" aria-label="한 해 앞" disabled={year <= FIRST_YEAR} onclick={() => set(year - 1)}>−</button>
		<label>
			<span>태어난 해</span>
			<input inputmode="numeric" maxlength="4" autocomplete="off" bind:value={() => text, typed} onfocus={(e) => e.currentTarget.select()} onblur={() => (text = String(year))} aria-invalid={bad} />
		</label>
		<button type="button" class="press white sm" aria-label="한 해 뒤" disabled={year >= LAST_YEAR} onclick={() => set(year + 1)}>+</button>
	</div>
	{#if bad}<p class="warn" role="alert">{FIRST_YEAR}년부터 {LAST_YEAR}년까지 볼 수 있어요</p>{/if}

	<div class="when" role="group" aria-label="설날 앞뒤">
		<button type="button" class:on={!before} aria-pressed={!before} onclick={() => { before = false; use(); }}><b>설날부터</b><span>{s.m}월 {s.d}일 ~</span></button>
		<button type="button" class:on={before} aria-pressed={before} onclick={() => { before = true; use(); }}><b>설날 앞</b><span>~ {eve.m}월 {eve.d}일</span></button>
	</div>

	<div class="out" aria-live="polite">
		{#key y}
			<span class="face pop-ok" aria-hidden="true">{g.face}</span>
		{/key}
		<p class="ans"><b>{g.animal}띠</b></p>
		<p class="sub">{g.name}년({g.hanja}年) · {g.color} {g.animal}의 해</p>
	</div>

	<div class="same">
		<span>같은 띠</span>
		<div class="years">
			{#each same as v (v)}
				<button type="button" class:now={v === y} onclick={() => set(v)}>{v}</button>
			{/each}
		</div>
	</div>

	<div class="ring" aria-hidden="true">
		{#each ANIMALS as a, i (a)}<span class:on={i === g.branch}>{FACES[i]}</span>{/each}
	</div>
	<p class="note">적은 해는 저장하지 않고 이 화면에서만 계산해요.</p>
</section>

<style>
	.zplay {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 12px;
		margin-top: 18px;
		padding: 18px 16px 14px;
		background: var(--panel);
		border: 1.5px solid var(--border-strong);
		border-radius: var(--radius-md);
	}
	.year {
		display: flex;
		align-items: flex-end;
		justify-content: center;
		gap: 10px;
	}
	.year > button {
		min-width: 48px;
		min-height: 48px;
		padding: 0;
		font-size: 22px;
		font-weight: 800;
	}
	.year label {
		display: grid;
		gap: 4px;
		text-align: center;
		font-size: 13px;
		font-weight: 700;
		color: var(--muted);
	}
	.year input {
		box-sizing: border-box;
		width: 128px;
		min-height: 52px;
		border-radius: var(--radius-sm);
		border: 1.5px solid var(--border-strong);
		background: var(--panel-2);
		color: var(--text);
		font-size: 28px;
		font-weight: 900;
		text-align: center;
		font-variant-numeric: tabular-nums;
	}
	.year input:focus {
		outline: none;
		border-color: var(--accent);
		box-shadow: 0 0 0 3px var(--green-tint);
	}
	.warn {
		margin: 0;
		font-size: 13px;
		font-weight: 700;
		text-align: center;
		color: var(--danger);
	}
	.when {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 4px;
		padding: 4px;
		background: var(--panel-2);
		border-radius: var(--radius-sm);
	}
	.when button {
		display: grid;
		gap: 1px;
		min-height: 48px;
		padding: 6px 4px;
		border: 0;
		border-radius: calc(var(--radius-sm) - 3px);
		background: none;
		color: var(--muted);
		font-size: 14px;
		cursor: pointer;
		transition: background var(--dur-tap, 120ms) var(--ease-out, ease-out);
	}
	.when button.on {
		background: var(--panel);
		color: var(--text);
		box-shadow: 0 1px 4px rgb(0 0 0 / 0.12);
	}
	.when span {
		font-size: 12.5px;
		font-variant-numeric: tabular-nums;
	}
	.out {
		display: grid;
		justify-items: center;
		gap: 2px;
		padding: 6px 0;
		text-align: center;
	}
	.face {
		font-size: 60px;
		line-height: 1.15;
	}
	.ans {
		margin: 0;
		font-size: 26px;
		font-weight: 900;
	}
	.sub {
		margin: 0;
		font-size: 14.5px;
		color: var(--muted);
		word-break: keep-all;
	}
	.same > span {
		display: block;
		margin-bottom: 6px;
		font-size: 13px;
		font-weight: 700;
		color: var(--muted);
	}
	.years {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(54px, 1fr));
		gap: 6px;
	}
	.years button {
		min-height: 40px;
		padding: 0;
		border: 1px solid var(--border-strong);
		border-radius: 10px;
		background: var(--panel);
		color: var(--text);
		font-size: 14px;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
		cursor: pointer;
	}
	.years button.now {
		border-color: var(--accent);
		background: var(--correct-bg);
		color: var(--accent-text);
	}
	.ring {
		display: grid;
		grid-template-columns: repeat(12, minmax(0, 1fr));
		font-size: clamp(13px, 4.3vw, 17px);
		text-align: center;
	}
	.ring span {
		opacity: 0.32;
		transition: opacity 160ms var(--ease-out, ease-out), transform 160ms var(--ease-out, ease-out);
	}
	.ring .on {
		opacity: 1;
		transform: translateY(-3px) scale(1.25);
	}
	.note {
		margin: 0;
		font-size: 12.5px;
		text-align: center;
		color: var(--muted-2);
		word-break: keep-all;
	}
	@media (prefers-reduced-motion: reduce) {
		.ring span {
			transition: none;
		}
	}
</style>
