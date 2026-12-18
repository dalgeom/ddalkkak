<script lang="ts">
	import { onDestroy } from 'svelte';
	import { track } from '$lib/analytics';

	/**
	 * 기억력 테스트 — 숫자 기억 폭(2026-12-15). 「기억력테스트」로 찾아오는 사람의 입구.
	 * 숫자가 한 자리씩 1초 간격으로 나왔다 사라지고, 다 나오면 숫자 칸으로 순서대로 누른다.
	 * 3자리부터, 맞히면 한 자리 늘고, 같은 길이에서 두 번 틀리면 끝. 설명 구역은 서버에서 그려진다.
	 */

	const START = 3;
	const MAX = 15;
	const SHOW_MS = 800;
	const GAP_MS = 200;
	type Phase = 'cover' | 'show' | 'input' | 'right' | 'wrong' | 'done';
	type Trial = { digits: string; answer: string; ok: boolean };

	let phase = $state<Phase>('cover');
	let len = $state(START);
	let misses = $state(0);
	let digits = $state('');
	let shown = $state(-1); // 지금 보이는 자리, -1이면 빈칸
	let answer = $state('');
	let trials = $state<Trial[]>([]);
	let timer: ReturnType<typeof setTimeout> | undefined;

	let span = $derived(trials.filter((t) => t.ok).reduce((m, t) => Math.max(m, t.digits.length), 0));
	let grade = $derived(gradeOf(span));

	function gradeOf(n: number) {
		if (n >= 10) return { title: '숫자 금고', body: '열 자리가 넘는 숫자를 순서대로 붙잡았어요. 끊어 외기를 쓰셨다면 그 방법이 잘 통한 거예요.' };
		if (n >= 8) return { title: '단단한 기억', body: '여덟 자리 넘게 기억했어요. 다시 해 보면 한 자리 더 늘어나는지 보세요.' };
		if (n >= 6) return { title: '든든한 기억', body: '전화번호 앞뒤 마디쯤은 거뜬한 기억이에요. 세 자리씩 끊어 외면 더 길게 갈 수도 있어요.' };
		if (n >= 4) return { title: '차분한 기억', body: '숫자가 나올 때 속으로 따라 읽으면서 두세 자리씩 묶어 보세요. 다시 하면 달라져요.' };
		return { title: '몸풀기', body: '처음엔 숫자 칸을 누르는 데 마음이 쓰여 놓치기 쉬워요. 한 번 더 해 보면 손이 익어요.' };
	}

	function clear() {
		clearTimeout(timer);
		timer = undefined;
	}

	function makeDigits(n: number) {
		let s = '';
		while (s.length < n) {
			const d = String(Math.floor(Math.random() * 10));
			if (d !== s[s.length - 1]) s += d; // 같은 숫자가 잇달아 나오면 한 번 나온 것처럼 보인다
		}
		return s;
	}

	function play() {
		clear();
		digits = makeDigits(len);
		answer = '';
		shown = -1;
		phase = 'show';
		let i = 0;
		const step = () => {
			if (i >= digits.length) {
				shown = -1;
				phase = 'input';
				return;
			}
			shown = i;
			timer = setTimeout(() => {
				shown = -1;
				i++;
				timer = setTimeout(step, GAP_MS);
			}, SHOW_MS);
		};
		timer = setTimeout(step, 600);
	}

	function start() {
		len = START;
		misses = 0;
		trials = [];
		track('memory_start');
		window.scrollTo({ top: 0 });
		play();
	}

	function check() {
		const ok = answer === digits;
		trials = [...trials, { digits, answer, ok }];
		if (ok) {
			misses = 0;
			if (len >= MAX) return finish();
			len++;
			phase = 'right';
		} else {
			misses++;
			if (misses >= 2) return finish();
			phase = 'wrong';
		}
	}

	function finish() {
		clear();
		phase = 'done';
		track('memory_done', { span });
	}

	function key(d: string) {
		if (phase !== 'input' || answer.length >= digits.length) return;
		answer += d;
		if (answer.length === digits.length) check();
	}

	function erase() {
		if (phase === 'input') answer = answer.slice(0, -1);
	}

	function onkeydown(e: KeyboardEvent) {
		if (phase === 'input') {
			if (/^[0-9]$/.test(e.key)) key(e.key);
			else if (e.key === 'Backspace') erase();
		} else if ((phase === 'right' || phase === 'wrong') && e.key === 'Enter') play();
	}

	function back() {
		clear();
		phase = 'cover';
	}

	onDestroy(clear);
</script>

<svelte:window {onkeydown} />

<svelte:head>
	<title>기억력 테스트 — 숫자 몇 자리까지 기억할까? | 딸깍</title>
	<meta
		name="description"
		content="한 자리씩 나왔다 사라지는 숫자를 순서대로 맞히는 무료 기억력 테스트(숫자 기억 폭). 3자리부터 한 자리씩 늘려 내가 몇 자리까지 기억하는지 보여 주고, 마법의 수 7과 끊어 외기 요령을 설명합니다."
	/>
	<link rel="canonical" href="https://ddalkkak.app/memory-test" />
	<meta property="og:title" content="기억력 테스트 — 숫자 몇 자리까지 기억할까? | 딸깍" />
	<meta property="og:description" content="숫자가 한 자리씩 나왔다 사라져요. 순서대로 몇 자리까지 기억나요?" />
	<meta property="og:url" content="https://ddalkkak.app/memory-test" />
</svelte:head>

<div class="proot">
	{#if phase === 'cover'}
		<header class="cover">
			<h1>기억력 테스트</h1>
			<p class="lead">
				숫자가 <b>한 자리씩</b> 나왔다 사라져요. 다 나오면 본 순서대로 숫자 칸을 누르세요. 3자리부터
				시작해 맞힐 때마다 한 자리씩 늘어나요. 같은 길이에서 두 번 틀리면 끝나요.
			</p>
			<button class="press block wide start" onclick={start}>테스트 시작 <span class="nudge-arrow" aria-hidden="true">→</span></button>
		</header>

		<section class="article about">
			<h2>이 테스트는 무엇을 재나요</h2>
			<p class="lead">
				방금 본 것을 잠깐 붙잡아 두는 힘, 곧 <b>숫자 기억 폭</b>(digit span)을 잽니다. 숫자가 1초에 하나씩
				나왔다 사라지고, 마지막 숫자가 사라지면 숫자 칸이 열려요. 본 순서 그대로 누르면 맞고, 다음 판은 한
				자리 더 길어집니다. 한 번 틀려도 같은 길이로 한 번 더 기회가 있고, 같은 길이에서 두 번 틀리면 끝나요.
				결과에는 <b>순서대로 맞힌 가장 긴 자릿수</b>가 나와요.
			</p>
			<p>
				숫자는 판마다 무작위로 새로 뽑고, 같은 숫자가 잇달아 나오지 않게 했어요. 키보드가 있다면 숫자 키와
				지우기 키로 입력해도 됩니다. 기록은 어디에도 남기지 않으니 몇 번이든 다시 해도 돼요. 재미로 보는
				숫자이고 공인된 검사 결과가 아니에요.
			</p>
			<div class="qa">
				<h3>보통 몇 자리쯤 기억하나요?</h3>
				<p>
					심리학자 조지 밀러가 1956년에 쓴 글 「마법의 수 7, 더하기 빼기 2」가 유명해요. 위키백과
					「Memory span」 문서는 어른의 숫자 기억 폭이 보통 <b>7 ± 2</b>, 곧 다섯에서 아홉 자리쯤이라고
					적어요. 그 뒤로 넬슨 코완 같은 연구자는 덩어리로 치면 <b>네 덩어리</b> 안팎이라고 보기도 해요.
					여기서는 화면으로 보고 손으로 누르니 실험실에서 재는 것과 숫자가 다를 수 있어요.
				</p>
			</div>
			<div class="qa">
				<h3>더 길게 기억하는 요령이 있나요?</h3>
				<p>
					<b>끊어 외기</b>(chunking)가 가장 잘 알려진 방법이에요. 3 · 8 · 1 · 5 · 2 · 7을 여섯 개로 외지
					말고 381 · 527 두 마디로 묶으면 붙잡을 덩어리가 줄어요. 전화번호를 세 자리 · 네 자리로 끊어 읽는
					것과 같아요. 숫자가 나올 때 속으로 소리 내어 따라 읽거나, 아는 숫자(생일 · 버스 번호)에 빗대는 것도
					도움이 돼요.
				</p>
			</div>
			<div class="qa">
				<h3>왜 두 번 기회를 주나요?</h3>
				<p>
					한 번 틀린 것은 숫자 칸을 잘못 누른 실수일 수 있어요. 같은 길이를 한 번 더 해 보면 그 길이가 정말
					벅찬지, 손이 미끄러진 것인지 가려져요. 그래서 맞히면 바로 다음 길이로, 같은 길이에서 두 번 틀려야
					끝나게 했어요.
				</p>
			</div>
			<div class="qa">
				<h3>다른 기억 · 순발력 놀이도 해 보고 싶다면</h3>
				<p>
					풀숲에 숨은 동물 자리를 기억하는 <a href="/hide">동물 숨바꼭질</a>, 초록이 뜨면 누르는
					<a href="/reaction-test">반응속도 테스트</a>, 머릿속으로 입체를 돌리는
					<a href="/space-test">공간지각 테스트</a>, 매일 새로 나오는 <a href="/">오늘의 10문제</a>도 있어요.
				</p>
			</div>
		</section>
	{:else}
		<div class="topbar">
			<button class="tback tap" onclick={back}>← 처음</button>
			<span class="tno">{phase === 'done' ? '결과' : `${len}자리 · 기회 ${2 - misses}번`}</span>
		</div>
		{#if phase !== 'done'}
			<div class="stage play-card">
				{#if phase === 'show'}
					<p class="flash" aria-live="polite">{#key shown}<span class="pop-ok">{shown >= 0 ? digits[shown] : ''}</span>{/key}</p>
					<p class="hint">{shown >= 0 ? `${shown + 1} / ${digits.length}` : '잘 보세요'}</p>
				{:else if phase === 'input'}
					<p class="typed">
						{#each Array(digits.length) as _, i (i)}<span class="slot" class:on={i < answer.length}>{answer[i] ?? ''}</span>{/each}
					</p>
					<p class="hint">본 순서대로 누르세요</p>
				{:else}
					<p class="verdict {phase}" class:pop-ok={phase === 'right'} class:shake={phase === 'wrong'}>{phase === 'right' ? '맞았어요!' : '아쉬워요'}</p>
					<p class="hint">
						{#if phase === 'wrong'}정답 <b>{trials[trials.length - 1].digits}</b> · 내 답 {trials[trials.length - 1].answer}<br />같은 {len}자리로 한 번 더{:else}다음은 {len}자리{/if}
					</p>
					<button class="press block wide" onclick={play}>다음 판</button>
				{/if}
			</div>
			{#if phase === 'input'}
				<div class="pad">
					{#each ['1', '2', '3', '4', '5', '6', '7', '8', '9'] as d (d)}
						<button class="key press white" onclick={() => key(d)}>{d}</button>
					{/each}
					<button class="key sub press white" onclick={erase}>지우기</button>
					<button class="key press white" onclick={() => key('0')}>0</button>
					<span></span>
				</div>
			{/if}
		{:else}
			<div class="card result play-card rise-soft">
				<p class="score"><b class="pop-ok">{span}</b>자리<span class="burst" aria-hidden="true">{#each Array(8) as _, i (i)}<i style="--i:{i}"></i>{/each}</span></p>
				<p class="sub">순서대로 맞힌 가장 긴 숫자</p>
				<h2 class="ptitle stamp">{grade.title}</h2>
				<p class="body">{grade.body}</p>
				<button class="press block wide" onclick={start}>다시 하기 <span class="nudge-arrow" aria-hidden="true">→</span></button>
				<a class="press white block wide alink" href="/hide">동물 숨바꼭질 하러 가기 →</a>
			</div>
			<ol class="review">
				{#each trials as t, i (i)}
					<li class="rise" style="--i:{Math.min(i, 7) + 4}" class:ok={t.ok}><b>{t.digits.length}자리</b> {t.ok ? '○' : '×'} — {t.digits}{t.ok ? '' : ` · 내 답 ${t.answer}`}</li>
				{/each}
			</ol>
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
	.stage {
		min-height: 220px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 24px 18px;
		box-sizing: border-box;
		text-align: center;
	}
	.flash {
		margin: 0;
		font-size: 88px;
		font-weight: 900;
		line-height: 1.1;
		min-height: 1.1em;
		color: var(--accent-text);
		font-variant-numeric: tabular-nums;
	}
	/* 숫자가 바뀔 때마다 톡 튀어나온다 */
	.flash span {
		display: inline-block;
	}
	.hint {
		margin: 8px 0 0;
		font-size: 14px;
		color: var(--muted);
		line-height: 1.7;
		word-break: keep-all;
	}
	.hint b {
		color: var(--text);
		letter-spacing: 1px;
	}
	.typed {
		margin: 0;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 6px;
	}
	.slot {
		width: 30px;
		min-height: 42px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border-bottom: 3px solid var(--border-strong);
		font-size: 26px;
		font-weight: 900;
		font-variant-numeric: tabular-nums;
	}
	.slot.on {
		border-color: var(--accent);
	}
	.verdict {
		margin: 0;
		font-size: 26px;
		font-weight: 900;
	}
	.verdict.right {
		color: var(--accent-text);
	}
	.verdict.wrong {
		color: var(--accent-2);
	}
	.pad {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 8px;
		margin-top: 12px;
	}
	.key {
		min-height: 56px;
		padding: 8px;
		font-size: 24px;
		font-weight: 800;
	}
	.key.sub {
		font-size: 15px;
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
		display: inline-block;
		font-size: 56px;
		font-weight: 900;
		line-height: 1.1;
		color: var(--accent-text);
		font-variant-numeric: tabular-nums;
	}
	.sub {
		margin: 4px 0 0;
		font-size: 14px;
		color: var(--muted);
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
		font-variant-numeric: tabular-nums;
		word-break: break-all;
	}
	.review li.ok {
		background: var(--green-tint);
		box-shadow:
			var(--shadow-1),
			inset 0 0 0 2px var(--accent);
	}
	.wide {
		box-sizing: border-box;
		margin-top: 12px;
	}
	.alink {
		text-align: center;
	}
</style>
