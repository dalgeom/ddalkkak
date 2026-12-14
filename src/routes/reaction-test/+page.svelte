<script lang="ts">
	import { onDestroy } from 'svelte';
	import { track } from '$lib/analytics';

	/**
	 * 반응속도 테스트(2026-12-14) — 「반응속도테스트」로 찾아오는 사람의 입구.
	 * 빨강이 초록으로 바뀌는 순간 판을 누른다. 5번 재서 평균을 낸다. 설명 구역은 서버에서 그려진다.
	 * 한 번 누름은 pointerdown 하나로만 센다(click 핸들러를 두지 않아 합성 click이 다시 세지지 않는다).
	 * 시작 시각은 초록이 그려지는 프레임(rAF 안 performance.now)으로 잡는다.
	 */

	const ROUNDS = 5;
	type Phase = 'cover' | 'wait' | 'go' | 'early' | 'shown' | 'done';

	let phase = $state<Phase>('cover');
	let times = $state<number[]>([]);
	let last = $state(0);
	let goAt = 0;
	let timer: ReturnType<typeof setTimeout> | undefined;
	let raf = 0;

	let avg = $derived(times.length ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0);
	let best = $derived(times.length ? Math.min(...times) : 0);
	let grade = $derived(gradeOf(avg));

	function gradeOf(ms: number) {
		if (ms < 220) return { title: '번개 손', body: '초록을 보자마자 손이 먼저 나갔어요. 다시 해 봐도 이 손이 나오는지 보세요.' };
		if (ms < 270) return { title: '날쌘 손', body: '불이 바뀌는 순간을 놓치지 않았어요. 한두 번 더 재면 손이 더 풀릴 수도 있어요.' };
		if (ms < 330) return { title: '차분한 손', body: '보고, 알아차리고, 누르는 흐름이 고르게 이어졌어요. 다시 해 보면 달라져요.' };
		if (ms < 420) return { title: '느긋한 손', body: '눈은 화면에 두고 손가락은 판 위에 올려 둔 채로 다시 재 보세요. 기기 지연도 숫자에 들어가요.' };
		return { title: '여유 만만', body: '혹시 화면을 보다가 딴생각을 하진 않았나요? 손가락을 판 위에 대고 다시 재 보세요.' };
	}

	function clear() {
		clearTimeout(timer);
		if (raf) cancelAnimationFrame(raf); // onDestroy는 서버 렌더에서도 돈다
		timer = undefined;
		raf = 0;
	}

	function arm() {
		clear();
		goAt = 0;
		phase = 'wait';
		timer = setTimeout(() => {
			phase = 'go';
			raf = requestAnimationFrame(() => {
				goAt = performance.now();
			});
		}, 1500 + Math.random() * 2500);
	}

	function start() {
		times = [];
		last = 0;
		track('reaction_start');
		window.scrollTo({ top: 0 });
		arm();
	}

	function press() {
		if (phase === 'wait') {
			clear();
			phase = 'early';
		} else if (phase === 'go') {
			if (!goAt) return; // 초록이 아직 그려지지 않은 프레임
			last = Math.round(performance.now() - goAt);
			clear();
			times = [...times, last];
			if (times.length >= ROUNDS) {
				phase = 'done';
				track('reaction_done', { avg });
			} else phase = 'shown';
		} else if (phase === 'early' || phase === 'shown') arm();
	}

	function onpointerdown(e: PointerEvent) {
		if (e.button !== 0) return;
		e.preventDefault();
		press();
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key !== ' ' && e.key !== 'Enter') return;
		e.preventDefault();
		if (e.repeat) return;
		press();
	}

	function back() {
		clear();
		phase = 'cover';
	}

	onDestroy(clear);
</script>

<svelte:head>
	<title>반응속도 테스트 — 초록이 뜨면 누르기, 5번 평균 | 딸깍</title>
	<meta
		name="description"
		content="빨간 판이 초록으로 바뀌는 순간 누르는 무료 반응속도 테스트. 5번 재서 평균과 가장 빠른 기록을 ms로 보여 주고, 기기마다 숫자가 다른 이유와 재는 법을 설명합니다."
	/>
	<link rel="canonical" href="https://ddalkkak.app/reaction-test" />
	<meta property="og:title" content="반응속도 테스트 — 내 손은 몇 ms? | 딸깍" />
	<meta property="og:description" content="초록이 뜨면 바로 누르기. 5번 재서 평균을 보여 줘요." />
	<meta property="og:url" content="https://ddalkkak.app/reaction-test" />
</svelte:head>

<div class="proot">
	{#if phase === 'cover'}
		<header class="cover">
			<h1>반응속도 테스트</h1>
			<p class="lead">
				빨간 판이 <b>초록</b>으로 바뀌는 순간 판을 누르세요. 다섯 번 재서 평균을 ms(1000분의 1초)로
				보여 드려요. 1분이면 끝나요.
			</p>
			<button class="btn wide" onclick={start}>테스트 시작</button>
		</header>

		<section class="about">
			<h2 class="mh">이 테스트는 무엇을 재나요</h2>
			<p class="mp long">
				신호를 보고 손가락이 움직이기까지 걸린 시간, 곧 <b>단순 반응 시간</b>을 잽니다. 판이 빨간색일
				때는 기다리고, 1.5초에서 4초 사이 어느 순간 초록으로 바뀌면 바로 누르면 돼요. 바뀌는 때를 매번
				다르게 해서 박자를 외워 미리 누를 수 없게 했습니다.
			</p>
			<p class="mp long">
				누르는 순간은 손가락이 화면이나 마우스 단추에 닿는 때(<b>pointerdown</b>)로 잡고, 초록이 화면에
				그려진 때부터 잽니다. 키보드라면 스페이스나 엔터를 눌러도 돼요. 빨간색일 때 먼저 누르면 「너무
				빨라요」가 뜨고 그 회차만 다시 잽니다. 다섯 번을 채우면 평균과 가장 빠른 기록을 보여 드려요.
				기록은 어디에도 남기지 않으니 몇 번이든 다시 해도 됩니다. 재미로 보는 숫자이고 공인된 검사 결과가
				아니에요.
			</p>
			<div class="qa">
				<h3>보통 몇 ms쯤 나오나요?</h3>
				<p>
					위키백과 「Mental chronometry(정신 시간 측정)」 문서는 단순 반응 시간이 보통 <b>200ms 안팎</b>이라고
					적어요. 실험실처럼 지연이 적은 장비로 잰 숫자예요. 휴대폰 · 브라우저에서 재면 기기가 화면을 그리고
					터치를 읽는 시간이 더해져 그보다 크게 나오는 것이 자연스러워요.
				</p>
			</div>
			<div class="qa">
				<h3>기기마다 숫자가 왜 다른가요?</h3>
				<p>
					화면은 1초에 정해진 횟수만 새로 그려요. 60Hz 화면이면 한 번 그리는 데 약 <b>16.7ms</b>(1000 ÷
					60)가 걸리니, 초록이 그려지기까지 그만큼 늦을 수 있어요. 무선 마우스 · 블루투스 키보드, 절전 모드,
					다른 앱이 많이 켜진 상태도 숫자를 늘립니다. 그래서 다른 사람과 견주기보다 같은 기기에서 내 기록이
					어떻게 바뀌는지 보는 편이 정확해요.
				</p>
			</div>
			<div class="qa">
				<h3>빨라지는 요령이 있나요?</h3>
				<p>
					손가락을 판 위에 <b>살짝 대고</b> 기다리세요. 손을 들었다 내리는 시간이 줄어요. 눈은 판 한가운데에
					두고, 소리를 끄고, 몇 번 연습한 뒤 재면 숫자가 고르게 나와요. 박자를 짐작해 미리 누르면 「너무
					빨라요」가 뜨니 초록을 보고 누르는 것이 결국 가장 빠릅니다.
				</p>
			</div>
			<div class="qa">
				<h3>손 말고 눈과 머리도 써 보고 싶다면</h3>
				<p>
					그림 속 동물을 찾는 <a href="/hide">동물 숨바꼭질</a>, 머릿속으로 입체를 돌리는
					<a href="/space-test">공간지각 테스트</a>, 성냥 하나로 식을 맞추는 <a href="/matchstick">성냥 퍼즐</a>,
					매일 새로 나오는 <a href="/">오늘의 10문제</a>도 있어요.
				</p>
			</div>
		</section>
	{:else}
		<div class="topbar">
			<button class="tback" onclick={back}>← 처음</button>
			<span class="tno">{phase === 'done' ? '결과' : `${Math.min(times.length + 1, ROUNDS)} / ${ROUNDS}`}</span>
		</div>
		{#if phase !== 'done'}
			<button class="pad {phase}" {onpointerdown} {onkeydown}>
				{#if phase === 'wait'}
					<b>기다리세요…</b><small>초록으로 바뀌면 누르기</small>
				{:else if phase === 'go'}
					<b>지금!</b>
				{:else if phase === 'early'}
					<b>너무 빨라요</b><small>눌러서 이 회차 다시</small>
				{:else}
					<b>{last}ms</b><small>눌러서 다음 회차</small>
				{/if}
			</button>
		{:else}
			<div class="card result">
				<p class="score"><b>{avg}</b>ms</p>
				<p class="sub">다섯 번 평균 · 가장 빠른 기록 {best}ms</p>
				<h2 class="ptitle">{grade.title}</h2>
				<p class="mp long">{grade.body}</p>
				<button class="btn wide" onclick={start}>다시 재기</button>
				<a class="btn ghost wide alink" href="/hide">동물 숨바꼭질 하러 가기 →</a>
			</div>
			<ol class="review">
				{#each times as t, i (i)}
					<li class:best={t === best}><b>{i + 1}회</b> — {t}ms{t === best ? ' · 가장 빠름' : ''}</li>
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
	.about .qa a {
		color: var(--accent-text);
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
	.pad {
		width: 100%;
		min-height: min(60vh, 420px);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 8px;
		border: none;
		border-radius: var(--radius);
		color: #fff;
		font-family: inherit;
		cursor: pointer;
		touch-action: manipulation;
		user-select: none;
		-webkit-user-select: none;
		-webkit-tap-highlight-color: transparent;
	}
	.pad b {
		font-size: 34px;
		font-weight: 900;
	}
	.pad small {
		font-size: 14px;
		font-weight: 700;
		opacity: 0.9;
	}
	.pad.wait {
		background: #d93b3b;
	}
	.pad.go {
		background: #1f9d55;
	}
	.pad.early {
		background: #c97a12;
	}
	.pad.shown {
		background: #2f6fd6;
	}
	.card {
		background: var(--panel);
		border: 1px solid var(--border-strong);
		border-radius: var(--radius);
		padding: 4px 16px 20px;
	}
	.result {
		text-align: center;
		padding-top: 20px;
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
	.sub {
		margin: 2px 0 0;
		font-size: 13px;
		color: var(--muted);
	}
	.ptitle {
		margin: 8px 0 10px;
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
	.review li.best {
		border-color: var(--accent);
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
