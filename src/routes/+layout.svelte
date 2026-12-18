<script lang="ts">
	import { onMount } from 'svelte';
	import '$lib/styles/v2.css';
	import AdSlot from '$lib/components/AdSlot.svelte';
	import Splash, { markBooted } from '$lib/components/Splash.svelte';
	import InAppGate from '$lib/components/InAppGate.svelte';
	import { logoClicks, focusMode } from '$lib/nav';
	import TabBar from '$lib/components/TabBar.svelte';
	import FeedbackSheet from '$lib/components/FeedbackSheet.svelte';
	import SupportSheet from '$lib/components/SupportSheet.svelte';
	import { freshNotices, loadSeen, seenTick, isReturning } from '$lib/notices';
	import { captureInstallPrompt } from '$lib/pwa';
	import { page } from '$app/state';
	import { onNavigate } from '$app/navigation';

	let { children, data } = $props();

	// 쪽 넘김(11/5) — 다른 쪽으로 갈 때만 200ms 겹쳐 바뀐다. 같은 쪽 안의 ?c= 거르기 같은 이동은 그대로.
	// 지원하지 않는 브라우저(파이어폭스 일부)와 모션 줄이기는 바로 바뀐다.
	onNavigate((nav) => {
		if (!document.startViewTransition || nav.from?.url.pathname === nav.to?.url.pathname) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		return new Promise((resolve) => {
			const vt = document.startViewTransition(async () => {
				resolve();
				await nav.complete;
			});
			// 창 크기가 바뀌면 전환이 끊긴다(InvalidStateError) — 화면은 그대로 넘어가니 예외만 삼킨다
			vt.ready.catch(() => {});
			vt.finished.catch(() => {});
			vt.updateCallbackDone.catch(() => {});
		});
	});
	const year = new Date().getFullYear();
	/** 안 본 새 소식이 있으면 헤더 종에 점 */
	let newsDot = $state(false);
	// 다른 화면으로 옮기면 집중 화면은 끝난다(랜딩이 다시 켠다)
	$effect(() => {
		page.url.pathname;
		if (page.url.pathname !== '/') focusMode.set(false);
	});

	// 구주소(pages.dev) 접속을 커스텀 도메인으로 보낸다.
	// 동적 라우트는 hooks.server.ts가 301로 처리하지만, 프리렌더된 정적 페이지는
	// 서버 훅을 타지 않으므로 클라이언트에서 한 번 더 막는다.
	onMount(() => {
		if (location.hostname.endsWith('.pages.dev')) {
			location.replace(`https://ddalkkak.app${location.pathname}${location.search}`);
			return;
		}
		// 설치 가능 이벤트는 한 번만 오고 다시 안 온다 — 앱 시작 시 붙잡아 뒀다가
		// 10문제를 끝낸 순간에 쓴다(InstallPrompt).
		captureInstallPrompt();
		// 첫 화면이 떴다 — 이 뒤로 메인에 와도 스플래시는 없다
		markBooted();
		// 다시 온 사람인지 방문 첫 화면에서 정해 둔다 — 홈이 아닌 쪽으로 들어와 풀고 홈에 와도 처음 온 사람이다
		isReturning();
	});
	// 안 본 소식이 남았는지 — 시트 · 띠에서 보면(seenTick) 점이 바로 꺼진다
	$effect(() => {
		$seenTick;
		const seen = new Set(loadSeen());
		newsDot = freshNotices(Date.now()).some((n) => !seen.has(n.id));
	});
</script>

<!-- 공유 미리보기 그림 — 기본은 og-default.png, 페이지가 data.ogImage를 주면 그것(대결 링크의 친구 점수 그림). 절대 주소여야 카톡 · 페북이 읽는다 -->
<svelte:head>
	<meta property="og:image" content={(page.data as { ogImage?: string }).ogImage ?? 'https://ddalkkak.app/og-default.png'} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:image" content={(page.data as { ogImage?: string }).ogImage ?? 'https://ddalkkak.app/og-default.png'} />
</svelte:head>

<!-- 검색으로 낱개 페이지에 떨어진 사람에게 1.2초 브랜드 인트로는 이탈 요인일 뿐이다.
     세션당 1회로 막았다가 되돌린 적이 있는데(Splash.svelte 주석), 그건 횟수 조건이라
     새로고침해도 안 보이는 게 문제였다. 이건 경로 조건이라 홈에서는 늘 뜬다. -->
{#if page.url.pathname === '/'}
	<Splash />
{/if}
<InAppGate />

<div class="wrap" class:focus={$focusMode}>
	<header>
		<div class="brand">
			<a class="logo" href="/" onclick={() => logoClicks.update((n) => n + 1)}>
				<span class="bulb" aria-hidden="true"></span>
				<span class="name">딸깍</span>
			</a>
			<!-- 서버비 보태기(12/2) — 집중 모드에선 자리는 두고 숨긴다(본문이 튀지 않게) -->
			<div class="support" class:hide={$focusMode}><SupportSheet /></div>
		</div>
		<!-- v2(10/14): 오늘 · 놀이 · 기록. 휴대폰은 화면 아래 탭(TabBar), 넓은 화면은 여기 헤더에 같은 셋을 둔다.
		     예전 헤더(무한 연습 · 초성 퀴즈 · 가이드)로는 성냥 새 놀이·상식·전개도가 안 보였다. -->
		{#if !$focusMode}
			<div class="hright">
				<TabBar variant="top" />
				<FeedbackSheet />
				<a class="bell" href="/news" aria-label={newsDot ? '새 소식(안 본 소식 있음)' : '새 소식'}>
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" /><path d="M10 20.5a2.2 2.2 0 0 0 4 0" /></svg>
					{#if newsDot}<span class="dot"></span>{/if}
				</a>
			</div>
		{/if}
	</header>

	<main class="page">
		{@render children()}
	</main>

	{#if !$focusMode}
		<div class="bottom-ad"><AdSlot label="하단 배너" /></div>

		<!-- v2(10/14): 링크 13개가 한 줄로 이어져 있던 것을 놀이 · 읽을거리 · 사이트 세 줄로 묶는다 -->
		<footer>
			<nav class="flinks" aria-label="놀이">
				<a href="/matchstick">성냥개비</a><a href="/chosung">초성 퀴즈</a><a href="/kkeut">끝말잇기</a><a href="/trivia">상식 퀴즈</a><a href="/discover">발견형</a><a href="/cubenet">전개도</a><a href="/play">무한 연습</a><a href="/vocab-test">어휘력 테스트</a><a href="/tools">도구 모음</a>
			</nav>
			<nav class="flinks" aria-label="분야별 퀴즈">
				<a href="/trivia/spelling">맞춤법 퀴즈</a><a href="/trivia/idiom">사자성어 퀴즈</a><a href="/trivia/proverb">속담 퀴즈</a><a href="/trivia/korean-history">한국사 퀴즈</a><a href="/trivia/animal">동물 퀴즈</a><a href="/trivia/movie-drama">영화 퀴즈</a><a href="/trivia/music">음악 퀴즈</a>
			</nav>
			<nav class="flinks" aria-label="읽을거리">
				<a href="/read">읽을거리</a><a href="/guide">발견형 푸는 법</a><a href="/matchstick/guide">성냥개비 푸는 법</a><a href="/cubenet/guide">전개도 푸는 법</a><a href="/archive">지난 문제</a><a href="/news">새 소식</a>
			</nav>
			<nav class="flinks" aria-label="사이트">
				<a href="/about">소개</a><a href="/record">내 기록</a><a href="/terms">이용약관</a><a href="/privacy">개인정보</a>
			</nav>
			<p class="copy">© {year} 딸깍 · 문제 {data.totalProblems.toLocaleString()}개</p>
		</footer>
	{/if}
</div>
{#if !$focusMode}
	<TabBar />
{/if}

<style>
	:global(:root) {
		/* 이 사이트는 라이트 전용이다. 선언하지 않으면 모바일 브라우저의 강제 다크가
		   버튼·본문 색을 임의로 바꿔 글씨가 파랗게 보이는 일이 생긴다. */
		color-scheme: light;
		/* ── 색 ── */
		--bg: #efe7d8;
		--panel: #fdfbf6;
		--panel-2: #f6f1e6;
		--border: #e6dcc8;
		--border-strong: #ddd0ba;
		--text: #2c2822;
		--muted: #6b6258;
		/* 2.13:1이라 WCAG AA(4.5)에 한참 못 미쳤다. 66곳에서 작은 글자에 쓰고 있었고
		   가장 밝은 AA 통과값이 이것이다 — --muted와 가까워졌지만 읽히는 쪽을 택한다. */
		--muted-2: #706757;
		--accent: #2f8f5b;
		--accent-press: #23703f;
		/* 글자용 초록. --accent는 3.29:1이라 18px 미만 글자에 못 쓴다(41곳에서 쓰고 있었다).
		   버튼 배경은 --accent 그대로 두고 글자만 이걸 쓴다 — 4.94:1. */
		--accent-text: #23703f;
		--accent-2: #c0632e;
		--gold: #f6d34e;
		--gold-bg: #fdf3cf;
		--gold-text: #8a6d16;
		--danger: #c0392b;
		--danger-bg: #f7e6e2;
		--correct-bg: #e7f3ec;
		/* 전광판·성냥개비 패널 */
		--board-bg: #0a0d0a;
		--led-on: #3aff62;
		--led-off: rgba(58, 255, 98, 0.15);
		--led-lift: #ff9f40;

		/* ── 모션 ── */
		--dur-tap: 160ms;
		--dur-move: 150ms;
		--ease-out: cubic-bezier(0.23, 1, 0.32, 1);

		/* ── 타이포·보조 토큰 ──
		   ProblemView·아카이브 상세 등 이전 컴포넌트가 참조하는 토큰. 정의가 없으면
		   var()가 무효 처리돼 h1이 본문 크기로, 배경이 투명으로 무너진다. */
		--fs-2xs: 11.5px;
		--fs-xs: 12.5px;
		--fs-sm: 14px;
		--fs-md: 15.5px;
		--fs-lg: 17px;
		--fs-xl: 21px;
		--fw-body: 500;
		--fw-caption: 600;
		--fw-label: 700;
		--fw-emphasis: 800;
		--fw-number: 800;
		--lh-reading: 1.7;
		--accent-soft: #e7f3ec;
		--seg-on-hud: #3aff62;
		--ease-pop: cubic-bezier(0.34, 1.56, 0.64, 1);
		--dur-judge: 420ms;

		/* ── 형태 ── */
		--seg-r: 3px;
		--seg-off: rgba(44, 40, 34, 0.12);
		--radius: 20px;
		/* 모바일 우선. 데스크톱도 같은 컴포넌트를 480px 열로 중앙에 세운다. */
		--maxw: 480px;

		/* ── 12/18 디자인 시스템(docs/design-system.md 2-2) ──
		   흰 글자 대비: #2f8f5b ≈ 4.0:1, #c0632e ≈ 4.15:1 → 작은 글자 AA 미달.
		   원색은 면 · 막대 · 아이콘 · 굵은 큰 글자에만. */
		--btn-face: #277a4d;
		--btn-edge: #1a5a37;
		--btn2-face: #a9531f;
		--btn2-edge: #7c3a12;
		--accent-2-text: #a14e1f;
		--ink-strong: #191f28;
		--green-tint: #e3f1e6;
		--green-tint-ink: #1f5c3c;
		--orange-tint: #fbe9dc;
		--orange-tint-ink: #8a3f14;
		--wrong-bg: #fbe4dc;
		--wrong-ink: #9a3a14;
		--mustard: #d9a03a;
		--mustard-edge: #a8771f;
		--pink: #e98aa5;
		--sky: #7cc4e8;
		--hl: rgba(47, 143, 91, 0.22);
		--hl-warm: rgba(246, 211, 78, 0.55);

		--shadow-color: 36deg 35% 30%;
		--shadow-1: 0 1px 4px hsl(var(--shadow-color) / 0.1);
		--shadow-2: 0 1px 1px hsl(var(--shadow-color) / 0.05), 0 2px 2px hsl(var(--shadow-color) / 0.05),
			0 4px 4px hsl(var(--shadow-color) / 0.05), 0 8px 16px hsl(var(--shadow-color) / 0.06),
			0 0 0 1px hsl(36deg 30% 40% / 0.06);
		--shadow-3: 0 2px 4px hsl(var(--shadow-color) / 0.08), 0 4px 8px hsl(var(--shadow-color) / 0.08),
			0 8px 16px hsl(var(--shadow-color) / 0.08), 0 16px 32px hsl(var(--shadow-color) / 0.08);
		--shadow-sheet: 0 -2px 4px hsl(var(--shadow-color) / 0.08), 0 -8px 24px hsl(var(--shadow-color) / 0.12);

		--radius-xs: 8px;
		--radius-sm: 12px;
		--radius-md: 16px;
		--radius-lg: 20px;
		--radius-xl: 24px;
		--radius-pill: 9999px;

		--dur-press: 80ms;
		--dur-xs: 100ms;
		--dur-s: 200ms;
		--dur-m: 300ms;
		--dur-l: 500ms;
		--dur-spring: 550ms;
		--ease-out-soft: cubic-bezier(0.3, 0.7, 0.4, 1);
		--ease-std: cubic-bezier(0.2, 0, 0, 1);
		--ease-enter: cubic-bezier(0.05, 0.7, 0.1, 1);
		--ease-exit: cubic-bezier(0.3, 0, 0.8, 0.15);
		--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
		--ease-spring: var(--ease-pop);
		--ease-spring-soft: var(--ease-pop);
	}
	@supports (animation-timing-function: linear(0, 1)) {
		:global(:root) {
			/* 감쇠 0.5 스프링, 고점 1.16, 0.55s에 멈춤 */
			--ease-spring: linear(0, 0.086, 0.288, 0.53, 0.76, 0.946, 1.072, 1.142, 1.163, 1.151, 1.118, 1.079,
				1.041, 1.01, 0.989, 0.977, 0.973, 0.975, 0.98, 0.987, 0.993, 0.998, 1);
			--ease-spring-soft: linear(0, 0.098, 0.306, 0.531, 0.726, 0.871, 0.965, 1.018, 1.042, 1.046, 1.04, 1.03,
				1.02, 1.011, 1.005, 1.001, 1);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		:global(*) {
			animation-duration: 0.001ms !important;
			animation-iteration-count: 1 !important;
			transition-duration: 0.001ms !important;
			scroll-behavior: auto !important;
		}
	}
	/* 쪽 전환: 탭바는 고정, 본문만 나감 90ms → 들어옴 210ms(앱 느낌) */
	:global(nav.tabs.bottom) {
		view-transition-name: tabbar;
	}
	:global(::view-transition-old(root)) {
		animation: 90ms var(--ease-exit) both vt-fade-out;
	}
	:global(::view-transition-new(root)) {
		animation: 210ms var(--ease-enter) 90ms both vt-fade-in;
	}
	:global(*) {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
	}
	:global(html) {
		background: var(--bg);
	}
	:global(body) {
		/* 'Pretendard Fallback'은 app.html에서 맑은 고딕에 Pretendard 메트릭을 씌운 것.
		   웹폰트가 도착하기 전/실패해도 글자가 차지하는 자리가 같아 레이아웃이 안 밀린다. */
		font-family:
			'Pretendard Variable', Pretendard, 'Pretendard Fallback', -apple-system,
			BlinkMacSystemFont, 'Segoe UI', 'Malgun Gothic', sans-serif;
		color: var(--text);
		min-height: 100vh;
		-webkit-font-smoothing: antialiased;
		/* 평면 단색이면 콘텐츠가 적을 때 '만들다 만 화면'으로 보인다.
		   위에서 든 빛 + 아래 그림자 + 미세한 종이 결로 바탕에 깊이를 준다(이미지 없이 CSS만). */
		background-color: var(--bg);
		background-image:
			radial-gradient(ellipse 90% 55% at 50% -8%, rgba(255, 253, 247, 0.85), transparent 72%),
			radial-gradient(ellipse 70% 45% at 50% 108%, rgba(206, 190, 162, 0.4), transparent 72%),
			radial-gradient(rgba(44, 40, 34, 0.035) 1px, transparent 1px);
		background-size:
			auto,
			auto,
			22px 22px;
		background-attachment: fixed, fixed, fixed;
	}
	:global(::selection) {
		background: #cfe6d8;
		color: var(--text);
	}
	/* 시각적으로 숨기되 스크린리더에는 읽히는 텍스트(전광판·색블록·성냥 방정식 대체) */
	:global(.sr-only) {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}

	.wrap {
		max-width: var(--maxw);
		margin: 0 auto;
		padding: 20px 20px 0;
		/* 가로로 눕힌 아이폰 — 노치 · 둥근 모서리에 걸리지 않게 */
		padding-left: max(20px, env(safe-area-inset-left));
		padding-right: max(20px, env(safe-area-inset-right));
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
	}
	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 26px;
	}
	.brand {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
	}
	.support.hide {
		visibility: hidden;
	}
	.logo {
		display: flex;
		align-items: center;
		gap: 6px;
		text-decoration: none;
		color: var(--text);
	}
	/* 전구 느낌표 — '딸깍'의 정체성. 원이 전구, 아래 짧은 획이 소켓 겸 느낌표 점. */
	.bulb {
		width: 14px;
		height: 14px;
		border-radius: 50%;
		background: var(--gold);
		border: 2px solid var(--text);
		position: relative;
		flex: none;
	}
	.bulb::after {
		content: '';
		position: absolute;
		bottom: -5px;
		left: 3px;
		width: 6px;
		height: 3px;
		background: var(--text);
	}
	.name {
		font-size: 19px;
		font-weight: 800;
	}
	.hright {
		display: flex;
		align-items: center;
		gap: 6px;
	}
	.bell {
		position: relative;
		width: 40px;
		height: 40px;
		border-radius: 12px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--muted);
	}
	.bell svg {
		width: 22px;
		height: 22px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.8;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.bell .dot {
		position: absolute;
		top: 8px;
		right: 9px;
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--accent-2);
		border: 2px solid var(--bg);
	}

	.page {
		flex: 1;
		display: flex;
		flex-direction: column;
	}
	/* v2(10/14): 세로 가운데 정렬을 걷었다. 콘텐츠 높이가 바뀔 때마다 시작 위치가 달라져
	   데일리 문제를 넘길 때마다 화면이 위아래로 뛰었다(「나가기」 높이 150 → 142 → 185px). */
	.page {
		padding-bottom: 20px;
	}
	/* 휴대폰 — 하단 탭 높이(TabBar: 위 6 + 버튼 50 + 아래 여백). 토스트 등 화면 아래 것은 이 위에 띄운다 */
	@media (max-width: 767px) {
		:global(:root) {
			--tab-h: calc(56px + max(14px, calc(env(safe-area-inset-bottom) + 6px)));
		}
		.wrap {
			padding-bottom: calc(var(--tab-h) + 14px);
		}
		.wrap.focus {
			padding-bottom: 0;
		}
	}
	/* 넓은 화면에서 480px은 허전하다. 열을 조금 넓혀 카드가 화면을 감당하게 한다. */
	@media (min-width: 768px) {
		.wrap {
			max-width: 560px;
			padding: 28px 20px 0;
		}
		header {
			margin-bottom: 34px;
		}
	}
	/* 광고 승인 전 프로덕션에서 AdSlot이 아무것도 렌더하지 않으므로
	   여백은 슬롯 쪽(.ad-slot)이 갖는다 — 빈 wrapper가 공백만 차지하지 않게 */
	.bottom-ad {
		margin: 0;
	}

	footer {
		margin-top: 22px;
		padding: 16px 0 26px;
		text-align: center;
		border-top: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.flinks {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		gap: 4px 12px;
		font-size: 12px;
		color: var(--muted-2);
	}
	.flinks a {
		color: var(--muted-2);
		text-decoration: none;
	}
	.flinks a:hover {
		color: var(--muted);
		text-decoration: underline;
	}
	.copy {
		margin-top: 8px;
		font-size: 11.5px;
		color: var(--muted-2);
	}
</style>
