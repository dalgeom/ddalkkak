<script lang="ts">
	import { onMount, onDestroy, tick } from 'svelte';
	import { browser } from '$app/environment';
	import type { Problem } from '$lib/problems';
	import { isCorrectText, answerPlaceholder, pickOptions, isCloseAnswer, hintUnlocked, displayChoices } from '$lib/game';
	import { wrongNote } from '$lib/wrongNotes';
	import PickChips from '$lib/components/PickChips.svelte';
	import SevenSeg from '$lib/components/SevenSeg.svelte';
	import ColorBlocks from '$lib/components/ColorBlocks.svelte';
	import Glyph from '$lib/components/Glyph.svelte';
	import Figure from '$lib/components/Figure.svelte';
	import ExampleList from '$lib/components/ExampleList.svelte';

	/**
	 * 발견형 한 문제 풀기(2026-10-20, 단계 도전용). 판정 · 힌트 규칙은 무한 연습(/play)과 같다 —
	 * game.ts isCorrectText · isCloseAnswer · hintUnlocked(힌트는 10초 · 25초 또는 오답 뒤에 열린다).
	 * 보기형은 두 번 틀리면 정답을 보여 준다. 다 끝나면 onsettle로 결과를 넘기고 「다음」은 부모가 그린다.
	 * 문제를 바꿀 때는 {#key}로 새로 만든다(상태를 안에 둔다).
	 */
	let {
		problem: raw,
		onsettle
	}: { problem: Problem; onsettle: (r: { ok: boolean; hintsUsed: number }) => void } = $props();

	let p = $derived(displayChoices(raw));
	let answerValue = $state('');
	let picked = $state<number | null>(null);
	let judged = $state(false);
	let feedback = $state<{ msg: string; ok: boolean } | null>(null);
	let hintsUsed = $state(0);
	let wrongAttempts = $state(0);
	let elapsedMs = $state(0);
	let inputEl = $state<HTMLInputElement>();
	const startedAt = Date.now();
	const timer = setInterval(() => {
		if (!judged) elapsedMs = Date.now() - startedAt;
	}, 1000);
	onDestroy(() => clearInterval(timer));
	onMount(() => {
		if (browser && p.type !== 'choice' && window.matchMedia?.('(hover: hover)').matches) tick().then(() => inputEl?.focus());
	});

	let hintWaitSec = $derived(Math.max(1, Math.ceil(((hintsUsed <= 1 ? 10000 : 25000) - elapsedMs) / 1000)));

	function settle(ok: boolean, msg: string) {
		if (judged) return;
		judged = true;
		feedback = { msg, ok };
		onsettle({ ok, hintsUsed });
	}
	function submitText() {
		if (judged || !answerValue.trim()) return;
		if (isCorrectText(p, answerValue)) settle(true, '딸깍! 맞혔어요');
		else {
			wrongAttempts += 1;
			feedback = {
				msg: wrongNote(p, answerValue) ?? (isCloseAnswer(p, answerValue) ? '거의 다 왔어요' : '아직이에요 — 다시 들여다볼까요?'),
				ok: false
			};
		}
	}
	function submitChoice(i: number) {
		if (judged) return;
		picked = i;
		if (i === p.answerIndex) settle(true, '딸깍! 맞혔어요');
		else {
			wrongAttempts += 1;
			if (wrongAttempts >= 2) settle(false, '정답을 확인했어요');
			else feedback = { msg: wrongNote(p, p.choices?.[i]) ?? '아쉬워요 — 한 번 더 골라볼까요?', ok: false };
		}
	}
	function showHint() {
		if (judged || !p.hints || hintsUsed >= p.hints.length) return;
		if (!hintUnlocked(hintsUsed, elapsedMs, wrongAttempts)) return;
		hintsUsed += 1;
	}
</script>

<div class="q">
	{#each p.blocks as b, i (i)}
		{#if b.kind === 'text'}
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- 문제 문장은 우리 데이터(problems.ts)다 -->
			<div class="qtext">{@html b.html}</div>
		{:else if b.kind === 'pre'}
			<ExampleList text={b.text} />
		{:else if b.kind === 'lcd'}
			<SevenSeg lines={b.lines} frags={b.frags} />
		{:else if b.kind === 'colors'}
			<ColorBlocks rows={b.rows} />
		{:else if b.kind === 'glyph'}
			<Glyph lines={b.lines} axis={b.axis} />
		{:else if b.kind === 'figure'}
			<Figure svg={b.svg} caption={b.caption} />
		{/if}
	{/each}
</div>

{#if p.type === 'choice'}
	<div class="choices">
		{#each p.choices ?? [] as c, i (i)}
			<button class="choice tap" class:ok={judged && i === p.answerIndex} class:bad={picked === i && i !== p.answerIndex} class:pop-ok={judged && i === p.answerIndex && picked === i} class:shake={picked === i && i !== p.answerIndex} disabled={judged} onclick={() => submitChoice(i)}>
				<span class="badge">{['A', 'B', 'C', 'D', 'E'][i]}</span>
				<span class="ctext">{c}</span>
				{#if judged && i === p.answerIndex}<span class="mark">✓</span>{#if picked === i}<span class="burst" aria-hidden="true">{#each Array(8) as _, j (j)}<i style="--i:{j}"></i>{/each}</span>{/if}
				{:else if picked === i && i !== p.answerIndex}<span class="mark bad">✕</span>{/if}
			</button>
		{/each}
	</div>
{:else}
	<input
		type="text"
		bind:this={inputEl}
		bind:value={answerValue}
		placeholder={answerPlaceholder(p)}
		aria-label="정답 입력"
		autocomplete="off"
		disabled={judged}
		onkeydown={(e) => e.key === 'Enter' && submitText()}
	/>
	{#if pickOptions(p)}<PickChips options={pickOptions(p)!} bind:value={answerValue} disabled={judged} />{/if}
{/if}

{#if !judged && p.hints}
	<div class="hint-row">
		<div class="dots" aria-hidden="true">
			{#each [0, 1, 2] as i (i)}<span class="dot" class:on={i < hintsUsed}></span>{/each}
		</div>
		<button class="hint-btn tap" disabled={hintsUsed >= 3 || !hintUnlocked(hintsUsed, elapsedMs, wrongAttempts)} onclick={showHint}>
			{hintsUsed >= 3 ? '힌트 다 봤어요' : hintUnlocked(hintsUsed, elapsedMs, wrongAttempts) ? `힌트 보기 (${hintsUsed + 1}/3)` : `${hintWaitSec}초 뒤 힌트`}
		</button>
	</div>
{/if}

{#each (p.hints ?? []).slice(0, hintsUsed) as h, i (i)}
	<div class="hint-box rise-soft">{h}</div>
{/each}

{#if feedback}
	<!-- 틀릴 때마다 다시 흔들리게 오답 수로 새로 그린다(표시만) -->
	{#key wrongAttempts}
		<div class="feedback" class:ok={feedback.ok} class:pop-ok={feedback.ok} class:shake={!feedback.ok}>
			<span class="fmark">{feedback.ok ? '✓' : '✕'}</span>
			<span>{feedback.msg}</span>
		</div>
	{/key}
{/if}

{#if judged}
	{#if p.type !== 'choice' && feedback && !feedback.ok}
		<div class="answer-line rise">정답은 <b>{p.answers?.[0]}</b></div>
	{/if}
	<div class="explain rise" style="--i:1">
		<b>해설</b>
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- 해설은 우리 데이터다 -->
		{@html p.explain}
	</div>
{:else}
	<div class="actions">
		<button class="btn-outline press white" onclick={() => settle(false, '정답을 확인했어요')}>모르겠어요</button>
		{#if p.type !== 'choice'}<button class="btn-primary press" onclick={submitText}>확인</button>{/if}
	</div>
{/if}

<style>
	/* 무한 연습(/play)과 같은 모양 — 그 화면 스타일에서 이 부품이 쓰는 것만 옮겼다 */
	.q {
		margin-top: 14px;
	}
	.qtext {
		font-size: 18px;
		font-weight: 700;
		line-height: 1.5;
		word-break: keep-all;
	}
	.guide {
		margin-top: 10px;
		text-align: center;
		font-size: 13px;
		color: var(--muted);
	}

	input[type='text'] {
		width: 100%;
		margin-top: 16px;
		min-height: 52px;
		border-radius: var(--radius-md);
		border: 2px solid transparent;
		padding: 0 16px;
		font-size: 17px;
		background: var(--panel);
		box-shadow: var(--shadow-1);
		color: var(--text);
		font-family: inherit;
		transition:
			border-color 150ms var(--ease-out),
			box-shadow 150ms var(--ease-out);
	}
	input[type='text']:focus {
		outline: none;
		border-color: var(--accent);
		box-shadow: 0 0 0 4px rgba(47, 143, 91, 0.14);
	}

	.choices {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin-top: 16px;
	}
	.choice {
		display: flex;
		align-items: center;
		gap: 10px;
		color: var(--text);
		-webkit-text-fill-color: currentColor;
		position: relative;
		min-height: 52px;
		padding: 12px 14px;
		border-radius: var(--radius-md);
		border: 2px solid transparent;
		background: var(--panel);
		box-shadow: var(--shadow-1);
		text-align: left;
		cursor: pointer;
		font-family: inherit;
		transition:
			transform 160ms var(--ease-out),
			background var(--dur-move) ease,
			border-color var(--dur-move) ease,
			box-shadow var(--dur-move) ease;
	}
	.choice:focus-visible {
		outline: none;
		border-color: var(--accent);
	}
	.choice:disabled {
		cursor: default;
	}
	.badge {
		width: 24px;
		height: 24px;
		border-radius: 50%;
		background: var(--panel-2);
		color: var(--text);
		font-size: 13px;
		font-weight: 800;
		display: flex;
		align-items: center;
		justify-content: center;
		flex: none;
	}
	.ctext {
		font-size: 15px;
		font-weight: 600;
		flex: 1;
		color: var(--text);
	}
	.mark {
		margin-left: auto;
		font-weight: 800;
		color: var(--accent-text);
	}
	.mark.bad {
		color: var(--danger);
	}
	.choice.ok {
		background: var(--correct-bg);
		border-color: var(--accent);
		box-shadow: 0 0 0 4px rgba(47, 143, 91, 0.14);
	}
	.choice.ok .badge {
		background: var(--btn-face);
		color: #fff;
	}
	.choice.bad {
		background: var(--danger-bg);
		border-color: var(--danger);
		box-shadow: none;
	}

	.hint-row {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-top: 14px;
	}
	.dots {
		display: flex;
		gap: 4px;
	}
	.dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--border);
		transition: background var(--dur-move) ease;
	}
	.dot.on {
		background: var(--gold);
	}
	.hint-btn {
		font-size: 13px;
		font-weight: 700;
		color: var(--gold-text);
		background: var(--gold-bg);
		border: 0;
		border-radius: var(--radius-pill);
		box-shadow: inset 0 0 0 1.5px var(--gold);
		min-height: 32px;
		padding: 5px 14px;
		cursor: pointer;
		font-family: inherit;
	}
	.hint-btn:disabled {
		color: var(--muted-2);
		background: var(--panel-2);
		box-shadow: none;
		cursor: default;
	}
	.hint-box {
		margin-top: 10px;
		background: var(--gold-bg);
		border-radius: var(--radius-sm);
		box-shadow: inset 4px 0 0 var(--gold);
		padding: 12px 14px 12px 18px;
		font-size: 14.5px;
		color: var(--gold-text);
		line-height: 1.65;
	}

	.feedback {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-top: 14px;
		padding: 12px 16px;
		border-radius: var(--radius-md);
		background: var(--danger-bg);
		color: var(--danger);
		font-size: 15px;
		font-weight: 800;
	}
	.feedback.ok {
		background: var(--correct-bg);
		color: var(--accent-text);
	}
	.fmark {
		font-weight: 800;
	}
	/* 모르겠어요·오답 뒤 정답 공개 — 해설에 답이 없을 수 있어 정답을 따로 명시한다 */
	.answer-line {
		margin-top: 10px;
		background: var(--correct-bg);
		border-radius: var(--radius-sm);
		box-shadow: inset 4px 0 0 var(--accent);
		padding: 12px 14px 12px 18px;
		font-size: 15px;
		font-weight: 700;
		color: var(--text);
	}
	.answer-line b {
		color: var(--accent-text);
		font-weight: 800;
	}
	.explain {
		margin-top: 14px;
		background: var(--panel);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-1);
		padding: 16px 16px 18px;
		font-size: 15.5px;
		color: var(--text);
		line-height: 1.7;
		word-break: keep-all;
	}
	.explain > b:first-child {
		display: block;
		margin-bottom: 6px;
		font-size: 13px;
		font-weight: 900;
		color: var(--accent-text);
	}
	.explain b {
		color: var(--ink-strong);
	}

	.actions {
		display: flex;
		gap: 8px;
		margin-top: 16px;
	}
	/* 면 · 눌림은 전역 .press(.white) — 여기서는 나눠 갖는 폭과 글자만 */
	.btn-outline {
		flex: 1;
		padding: 12px 10px;
		color: var(--muted);
		font-size: 15px;
		white-space: nowrap;
	}
	.btn-primary {
		flex: 2;
	}
	.btn-primary.wide {
		width: 100%;
		margin-top: 16px;
	}
</style>
