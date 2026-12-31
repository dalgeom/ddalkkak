<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { track } from '$lib/analytics';
	import OtherGames from '$lib/components/OtherGames.svelte';
	import ModeTiles from '$lib/components/ModeTiles.svelte';
	import Fold from '$lib/components/Fold.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	/* 견본 문제를 눌러서 바로 맞혀 본다(10/14 점검: 버튼 모양인데 안 눌렸다). 정답·해설 글은
	   그대로 HTML에 남아 있다 — 고르면 펼쳐질 뿐이다. */
	let todayPicked = $state<Record<string, number>>({});

	/* 학년 골라 풀기(12/31) — 「고등학생 상식퀴즈」로 찾아온 사람이 그 학년 문제만 풀 길이 없었다.
	   문제는 띄우기 화면과 같은 묶음(/trivia/show/deck)에서 받는다. 고른 답은 남기지 않는다. */
	type Sample = PageData['samples'][number];
	const WHO: Record<string, string> = { 초등: '초등학생', 중등: '중학생', 고등: '고등학생', 어른: '어른' };
	let grade = $state('');
	let gradeList = $state<Sample[]>([]);
	let gradePicked = $state<Record<string, number>>({});
	let loading = $state('');
	let failed = $state(false);
	let top = $state<HTMLElement>();

	const list = $derived(grade ? gradeList : data.samples);
	const picked = $derived(grade ? gradePicked : todayPicked);
	const solved = $derived(list.filter((s) => picked[s.id] !== undefined));
	const right = $derived(solved.filter((s) => s.choices[picked[s.id]] === s.answer).length);

	async function pickGrade(g: string) {
		if (loading) return;
		failed = false;
		if (g) {
			loading = g;
			try {
				const res = await fetch(`/trivia/show/deck?g=${encodeURIComponent(g)}&n=20`);
				if (!res.ok) throw new Error(String(res.status));
				const deck: { id: string; category: string; grade: string; html: string; choices: string[]; answerIndex: number; explain: string }[] = await res.json();
				gradeList = deck.map((q) => ({ id: q.id, category: q.category, grade: q.grade, question: q.html, choices: q.choices, answer: q.choices[q.answerIndex], explain: q.explain }));
				gradePicked = {};
				track('trivia_grade_pick', { grade: g });
			} catch {
				failed = true;
				return;
			} finally {
				loading = '';
			}
		}
		grade = g;
		await tick();
		top?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
	}

	/* 20문제는 날마다 바뀐다(12/30). 고른 답은 그날 것만 이 기기에 남아 다시 와도 이어진다. */
	const KEY = 'ddal.trivia.today';
	onMount(() => {
		try {
			const old = JSON.parse(localStorage.getItem(KEY) ?? 'null');
			if (old?.day === data.day) todayPicked = old.picked;
		} catch {
			/* 저장된 값이 깨졌으면 처음부터 */
		}
	});
	function pick(id: string, i: number) {
		if (grade) {
			gradePicked[id] = i;
			if (solved.length === list.length) track('trivia_grade_done', { grade, right });
			return;
		}
		todayPicked[id] = i;
		try {
			localStorage.setItem(KEY, JSON.stringify({ day: data.day, picked: todayPicked }));
		} catch {
			/* 저장이 막힌 기기에서도 풀 수는 있게 */
		}
		if (solved.length === data.samples.length) track('trivia_today_done');
	}
</script>

<svelte:head>
	<title>상식퀴즈 모음 {data.total}문제 — 답과 해설, 역사·과학·수도 분야별 | 딸깍</title>
	<meta
		name="description"
		content="답과 해설이 바로 나오는 상식퀴즈 모음 {data.total}문제. 역사·과학·수도·속담·스포츠 등 {data.categories.length}개 분야를 초등부터 어른까지 난이도 4단계로 나눴어요. 가입 없이 무료로 풀어 보세요."
	/>
	<link rel="canonical" href="https://ddalkkak.app/trivia" />
	<meta property="og:title" content="상식퀴즈 모음 {data.total}문제 — 답과 해설, 역사·과학·수도 분야별 | 딸깍" />
	<meta
		property="og:description"
		content="{data.categories.length}개 분야 × 난이도 4단계. 해설이 함께 나오는 무료 상식 퀴즈."
	/>
	<meta property="og:url" content="https://ddalkkak.app/trivia" />
</svelte:head>

<article>
	<header class="cover">
		<span class="kicker">상식 퀴즈</span>
		<h1>초등부터 어른까지<br /><b>상식 퀴즈 {data.total}문제</b></h1>
		<p class="lead">
			지리·역사·과학부터 속담·스포츠·우주까지 {data.categories.length}개 분야를 난이도 4단계로
			나눴습니다. 모든 문제에 "정답은 ○○!"로 시작하는 해설이 붙어 있어서, 맞혀도 틀려도 하나씩
			알아가는 재미가 있어요. 가입도 결제도 없습니다.
		</p>
		<div class="facts">
			<div class="fact"><b>{data.total}</b><span>전체 문제</span></div>
			<div class="fact"><b>{data.categories.length}개</b><span>분야</span></div>
			<div class="fact"><b>4단계</b><span>난이도</span></div>
		</div>
	</header>

	<ModeTiles
		modes={[
			{ name: '바로 풀기', sub: '분야를 섞거나 골라서 계속', href: '/play?filter=trivia', main: true },
			// 10/20: 4칸을 지키려고 「오늘의 10문제」 타일을 뺐다 — 하단 「오늘」 탭과 아래 「다른 놀이」 칸에 있다
			{ name: '단계 도전', sub: '쉬운 것부터 한 판씩', href: '/trivia/stages' },
			{ name: '친구와 대결', sub: '같은 10문제로 점수 비교', href: '/trivia/duel' },
			{ name: '분야 골라 풀기', sub: `${data.categories.length}개 분야`, href: '#fields' }
		]}
	/>

	<section class="sec list" bind:this={top}>
		{#if grade}
			<h2 class="sh">{WHO[grade]} 상식 퀴즈 {list.length}문제</h2>
			<p class="sub">{WHO[grade]} 수준 {data.grades.find((g) => g.name === grade)?.count}문제에서 섞어 뽑았어요. 누를 때마다 새로 섞여요.</p>
		{:else}
			<h2 class="sh">{data.dateLabel} 상식 퀴즈 {data.samples.length}문제 — 하나씩 풀어보세요</h2>
			<p class="sub">초등부터 어른까지 다섯 문제씩이에요. 밤 12시가 지나면 새 문제로 바뀌어요.</p>
		{/if}
		<div class="who" role="group" aria-label="누가 푸나요">
			<button class="tap" class:on={!grade} aria-pressed={!grade} onclick={() => pickGrade('')}>오늘 문제</button>
			{#each data.grades as g (g.name)}
				<button class="tap" class:on={grade === g.name} aria-pressed={grade === g.name} aria-busy={loading === g.name} onclick={() => pickGrade(g.name)}>{WHO[g.name]}</button>
			{/each}
		</div>
		{#if failed}<p class="err" role="alert">문제를 받아 오지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.</p>{/if}
		{#key grade ? gradeList : ''}
		<Fold height={1150} label="{list.length}문제 모두 보기">
		<div class="samples">
			{#each list as s (s.id)}
				<div class="sample">
					<div class="meta"><span class="chip">{s.category}</span><span class="chip grade">{s.grade}</span></div>
					<div class="q">{@html s.question}</div>
					<ul class="choices">
						{#each s.choices as c, i (i)}
							{@const done = picked[s.id] !== undefined}
							<li>
								<button
									class="choice tap"
									class:ok={done && c === s.answer}
									class:no={done && picked[s.id] === i && c !== s.answer}
									class:pop-ok={done && picked[s.id] === i && c === s.answer}
									class:shake={done && picked[s.id] === i && c !== s.answer}
									disabled={done}
									onclick={() => pick(s.id, i)}
								>
									<span class="badge">{['A', 'B', 'C', 'D', 'E'][i]}</span>{c}
									{#if done && picked[s.id] === i && c === s.answer}<span class="burst" aria-hidden="true">{#each Array(8) as _, k}<i style="--i:{k}"></i>{/each}</span>{/if}
								</button>
							</li>
						{/each}
					</ul>
					{#if picked[s.id] !== undefined}
						<p class="verdict" class:right={s.choices[picked[s.id]] === s.answer}>
							{s.choices[picked[s.id]] === s.answer ? '딸깍! 맞혔어요' : '아쉬워요'}
							<span class="tally">{solved.length}개 풀고 {right}개 맞힘</span>
						</p>
					{/if}
					<details open={picked[s.id] !== undefined}>
						<summary>정답 보기</summary>
						<p class="ans">정답은 <b>{s.answer}</b></p>
						<p class="exp">{@html s.explain}</p>
					</details>
				</div>
			{/each}
		</div>
		</Fold>
		{/key}
		{#if grade && solved.length === list.length}
			<div class="done">
				<b>{WHO[grade]} {list.length}문제 중 {right}개 맞혔어요</b>
				<button class="again press white" onclick={() => pickGrade(grade)}>{WHO[grade]} 문제 새로 섞기</button>
			</div>
		{:else if solved.length === list.length}
			<p class="done"><b>{data.dateLabel} {data.samples.length}문제 중 {right}개 맞혔어요</b>내일 오면 다른 {data.samples.length}문제가 기다려요. 더 풀고 싶으면 아래에서 분야를 골라 보세요.</p>
		{/if}
	</section>

	<section class="sec" id="fields">
		<h2 class="sh">{data.categories.length}개 분야, 골라 푸는 재미</h2>
		<p class="sub">
			분야를 누르면 그 분야 문제를 정답·해설과 함께 볼 수 있고, 그 쪽 맨 위 「바로 풀기」를 누르면
			그 분야 문제만 이어서 풀 수 있어요.
		</p>
		<div class="cats">
			{#each data.categories as c (c.name)}
				<a class="cat tap" href="/trivia/{c.slug}">{c.name} <b>{c.count}</b></a>
			{/each}
		</div>
	</section>

	<section class="sec">
		<h2 class="sh">난이도는 이렇게 나뉘어요</h2>
		<div class="grades">
			{#each data.grades as g (g.name)}
				<button class="grade-row tap" aria-busy={loading === g.name} onclick={() => pickGrade(g.name)}>
					<b>{WHO[g.name]}</b>
					<span class="cnt">{g.count}문제</span>
					<span class="desc">
						{g.name === '초등'
							? '누구나 아는 것 같지만 은근 헷갈리는 기본기'
							: g.name === '중등'
								? '학교에서 배웠는데 가물가물한 것들'
								: g.name === '고등'
									? '아는 사람이 살짝 우쭐해지는 수준'
									: '맞히면 박수 받는 어른의 상식'}
					</span>
					<span class="go">20문제 풀기 →</span>
				</button>
			{/each}
		</div>
	</section>

	<section class="sec ctas">
		<a class="cta press block" href="/play?filter=trivia">상식 퀴즈 바로 풀기 <span class="nudge-arrow" aria-hidden="true">→</span></a>
	</section>
	<OtherGames current="trivia" />
</article>

<style>

	.sh {
		font-size: 17px;
		font-weight: 800;
		margin: 0 0 6px 2px;
		word-break: keep-all;
	}
	.sub {
		margin: 0 0 12px 2px;
		font-size: 13px;
		color: var(--muted);
		word-break: keep-all;
	}

	/* 위에 붙는 머리띠에 제목이 가리지 않게 */
	.list {
		scroll-margin-top: 72px;
	}
	.who {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin-bottom: 12px;
	}
	.who button {
		min-height: 44px;
		padding: 8px 11px;
		border: 0;
		border-radius: var(--radius-pill);
		background: var(--panel);
		box-shadow: var(--shadow-2);
		color: var(--text);
		font: inherit;
		font-size: 13.5px;
		font-weight: 700;
		cursor: pointer;
	}
	.who button.on {
		background: var(--btn-face);
		color: #fff;
	}
	[aria-busy='true'] {
		opacity: 0.6;
	}
	.err {
		margin: 0 0 12px 2px;
		font-size: 13px;
		font-weight: 700;
		color: var(--danger);
	}
	.again {
		width: 100%;
		min-height: 48px;
		margin-top: 10px;
	}

	.samples {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.sample {
		background: var(--panel);
		border: 0;
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
		padding: 18px 16px;
	}
	.meta {
		display: flex;
		gap: 6px;
		margin-bottom: 8px;
	}
	.chip {
		display: inline-block;
		font-size: 12px;
		font-weight: 700;
		background: var(--panel-2);
		color: var(--muted);
		padding: 3px 9px;
		border-radius: 7px;
	}
	.chip.grade {
		background: var(--gold-bg);
		color: var(--gold-text);
	}
	.q {
		font-size: 15px;
		font-weight: 700;
		line-height: 1.5;
		word-break: keep-all;
		margin-bottom: 10px;
	}
	.choices {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	/* 보기 칩: 흰 면 + 2px 테두리 + 얕은 바닥면(.press.white와 같은 말투), 누르면 .tap이 줄인다 */
	.choice {
		position: relative;
		width: 100%;
		min-height: 44px;
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 14.5px;
		font-weight: 600;
		color: var(--text);
		background: var(--panel);
		border: 2px solid var(--border-strong);
		border-radius: var(--radius-sm);
		box-shadow: 0 2px 0 var(--border-strong);
		padding: 9px 12px;
		text-align: left;
		font-family: inherit;
		cursor: pointer;
	}
	.choice:disabled {
		cursor: default;
	}
	.choice:disabled:not(.ok):not(.no) {
		opacity: 0.7;
	}
	.choice.ok {
		border-color: var(--accent);
		background: var(--correct-bg);
		box-shadow: 0 2px 0 var(--accent);
		color: var(--accent-text);
	}
	.choice.ok .badge {
		background: var(--btn-face);
		border-color: var(--btn-face);
		color: #fff;
	}
	.choice.no {
		border-color: var(--accent-2);
		background: var(--wrong-bg);
		box-shadow: 0 2px 0 var(--accent-2);
		color: var(--wrong-ink);
	}
	.verdict {
		margin: 10px 0 0;
		font-size: 14px;
		font-weight: 800;
		color: var(--danger);
	}
	.tally {
		margin-left: 6px;
		font-size: 13px;
		font-weight: 600;
		color: var(--muted);
	}
	.done {
		margin: 12px 0 0;
		padding: 16px;
		background: var(--gold-bg);
		border-radius: var(--radius-lg);
		font-size: 14px;
		line-height: 1.7;
		word-break: keep-all;
	}
	.done b {
		display: block;
		font-size: 16px;
		color: var(--gold-text);
	}
	.verdict.right {
		color: var(--accent-text);
	}
	.badge {
		width: 22px;
		height: 22px;
		border-radius: 50%;
		background: var(--panel);
		border: 1px solid var(--border-strong);
		color: var(--muted);
		font-size: 11px;
		font-weight: 800;
		display: flex;
		align-items: center;
		justify-content: center;
		flex: none;
	}
	details {
		margin-top: 10px;
		background: var(--panel-2);
		border-radius: 12px;
		padding: 10px 14px;
	}
	summary {
		font-size: 13px;
		font-weight: 700;
		color: var(--muted);
		cursor: pointer;
	}
	.ans {
		margin: 10px 0 6px;
		font-size: 14px;
		font-weight: 700;
	}
	.ans b {
		color: var(--accent-text);
	}
	.exp {
		font-size: 13px;
		color: var(--muted);
		line-height: 1.7;
		word-break: keep-all;
	}

	.cats {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.cat {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		min-height: 38px;
		font-size: 13.5px;
		font-weight: 700;
		color: var(--text);
		background: var(--panel);
		border: 0;
		border-radius: var(--radius-pill);
		box-shadow: var(--shadow-2);
		padding: 7px 14px;
		text-decoration: none;
	}
	.cat:hover {
		background: var(--panel-2);
	}
	.cat b {
		color: var(--accent-text);
		font-variant-numeric: tabular-nums;
	}

	.grades {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.grade-row {
		display: flex;
		align-items: baseline;
		gap: 10px;
		background: var(--panel);
		border: 0;
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-2);
		padding: 14px 16px;
		flex-wrap: wrap;
		width: 100%;
		font: inherit;
		color: inherit;
		text-align: left;
		cursor: pointer;
	}
	.grade-row .desc {
		order: 1;
		flex-basis: 100%;
	}
	.go {
		margin-left: auto;
		font-size: 13px;
		font-weight: 700;
		color: var(--accent-text);
		white-space: nowrap;
	}
	.grade-row b {
		font-size: 14px;
		color: var(--accent-text);
		flex: none;
	}
	.cnt {
		font-size: 12px;
		color: var(--muted-2);
		font-variant-numeric: tabular-nums;
		flex: none;
	}
	.desc {
		font-size: 13px;
		color: var(--muted);
		line-height: 1.6;
		word-break: keep-all;
	}

	.ctas {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	/* 모양 · 눌림은 전역 .press.block */
	.cta {
		min-height: 54px;
		font-size: 16px;
	}
</style>
