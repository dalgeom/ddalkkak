# 딸깍 디자인 시스템 v3 — 처방서 (2026-12-18)

> 구현팀이 이 문서만 보고 그대로 옮길 수 있게 썼다. 값은 모두 조사팀 실측 · 1차 자료에서 왔고, 출처가 없는 값은 **「제안값」**이라고 적었다.
> 대상 파일: `src/routes/+layout.svelte`(`:global(:root)` 133행~), `src/lib/styles/v2.css`, 놀이 화면 각 `+page.svelte` · `src/lib/components/*Card.svelte`.

---

## 1. 방향

**한 줄: 크림 종이 위에 말랑한 스티커 · 눌리는 버튼 · 통통 튀는 반응 — 「손에 쥐는 앱」 같은 두뇌 놀이터.**

키워드: **따뜻한 · 귀여운 · 말랑한 · 앱 같은**

| 키워드 | 화면에서 뜻하는 것 |
|---|---|
| 따뜻한 | 검정 그림자 대신 갈색 기운 그림자, 순수 검정 글자 대신 따뜻한 잉크색(#2c2822 유지) |
| 귀여운 | 둥근 반경 스케일, 스티커 라벨, 볼 터치 있는 SVG 장면, 3색 점 스피너 |
| 말랑한 | 3D 아랫면 그림자 버튼(누르면 내려감), 스프링 복귀, 정답 팝 오버슈트 |
| 앱 같은 | 누름 34~160ms 즉시 반응, 다음 문제 공유축 전환, 하단 판정 시트, 탭바 고정 쪽 전환 |

지금 문제의 원인 정리(코드 확인함):
- 버튼 · 카드가 평평한 1px 테두리 + 그림자 없음(`GameCards.svelte .game`, `v2.css .fact/.mode`) → 「고전 게임 사이트」 인상.
- 누름 반응이 `.mode:active{translateY(1px)}` 하나뿐, 모션 토큰이 `--dur-tap 120ms · --ease-out: ease-out` 기본값.
- 꿀벌: `BeeCard.svelte`가 `setTimeout(step, 130)`으로 `bee = {x, y}`를 바로 대입 → 칸마다 순간이동(뚝뚝). **확인됨.**
- 틀린그림찾기: `spot-difference/+page.svelte`가 격자(cols×rows)에 원 · 사각 도형을 늘어놓는 방식 → 낯섦. **확인됨.**

---

## 2. 토큰 표

`src/routes/+layout.svelte`의 `:global(:root)` 안에서 고친다. **기존 이름은 지우지 않는다**(66곳 이상에서 참조).

### 2-1. 값을 바꾸는 기존 토큰

| 토큰 | 지금 | 바꿀 값 | 이유 |
|---|---|---|---|
| `--radius` | 18px | **20px** | Duolingo 카드 20px · 당근 SEED 스케일(8/12/16/20/24)에 맞춤 |
| `--ease-out` | `ease-out` | **`cubic-bezier(0.23, 1, 0.32, 1)`** | 브라우저 기본 ease 금지(Emil Kowalski STANDARDS) |
| `--dur-tap` | 120ms | **160ms** (복귀용. 누를 때는 `--dur-press`) | 누름 피드백 100~160ms 범위 상단 |
| `--dur-move` | 150ms | 150ms 유지 | 색 전환 = SEED color-transition 150ms와 같음 |
| `--ease-pop` | `cubic-bezier(0.34,1.56,0.64,1)` | 유지 (linear() 미지원 대체값으로 씀) | Chrome 가이드 대체값과 같음 |

나머지 색 토큰(`--bg #efe7d8`, `--panel #fdfbf6`, `--panel-2 #f6f1e6`, `--text #2c2822`, `--muted #6b6258`, `--muted-2 #706757`, `--accent #2f8f5b`, `--accent-text #23703f`, `--accent-2 #c0632e`)은 **그대로**. 이미 AA 보정이 들어가 있다(`--accent-text` 주석 참조).

### 2-2. 새로 더하는 토큰 (복붙)

```css
:global(:root) {
	/* … 기존 토큰 아래에 이어서 … */

	/* ── 색: 글자 · 버튼용 보정(AA) ──
	   흰 글자 대비: #2f8f5b ≈ 4.0:1, #c0632e ≈ 4.15:1 → 작은 글자 AA(4.5) 미달(조사 직접 계산).
	   원색은 면 · 막대 · 아이콘 · 18.66px 굵은 글자에만. */
	--btn-face: #277a4d;        /* 흰 글자 ≈ 5.3:1 */
	--btn-edge: #1a5a37;        /* 3D 아랫면 */
	--btn2-face: #a9531f;       /* 주황 버튼 면, 흰 글자 ≈ 5.0:1 이상 */
	--btn2-edge: #7c3a12;
	--accent-2-text: #a14e1f;   /* 주황 글자: 카드 위 5.6:1, 베이지 위 4.72:1 */
	--ink-strong: #191f28;      /* 소제목 · strong (토스 grey900) */
	--green-tint: #e3f1e6;      /* 칩 · 팁 면 */
	--green-tint-ink: #1f5c3c;  /* 그 위 글자 6.78:1 */
	--orange-tint: #fbe9dc;
	--orange-tint-ink: #8a3f14; /* 6.35:1 */
	--wrong-bg: #fbe4dc;        /* 오답 시트 면 */
	--wrong-ink: #9a3a14;
	--mustard: #d9a03a;         /* 근접 · 시간 · 스피너 두 번째 점 */
	--mustard-edge: #a8771f;
	--pink: #e98aa5;            /* 뿅 파티클 · 볼 터치 */
	--sky: #7cc4e8;
	--hl: rgba(47, 143, 91, 0.22); /* 형광펜 */
	--hl-warm: rgba(246, 211, 78, 0.55); /* 노랑 형광펜(--gold 기반) */

	/* ── 그림자(갈색 기운, 당근 SEED 3단을 베이지에 맞춤) ── */
	--shadow-color: 36deg 35% 30%;
	--shadow-1: 0 1px 4px hsl(var(--shadow-color) / 0.1);
	--shadow-2: 0 1px 1px hsl(var(--shadow-color) / 0.05), 0 2px 2px hsl(var(--shadow-color) / 0.05),
		0 4px 4px hsl(var(--shadow-color) / 0.05), 0 8px 16px hsl(var(--shadow-color) / 0.06),
		0 0 0 1px hsl(36deg 30% 40% / 0.06);
	--shadow-3: 0 2px 4px hsl(var(--shadow-color) / 0.08), 0 4px 8px hsl(var(--shadow-color) / 0.08),
		0 8px 16px hsl(var(--shadow-color) / 0.08), 0 16px 32px hsl(var(--shadow-color) / 0.08);
	--shadow-sheet: 0 -2px 4px hsl(var(--shadow-color) / 0.08), 0 -8px 24px hsl(var(--shadow-color) / 0.12);

	/* ── 반경 ── */
	--radius-xs: 8px;    /* 격자 칸(낱말 · 스도쿠) */
	--radius-sm: 12px;   /* 입력칸 · 타일 · 예시 블록 */
	--radius-md: 16px;   /* 버튼 · 팁 박스 · 통계 칩 */
	--radius-lg: 20px;   /* 카드 (= --radius) */
	--radius-xl: 24px;   /* 하단 시트 위 모서리 · 큰 판 */
	--radius-pill: 9999px;

	/* ── 모션 ── */
	--dur-press: 80ms;   /* 누를 때(내려감) */
	--dur-xs: 100ms;     /* 선택 · 체크 */
	--dur-s: 200ms;
	--dur-m: 300ms;      /* 화면 전환 */
	--dur-l: 500ms;      /* 보상 · 진행 막대 */
	--dur-spring: 550ms; /* 정답 팝 */
	--ease-out-soft: cubic-bezier(0.3, 0.7, 0.4, 1);    /* 3D 버튼 복귀 (Josh Comeau) */
	--ease-std: cubic-bezier(0.2, 0, 0, 1);             /* M3 standard */
	--ease-enter: cubic-bezier(0.05, 0.7, 0.1, 1);      /* M3 emphasized decelerate — 들어옴 */
	--ease-exit: cubic-bezier(0.3, 0, 0.8, 0.15);       /* M3 emphasized accelerate — 나감 */
	--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);      /* 시트 */
	--ease-spring: var(--ease-pop);
	--ease-spring-soft: var(--ease-pop);
}
@supports (animation-timing-function: linear(0, 1)) {
	:global(:root) {
		/* 감쇠 0.5 스프링, 고점 1.16, 0.55s에 멈춤(조사팀 계산) */
		--ease-spring: linear(0, 0.086, 0.288, 0.53, 0.76, 0.946, 1.072, 1.142, 1.163, 1.151, 1.118, 1.079,
			1.041, 1.01, 0.989, 0.977, 0.973, 0.975, 0.98, 0.987, 0.993, 0.998, 1);
		/* 오버슈트 4.6% — 시트 · 카드 안착용 */
		--ease-spring-soft: linear(0, 0.098, 0.306, 0.531, 0.726, 0.871, 0.965, 1.018, 1.042, 1.046, 1.04, 1.03,
			1.02, 1.011, 1.005, 1.001, 1);
	}
}
```

주의:
- `@supports` 안에서 `var()`를 조건으로 쓰지 않는다(늘 참이 됨). 위 블록은 조건이 `linear(0,1)` 리터럴이라 안전하다.
- `linear()`에는 길이가 없으므로 **반드시 duration을 같이 적는다**.
- 다크모드는 이번 범위 밖(사이트는 `color-scheme: light` 고정). 토큰 이름만 위처럼 의미 단위로 둔다.

---

## 3. v2.css 공통 클래스 (복붙)

`src/lib/styles/v2.css` 맨 끝에 붙인다.

**충돌 주의(코드 확인함):** `.steps`는 14개 파일, `.tip`은 여러 파일에서 이미 **scoped**로 쓰고 있다(`matchstick/guide`, `InstallSteps.svelte` 등). 전역 `.steps`를 만들면 그 화면에 섞여 들어간다. 그래서 글 쪽 클래스(`.tip` · `.note-box` · `.steps` · `h2/h3` · `.lead`)는 **모두 `.article` 아래로만** 건다. `.lead`도 v2.css 머리(`.cover .lead`)에 이미 있어 `.article .lead`로만 덮는다. 모션 클래스(`.press` · `.pop-ok` · `.shake` · `.burst` · `.nudge-arrow` · `.spin` · `.rise`)는 지금 쓰는 곳이 없어(`.rise` 1파일 — 적용 전 그 파일 확인) 전역으로 둔다.

**reduced-motion:** `+layout.svelte`에 이미 전역 규칙이 있다(`animation-duration: 0.001ms !important` 등). 그래서 아래 각 클래스의 reduce 블록은 **「최종 상태 · 대체 피드백(색 · 테두리 · 투명도)」만** 정의한다. `animationend`는 0.001ms로도 발생하므로 게임 로직은 깨지지 않는다.

### 3-1. 글 카드 `.article`

```css
/* ── 읽기 글(해설 · 요령 · 분야 글) ──
 * 토스 기술블로그 실측(17px/1.6/자간 0/keep-all)과 Apple KR(1.747) 사이. 시스템 글꼴은 받침 때문에 1.7. */
.article {
	background: var(--panel);
	border-radius: var(--radius-lg);
	box-shadow: var(--shadow-2);
	padding: 22px 20px 24px;
	font-size: 1.0625rem;
	line-height: 1.7;
	letter-spacing: 0;
	color: var(--text);
}
.article + .article {
	margin-top: 16px;
}
.article p,
.article li,
.article blockquote {
	word-break: keep-all;
	overflow-wrap: break-word;
	text-wrap: pretty;
}
.article a[href^='http'] {
	overflow-wrap: anywhere;
}
.article p {
	margin: 0;
}
.article p + p {
	margin-top: 1.1em; /* 17px 기준 약 19px — 메모장 느낌의 핵심 원인이 0~8px 간격 */
}
.article .lead {
	font-size: 1.125rem;
	line-height: 1.65;
	font-weight: 500;
	color: var(--ink-strong);
	margin-bottom: 1.5rem;
}
.article strong,
.article b {
	font-weight: 700;
	color: var(--ink-strong);
}
.article a {
	color: var(--accent-text);
	font-weight: 700;
	text-decoration: underline;
	text-decoration-thickness: 1.5px;
	text-underline-offset: 3px; /* 받침(ㅂ·ㄹ)과 안 겹치게 — 제안값 */
	text-decoration-color: rgba(35, 112, 63, 0.4);
}
.article a:hover {
	text-decoration-color: currentColor;
}
.article hr {
	border: 0;
	height: 1px;
	background: var(--border);
	margin: 2rem 0;
}
.article figcaption,
.article .meta {
	font-size: 0.8125rem;
	line-height: 1.5;
	color: var(--muted);
}
/* 글 안 목록: 작은 점 + 넉넉한 간격 (토스 padding 24 · 간격 16) */
.article ul {
	list-style: none;
	padding: 0;
	margin: 1rem 0;
}
.article ul > li {
	position: relative;
	padding-left: 20px;
	margin-bottom: 10px;
}
.article ul > li::before {
	content: '';
	position: absolute;
	left: 6px;
	top: 0.72em;
	width: 5px;
	height: 5px;
	border-radius: 50%;
	background: #8a9a8f;
}
/* 문제 예시(A → B) — 본문과 다른 면 */
.article .example {
	margin: 1.25rem 0;
	padding: 14px 16px;
	border-radius: var(--radius-sm);
	background: var(--panel-2);
	font-size: 1rem;
	line-height: 1.6;
	font-variant-numeric: tabular-nums;
}
.article .example .arrow {
	color: var(--accent-text);
	font-weight: 700;
}
/* 본문 속 대상어 칩(「ㄱㅅ」, 「성냥 3개」) */
.article .chip-in {
	display: inline-block;
	padding: 1px 7px;
	border-radius: 6px;
	background: var(--bg);
	color: var(--text);
	font-size: 0.9375em;
	font-weight: 600;
	line-height: 1.5;
}
/* 맨 위 한눈에 보기(3줄 이내) */
.article .summary {
	padding: 16px 18px;
	border-radius: var(--radius-md);
	background: var(--panel-2);
	margin-bottom: 1.5rem;
}
.article .summary > b:first-child {
	display: block;
	font-size: 0.875rem;
	font-weight: 800;
	color: var(--accent-text);
	margin-bottom: 6px;
}
```

### 3-2. 소제목 `.article h2 / h3`

```css
/* 위 여백 : 아래 여백 = 5~6 : 1 — 소제목이 아래 문단에 붙어 보여야 덩어리가 읽힌다(토스 실측 6~10:1, NN/g layer-cake) */
.article h2,
.article h3 {
	word-break: keep-all;
	text-wrap: balance;
	color: var(--ink-strong);
	scroll-margin-top: 72px;
}
.article h2 {
	display: flex;
	align-items: center;
	gap: 8px;
	font-size: 1.375rem;
	line-height: 1.45;
	font-weight: 800;
	margin: 2.5rem 0 0.5rem;
}
.article h2::before {
	content: '';
	flex: none;
	width: 4px;
	height: 1.1em;
	border-radius: 2px;
	background: var(--accent); /* 장식 막대: 비텍스트 3:1만 — 카드 위 3.9:1 통과 */
}
.article h3 {
	font-size: 1.125rem;
	line-height: 1.5;
	font-weight: 700;
	margin: 1.75rem 0 0.375rem;
}
.article > h2:first-child,
.article > h3:first-child {
	margin-top: 0;
}
```

### 3-3. 강조 `.hl`

```css
/* 형광펜 — 아래 34%만 칠한다. 글자색은 그대로라 대비 영향 없음. 한 문단 1~2곳, 어절 단위.
 * 58% · 92% 비율은 제안값(출처 없음) — 화면 보고 조정 */
.hl,
.article mark {
	color: inherit;
	background: linear-gradient(transparent 58%, var(--hl) 58%, var(--hl) 92%, transparent 92%);
	padding: 0 0.15em;
	-webkit-box-decoration-break: clone;
	box-decoration-break: clone;
}
.hl.warm {
	background: linear-gradient(transparent 58%, var(--hl-warm) 58%, var(--hl-warm) 92%, transparent 92%);
}
```

### 3-4. 팁 박스 `.tip` / 주의 박스 `.note-box`

```css
/* 토스피드 aside 실측: radius 16 · 면 색 · 테두리 없음. 한 글에 2~3개까지(GOV.UK) */
.article .tip,
.article .note-box {
	margin: 1.5rem 0;
	padding: 14px 16px 16px;
	border-radius: var(--radius-md);
	background: var(--green-tint);
}
.article .note-box {
	background: var(--orange-tint);
}
.article .tip > .label,
.article .note-box > .label {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	font-size: 0.8125rem;
	font-weight: 800;
	color: var(--green-tint-ink);
	margin-bottom: 4px;
}
.article .note-box > .label {
	color: var(--orange-tint-ink);
}
.article .tip > .label::before {
	content: '💡';
}
.article .note-box > .label::before {
	content: '⚠️';
}
.article .tip p,
.article .note-box p {
	font-size: 1rem;
	line-height: 1.65;
}
```

마크업: `<div class="tip"><span class="label">요령</span><p>…</p></div>` — `label` 글자(「요령」 · 「주의」)는 **새로 더하는 UI 라벨**이므로 본문 글자 변경이 아니다. 라벨을 더하기 싫으면 `.label` 없이 써도 된다.

### 3-5. 번호 단계 `.steps`

```css
/* 토스: CSS counter · padding 24 · 간격 16. 번호를 초록 원 배지로.
 * 흰 글자 대비 때문에 배지 면은 --btn-face(≈5.3:1) */
.article .steps {
	list-style: none;
	padding: 0;
	margin: 1.5rem 0;
	counter-reset: step;
}
.article .steps > li {
	counter-increment: step;
	position: relative;
	padding-left: 36px;
	margin-bottom: 16px;
	line-height: 1.65;
}
.article .steps > li:last-child {
	margin-bottom: 0;
}
.article .steps > li::before {
	content: counter(step);
	position: absolute;
	left: 0;
	top: 0.15em;
	width: 24px;
	height: 24px;
	border-radius: 50%;
	background: var(--btn-face);
	color: #fff;
	font-size: 0.8125rem;
	font-weight: 800;
	display: grid;
	place-items: center;
	box-shadow: 0 2px 0 var(--btn-edge);
}
```

### 3-6. 버튼 누름 `.press` (3D 아랫면 + 눌림)

```css
/* Duolingo: 블러 없는 0 4px 0 진한 아랫면, 반경 16, 누르면 80ms에 내려감.
 * Josh Comeau: 누름은 빠르게, 복귀는 느리게(비대칭이 「톡」 손맛).
 * box-shadow 애니메이션은 비용이 있지만 0px 블러 단색이라 작다 — 버튼에만 허용. 카드에는 쓰지 않는다. */
.press {
	--face: var(--btn-face);
	--edge: var(--btn-edge);
	--depth: 4px;
	position: relative;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 6px;
	min-height: 48px;
	padding: 12px 22px;
	border: 0;
	border-radius: var(--radius-md);
	background: var(--face);
	color: #fff;
	font: inherit;
	font-size: 17px;
	font-weight: 800;
	text-decoration: none;
	cursor: pointer;
	box-shadow: 0 var(--depth) 0 var(--edge);
	transform: translateY(0);
	transition:
		transform 250ms var(--ease-out-soft),
		box-shadow 250ms var(--ease-out-soft),
		filter 200ms;
	-webkit-tap-highlight-color: transparent;
	touch-action: manipulation;
	user-select: none;
}
.press:active {
	transform: translateY(var(--depth));
	box-shadow: 0 0 0 var(--edge);
	transition-duration: var(--dur-press);
}
@media (hover: hover) and (pointer: fine) {
	.press:hover {
		filter: brightness(1.06);
	}
}
.press:focus-visible {
	outline: none;
	box-shadow:
		0 var(--depth) 0 var(--edge),
		0 0 0 2px var(--panel),
		0 0 0 5px var(--accent);
}
.press[disabled],
.press[aria-disabled='true'] {
	--face: #d9cfbd;
	--edge: #bfb39d;
	color: var(--muted);
	cursor: default;
}
/* 변형 */
.press.orange {
	--face: var(--btn2-face);
	--edge: var(--btn2-edge);
}
.press.white {
	--face: var(--panel);
	--edge: var(--border-strong);
	--depth: 3px;
	color: var(--text);
	font-weight: 700;
	border: 2px solid var(--border-strong);
}
.press.white[aria-pressed='true'] {
	--face: var(--correct-bg);
	--edge: var(--accent);
	border-color: var(--accent);
	color: var(--accent-text);
}
.press.block {
	display: flex;
	width: 100%;
}
.press.sm {
	min-height: 44px;
	padding: 10px 16px;
	font-size: 15px;
	--depth: 3px;
}
@media (prefers-reduced-motion: reduce) {
	/* 이동 대신 눌림을 색으로 */
	.press:active {
		transform: none;
		box-shadow: 0 var(--depth) 0 var(--edge);
		filter: brightness(0.92);
	}
}
```

작은 글자(15px) 버튼도 `--btn-face` 위라 AA 통과. 원색 `--accent`를 버튼 면에 쓰면 **18.66px 굵게 이상**일 때만 허용.

### 3-7. 카드 누름 `.tap` (카드 · 타일 · 칩용, 그림자 없이 scale)

```css
/* 당근 SEED pressed-scale: 150ms cubic-bezier(0,0,.15,1), 큰 카드 .98 · 보통 .97 · 아이콘 .95 */
.tap {
	transition: transform 160ms var(--ease-out);
	-webkit-tap-highlight-color: transparent;
	touch-action: manipulation;
}
.tap:active {
	transform: scale(0.97);
	transition-duration: var(--dur-press);
}
.tap.lg:active {
	transform: scale(0.98);
}
@media (hover: hover) and (pointer: fine) {
	.tap:hover {
		transform: translateY(-2px);
	}
}
@media (prefers-reduced-motion: reduce) {
	.tap:active,
	.tap:hover {
		transform: none;
		opacity: 0.85;
	}
}
```

### 3-8. 정답 팝 `.pop-ok`

```css
/* scale 0이 아니라 .9에서 시작. 고점 1.16 한 번 지나 0.55s 안착 */
.pop-ok {
	animation: pop-ok var(--dur-spring) var(--ease-spring) both;
}
@keyframes pop-ok {
	from {
		transform: scale(0.9);
		opacity: 0.6;
	}
	to {
		transform: scale(1);
		opacity: 1;
	}
}
/* 정답 칸 · 칩에 같이: 배경 --accent, 글자 #fff는 18.66px 굵게 이상일 때만, 아니면 --btn-face */
@media (prefers-reduced-motion: reduce) {
	.pop-ok {
		animation: none; /* 색 바뀜만 남는다 */
	}
}
```

### 3-9. 오답 흔들기 `.shake`

```css
/* animate.css headShake 구조 — 폭이 매번 줄어든다. 8px · 400ms(NN/g 100~500ms 안). 빨강 대신 주황 */
.shake {
	animation: shake 400ms ease-in-out;
}
@keyframes shake {
	0%,
	100% {
		transform: translateX(0);
	}
	15% {
		transform: translateX(-8px);
	}
	30% {
		transform: translateX(7px);
	}
	45% {
		transform: translateX(-5px);
	}
	60% {
		transform: translateX(3px);
	}
	75% {
		transform: translateX(-1px);
	}
}
.shake.mark {
	border-color: var(--accent-2) !important;
	transition: border-color 150ms;
}
@media (prefers-reduced-motion: reduce) {
	.shake {
		animation: none;
		outline: 2px solid var(--accent-2);
		outline-offset: 2px;
	}
}
```

JS: 같은 요소에 연달아 걸 때는 `el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake')` 또는 `animationend`에서 클래스를 뗀다.

### 3-10. 뿅 버스트 `.burst`

```css
/* 점 8개 — rotate 다음 translate라 sin·cos 불필요. transform·opacity만. 끝나면 DOM에서 지운다.
 * 마크업: <span class="burst" aria-hidden="true">{#each Array(8) as _, i}<i style="--i:{i}"></i>{/each}</span>
 * 부모는 position:relative */
.burst {
	position: absolute;
	left: 50%;
	top: 50%;
	width: 0;
	height: 0;
	pointer-events: none;
}
.burst i {
	position: absolute;
	left: -4px;
	top: -4px;
	width: 8px;
	height: 8px;
	border-radius: 50%;
	background: var(--c, var(--accent));
	transform: rotate(calc(var(--i) * 45deg)) translateY(0) scale(0.4);
	animation: burst 520ms var(--ease-out-soft) forwards;
}
.burst i:nth-child(4n + 2) {
	--c: var(--mustard);
	width: 6px;
	height: 6px;
}
.burst i:nth-child(4n + 3) {
	--c: var(--pink);
}
.burst i:nth-child(4n + 4) {
	--c: var(--sky);
	width: 6px;
	height: 6px;
}
@keyframes burst {
	0% {
		transform: rotate(calc(var(--i) * 45deg)) translateY(0) scale(0.4);
		opacity: 1;
	}
	100% {
		transform: rotate(calc(var(--i) * 45deg)) translateY(-34px) scale(0);
		opacity: 0;
	}
}
/* 기운 체크 스탬프(선택) */
.stamp {
	animation: stamp 380ms var(--ease-pop) both;
}
@keyframes stamp {
	0% {
		transform: scale(1.8) rotate(-12deg);
		opacity: 0;
	}
	60% {
		transform: scale(0.92) rotate(-6deg);
		opacity: 1;
	}
	100% {
		transform: scale(1) rotate(-6deg);
	}
}
@media (prefers-reduced-motion: reduce) {
	.burst {
		display: none;
	}
	.stamp {
		animation: none;
		transform: rotate(-6deg);
	}
}
```

### 3-11. 움직이는 화살표 `.nudge-arrow`

```css
/* 5px·3px 두 번 톡톡, 1.6s 주기 중 절반은 정지. 화면당 하나(가장 중요한 CTA)만.
 * 끝없는 반복이 거슬리면 .once 로 3회 후 멈춤(game-ui 처방 23) */
.nudge-arrow {
	display: inline-block;
	animation: nudge 1.6s var(--ease-std) infinite;
}
.nudge-arrow.once {
	animation-iteration-count: 3;
	animation-delay: 1.2s;
}
@keyframes nudge {
	0%,
	55%,
	100% {
		transform: translateX(0);
	}
	20% {
		transform: translateX(5px);
	}
	35% {
		transform: translateX(0);
	}
	45% {
		transform: translateX(3px);
	}
}
.press:active .nudge-arrow,
.tap:active .nudge-arrow {
	animation: none;
	transform: translateX(6px);
}
@media (prefers-reduced-motion: reduce) {
	.nudge-arrow {
		animation: none;
	}
}
```

### 3-12. 스피너 `.spin` (점 셋 통통)

```css
/* 마크업: <span class="spin" role="status" aria-label="불러오는 중"><i></i><i></i><i></i></span> */
.spin {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	min-height: 24px;
}
.spin i {
	display: block;
	width: 10px;
	height: 10px;
	border-radius: 50%;
	background: var(--accent);
	animation: hop 900ms var(--ease-out-soft) infinite;
}
.spin i:nth-child(2) {
	animation-delay: 120ms;
	background: var(--mustard);
}
.spin i:nth-child(3) {
	animation-delay: 240ms;
	background: var(--accent-2);
}
@keyframes hop {
	0%,
	80%,
	100% {
		transform: translateY(0) scale(1);
	}
	40% {
		transform: translateY(-8px) scale(1.1);
	}
}
@keyframes spin-fade {
	50% {
		opacity: 0.35;
	}
}
@media (prefers-reduced-motion: reduce) {
	/* 전역 규칙이 iteration을 1로 만들므로 !important로 깜빡임만 살린다 — 로딩 신호는 남긴다 */
	.spin i {
		animation: spin-fade 1.2s ease-in-out infinite !important;
		animation-duration: 1.2s !important;
		animation-iteration-count: infinite !important;
	}
}
```

### 3-13. 카드 등장 `.rise` (stagger `--i`)

```css
/* 8px 위로 · 300ms · 간격 50ms(30~80 범위). Svelte each의 i를 style="--i:{i}"로 넣는다.
 * 적용 전 기존 .rise 사용 파일 1곳을 열어 겹치지 않는지 확인할 것. 등장 중에도 터치는 막지 않는다. */
.rise {
	animation: rise var(--dur-m) var(--ease-out) both;
	animation-delay: calc(var(--i, 0) * 50ms);
}
@supports (animation-delay: calc(sibling-index() * 1ms)) {
	.rise-auto > * {
		animation: rise var(--dur-m) var(--ease-out) both;
		animation-delay: calc((sibling-index() - 1) * 50ms);
	}
}
@keyframes rise {
	from {
		opacity: 0;
		transform: translateY(8px);
	}
}
/* 시트 · 결과 카드 안착(덜 튐) */
.rise-soft {
	animation: rise-soft 400ms var(--ease-spring-soft) both;
}
@keyframes rise-soft {
	from {
		opacity: 0;
		transform: translateY(16px);
	}
}
@media (prefers-reduced-motion: reduce) {
	.rise,
	.rise-auto > *,
	.rise-soft {
		animation: rise-fade 200ms ease both !important;
		animation-delay: 0ms !important;
	}
}
@keyframes rise-fade {
	from {
		opacity: 0;
	}
}
```

한 목록 stagger는 **최대 8개**까지만 지연을 늘린다(`--i: min(i, 7)`), 긴 목록이 0.5s 넘게 기다리지 않게(제안값).

### 3-14. 쪽 전환 · 다음 문제 전환

`+layout.svelte`에는 이미 `onNavigate` + `startViewTransition` + `::view-transition-*(root) 200ms`가 있다(14~30행 · 207행). 여기에 둘을 더한다.

```css
/* +layout.svelte <style> — 탭바는 고정, 본문만 바뀜(앱 느낌) */
:global(nav.tabbar) { view-transition-name: tabbar; } /* 실제 선택자는 TabBar.svelte 루트에 맞춘다 */
:global(::view-transition-old(root)) {
	animation: 90ms var(--ease-exit) both vt-fade-out;
}
:global(::view-transition-new(root)) {
	animation: 210ms var(--ease-enter) 90ms both vt-fade-in;
}
@keyframes -global-vt-fade-out { to { opacity: 0; } }
@keyframes -global-vt-fade-in { from { opacity: 0; } }
```

다음 문제(같은 쪽 안) — v2.css:

```css
/* M3 공유 축: 나감 90ms 먼저 사라지고, 들어옴 210ms(90ms 지연), 이동은 30px 300ms.
 * 사용: document.startViewTransition ? document.startViewTransition(() => next()) : next()
 * 문제 카드에만 view-transition-name:question — 같은 이름이 화면에 둘이면 전환이 건너뛰어진다. */
.q-card {
	view-transition-name: question;
}
::view-transition-old(question) {
	animation:
		90ms cubic-bezier(0.4, 0, 1, 1) both vt-fade-out,
		300ms cubic-bezier(0.4, 0, 0.2, 1) both slide-to-left;
}
::view-transition-new(question) {
	animation:
		210ms cubic-bezier(0, 0, 0.2, 1) 90ms both vt-fade-in,
		300ms cubic-bezier(0.4, 0, 0.2, 1) both slide-from-right;
}
@keyframes vt-fade-out {
	to {
		opacity: 0;
	}
}
@keyframes vt-fade-in {
	from {
		opacity: 0;
	}
}
@keyframes slide-from-right {
	from {
		transform: translateX(30px);
	}
}
@keyframes slide-to-left {
	to {
		transform: translateX(-30px);
	}
}
/* View Transitions 미지원(구형 Safari) 대체: 클래스 방식 */
.q-leave {
	animation: q-out 160ms var(--ease-exit) forwards;
}
.q-enter {
	animation: q-in 280ms var(--ease-out-soft) both;
}
@keyframes q-out {
	to {
		transform: translateX(-24px);
		opacity: 0;
	}
}
@keyframes q-in {
	from {
		transform: translateX(32px);
		opacity: 0;
	}
}
@media (prefers-reduced-motion: reduce) {
	::view-transition-group(*),
	::view-transition-old(*),
	::view-transition-new(*) {
		animation: none !important;
	}
	::view-transition-old(root),
	::view-transition-old(question) {
		animation: 200ms ease both vt-fade-out !important;
	}
	::view-transition-new(root),
	::view-transition-new(question) {
		animation: 200ms ease both vt-fade-in !important;
	}
	.q-leave,
	.q-enter {
		animation: rise-fade 200ms ease both !important;
	}
}
```

### 3-15. 놀이 공통 부품 (같이 v2.css에)

```css
/* 진행 막대 — width 대신 scaleX */
.prog {
	height: 14px;
	border-radius: var(--radius-pill);
	background: #e4dac8;
	box-shadow: inset 0 2px 0 rgba(0, 0, 0, 0.06);
	overflow: hidden;
}
.prog > b {
	display: block;
	height: 100%;
	border-radius: inherit;
	background: var(--accent);
	transform-origin: left;
	transform: scaleX(var(--p, 0));
	transition: transform var(--dur-l) var(--ease-pop);
	position: relative;
}
.prog > b::after {
	/* 광택 줄 — Duolingo 관찰값(가설) */
	content: '';
	position: absolute;
	left: 8px;
	right: 8px;
	top: 3px;
	height: 3px;
	border-radius: var(--radius-pill);
	background: rgba(255, 255, 255, 0.35);
}

/* 판정 하단 시트 */
.judge-sheet {
	position: fixed;
	left: 0;
	right: 0;
	bottom: 0;
	z-index: 40;
	max-width: var(--maxw);
	margin: 0 auto;
	padding: 16px 20px calc(16px + env(safe-area-inset-bottom));
	border-radius: var(--radius-xl) var(--radius-xl) 0 0;
	box-shadow: var(--shadow-sheet);
	transform: translateY(100%);
	transition: transform 300ms var(--ease-drawer); /* 닫힘은 들어올 때보다 짧게 */
}
.judge-sheet.show {
	transform: translateY(0);
	transition-duration: 400ms;
}
.judge-sheet.ok {
	background: var(--correct-bg);
	color: var(--accent-text);
}
.judge-sheet.no {
	background: var(--wrong-bg);
	color: var(--wrong-ink);
}

/* 스티커 라벨(NEW · 오늘 · 연속 3일) — 한 화면 2개 이하 */
.sticker {
	display: inline-block;
	padding: 4px 10px;
	border-radius: var(--radius-pill);
	background: var(--gold);
	color: #3b2f12;
	font-size: 12px;
	font-weight: 800;
	border: 2px solid #fff;
	box-shadow: 0 2px 0 hsl(var(--shadow-color) / 0.18), 0 4px 10px -4px hsl(var(--shadow-color) / 0.3);
	transform: rotate(-4deg);
}
.sticker.tilt-r {
	transform: rotate(3deg);
}

/* 놀이 카드(GameCards .game 대체 모양) */
.play-card {
	background: var(--panel);
	border-radius: var(--radius-lg);
	box-shadow: var(--shadow-2);
	border: 0;
}

/* 공통 포커스 · 터치 */
:focus-visible {
	outline: 3px solid var(--accent-text);
	outline-offset: 2px;
}
```

---

## 4. 놀이 화면 공통 문법

### 4-1. 배치 (위에서 아래로, 최대 폭 480px)

```
┌ 상단 바 (min-height 48px) ────────────────────────┐
│ ← 뒤로(44×44)   제목 17px/800   남은 수 칩(.chip)   │
│ 진행 막대 .prog (14px, 문제 수 있는 놀이만)          │
├ 판 (.play-card, 반경 20, 그림자 --shadow-2) ──────┤
│ 문제 · 격자 · SVG 장면. 판 안에 카드 넣지 않음      │
│ 안쪽 반경 = 20 − 패딩(12) = 8px                    │
├ 조작부 (판 아래 16px) ─────────────────────────────┤
│ 보기 칩 / 키패드: .press.white (min-height 48)     │
│ 주 행동 1개: .press.block (초록) + .nudge-arrow    │
├ 판정 시트 .judge-sheet (fixed, 탭바 위) ────────────┤
│ 맞았어요! / 아쉬워요 + 해설 한 줄 + 「다음」 .press  │
└ 결과 카드 (완료 시 판 자리를 대체) ─────────────────┘
```

- 상단 바 · 판 · 조작부 사이 간격: 12 / 16px(제안값). 판 바깥 여백은 `.wrap` 그대로.
- 주 행동(움직이는 화살표 포함)은 **화면당 하나**.
- 판정 시트는 `--tab-h` 위로 띄운다: `bottom: var(--tab-h, 0)` — focusMode에서는 0.

### 4-2. 타일 · 버튼 모양

| 부품 | 모양 |
|---|---|
| 글자 타일(낱말 · 초성 · 끝말잇기) | `width:min(13vw,56px); aspect-ratio:1; border:2px solid #d9cdb8; border-radius:12px; font-weight:800; font-size:clamp(20px,6vw,28px); background:var(--panel)` · 채워짐 `border-color:#8a7d68` |
| 정답 타일 | `background:var(--accent); border-color:var(--accent); box-shadow:0 3px 0 var(--btn-edge); color:#fff` (글자 20px 이상 굵게라 큰 글자 3:1 통과) |
| 근접 타일 | `background:var(--mustard); box-shadow:0 3px 0 var(--mustard-edge); color:#2b2620` |
| 틀림 타일 | `background:#8b8378; box-shadow:0 3px 0 #6a635a; color:#fff` — **색만으로 구분하지 않는다**: 정답 ✓ · 근접 ● 작은 표식을 모서리에 |
| 보기 칩 | `.press.white` (선택 시 `aria-pressed=true`) |
| 격자 칸(스도쿠 · 낱말) | 반경 `--radius-xs`(8px), 선택 칸 `background:#fff; box-shadow:inset 0 0 0 2px var(--accent)` |
| 통계 칩(결과) | `border-radius:16px; border:2px solid var(--c); overflow:hidden; min-width:96px` · 머리 띠 `background:var(--c); color:#fff; 12px/800` · 숫자 `22px/800` · `--c`: `--btn-face`(정답) / `--mustard-edge`(시간) / `--btn2-face`(연속) |
| 단계 배지(새싹~고수) | 4색 파스텔(가설): 노랑 `#f6d77a/#d6b14a` → 초록 `#a9d48a/#7fae5f` → 파랑 `#a9c5ee/#7d9fcf` → 보라 `#c9a7e0/#a07fbe`, 글자 `#2b2620` |

### 4-3. 모션 순서와 시간

| 순간 | 순서 (ms는 시작 시각 기준) |
|---|---|
| 누름 | 0 → 80ms 내려감(`.press:active`) / 손 떼면 250ms `--ease-out-soft` 복귀 |
| 글자 입력 | 타일 `pop` 160ms: `0%{scale(1)} 40%{scale(1.12)} 100%{scale(1)}` `--ease-pop` |
| 선택 | 배경 · 글자색 100ms |
| **정답** | 0ms 정답 칸 색 바뀜(150ms) + `.pop-ok` 550ms → 0ms `.burst` 520ms(칸 중심) → (안드로이드) `vibrate(12)` → 250ms 판정 시트 올라옴(400ms `--ease-drawer`) → 진행 막대 scaleX 500ms `--ease-pop` |
| **오답** | 0ms `.shake` 400ms + 테두리 주황(150ms) → (안드로이드) `vibrate([30,40,30])` → 400ms 판정 시트(오답색) 또는 다시 시도. 빨강 번쩍임 금지 |
| 정답 공개(낱말 · 끝말잇기) | 칸마다 `flip` 500ms ease-in-out, `animation-delay: calc(var(--i)*220ms)`, 부모 `perspective:500px`. 50% 지점(rotateX -90deg)에서 JS로 상태색 교체 |
| 다음 문제 | 시트 닫힘 300ms와 동시에 `startViewTransition` — 나감 90ms · 들어옴 210ms(90ms 지연) · 이동 30px 300ms → 새 보기 칩 `.rise` 50ms 간격 |
| **완료** | 0ms 판이 결과 카드로 `.rise-soft` 400ms → 150ms 큰 숫자 rAF 카운트업 600ms(`1-(1-t)^3`, 56px/900) → 별 · 통계 칩 120ms 간격 `.pop-ok` → 마지막에 `.stamp` 380ms + `.burst` 한 번 → `vibrate([15,30,15,30,40])` |
| 로딩 | 300ms 넘을 때만 `.spin` 표시(짧은 로딩에 깜빡임 방지 — 제안값), 목록은 스켈레톤 |

스켈레톤:

```css
[aria-busy='true'] .sk {
	background-color: #e6dccb;
	border-radius: var(--radius-sm);
}
@media (prefers-reduced-motion: no-preference) {
	[aria-busy='true'] .sk {
		background-image: linear-gradient(110deg, transparent 30%, #f6f0e4 50%, transparent 70%);
		background-size: 200% 100%;
		background-attachment: fixed;
		animation: sk 1.8s linear infinite;
	}
}
@keyframes sk {
	from { background-position: 150% 0; }
	to { background-position: -50% 0; }
}
```

햅틱(점진적 향상, 안드로이드만):

```js
const buzz = (p) => {
	if ('vibrate' in navigator && !matchMedia('(prefers-reduced-motion: reduce)').matches) navigator.vibrate(p);
};
// 정답 12 · 오답 [30,40,30] · 완주 [15,30,15,30,40]
```

iOS는 Vibration API 미지원 — 숨긴 switch 체크박스 꼼수는 **쓰지 않는다**(iOS 26.5에서 막혔다는 보고). 진동 없이도 화면만으로 피드백이 다 전달되어야 한다.

---

## 5. 설명 글 쪽 문법 — 마크업만 바꾼다

### 5-1. 원칙

1. **글자는 한 자도 바꾸지 않는다.** 바꾸는 것은 감싸는 태그 · 클래스뿐. (예외: 팁 박스 `.label`의 「요령」 · 「주의」처럼 UI 라벨을 새로 더하는 것은 허용 — 본문 글자가 아니다. 망설여지면 라벨 없이.)
2. **SSR 유지.** 본문은 서버에서 그대로 렌더된다. JS로 나중에 감싸지 않는다.
3. **`<details>`로 접지 않는다.** 숨긴 본문은 애드센스 「얇은 쪽」 판정과 `--only thin` 셈에서 불리할 수 있다(가설). 모두 펼친 채로 둔다.
4. 한 글에 팁 · 주의 박스 합쳐 **2~3개까지**, 강조(`strong` · `.hl`)는 **한 문단에 1~2곳**, 형광펜과 굵게를 같은 곳에 겹치지 않는다.
5. 바꾼 뒤 `npm run qa -- --only thin`으로 본문 글자 수가 그대로인지 본다(태그만 바뀌었으면 같아야 한다).

### 5-2. 연속 `<p>`를 바꾸는 규칙

| 원래 문단의 성격 | 바꿀 마크업 |
|---|---|
| 첫 문단(쪽의 요지) | `<p class="lead">` |
| 「~하는 법」 「~의 요령」처럼 짧은 머리말 문장, 또는 주제가 바뀌는 첫 문장이 소제목 구실을 하는 문단 | 원래 소제목 문구가 따로 있으면 그것을 `<h2>`로. **없으면 새로 만들지 않는다** — 대신 그 앞에 `<hr>` 하나 |
| 「먼저 · 다음 · 그다음 · 마지막으로」 「1) 2) 3)」로 이어지는 문단 3개 이상 | `<ol class="steps"><li>…</li></ol>` (번호 글자 「1)」가 본문에 있으면 그대로 두고 `.steps` 대신 `ul`을 쓴다 — 번호 중복 방지) |
| 「팁 · 요령 · 꿀팁 · 이렇게 하면 쉽다」 | `<div class="tip"><p>…</p></div>` |
| 「주의 · 헷갈리기 쉬운 · 함정 · 자주 틀리는」 | `<div class="note-box"><p>…</p></div>` |
| 예시 · 보기(「사과 → ㅅㄱ」 「8+3=5 → …」) | `<div class="example">` 또는 `<p class="example">`, 화살표는 `<span class="arrow">→</span>` |
| 나열(「A, B, C가 있다」 문장 여럿) | `<ul><li>` — 문장을 쪼개지 않고, 이미 줄로 나뉜 것만 |
| 핵심 한 구절 | `<strong>` 또는 `<mark>`(`.hl`) — 문장 전체 금지 |
| 본문 속 대상어(초성 · 숫자식) | `<span class="chip-in">` |

### 5-3. 쪽 모양

```html
<section class="article">
	<p class="lead">(원래 첫 문단)</p>
	<h2>(원래 소제목)</h2>
	<p>…</p>
	<p>…</p>
	<div class="tip"><span class="label">요령</span><p>(원래 팁 문단)</p></div>
	<ol class="steps"><li>…</li><li>…</li><li>…</li></ol>
</section>
<section class="article">…다음 큰 덩어리…</section>
```

- 덩어리(h2 둘~셋)가 길면 `.article`을 둘로 나누고 사이 16px. **카드 안에 카드를 넣지 않는다**(팁 박스는 테두리 · 그림자 없는 면이라 허용).
- `{@html}`로 넣는 해설은 scoped CSS가 안 닿으므로 위 클래스는 모두 v2.css(전역)에 있어야 한다 — 3장대로.
- 글자색: 본문 `--text`, 강조 `--ink-strong`, 링크 · 라벨 `--accent-text`. **`--accent`(#2f8f5b)와 `--accent-2`(#c0632e)를 글자색으로 쓰지 않는다.**

---

## 6. 틀린그림찾기 · 꿀벌

### 6-1. 틀린그림찾기 — 격자 도형을 일상 장면으로

지금: `cols×rows` 격자에 원 · 사각 도형, 차이 3/5/7개, 탭 판정은 `Math.hypot`(코드 확인). **판정 로직(좌표 + 반경)은 그대로 쓰고 그리는 것만 장면으로 바꾼다.**

공통 그리기 규칙:
- `viewBox="0 0 320 240"` (4:3), 위아래 두 장 `display:grid; gap:8px`, 각 `border-radius:14px; background:var(--panel); box-shadow:var(--shadow-2)`, `.pair{touch-action:manipulation}`(더블탭 확대 방지).
- 윤곽선 `stroke:#5a4632; stroke-width:2.5; stroke-linejoin:round; stroke-linecap:round`, 모서리 `rx 6~10`.
- 접지 그림자 `<ellipse fill="#000" opacity=".10">`(blur 필터 금지), 캐릭터 볼 `<circle fill="#f4a6a0" opacity=".6">`.
- 아래 그림 = 위 그림 + **차이 패치 5개**(데이터로 `{id, x, y, r, kind, patch}`).
- 물건 8~12개: 큰 것 3 · 중간 4 · 작은 것 3~5. 작은 물건도 **24px 이상**.

| 장면 | 배경 2톤 | 물건 (큰 / 중간 / 작은) | 차이 후보 |
|---|---|---|---|
| ① 부엌 | 벽 `#f6e7cf` / 바닥 `#e2c9a3` | 창문 · 식탁 · 찬장 / 화분 · 벽시계 · 의자 · 고양이 / 컵 · 사과 · 숟가락 · 냄비 뚜껑 | 컵 색(`#e76f51`→`#2a9d8f`), 사과 없음, 둥근 시계→네모, 화분 잎 3→4장, 고양이 꼬리 방향 |
| ② 공원 | 하늘 `#cfe9f2` / 잔디 `#a9d38a` | 나무 · 벤치 · 해 / 강아지 · 연 · 가로등 · 꽃밭 / 새 · 나비 · 공 · 구름 | 연 꼬리 리본 색, 새 없음, 공 크기 scale 1.3, 해 표정(웃음→윙크), 구름 위치 12px |
| ③ 내 방 | 벽 `#f3dfe0` / 바닥 `#d9c2a5` | 침대 · 창문 · 책장 / 곰인형 · 스탠드 · 액자 · 러그 / 책 · 양말 · 알람시계 · 별 스티커 | 책 권수 3→4, 양말 한 짝 없음, 액자 그림(산→바다), 스탠드 갓 색, 별 스티커 위치 |
| ④ 바닷가 | 하늘 `#d6ecf3` / 모래 `#f1dcae` · 바다 `#8fc8dc` | 파라솔 · 모래성 · 배 / 게 · 튜브 · 갈매기 · 비치볼 / 조개 · 불가사리 · 양동이 · 삽 | 파라솔 줄무늬 수, 게 집게 하나, 깃발 없음, 튜브 색, 불가사리 다리 5→4 |
| ⑤ 교실 | 벽 `#e8efd9` / 바닥 `#cdb59a` | 칠판 · 창문 · 책상 / 지구본 · 시계 · 화분 · 가방 / 분필 · 연필 · 지우개 · 사과 | 칠판 글씨(ㄱ→ㄴ), 지구본 받침 색, 시계 바늘, 가방 지퍼 고리 없음, 연필 길이 |

차이 종류 배분(한 판 5개):

| 난이도 | 색 | 유무 | 모양 | 위치 · 크기 | 기타 |
|---|---|---|---|---|---|
| 쉬움(3개) | 1 (색상 차 크게) | 1 | 1 | — | — |
| 보통(5개) | 2 | 1 | 1 | 1 (12px 이동 또는 scale 1.3) | — |
| 어려움(7개) | 2 (같은 계열 명도 차) | 1 | 1 | 1 | 개수 · 무늬 2 (작은 물건, 최소 24px) |

- 히트 반경 = 시각 영역 + 8px, **최소 22px**. 차이끼리 중심 간격 **18px 이상**(찾음 원이 남은 차이를 가리지 않게 — 사용자 리뷰 불만, 제안값).
- 남은 개수 표시 `●●●○○`(점 5개, 찾은 것은 `--accent`).

찾음 동그라미 — 위 · 아래 **두 그림에 동시에**:

```css
.found {
	fill: none;
	pointer-events: none;
	stroke: var(--accent);
	stroke-width: 3.5;
	stroke-linecap: round;
	stroke-dasharray: 1;
	stroke-dashoffset: 1;
	transform: rotate(-90deg); /* 12시에서 시작 */
	transform-box: fill-box;
	transform-origin: center;
	animation: draw 420ms var(--ease-enter) forwards;
}
@keyframes draw {
	to { stroke-dashoffset: 0; }
}
/* 퍼지는 링 */
.found-ring {
	fill: none;
	pointer-events: none;
	stroke: var(--accent);
	stroke-width: 2;
	transform-box: fill-box;
	transform-origin: center;
	animation: ring 520ms var(--ease-std) forwards;
}
@keyframes ring {
	from { transform: scale(1); opacity: 0.6; }
	to { transform: scale(1.8); opacity: 0; }
}
/* 오답 탭: 작은 X + 판 흔들기(진폭 6→2px), 벌점은 시간으로 */
.miss { animation: miss 320ms var(--ease-exit); }
@keyframes miss {
	0%, 100% { transform: translateX(0); }
	20% { transform: translateX(-6px); }
	40% { transform: translateX(5px); }
	60% { transform: translateX(-3px); }
	80% { transform: translateX(2px); }
}
.miss-x {
	stroke: var(--accent-2);
	stroke-width: 3;
	stroke-linecap: round;
	animation: miss-x 600ms ease-out forwards;
}
@keyframes miss-x { to { opacity: 0; } }
/* 힌트: 주황 펄스 3회 후 정지 */
.hint-ring {
	fill: rgba(192, 99, 46, 0.12);
	stroke: var(--accent-2);
	stroke-width: 2.5;
	transform-box: fill-box;
	transform-origin: center;
	animation: hint 1.1s ease-in-out 3;
}
@keyframes hint {
	0%, 100% { transform: scale(0.9); opacity: 0.9; }
	50% { transform: scale(1.15); opacity: 0.35; }
}
@media (prefers-reduced-motion: reduce) {
	.found { stroke-dashoffset: 0; animation: none; }
	.found-ring, .miss-x { display: none; }
	.miss { animation: none; }
	.hint-ring { animation: none; }
}
```

마크업: `<circle r={hitR} pathLength="1" class="found" />` + `<circle … class="found-ring" />`. 찾은 순간 그 물건 묶음(`<g>`)에 `.pop-ok`(360ms), 칸 중심에 `.burst`. 힌트 버튼은 우하단 48×48 `.press.white.sm`, 한 판 횟수 제한.

### 6-2. 꿀벌 — rAF 보간

지금 원인(코드 확인): `BeeCard.svelte`의 `step()`이 `setTimeout(step, 130)`마다 `bee = { x, y }`를 대입해 SVG `translate`가 칸 단위로 **점프**한다.

설계:
- **진짜 위치 = 칸 좌표**(`beeTrace`의 `path` 그대로). 화면 위치만 보간한다. 판정 · 기록 로직은 건드리지 않는다.
- 한 칸 `STEP_MS = 160`(제안값, 지금 130ms와 비슷한 체감). `performance.now()` 경과 시간으로 t를 계산 → 120Hz에서도 속도 같음.
- easing: 첫 칸 `t*t`(가속) · **가운데 칸은 등속 `t`** · 마지막 칸 `1-(1-t)**2`(감속). 칸마다 ease-in-out을 반복하면 다시 뚝뚝 끊겨 보인다.
- 도착점에서 목표값으로 정확히 snap.
- 사용자 입력형이면 입력 큐 1칸(이동 중 받은 다음 방향 하나만 보관).

```js
// BeeCard.svelte — setTimeout 대신
let raf = 0;
function play(path) {
	const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
	const STEP_MS = reduce ? 0 : 160;
	let j = 0;
	let t0 = performance.now();
	const last = path.length - 1;
	const ease = (t, k) => (k === 0 ? t * t : k === last - 1 ? 1 - (1 - t) ** 2 : t);
	cancelAnimationFrame(raf);
	const tick = (now) => {
		const a = pos(path[j]), b = pos(path[Math.min(j + 1, last)]); // pos: 칸 → px
		const t = STEP_MS ? Math.min(1, (now - t0) / STEP_MS) : 1;
		const e = ease(t, j);
		bee = { x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e, dir: Math.sign(b.x - a.x) || dir };
		if (t < 1) { raf = requestAnimationFrame(tick); return; }
		j++;
		t0 = now;
		if (j < last) raf = requestAnimationFrame(tick);
		else { bee = { ...pos(path[last]), dir }; onArrive(); } // 정확히 snap
	};
	raf = requestAnimationFrame(tick);
}
// onDestroy(() => cancelAnimationFrame(raf));
```

- `bee`가 SVG `<g transform="translate(x y)">`에 바로 들어가므로 Svelte 상태 갱신으로 충분하다(60fps 대입 비용 작음). 더 매끄럽게 하려면 `<g bind:this>`에 `el.setAttribute('transform', …)`로 직접.
- 방향: 왼쪽으로 가면 몸 `scale(-1,1)`, 진행 방향으로 `rotate(±8deg)`.
- 해답 경로 시연은 `offset-path`도 가능(Baseline 2025-03, iOS 16+): `offset-path:path('…'); offset-rotate:0deg; animation:route 2.4s var(--ease-std) forwards` + 같은 path에 노란 흔적(`stroke:#f2c14e; stroke-width:6; pathLength=1` 그리기). 단 지금 구조(칸 좌표)에서는 rAF가 더 단순하다.

대기 · 도착 모션(CSS, BEE SVG 안 날개 · 몸에 클래스):

```css
.bee .wing {
	transform-box: fill-box;
	transform-origin: 50% 100%;
	animation: flap 90ms ease-in-out infinite alternate;
}
@keyframes flap {
	from { transform: rotate(-18deg) scaleY(1); }
	to { transform: rotate(14deg) scaleY(0.55); }
}
.bee .body {
	transform-box: fill-box;
	transform-origin: center;
	animation: bob 1.2s ease-in-out infinite alternate;
}
@keyframes bob {
	to { transform: translateY(-3px) rotate(-3deg); }
}
/* 도착 squash & stretch */
.bee .body.landed { animation: land 220ms var(--ease-std); }
@keyframes land {
	0% { transform: scale(1.08, 0.92); }
	60% { transform: scale(0.97, 1.03); }
	100% { transform: scale(1); }
}
/* 꽃(목표)에 닿음: 꽃잎 scale 1→1.15→1, 280ms --ease-pop + .burst */
@media (prefers-reduced-motion: reduce) {
	.bee .wing, .bee .body { animation: none; }
}
```

날개(90ms)와 몸(1.2s) 두 박자를 겹친다. 계속 움직이는 요소가 꿀벌 하나뿐일 때만 `.nudge-arrow`를 같은 화면에 둔다(한 화면 무한 움직임 2개까지).

### 6-3. 미로 (같은 문법)

벽 `stroke:#5a4632; stroke-width:6; linecap/linejoin round`, 바닥 `--panel`, 지나온 길 `stroke:#f2c14e; opacity:.7; stroke-width:10`(pathLength 그리기), 목표 `bob` + 반짝 scale 1→1.1, 벽 부딪힘 120ms 4px 튕김(`translate(var(--bx),var(--by))`). 이동은 꿀벌과 같은 rAF 보간.

---

## 7. 금지 목록 + 점검표

### 7-1. 금지

**글**
- `letter-spacing` -0.02em 이하(본문). 한국 서비스 · klreq 모두 0. (큰 제목 `.cover h1`의 기존 -0.6px는 그대로 둔다.)
- `word-break: break-all`, `text-align: justify`.
- 문단 전체 굵게, 형광펜+굵게+색을 한 곳에 겹치기, 팁 · 주의 박스 문단마다.
- `--accent`(#2f8f5b) · `--accent-2`(#c0632e)를 **작은 글자색이나 작은 흰 글자의 바탕**으로 — 3.29~4.15:1, AA 미달.
- 글 컨테이너에 고정 `height` · `white-space:nowrap`. `line-height`를 px로.
- `text-wrap: balance`를 본문 문단 · 테두리 박스 안 글에.
- 본문 글자 바꾸기, `<details>`로 접기, JS로 늦게 감싸기.
- 네이버 블로그 · 브런치 · 카카오 · 토스 반경(8/12/14/20) · 카카오프렌즈 · 무신사 · NYT Connections hex를 공식 값처럼 인용(확인 못 함).

**모션**
- `width · height · top · left` 애니메이션(진행 막대는 scaleX, 이동은 translate). `box-shadow` 애니메이션은 `.press` 단색 아랫면만 예외, 카드 그림자는 `::after` opacity로.
- `scale(0)`에서 시작하는 등장(0.9 이상).
- UI에 `ease-in` · 브라우저 기본 `ease`.
- 일반 전환 500ms 초과(보상 순간 450~600ms · 반복 루프만 예외), 오버슈트 남발(정답 · 보상에만).
- 칸마다 ease-in-out 반복(꿀벌 · 미로), `setTimeout`으로 좌표 점프.
- 오답 빨강 번쩍임 · 8px 넘는 흔들기. 화면 전체 반복 깜빡임.
- 끝없는 화살표 · 펄스 여러 개 — 한 화면 계속 움직이는 것 2개까지, 힌트 펄스는 3회.
- stagger · 전환 도중 입력 막기.
- 같은 `view-transition-name` 두 개 동시 렌더.
- `@supports` 조건 안에 `var()`.
- `linear()`에 duration 빼먹기.
- reduced-motion에서 **모든** 피드백 제거(색 · 투명도 · 최종 상태는 남긴다), 또는 무한 애니메이션 남기기(스피너 깜빡임만 예외).
- iOS 진동 꼼수(switch 체크박스), `navigator.vibrate`에 기능 의존.

**모양**
- 검은 `rgba(0,0,0,…)` 그림자를 베이지 위에 → 갈색 `hsl(36deg 35% 30% / …)`.
- 테두리와 그림자를 둘 다 진하게(1px 6% 윤곽까지).
- 모든 면에 claymorphism(배지 · 메달 같은 작은 면에만).
- 카드 안에 카드.
- 찾음 원을 채워 다른 차이 가리기(`fill:none; pointer-events:none`).
- 빨강 · 초록 색만으로 신호(반응속도 · 타일) — 아이콘 · 글자 같이.
- sRGB 그라디언트로 초록↔주황(가운데 탁함) — 쓰려면 `linear-gradient(90deg in oklch, …)` + 단색 대체.
- 외부 폰트 · Lottie · Rive · Motion 등 라이브러리.

### 7-2. 점검표 (배포 전 화면마다)

| # | 항목 | 확인 방법 |
|---|---|---|
| 1 | 터치 대상 44×44px 이상(주 버튼 48) | `scripts/qa` 기존 시험 + 개발자 도구 |
| 2 | 글자 대비 AA 4.5:1(큰 글자 3:1), 장식 막대 · 아이콘 3:1 | 바꾼 색 조합마다 계산값을 PR에 적는다 |
| 3 | `prefers-reduced-motion: reduce`에서 이동 · 크기 변환 없음, 색 · 투명도 피드백은 남음, 게임 로직 정상(animationend 발생) | 크롬 렌더링 탭 「prefers-reduced-motion 에뮬레이션」 |
| 4 | 애니메이션 속성이 `transform` · `opacity`뿐(예외: `.press` 아랫면, 스켈레톤 background-position, 색 전환) | 키프레임 grep |
| 5 | 외부 폰트 · 라이브러리 요청 0 | 네트워크 탭 |
| 6 | 고정 `height` 없음(`min-height` 사용) | grep `height:` |
| 7 | 글 쪽 본문 글자 수 변화 0 | `npm run qa -- --only thin` 전후 비교 |
| 8 | 한 화면 계속 움직이는 요소 2개 이하, 주 행동 화살표 1개 | 눈으로 |
| 9 | `view-transition-name` 화면당 이름마다 1개 | 눈으로 / 콘솔 경고 |
| 10 | 범위별 `npm run qa`(공통 컴포넌트 · v2.css 변경은 **전체**) | CLAUDE.md 표 |

---

## 출처

- 토스 기술블로그 실측 https://toss.tech/article/tds-color-system-update · 토스피드 https://toss.im/tossfeed/article/beginning-of-tps
- 당근 SEED 토큰 https://github.com/daangn/seed-design/tree/dev/packages/rootage (radius · shadow · duration · timing-function · scale · color.yaml), https://seed-design.io/docs/foundation/typography
- Apple KR CSS https://www.apple.com/kr/app-store/styles/main.built.css · W3C klreq
- Chrome physics-based easing https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/physics-based-easing · linear() https://developer.chrome.com/docs/css-ui/css-linear-easing-function · View Transitions https://developer.chrome.com/docs/web-platform/view-transitions/same-document · stagger https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/dynamic-sibling-animations · skeleton https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/skeleton · typography https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/typography?hl=ko
- Material 3 Motion https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md
- Svelte view transitions https://svelte.dev/blog/view-transitions
- Emil Kowalski STANDARDS https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md
- Josh Comeau 3D 버튼 https://www.joshwcomeau.com/animation/3d-button/ · 그림자 https://joshwcomeau.com/css/designing-shadows/ · linear() https://joshwcomeau.com/animation/linear-timing-function · squash https://joshwcomeau.com/animation/squash-and-stretch · boop https://joshwcomeau.com/react/boop
- Tobias Ahlin 겹 그림자 https://tobiasahlin.com/blog/layered-smooth-box-shadows/
- Duolingo 디자인 추출 https://www.webdesignhot.com/design.md/duolingo/ · https://design.duolingo.com/identity/color
- NN/g layer-cake https://www.nngroup.com/articles/layer-cake-pattern-scanning/ · 애니메이션 시간 https://nngroup.com/articles/animation-duration
- GOV.UK inset text https://design-system.service.gov.uk/components/inset-text/
- animate.css headShake https://raw.githubusercontent.com/animate-css/animate.css/main/source/attention_seekers/headShake.css
- SVG 그리기 https://css-tricks.com/?p=301196 · path-length https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/path-length · offset-path https://developer.mozilla.org/docs/Web/CSS/offset-path
- 격자 이동 https://annoraaq.github.io/grid-engine/p/introduction/index.html · https://love2d.org/forums/viewtopic.php?p=250421 · 감쇠 lerp https://howlingmoonsoftware.com/improved-lerp-smoothing/
- 카드 뒤집기 https://dev.to/auroratide/a-more-realistic-card-flip-animation-3k9m
- Vibration https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate · https://caniuse.com/mdn-api_navigator_vibrate
- 트렌드 https://trends.daisyui.com/ui-design-trends-2026/ · https://trends.daisyui.com/playful-illustrated-ui/ · https://uxdesign.cc/the-most-popular-experience-design-trends-of-2026-3ca85c8a3e3d
- 틀린그림찾기 관행(앱스토어 · 생성 스펙 수준, 표준 아님) https://www.seeles.ai/games/puzzle/spot-the-difference-daily · https://apps.apple.com/us/app/find-the-differences-spot-fun/id1600437663 · https://www.education.com/activity/article/spot-the-difference-game
