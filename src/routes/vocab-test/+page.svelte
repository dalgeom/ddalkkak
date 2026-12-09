<script lang="ts">
	import { track } from '$lib/analytics';
	import { VOCAB_QS, vocabGrade } from '$lib/vocabTest';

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
			<button class="btn wide" onclick={start}>테스트 시작</button>
		</header>

		<section class="about">
			<h2 class="mh">이 테스트는 무엇을 보나요</h2>
			<p class="mp long">
				「금일 마감」을 금요일로 읽거나 「심심한 사과」를 지루한 사과로 읽어 화제가 된 일이 여러 번
				있었어요. 이런 말은 평소 대화에서는 잘 쓰지 않지만 <b>안내문 · 공지 · 기사</b>에는 자주 나와
				뜻을 잘못 읽으면 날짜를 놓치거나 오해가 생깁니다. 이 테스트는 그런 낱말 {VOCAB_QS.length}개를
				골라 <b>예문 속에서</b> 뜻을 고르게 합니다. 낱말만 따로 묻지 않고 실제로 쓰이는 문장을 함께
				보여 주니, 문맥으로 짐작하는 힘도 함께 볼 수 있어요.
			</p>
			<p class="mp long">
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
			<div class="qa">
				<h3>뜻은 어디를 기준으로 했나요?</h3>
				<p>
					뜻은 <b>표준국어대사전</b>(국립국어원)을 참고해 쉬운 말로 풀어 썼습니다(CC BY-SA 2.0 KR).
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
			<button class="tback" onclick={() => (step = -1)}>← 처음</button>
			<span class="tno">{step + 1} / {VOCAB_QS.length}</span>
		</div>
		<div class="card">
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
						disabled={chosen !== null}
						onclick={() => pick(i)}>{c}</button
					>
				{/each}
			</div>
			{#if chosen !== null}
				<div class="feedback" class:ok={chosen === q.answer} role="alert" aria-live="assertive">
					{chosen === q.answer ? '딸깍! 맞았어요' : '아쉬워요'}
				</div>
				<p class="note">{q.note}</p>
				<button class="btn wide" onclick={next}>{step + 1 < VOCAB_QS.length ? '다음 문제 →' : '결과 보기'}</button>
			{/if}
		</div>
	{:else}
		<div class="card result">
			<p class="score"><b>{score}</b> / {VOCAB_QS.length}</p>
			<h2 class="ptitle">{grade.title}</h2>
			<p class="mp long">{grade.body}</p>
			<button class="btn wide" onclick={start}>다시 풀기</button>
			<a class="btn ghost wide alink" href="/">오늘의 10문제 풀러 가기 →</a>
		</div>
		<ol class="review">
			{#each VOCAB_QS as v, i (v.word)}
				<li class:miss={picks[i] !== v.answer}>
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
		background: var(--panel);
		border: 1px solid var(--border-strong);
		border-radius: var(--radius);
		padding: 20px 16px;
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
		padding: 12px 14px;
		background: var(--panel-2);
		border: 1px solid var(--border);
		border-radius: 12px;
		color: var(--text);
		font-size: 15px;
		font-weight: 700;
		text-align: left;
		font-family: inherit;
		cursor: pointer;
		word-break: keep-all;
	}
	.choice:disabled {
		cursor: default;
	}
	.choice.right {
		border-color: var(--accent);
		color: var(--accent-text);
	}
	.choice.wrong {
		border-color: var(--danger);
		color: var(--danger);
	}
	.feedback {
		margin-top: 14px;
		font-size: 16px;
		font-weight: 800;
		color: var(--danger);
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
		border-radius: 0 12px 12px 0;
		font-size: 14px;
		line-height: 1.7;
		word-break: keep-all;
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
	.ptitle {
		margin: 4px 0 10px;
		font-size: 19px;
		font-weight: 900;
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
		border: 1px solid var(--border);
		border-radius: 12px;
		padding: 12px 14px;
		font-size: 14px;
		word-break: keep-all;
	}
	.review li.miss {
		border-color: var(--danger);
	}
	.review p {
		margin: 6px 0 0;
		font-size: 13px;
		line-height: 1.7;
		color: var(--muted);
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
