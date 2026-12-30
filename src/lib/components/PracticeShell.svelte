<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { track } from '$lib/analytics';

	/**
	 * 놀이 탭 연습 판(11/25) — /sudoku · /scramble · /equation이 같이 쓴다.
	 * 몇 번째 판인지(k)는 이 기기에만 남긴다. 판 자체는 쪽이 k로 만들고 card 조각으로 넘긴다.
	 */
	type Ctx = { judged: boolean; onwrong: (why?: string | null) => void; onsolve: () => void };
	let {
		kind,
		k = $bindable(0),
		over = false,
		label,
		card,
		explain
	}: { kind: string; k?: number; over?: boolean; label: string; card: Snippet<[Ctx]>; explain: Snippet } = $props();

	const KEY = `ddal.practice.${kind}`;
	let ready = $state(false);
	let judged = $state(false);
	let solved = $state(false);
	let msg = $state('');

	onMount(() => {
		try {
			const v = Number(localStorage.getItem(KEY));
			if (Number.isInteger(v) && v > 0) k = v;
		} catch {}
		ready = true;
		track('practice_start', { kind, k });
	});

	// 틀릴 때마다 문구를 한 번 흔든다(표시만, 판정과 무관)
	let wrongN = $state(0);
	const onwrong = (why?: string | null) => {
		msg = why || '아직이에요 — 다시 들여다볼까요?';
		wrongN += 1;
	};
	const onsolve = () => {
		judged = true;
		solved = true;
		msg = '';
		track('practice_solve', { kind, k });
	};
	function reveal() {
		judged = true;
		msg = '';
	}
	function next() {
		k += 1;
		try {
			localStorage.setItem(KEY, String(k));
		} catch {}
		judged = false;
		solved = false;
		msg = '';
		scrollTo({ top: 0 });
	}
</script>

{#if ready}
	{#if over}
		<section class="card rise-soft">
			<h2>준비된 판을 다 풀었어요</h2>
			<p class="note">새 판은 계속 붙여요. 그동안 오늘의 10문제를 풀어 보세요.</p>
		</section>
	{:else}
		<section class="card play">
			<span class="kicker">{label}</span>
			{#key k}<div class="q-enter">{@render card({ judged, onwrong, onsolve })}</div>{/key}
			<p class="msg" aria-live="assertive">{#if msg}{#key wrongN}<span class:shake={wrongN > 0}>{msg}</span>{/key}{/if}</p>
			{#if judged}
				<div class="exp rise" class:ok={solved}><b class:pop-ok={solved}>{solved ? '맞았어요!' : '정답과 풀이'}</b> {@render explain()}</div>
				<button class="big press block rise" style="--i:1" type="button" onclick={next}>다음 판</button>
			{:else}
				<button class="ghost" type="button" onclick={reveal}>답 보기</button>
			{/if}
		</section>
	{/if}
{/if}

<style>
	/* 그림자 카드(테두리 없음) — 디자인 3장 .play-card와 같은 면 */
	.card { margin-top: 14px; padding: 16px 16px 18px; border-radius: var(--radius-lg); background: var(--panel); box-shadow: var(--shadow-2); }
	.card h2 { font-size: 18px; font-weight: 900; margin-bottom: 6px; }
	.kicker { display: inline-block; font-size: 12.5px; font-weight: 800; color: var(--green-tint-ink); background: var(--green-tint); border-radius: var(--radius-pill); padding: 4px 10px; margin-bottom: 10px; }
	.note { color: var(--muted); font-size: 15px; line-height: 1.6; word-break: keep-all; }
	.msg { color: var(--wrong-ink); font-weight: 700; margin-top: 10px; word-break: keep-all; }
	.msg:empty { margin: 0; }
	.msg span { display: inline-block; }
	.exp { margin-top: 12px; padding: 12px 14px; border-radius: var(--radius-sm); background: var(--panel-2); font-size: 15px; line-height: 1.6; word-break: keep-all; }
	.exp.ok { background: var(--green-tint); }
	.exp.ok > b { display: inline-block; color: var(--green-tint-ink); }
	.exp :global(.eqstep) { display: block; margin-top: 4px; }
	.big { margin-top: 14px; }
	.ghost { display: block; width: 100%; min-height: 44px; margin-top: 8px; background: none; border: 0; border-radius: var(--radius-sm); color: var(--muted); font-size: 15px; text-decoration: underline; text-underline-offset: 3px; transition: transform var(--dur-press) var(--ease-out); }
	.ghost:active { transform: scale(0.97); }
</style>
