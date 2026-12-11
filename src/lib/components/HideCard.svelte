<script lang="ts">
	import { onDestroy } from 'svelte';
	import { ANIMALS, BUSH, type HideRound } from '$lib/hide';

	/**
	 * 동물 숨바꼭질 한 풀숲(2026-12-11, 단계 도전) — 「시작」을 누르면 친구들이 잠깐 고개를 내밀었다 숨는다.
	 * 자리(pos) · 누가 어디(kind) · 나온 순서(order)로 묻는다. 하트 3개, 다 잃으면 남은 친구들이 나온다.
	 * 맞힘(onsettle true) = 하트가 남은 채로 모두 찾음.
	 */
	let { round: rd, onsettle }: { round: HideRound; onsettle: (ok: boolean) => void } = $props();

	type Phase = 'ready' | 'show' | 'input' | 'end';
	let phase = $state<Phase>('ready');
	let up = $state(new Set<number>());
	let found = $state(new Set<number>());
	let badge = $state(new Map<number, number>());
	let reveal = $state(new Set<number>());
	let miss = $state<number | null>(null);
	let lives = $state(3);
	let step = $state(0);
	let endText = $state('');
	let timers: ReturnType<typeof setTimeout>[] = [];
	const later = (f: () => void, ms: number) => timers.push(setTimeout(f, ms));
	onDestroy(() => timers.forEach(clearTimeout));

	const at = new Map(rd.cells.map((k, j) => [k, j]));
	const N = rd.g * rd.g;
	const want = $derived(rd.mode === 'kind' ? rd.cells[rd.ask![step]] : rd.cells[step]);
	const askAnimal = $derived(rd.mode === 'kind' && phase === 'input' ? ANIMALS[rd.animals[rd.ask![step]]] : null);

	function start() {
		phase = 'show';
		if (rd.mode === 'order') {
			let j = 0;
			const next = () => {
				if (j >= rd.cells.length) {
					phase = 'input';
					return;
				}
				const k = rd.cells[j];
				up = new Set([k]);
				later(() => {
					up = new Set();
					j++;
					later(next, 260);
				}, rd.ms);
			};
			later(next, 300);
		} else
			later(() => {
				up = new Set(rd.cells);
				later(() => {
					up = new Set();
					later(() => (phase = 'input'), 250);
				}, rd.ms);
			}, 300);
	}
	function finish(ok: boolean) {
		phase = 'end';
		endText = ok ? (lives === 3 ? '모두 찾았어요!' : '찾았어요!') : '여기 숨어 있었어요';
		onsettle(ok);
	}
	function hit(k: number) {
		up = new Set([...up, k]);
		found = new Set([...found, k]);
	}
	function tap(k: number) {
		if (phase !== 'input' || found.has(k)) return;
		const ok = rd.mode === 'pos' ? at.has(k) : k === want;
		if (ok) {
			hit(k);
			if (rd.mode === 'order') badge = new Map(badge).set(k, step + 1);
			if (rd.mode !== 'pos') step++;
			if (found.size === rd.cells.length) finish(true);
			return;
		}
		lives--;
		miss = null;
		later(() => (miss = k), 0);
		later(() => (miss === k ? (miss = null) : null), 420);
		if (lives <= 0) {
			const rest = rd.cells.filter((c) => !found.has(c));
			reveal = new Set(rest);
			up = new Set([...up, ...rest]);
			if (rd.mode === 'order') {
				const b = new Map(badge);
				rd.cells.forEach((c, j) => !found.has(c) && b.set(c, j + 1));
				badge = b;
			}
			finish(false);
		}
	}
</script>

<div class="stat">
	<span>{rd.cells.length}마리 숨어 있어요</span>
	<span class="hearts" aria-label="하트 {lives}개">{'♥'.repeat(lives)}{'♡'.repeat(3 - lives)}</span>
</div>
<div class="ask" aria-live="polite">
	{#if phase === 'ready'}준비되면 시작을 눌러요
	{:else if phase === 'show'}잘 보세요!
	{:else if phase === 'end'}{endText}
	{:else if rd.mode === 'pos'}어디 있었을까요? ({found.size} / {rd.cells.length})
	{:else if askAnimal}<svg viewBox="0 0 100 100" class="mini">{@html askAnimal.svg}</svg><span>{askAnimal.n}는 어디 있었을까요?</span>
	{:else}나온 순서대로 눌러요 ({step + 1}번째){/if}
</div>
<div class="grid" style="grid-template-columns:repeat({rd.g},1fr)">
	{#each Array(N) as _, k (k)}
		{@const j = at.get(k)}
		<button
			type="button"
			class="hc"
			class:up={up.has(k)}
			class:found={found.has(k)}
			class:reveal={reveal.has(k)}
			class:miss={miss === k}
			aria-label="{Math.floor(k / rd.g) + 1}행 {(k % rd.g) + 1}열 풀숲"
			onclick={() => tap(k)}
		>
			{#if j !== undefined}<svg class="an" viewBox="0 0 100 100" aria-hidden="true">{@html ANIMALS[rd.animals[j]].svg}</svg>{/if}
			<svg class="bush" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">{@html BUSH}</svg>
			{#if badge.has(k)}<span class="badge">{badge.get(k)}</span>{/if}
		</button>
	{/each}
</div>
{#if phase === 'ready'}
	<div class="row"><button type="button" class="go" onclick={start}>시작</button></div>
{/if}

<style>
	.stat {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-top: 12px;
		font-size: 14px;
		font-weight: 700;
		color: var(--muted);
	}
	.hearts {
		color: var(--danger);
		letter-spacing: 2px;
		font-size: 16px;
	}
	.ask {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		min-height: 44px;
		margin: 6px 0;
		font-size: 17px;
		font-weight: 800;
		text-align: center;
		word-break: keep-all;
	}
	.mini {
		width: 40px;
		height: 40px;
		flex: none;
	}
	.grid {
		display: grid;
		gap: 8px;
		max-width: 420px;
		margin: 0 auto;
	}
	.hc {
		position: relative;
		aspect-ratio: 1;
		border-radius: 16px;
		background: linear-gradient(#d9f99d, #a3e635);
		overflow: hidden;
		border: 0;
		padding: 0;
		cursor: pointer;
		box-shadow: inset 0 -3px 0 rgba(0, 0, 0, 0.06);
		touch-action: manipulation;
	}
	.an {
		position: absolute;
		left: 10%;
		width: 80%;
		bottom: 0;
		height: 86%;
		transform: translateY(92%);
		transition: transform 0.22s ease-out;
	}
	.hc.up .an {
		transform: translateY(4%);
	}
	.bush {
		position: absolute;
		left: -6%;
		bottom: -2%;
		width: 112%;
		height: 38%;
		pointer-events: none;
	}
	.badge {
		position: absolute;
		top: 5px;
		left: 6px;
		min-width: 18px;
		height: 18px;
		line-height: 18px;
		border-radius: 9px;
		background: #1f2937;
		color: #fff;
		font-size: 12px;
		font-weight: 800;
		text-align: center;
	}
	.hc.found {
		box-shadow: inset 0 0 0 3px var(--accent);
	}
	.hc.reveal {
		box-shadow: inset 0 0 0 3px #f59e0b;
	}
	.hc.miss {
		animation: shake 0.4s;
		box-shadow: inset 0 0 0 3px var(--danger);
	}
	@keyframes shake {
		0%,
		100% {
			transform: translateX(0);
		}
		25% {
			transform: translateX(-5px);
		}
		75% {
			transform: translateX(5px);
		}
	}
	.row {
		display: flex;
		justify-content: center;
		margin-top: 12px;
	}
	.go {
		padding: 12px 28px;
		font-size: 16px;
		font-weight: 800;
		border-radius: 12px;
		background: var(--accent);
		border: 1.5px solid var(--accent);
		color: #fff;
		cursor: pointer;
	}
</style>
