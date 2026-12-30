<script lang="ts">
	import OtherGames from '$lib/components/OtherGames.svelte';
	import ModeTiles from '$lib/components/ModeTiles.svelte';
	import { ctaTrack } from '$lib/analytics';
	import { problemAt, FACES, NETS, objectParticle, type CubeNetProblem } from '$lib/cubenet';
	import { CUBE_TOTAL } from '$lib/game';
	import CubeNetFigure from '$lib/components/CubeNetFigure.svelte';
	import CubeDie from '$lib/components/CubeDie.svelte';
	import CubeFold from '$lib/components/CubeFold.svelte';
	import CubeCard from '$lib/components/CubeCard.svelte';
	import { CUBE_PICKS, CORNER_COUNT } from '$lib/cubePicks';
	import AdSlot from '$lib/components/AdSlot.svelte';
	import PlayRecord from '$lib/components/PlayRecord.svelte';
	import { track } from '$lib/analytics';
	import { playHistory } from '$lib/playHistory.svelte';

	/* 전개도 연습. 다른 유형과 같은 규모(CUBE_TOTAL)로 끊어 돌린다. */

	let started = $state(false);
	let idx = $state(0);
	let picked = $state<number | null>(null);
	let log = $state<boolean[]>([]);

	const p = $derived<CubeNetProblem>(problemAt(idx % CUBE_TOTAL));
	const answered = $derived(picked !== null);
	const correct = $derived(picked === p.answer);
	const solved = $derived(log.filter(Boolean).length);

	let fold = $state(0);
	let rotX = $state(-22);
	let rotY = $state(-38);
	let smooth = $state(true);
	let drag: { x: number; y: number; rx: number; ry: number } | null = null;
	function down(e: PointerEvent) {
		drag = { x: e.clientX, y: e.clientY, rx: rotX, ry: rotY };
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	}
	function move(e: PointerEvent) {
		if (!drag) return;
		rotY = drag.ry + (e.clientX - drag.x) * 0.6;
		rotX = drag.rx - (e.clientY - drag.y) * 0.6;
	}
	function up() {
		drag = null;
	}

	/** 윗면을 축으로 옆면 넷이 도는 순서 — 거울상이 왜 불가능한지가 여기서 드러난다 */
	const ring = $derived.by(() => {
		const [, left, right] = p.options[p.answer];
		const m = new Map<number, number>();
		for (const [a, b] of p.opposites) {
			m.set(a, b);
			m.set(b, a);
		}
		return [left, right, m.get(left)!, m.get(right)!];
	});

	/** 문제 6개(12/30) — 다 풀면 그 문제의 풀이가 열린다 */
	const picks = CUBE_PICKS.map((c) => ({ ...c, problem: problemAt(c.no) }));
	let pickOpen = $state<boolean[]>(CUBE_PICKS.map(() => false));
	function settlePick(i: number, ok: boolean) {
		pickOpen[i] = true;
		track('cpick_done', { no: i + 1, ok: ok ? 1 : 0 });
	}

	// 푸는 중 휴대폰 뒤로가기는 이 메뉴로(11/12 점검 — 전에는 직전 페이지로 나가 버렸다)
	const ph = playHistory(() => (started = false));
	function start() {
		started = true;
		track('practice_start', { filter: 'cube' });
		ph.enter();
	}
	function pick(i: number) {
		if (answered) return;
		picked = i;
		log = [...log, i === p.answer];
	}
	function next() {
		idx += 1;
		picked = null;
		fold = 0;
		rotX = -22;
		rotY = -38;
		smooth = true;
	}

	const short = (i: number) => FACES[i].name.split(' ')[1];
</script>

<svelte:head>
	<title>전개도 문제 {CUBE_TOTAL}개 — 접으면 어떤 주사위? | 딸깍 퍼즐</title>
	<meta
		name="description"
		content="정육면체 전개도를 접으면 어떤 주사위가 될까요? 공간 지각 문제 {CUBE_TOTAL}개를 가입 없이 무료로 풉니다. 틀리면 실제로 접히는 과정을 3D로 보여줘요."
	/>
	<link rel="canonical" href="https://ddalkkak.app/cubenet" />
	<meta property="og:title" content="전개도 문제 — 접으면 어떤 주사위? | 딸깍 퍼즐" />
	<meta
		property="og:description"
		content="공간 지각 문제 {CUBE_TOTAL}개. 틀리면 접히는 과정을 3D로 보여줍니다."
	/>
	<meta property="og:url" content="https://ddalkkak.app/cubenet" />
</svelte:head>

<article>
	<header class="cover">
				<h1><span class="kicker">전개도 문제</span>이 전개도를 접으면<br /><b>어떤 주사위가 될까?</b></h1>
		<p class="lead">
			머릿속에서 종이를 접어 보는 문제입니다. 규칙을 외워서 푸는 게 아니라 도형을 실제로 돌려봐야
			풀려요. 틀리면 <b>진짜로 접히는 과정</b>을 보여주니, 몇 번만 해보면 감이 옵니다.
		</p>
		{#if log.length}
			<div class="facts">
				<div class="fact"><b>{solved}/{log.length}</b><span>맞힌 개수</span></div>
				<div class="fact"><b>{Math.round((solved / log.length) * 100)}%</b><span>정답률</span></div>
				<div class="fact"><b>{CUBE_TOTAL}</b><span>전개도 문제</span></div>
			</div>
		{/if}
	</header>

	{#if !started}
		<ModeTiles
			modes={[
				{ name: '연습 시작', sub: '한 문제씩, 틀리면 접어서 보여 줘요', onclick: start, main: true },
				// 10/20 딸깍 5단계 — 4칸을 지키려고 「오늘의 10문제」 타일 자리에(하단 「오늘」 탭 · 다른 놀이 칸에 있다)
				{ name: '단계 도전', sub: '쉬운 것부터 한 판씩', href: '/cubenet/stages' },
				{ name: '푸는 법', sub: '규칙 세 가지', href: '/cubenet/guide' },
				{ name: '섞어서 풀기', sub: '네 유형 무한 연습', href: '/play' }
			]}
		/>
	{:else}
		<section class="q">
			{#key idx}
			<div class="q-enter">
			<p class="ask">이 전개도를 접어 주사위를 만들면, 어떤 모양이 될까요?</p>
			<div class="netbox">
				<CubeNetFigure rows={p.net.rows} cells={p.net.cells} faceOf={p.net.faceOf} />
			</div>

			<div class="opts">
				{#each p.options as opt, i (i)}
					<button
						class="opt tap"
						class:right={answered && i === p.answer}
						class:wrong={answered && picked === i && i !== p.answer}
						class:dim={answered && i !== p.answer && picked !== i}
						class:pop-ok={answered && i === p.answer && picked === i}
						class:shake={answered && picked === i && i !== p.answer}
						onclick={() => pick(i)}
						disabled={answered}
					>
						<span class="tag">{['A', 'B', 'C', 'D'][i]}</span>
						<CubeDie view={opt} size={88} />
						{#if answered && i === p.answer && picked === i}
							<span class="burst" aria-hidden="true">{#each Array(8) as _, j (j)}<i style="--i:{j}"></i>{/each}</span>
						{/if}
					</button>
				{/each}
			</div>

			{#if answered}
				<div class="sol rise" class:ok={correct}>
					<p class="verdict">
						{correct ? '딸깍! 맞았어요' : `아니에요 — 정답은 ${['A', 'B', 'C', 'D'][p.answer]}`}
					</p>
					<p class="opp">
						마주 보는 면:
						{#each p.opposites as [a, b], k (k)}<span class="pair"
								>{FACES[a].name} ↔ {FACES[b].name}</span
							>{k < p.opposites.length - 1 ? ', ' : ''}{/each}
					</p>
					<p class="ringline">
						<b>{short(p.options[p.answer][0])}</b>{objectParticle(short(p.options[p.answer][0]))} 위로 두면 옆면은 항상
						<b>{short(ring[0])} → {short(ring[1])} → {short(ring[2])} → {short(ring[3])}</b>
						순서로 돕니다. 이 순서를 거꾸로 그린 그림은 아무리 돌려도 안 나와요.
					</p>
				</div>

				<div class="foldbox rise" style="--i:1">
					<button
						class="foldbtn press white block sm"
						onclick={() => {
							smooth = true;
							fold = fold > 0.5 ? 0 : 1;
						}}
					>
						{fold > 0.5 ? '다시 펼치기' : '접히는 과정 보기'}
					</button>
					<div
						class="stage"
						onpointerdown={down}
						onpointermove={move}
						onpointerup={up}
						onpointercancel={up}
						role="img"
						aria-label="전개도가 접히는 모습. 끌어서 돌릴 수 있습니다."
					>
						<CubeFold cells={p.net.cells} faceOf={p.net.faceOf} t={fold} {rotX} {rotY} {smooth} />
					</div>
					<p class="hintline">그림을 끌면 돌려볼 수 있어요.</p>
				</div>

				<button class="cta press block rise" style="--i:2" onclick={next}>다음 문제 <span class="nudge-arrow" aria-hidden="true">→</span></button>
				<!-- 연습을 시작하면 위 타일이 사라져 단계 도전으로 갈 길이 없었다(11/12 점검) -->
				<p class="stagego"><a class="glink" href="/cubenet/stages">쉬운 것부터 한 판씩 — 단계 도전 →</a></p>
			{/if}
			</div>
			{/key}
		</section>
	{/if}

	<div class="adwrap"><AdSlot label="전개도 연습" /></div>


	<!-- 12/30: 「전개도 문제」를 찾아 온 쪽인데 볼 수 있는 문제가 본문에 없었다 -->
	<section class="sec article picks">
		<h2>전개도 문제 {picks.length}개 — 모양별로 하나씩</h2>
		<p>
			접으면 어떤 주사위가 되는지 보기에서 골라 보세요. 상상이 잘 안 되면 세 단계로 줄이면 돼요. <b
				>마주 보는 짝을 찾고, 짝이 같이 보이는 보기를 지우고, 남은 둘은 도는 방향으로 가려요.</b
			>
		</p>
		<p>
			전개도에서 ㄱ자로 모인 세 칸은 접으면 한 꼭짓점에서 만나요. 이 세 칸을 시계 방향으로 읽은 순서는 접은 뒤에도
			그대로예요. 딸깍의 {CUBE_TOTAL}문제 가운데 정답이 이렇게 모인 {CORNER_COUNT}문제를 모두 대 보니 어긋난 것이 하나도
			없었어요. 풀이에서는 여섯 면을 {FACES.map((f) => f.name).join(' · ')}이라고 불러요.
		</p>
		<ol>
			{#each picks as c, i (c.no)}
				<li>
					<h3>문제 {i + 1} <span class="shape">{c.shape}</span></h3>
					<CubeCard problem={c.problem} bare onsettle={(ok) => settlePick(i, ok)} />
					<details bind:open={pickOpen[i]}>
						<summary>정답과 풀이 보기</summary>
						<p class="pans">정답은 <b>{['A', 'B', 'C', 'D'][c.problem.answer]}</b></p>
						<p>{c.pairs}</p>
						<p>{c.cut}</p>
						<p>{c.turn}</p>
					</details>
				</li>
			{/each}
		</ol>
	</section>

	<section class="sec article">
		<h2>전개도 문제란</h2>
		<p>
			정육면체를 펼쳐 놓은 그림이 전개도입니다. 이걸 다시 접었을 때 어떤 주사위가 되는지 맞히는 게
			전개도 문제예요. 적성검사와 두뇌 퍼즐에서 오래 쓰여 온 유형이고, 머릿속에서 물체를 돌려보는
			능력을 씁니다.
		</p>
		<p>
			종이를 접는 방향은 하나뿐입니다. <b>그림이 바깥으로 오도록</b> 접어요. 반대로 접으면 그림이
			상자 안쪽에 갇혀서 겉에서는 백지 여섯 장만 보이니까요. 그래서 답도 하나뿐입니다.
		</p>
		<p>
			딸깍의 전개도 문제는 사람이 쓰지 않습니다. 여섯 칸짜리 조각을 전부 만들어 실제로 접히는 <b
				>{NETS.length}종</b
			>만 남기고, 오답 셋이 정말 만들 수 없는지 주사위를 돌리는 <b>24가지</b> 방법과 일일이 대조해 확인합니다.
			하나라도 통과 못 하면 그 문제는 버립니다.
		</p>
	</section>

	<PlayRecord group="cube" />

	<section class="sec article">
		<h2>빨리 푸는 요령</h2>
		<p class="sub">전개도만 보고 마주 보는 면을 알아내면 보기 절반이 그냥 걸러집니다.</p>
		<ul class="rules">
			<li>
				<b>한 칸 건너뛰면 마주 본다</b>
				<span>일직선으로 세 칸이 붙어 있으면, 양 끝 두 칸은 접었을 때 서로 마주 봅니다.</span>
			</li>
			<li>
				<b>ㄱ자로 꺾이면 이웃이다</b>
				<span>대각선으로 놓인 두 칸이 꺾어져 이어져 있으면 그 둘은 맞닿는 면입니다.</span>
			</li>
			<li>
				<b>마주 본 면은 같이 안 보인다</b>
				<span>보기에 마주 보는 두 면이 함께 그려져 있으면, 그건 무조건 오답입니다.</span>
			</li>
		</ul>
		<a class="glink" href="/cubenet/guide">숫자로 정리한 전체 풀이법 보기 →</a>
		<br /><a class="glink" href="/cubenet/nets">주사위 전개도 11가지 접어 보고 인쇄하기 →</a>
	</section>

	<OtherGames current="cube" />
</article>

<style>
	.picks ol {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.picks li {
		border-top: 1px solid var(--border);
		padding: 20px 0 8px;
	}
	.picks h3 {
		display: flex;
		align-items: center;
		gap: 8px;
		margin: 0;
		font-size: 1rem;
		font-weight: 800;
	}
	.shape {
		padding: 2px 9px;
		border-radius: var(--radius-pill);
		background: var(--green-tint);
		color: var(--green-tint-ink);
		font-size: 0.75rem;
		font-weight: 700;
	}
	.picks summary {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 48px;
		margin-top: 6px;
		color: var(--muted);
		font-size: 0.9375rem;
		font-weight: 700;
		cursor: pointer;
		list-style: none;
	}
	.picks summary::-webkit-details-marker {
		display: none;
	}
	.picks details p {
		margin: 0 0 8px;
	}
	.picks .pans b {
		color: var(--accent-text);
	}
	.lead b {
		color: var(--text);
	}

	.q {
		margin-top: 20px;
	}
	.ask {
		margin: 0 0 12px;
		font-size: 15.5px;
		font-weight: 700;
		line-height: 1.5;
		word-break: keep-all;
	}
	.netbox {
		display: flex;
		justify-content: center;
		background: var(--panel);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
		padding: 20px 12px;
	}
	.opts {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
		margin-top: 14px;
	}
	/* 보기 — 선 상자 대신 그림자 카드. 테두리는 투명으로 두고 정답 · 오답 때만 색이 선다 */
	.opt {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 132px;
		padding: 16px 8px 10px;
		background: var(--panel);
		border: 2px solid transparent;
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-1);
		cursor: pointer;
		font-family: inherit;
		transition:
			transform 160ms var(--ease-out),
			opacity 200ms,
			border-color 150ms,
			background-color 150ms;
	}
	.opt:disabled {
		cursor: default;
	}
	.tag {
		position: absolute;
		top: 8px;
		left: 10px;
		font-size: 12px;
		font-weight: 800;
		color: var(--muted-2);
	}
	.opt.right {
		border-color: var(--accent);
		background: var(--green-tint, var(--correct-bg, var(--panel-2)));
		box-shadow: 0 0 0 3px rgba(47, 143, 91, 0.16);
	}
	.opt.right .tag {
		color: var(--accent-text);
	}
	.opt.wrong {
		border-color: var(--accent-2);
	}
	.opt.wrong .tag {
		color: var(--accent-2);
	}
	.opt.dim {
		opacity: 0.45;
	}

	/* 판정 — 왼쪽 띠는 안쪽 그림자, 맞으면 연두 면 */
	.sol {
		margin-top: 14px;
		padding: 16px 16px 16px 18px;
		background: var(--panel);
		border-radius: var(--radius-md);
		box-shadow:
			inset 4px 0 0 var(--accent-2),
			var(--shadow-1);
	}
	.sol.ok {
		background: var(--green-tint, var(--panel));
		box-shadow:
			inset 4px 0 0 var(--accent),
			var(--shadow-1);
	}
	.verdict {
		margin: 0;
		font-size: 16px;
		font-weight: 900;
		color: var(--ink-strong);
		word-break: keep-all;
	}
	.opp {
		margin: 9px 0 0;
		font-size: 12.5px;
		color: var(--muted-2);
		word-break: keep-all;
	}
	.pair {
		font-weight: 700;
		color: var(--muted);
		white-space: nowrap;
	}
	.ringline {
		margin: 9px 0 0;
		font-size: 13px;
		line-height: 1.75;
		color: var(--muted);
		word-break: keep-all;
	}
	.ringline b {
		color: var(--text);
	}

	.foldbox {
		margin-top: 14px;
	}
	/* 접기 버튼 — 모양 · 눌림은 전역 .press.white */
	.foldbtn {
		font-size: 14.5px;
	}
	.stage {
		margin-top: 12px;
		background: var(--panel-2);
		border-radius: var(--radius-md);
		box-shadow: inset 0 1px 3px hsl(var(--shadow-color) / 0.12);
		touch-action: none;
		cursor: grab;
		user-select: none;
	}
	.stage:active {
		cursor: grabbing;
	}
	.hintline {
		margin: 6px 0 0;
		text-align: center;
		font-size: 12px;
		color: var(--muted-2);
	}

	.adwrap {
		margin-top: 24px;
	}

	/* 읽기 글 면(.article) — 그림자 카드 안에서 16px 본문 */
	.sec h2 {
		font-size: 19px;
		font-weight: 800;
		margin: 0 0 12px;
		word-break: keep-all;
	}
	.sec p {
		margin: 0 0 1.1em;
		font-size: 16px;
		line-height: 1.75;
		color: var(--text);
		word-break: keep-all;
	}
	.sec p b {
		color: var(--ink-strong);
	}
	.sub {
		font-size: 14px !important;
		color: var(--muted) !important;
	}
	.rules {
		list-style: none;
		margin: 0 0 14px;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	/* 카드 안 카드가 되지 않게 그림자 없이 옅은 면만 */
	.rules li {
		margin: 0;
		background: var(--panel-2);
		border-radius: var(--radius-sm);
		padding: 14px 16px;
	}
	.rules li::before {
		display: none;
	}
	.rules b {
		display: block;
		font-size: 14px;
		font-weight: 800;
		margin-bottom: 4px;
		color: var(--accent-text);
		word-break: keep-all;
	}
	.rules span {
		font-size: 13px;
		line-height: 1.7;
		color: var(--muted);
		word-break: keep-all;
	}
	.glink {
		display: inline-block;
		font-size: 13.5px;
		font-weight: 700;
		color: var(--accent-text);
		text-decoration: none;
	}
	.glink:hover {
		text-decoration: underline;
	}
	.stagego {
		margin: 12px 0 0;
		text-align: center;
	}

	/* 다음 문제 — 모양 · 눌림은 전역 .press(.block) */
	.cta {
		min-height: 54px;
		margin-top: 18px;
	}
</style>
