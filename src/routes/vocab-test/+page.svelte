<script lang="ts">
	import { track } from '$lib/analytics';
	import { VOCAB_PAIRS, VOCAB_QS, vocabGrade } from '$lib/vocabTest';

	/**
	 * 어휘력 테스트(2026-12-09) — 「어휘력 테스트」 · 「문해력 테스트」로 찾아오는 사람의 입구.
	 * 공문서 · 안내문에 자주 나오는 한자어 20개의 뜻을 고른다. 설명 구역은 서버에서 그려진다.
	 */

	let step = $state(-1); // -1 표지, 0~19 문제, 20 결과
	let picks = $state<number[]>([]);
	let chosen = $state<number | null>(null);

	let q = $derived(step >= 0 && step < VOCAB_QS.length ? VOCAB_QS[step] : null);
	let score = $derived(picks.filter((p, i) => p === VOCAB_QS[i].answer).length);
	let grade = $derived(vocabGrade(score));

	function parts(s: string) {
		return s.split('**').map((t, i) => ({ t, b: i % 2 === 1 }));
	}

	function start() {
		step = 0;
		picks = [];
		chosen = null;
		track('vocab_start');
		window.scrollTo({ top: 0 });
	}

	function pick(i: number) {
		if (chosen !== null || !q) return;
		chosen = i;
		picks = [...picks, i];
	}

	function next() {
		chosen = null;
		step++;
		if (step === VOCAB_QS.length) track('vocab_done', { score });
		window.scrollTo({ top: 0 });
	}

	/** 결과 숫자를 0부터 세어 올린다 — 글자 노드만 바꾸므로 마크업 · 값은 그대로 */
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
</script>

<svelte:head>
	<title>어휘력 테스트 {VOCAB_QS.length}문제 — 금일 · 심심한 사과 · 사료 뜻 맞히기 | 딸깍</title>
	<meta
		name="description"
		content="안내문 · 기사에 자주 나오는 한자어 {VOCAB_QS.length}개의 뜻을 고르는 무료 어휘력 테스트. 금일, 심심한 사과, 익일, 제고와 재고 — 문제마다 한자 풀이와 헷갈리는 짝을 해설합니다."
	/>
	<link rel="canonical" href="https://ddalkkak.app/vocab-test" />
	<meta property="og:title" content="어휘력 테스트 {VOCAB_QS.length}문제 — 나는 몇 개 알까? | 딸깍" />
	<meta property="og:description" content="금일 · 심심한 사과 · 사료 · 제고 — 안내문 속 한자어 뜻 맞히기." />
	<meta property="og:url" content="https://ddalkkak.app/vocab-test" />
</svelte:head>

<div class="proot">
	{#if step === -1}
		<header class="cover">
			<h1>어휘력 테스트 <b>{VOCAB_QS.length}문제</b></h1>
			<p class="lead">
				안내문 · 기사 · 공문서에 자주 나오는 한자어의 뜻을 골라 보세요. 1~2분이면 끝나고, 다 풀면
				낱말마다 한자 풀이와 헷갈리는 짝을 보여 드려요.
			</p>
			<button class="press block wide start" onclick={start}>테스트 시작 <span class="nudge-arrow" aria-hidden="true">→</span></button>
		</header>

		<section class="article about">
			<h2>이 테스트는 무엇을 보나요</h2>
			<p class="lead">
				「금일 마감」을 금요일로 읽거나 「심심한 사과」를 지루한 사과로 읽어 화제가 된 일이 여러 번
				있었어요. 이런 말은 평소 대화에서는 잘 쓰지 않지만 <b>안내문 · 공지 · 기사</b>에는 자주 나와
				뜻을 잘못 읽으면 날짜를 놓치거나 오해가 생깁니다. 이 테스트는 그런 낱말 {VOCAB_QS.length}개를
				골라 <b>예문 속에서</b> 뜻을 고르게 합니다. 낱말만 따로 묻지 않고 실제로 쓰이는 문장을 함께
				보여 주니, 문맥으로 짐작하는 힘도 함께 볼 수 있어요.
			</p>
			<p>
				한 문제에 보기는 넷이고 정답은 하나입니다. 고르면 바로 맞았는지 알려 주고, 끝까지 풀면 점수와
				함께 낱말마다 <b>한자 풀이</b> · <b>소리가 같아 헷갈리는 짝</b>(제고와 재고, 방증과 반증처럼)
				· 쓰임을 정리해 보여 드려요. 기록은 남기지 않으니 몇 번이든 다시 풀어도 됩니다.
			</p>
			<div class="qa">
				<h3>어떤 낱말이 나오나요?</h3>
				<p class="words">
					{#each VOCAB_QS as v, i (v.word)}<span>{v.word}</span>{i < VOCAB_QS.length - 1 ? ' · ' : ''}{/each}
				</p>
			</div>
			<h2>틀리기 쉬운 짝 {VOCAB_PAIRS.length}가지</h2>
			<p>테스트에는 안 나오지만 글자 하나 차이로 자주 바뀌어 쓰이는 말이에요. 풀기 전에 읽어도 답은 새지 않아요.</p>
			{#each VOCAB_PAIRS as p (p.a)}
				<h3>{p.a}{(p.a.charCodeAt(1) - 0xac00) % 28 ? '과' : '와'} {p.b}</h3>
				<p>{p.body}</p>
			{/each}
			<div class="qa">
				<h3>뜻은 어디를 기준으로 했나요?</h3>
				<p>
					뜻은 <b>표준국어대사전</b>과 <b>한국어기초사전</b>(국립국어원)을 참고해 쉬운 말로 풀어 썼습니다(CC BY-SA 2.0 KR).
					보기 가운데 오답은 실제로 자주 헷갈리는 뜻으로 골랐어요.
				</p>
			</div>
			<div class="qa">
				<h3>점수는 어떻게 보나요?</h3>
				<p>
					18개 이상이면 공문서도 술술 읽는 단계, 14개 이상이면 탄탄한 단계예요. 점수가 낮아도
					괜찮아요 — 이 낱말들은 쓸 일이 적어 낯선 게 자연스럽고, 해설을 한 번 읽고 다시 풀면 바로
					달라집니다.
				</p>
			</div>
		</section>
	{:else if q}
		<div class="topbar">
			<button class="tback tap" onclick={() => (step = -1)}>← 처음</button>
			<span class="tno">{step + 1} / {VOCAB_QS.length}</span>
		</div>
		{#key step}
		<div class="card play-card q-card q-enter">
			<p class="ask">밑줄 친 낱말의 뜻은?</p>
			<p class="ex">
				{#each parts(q.example) as s, i (i)}{#if s.b}<u>{s.t}</u>{:else}{s.t}{/if}{/each}
			</p>
			<div class="choices">
				{#each q.choices as c, i (c)}
					<button
						class="choice"
						class:right={chosen !== null && i === q.answer}
						class:wrong={chosen === i && i !== q.answer}
						class:pop-ok={chosen !== null && i === q.answer}
						class:shake={chosen === i && i !== q.answer}
						disabled={chosen !== null}
						onclick={() => pick(i)}>{c}</button
					>
				{/each}
			</div>
			{#if chosen !== null}
				<div class="feedback pop-ok" class:ok={chosen === q.answer} role="alert" aria-live="assertive">
					{chosen === q.answer ? '딸깍! 맞았어요' : '아쉬워요'}
				</div>
				<p class="note">{q.note}</p>
				<button class="btn wide press block" onclick={next}>{step + 1 < VOCAB_QS.length ? '다음 문제 →' : '결과 보기'}</button>
			{/if}
		</div>
		{/key}
	{:else}
		<div class="card result play-card rise-soft">
			<p class="score"><b use:countUp={score}>{score}</b> / {VOCAB_QS.length}<span class="burst" aria-hidden="true">{#each Array(8) as _, i (i)}<i style="--i:{i}"></i>{/each}</span></p>
			<h2 class="ptitle stamp">{grade.title}</h2>
			<p class="body">{grade.body}</p>
			<button class="press block wide" onclick={start}>다시 풀기 <span class="nudge-arrow" aria-hidden="true">→</span></button>
			<a class="press white block wide alink" href="/">오늘의 10문제 풀러 가기 →</a>
		</div>
		<ol class="review">
			{#each VOCAB_QS as v, i (v.word)}
				<li class="rise" style="--i:{Math.min(i, 7) + 4}" class:miss={picks[i] !== v.answer}>
					<b>{picks[i] === v.answer ? '✓' : '✗'} {v.word}</b> — {v.choices[v.answer]}
					<p>{v.note}</p>
				</li>
			{/each}
		</ol>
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
	.start {
		margin-top: 16px;
	}
	.about {
		margin-top: 28px;
		word-break: keep-all;
	}
	/* 질문 묶음은 상자 없이 h3 + p로 글 흐름에 녹인다 */
	.about .qa {
		display: contents;
	}
	.words span {
		color: var(--text);
		font-weight: 700;
	}
	.topbar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 10px;
	}
	.tno {
		font-size: 13px;
		font-weight: 800;
		color: var(--muted);
	}
	.card {
		padding: 22px 18px;
	}
	.ask {
		margin: 0 0 8px;
		font-size: 13px;
		font-weight: 800;
		color: var(--muted);
	}
	.ex {
		margin: 0 0 16px;
		font-size: 18px;
		line-height: 1.6;
		font-weight: 700;
		word-break: keep-all;
	}
	.ex u {
		text-decoration-color: var(--accent);
		text-decoration-thickness: 3px;
		text-underline-offset: 5px;
	}
	.choices {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.choice {
		width: 100%;
		min-height: 48px;
		padding: 13px 16px;
		background: var(--panel-2);
		border: 2px solid var(--border);
		border-radius: var(--radius-md);
		color: var(--text);
		font-size: 16px;
		font-weight: 700;
		text-align: left;
		font-family: inherit;
		cursor: pointer;
		word-break: keep-all;
		touch-action: manipulation;
		-webkit-tap-highlight-color: transparent;
		transition:
			transform 160ms var(--ease-out),
			background-color 160ms,
			border-color 160ms;
	}
	.choice:not(:disabled):active {
		transform: scale(0.97);
	}
	.choice:focus-visible {
		outline: 3px solid var(--accent);
		outline-offset: 2px;
	}
	.choice:disabled {
		cursor: default;
	}
	.choice.right {
		background: var(--green-tint);
		border-color: var(--accent);
		color: var(--accent-text);
	}
	.choice.wrong {
		background: var(--orange-tint);
		border-color: var(--accent-2);
		color: var(--orange-tint-ink);
	}
	.feedback {
		margin-top: 16px;
		font-size: 18px;
		font-weight: 900;
		color: var(--accent-2);
		text-align: center;
	}
	.feedback.ok {
		color: var(--accent-text);
	}
	.note {
		margin: 10px 0 0;
		padding: 10px 13px;
		background: var(--panel-2);
		border-left: 3px solid var(--accent);
		border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
		font-size: 15px;
		line-height: 1.7;
		word-break: keep-all;
	}
	.result {
		text-align: center;
		padding-top: 24px;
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
	/* 도장처럼 찍히는 등급 */
	.ptitle {
		display: inline-block;
		margin: 16px 0 12px;
		padding: 4px 16px;
		font-size: 20px;
		font-weight: 900;
		color: var(--accent-text);
		border: 2.5px solid var(--accent);
		border-radius: var(--radius-sm);
	}
	.body {
		margin: 0 0 6px;
		font-size: 15px;
		line-height: 1.7;
		color: var(--text);
		word-break: keep-all;
	}
	.review {
		list-style: none;
		margin: 16px 0 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.review li {
		background: var(--panel);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-1);
		padding: 13px 16px;
		font-size: 15px;
		word-break: keep-all;
	}
	.review li.miss {
		box-shadow:
			var(--shadow-1),
			inset 4px 0 0 var(--accent-2);
	}
	.review p {
		margin: 6px 0 0;
		font-size: 14px;
		line-height: 1.7;
		color: var(--muted);
	}
	.wide {
		box-sizing: border-box;
		margin-top: 12px;
	}
	.alink {
		text-align: center;
	}
</style>
