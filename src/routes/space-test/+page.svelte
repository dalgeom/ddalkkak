<script lang="ts">
	import { track } from '$lib/analytics';
	import StackCard from '$lib/components/StackCard.svelte';
	import CubeCard from '$lib/components/CubeCard.svelte';
	import { SPACE_QS, spaceGrade } from '$lib/spaceTest';

	/**
	 * 공간지각 테스트(2026-12-11) — 「공간지각 테스트」로 찾아오는 사람의 입구.
	 * 쌓기나무 개수 세기 5문제와 전개도 접기 5문제를 번갈아 푼다. 설명 구역은 서버에서 그려진다.
	 */

	let step = $state(-1); // -1 표지, 0~9 문제, 10 결과
	let marks = $state<boolean[]>([]);
	let settled = $state(false);

	let q = $derived(step >= 0 && step < SPACE_QS.length ? SPACE_QS[step] : null);
	let score = $derived(marks.filter(Boolean).length);
	let grade = $derived(spaceGrade(score));

	function start() {
		step = 0;
		marks = [];
		settled = false;
		track('space_start');
		window.scrollTo({ top: 0 });
	}

	function onsettle(ok: boolean) {
		settled = true;
		marks = [...marks, ok];
	}

	function next() {
		settled = false;
		step++;
		if (step === SPACE_QS.length) track('space_done', { score });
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
	<title>공간지각 테스트 {SPACE_QS.length}문제 — 쌓기나무 개수 · 전개도 접기 | 딸깍</title>
	<meta
		name="description"
		content="쌓기나무 개수 세기 5문제와 주사위 전개도 접기 5문제로 보는 무료 공간지각 테스트. 3~5분이면 끝나고, 문제마다 푸는 요령과 해설을 보여 줍니다."
	/>
	<link rel="canonical" href="https://ddalkkak.app/space-test" />
	<meta property="og:title" content="공간지각 테스트 {SPACE_QS.length}문제 — 나는 몇 개 맞힐까? | 딸깍" />
	<meta property="og:description" content="쌓기나무는 몇 개? 전개도를 접으면 어떤 주사위? 머릿속으로 돌려 보는 10문제." />
	<meta property="og:url" content="https://ddalkkak.app/space-test" />
</svelte:head>

<div class="proot">
	{#if step === -1}
		<header class="cover">
			<h1>공간지각 테스트 <b>{SPACE_QS.length}문제</b></h1>
			<p class="lead">
				쌓기나무가 몇 개인지 세고, 전개도를 접으면 어떤 주사위가 되는지 골라 보세요. 3~5분이면 끝나고,
				문제마다 푸는 요령을 해설로 보여 드려요.
			</p>
			<button class="press block wide start" onclick={start}>테스트 시작<span class="nudge-arrow" aria-hidden="true">→</span></button>
		</header>

		<section class="article about">
			<h2>이 테스트는 무엇을 보나요</h2>
			<p class="lead">
				공간지각은 눈에 보이는 그림을 머릿속에서 돌리고, 접고, 보이지 않는 쪽까지 떠올리는 힘이에요.
				초등 수학의 <b>쌓기나무</b>와 <b>전개도</b> 단원, 적성검사의 공간 영역이 바로 이 힘을 묻습니다.
				이 테스트는 두 가지를 번갈아 다섯 문제씩 냅니다. 쌓기나무는 입체 그림에서 나무 개수를 세는
				쉬운 문제로 시작해, 마지막에는 위 · 앞 · 옆 세 방향에서 본 그림만 보고 개수를 맞히는 문제로
				끝나요. 전개도는 펼친 그림을 접었을 때 나올 수 있는 주사위를 넷 가운데 하나 고릅니다.
			</p>
			<p>
				쌓기나무는 숫자를 넣고 확인을 누르면 바로 맞았는지 알려 주고, 층마다 몇 개인지 해설을
				보여 드려요. 전개도는 한 번 틀리면 한 번 더 고를 수 있고, 두 번 틀리면 정답을 보여 줍니다.
				끝까지 풀면 점수와 단계를 알려 드려요. 기록은 남기지 않으니 몇 번이든 다시 풀어도 됩니다.
				이 점수는 재미로 보는 것이고 공인된 검사 결과가 아니에요.
			</p>
			<div class="qa">
				<h3>쌓기나무는 어떻게 세나요?</h3>
				<p>
					한 번에 다 세려고 하면 꼭 빠뜨려요. <b>층마다</b> 나눠 세거나, 바닥 칸마다 몇 층이 올라가
					있는지 적어 더하면 정확합니다. 이 테스트의 입체 그림에는 보이지 않는 뒤쪽에 숨은 나무가
					없어요.
				</p>
			</div>
			<div class="qa">
				<h3>전개도는 어떻게 고르나요?</h3>
				<p>
					먼저 <b>마주 보는 면 세 쌍</b>을 찾으세요. 한 줄로 이어진 네 칸에서는 하나 건너 있는 두 칸이
					마주 봅니다. 마주 본 두 면은 주사위 한 화면에 같이 보일 수 없으니 그런 보기를 지우고, 남은
					보기는 세 면이 도는 방향(시계 방향인지)을 비교해 고르면 됩니다.
				</p>
			</div>
			<div class="qa">
				<h3>점수는 어떻게 보나요?</h3>
				<p>
					9개 이상이면 머릿속에서 척척 돌리는 단계, 7개 이상이면 공간 감각이 좋은 단계예요. 더 풀고
					싶으면 <a href="/stack">쌓기나무</a> · <a href="/cubenet">전개도</a> 단계 도전에서 어려운
					문제까지 이어 풀 수 있어요.
				</p>
			</div>
		</section>
	{:else if q}
		<div class="topbar">
			<button class="tback tap" onclick={() => (step = -1)}>← 처음</button>
			<span class="tno">{step + 1} / {SPACE_QS.length} · {q.kind === 'stack' ? '쌓기나무' : '전개도'}</span>
		</div>
		{#key step}
			<div class="card play-card q-card q-enter">
				{#if q.kind === 'stack'}<StackCard problem={q.p} {onsettle} />{:else}<CubeCard problem={q.p} {onsettle} />{/if}
				{#if settled}
					<button class="press block wide rise-soft" onclick={next}>{step + 1 < SPACE_QS.length ? '다음 문제 →' : '결과 보기'}</button>
				{/if}
			</div>
		{/key}
	{:else}
		<div class="card result play-card rise-soft">
			<p class="score">
				<b use:countUp={score}>{score}</b> / {SPACE_QS.length}
				<span class="burst" aria-hidden="true">{#each Array(8) as _, i (i)}<i style="--i:{i}"></i>{/each}</span>
			</p>
			<h2 class="ptitle stamp">{grade.title}</h2>
			<p class="body">{grade.body}</p>
			<button class="press block wide" onclick={start}>다시 풀기<span class="nudge-arrow" aria-hidden="true">→</span></button>
			<a class="press white block wide alink" href="/stack">쌓기나무 단계 도전 →</a>
			<a class="press white block wide alink" href="/cubenet">전개도 단계 도전 →</a>
		</div>
		<ol class="review">
			{#each SPACE_QS as s, i (i)}
				<li class="rise" style="--i:{Math.min(i, 7) + 4}" class:miss={!marks[i]}>
					<b>{marks[i] ? '✓' : '✗'} {i + 1}번 {s.kind === 'stack' ? '쌓기나무' : '전개도'}</b>
					— {s.kind === 'stack' ? `정답 ${s.p.ans}개` : `정답 ${['A', 'B', 'C', 'D'][s.p.answer]}`}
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
		padding: 4px 16px 20px;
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
	.wide {
		box-sizing: border-box;
		margin-top: 12px;
	}
	.alink {
		text-align: center;
	}
</style>
