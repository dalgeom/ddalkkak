<script lang="ts">
	import MatchstickBoard from '$lib/components/MatchstickBoard.svelte';
	import CubeDie from '$lib/components/CubeDie.svelte';
	import { parseEq } from '$lib/matchstick';
	import { KKEUT_WORDS } from '$lib/data/kkeutMeta';
	import { isoSvg } from '$lib/stack';
	import { STACK_STAGES } from '$lib/stackStages';
	import { BEE_STAGES } from '$lib/beeStages';
	import { HIDE_STAGES } from '$lib/hideStages';

	/**
	 * 놀이 카드(v2, 2026-10-14) — 메인 「놀이 고르기」와 /games가 같은 카드를 쓴다.
	 * 유형 이름은 어디서 눌러도 그 유형의 홈으로 간다(10/14 점검: 「발견형」이 메인에서는 연습,
	 * 푸터에서는 소개로 갔다). 유형 안의 갈래(단계 도전·그림 퍼즐 등)는 sub 링크로 단다.
	 */
	let {
		counts,
		full = false
	}: {
		counts: { discover: number; trivia: number; match: number; cube: number; chosung: number };
		/** /games — 갈래 링크까지 보인다 */
		full?: boolean;
	} = $props();

	const demo = parseEq('8 - 0 = 8');
	const stackDemo = isoSvg([[1, 2], [1, 1]], 16);

	let games = $derived([
		{
			key: 'match',
			name: '성냥개비',
			count: counts.match,
			line: '성냥을 옮겨 식을 참으로',
			href: '/matchstick',
			sub: [
				{ label: '바로 풀기', href: '/matchstick' },
				{ label: '단계 도전', href: '/matchstick#stages' },
				{ label: '친구와 대결', href: '/matchstick/duel' },
				{ label: '그림 퍼즐', href: '/matchstick/picture' }
			],
			fresh: true
		},
		{
			key: 'cho',
			name: '초성 퀴즈',
			count: counts.chosung,
			line: '초성만 보고 낱말 맞히기',
			href: '/chosung',
			sub: [
				{ label: '바로 풀기', href: '/chosung' },
				{ label: '단계 도전', href: '/chosung/stages' },
				{ label: '분야 골라 풀기', href: '/chosung#fields' },
				{ label: '화면에 띄우기', href: '/chosung/show' }
			]
		},
		// 끝말잇기(11/3) — 11/4 사용자 지시로 메인 「놀이 고르기」에도 넣었다(원래 11/17 예정, 초성 착지 판정과 겹친다 — 지표-기록 참고)
		{
			key: 'kkeut',
			name: '끝말잇기',
			count: KKEUT_WORDS,
			unit: '낱말',
			line: '컴퓨터와 끝말잇기, 매일 퍼즐',
			href: '/kkeut',
			sub: [
				{ label: '오늘의 끝말잇기', href: '/kkeut' },
				{ label: '컴퓨터와 대결', href: '/kkeut#duel' }
			],
			fresh: true
		},
		// 오늘의 낱말퍼즐(11/17) — 퍼즐 파일을 여기서 부르면 앞날 정답이 메인 번들에 실리므로 판 수 대신 칸 수를 적는다
		{
			key: 'cw',
			name: '낱말퍼즐',
			count: 25,
			unit: '칸 · 매일 한 판',
			line: '가로세로 열쇠로 낱말 채우기',
			href: '/crossword',
			sub: [{ label: '오늘의 낱말퍼즐', href: '/crossword' }],
			fresh: true
		},
		// 연습 세 쪽(11/25) — 오늘의 10문제에만 있던 세 유형. 판이 생성기로 끝없이 나오니 수 대신 cnt 글을 적는다
		{
			key: 'sdk',
			name: '미니 스도쿠',
			count: 0,
			cnt: '4×4 · 6×6',
			line: '한 판 2~5분, 끝없이 연습',
			href: '/sudoku',
			sub: [{ label: '바로 풀기', href: '/sudoku' }],
			fresh: true
		},
		{
			key: 'scr',
			name: '글자 섞기',
			count: 0,
			cnt: '쉬운 낱말부터',
			line: '섞인 글자로 낱말 맞히기',
			href: '/scramble',
			sub: [{ label: '바로 풀기', href: '/scramble' }],
			fresh: true
		},
		{
			key: 'eq',
			name: '그림 방정식',
			count: 0,
			cnt: '풀이 한 줄씩',
			line: '그림이 숨긴 수 찾기',
			href: '/equation',
			sub: [{ label: '바로 풀기', href: '/equation' }],
			fresh: true
		},
		// 구구단(12/30) — 10문제 게임 · 표 인쇄 · 일의 자리 별
		{
			key: 'gugu',
			name: '구구단 게임',
			count: 0,
			cnt: '2단~9단',
			line: '10문제 풀고 틀린 칸 다시',
			href: '/gugudan',
			sub: [
				{ label: '바로 하기', href: '/gugudan' },
				{ label: '구구단표', href: '/gugudan#table' }
			],
			fresh: true
		},
		{
			key: 'vocab',
			name: '어휘력 테스트',
			count: 0,
			cnt: '20문제',
			line: '안내문 속 낱말 뜻 맞히기',
			href: '/vocab-test',
			sub: [{ label: '바로 풀기', href: '/vocab-test' }],
			fresh: true
		},
		{
			key: 'react',
			name: '반응속도 테스트',
			count: 0,
			cnt: '5번 재기',
			line: '초록이 뜨면 바로 누르기',
			href: '/reaction-test',
			sub: [{ label: '바로 재기', href: '/reaction-test' }],
			fresh: true
		},
		{
			key: 'memory',
			name: '기억력 테스트',
			count: 0,
			cnt: '숫자 기억 폭',
			line: '나왔다 사라진 숫자 순서대로',
			href: '/memory-test',
			sub: [{ label: '바로 하기', href: '/memory-test' }],
			fresh: true
		},
		{
			key: 'maze',
			name: '미로찾기',
			count: 0,
			cnt: '5단계',
			line: '판마다 새 미로, 깃발까지',
			href: '/maze',
			sub: [{ label: '바로 하기', href: '/maze' }],
			fresh: true
		},
		{
			key: 'spot',
			name: '틀린그림찾기',
			count: 0,
			cnt: '3단계',
			line: '판마다 새 그림, 다른 곳 찾기',
			href: '/spot-difference',
			sub: [{ label: '바로 하기', href: '/spot-difference' }],
			fresh: true
		},
		{
			key: 'trivia',
			name: '상식 퀴즈',
			count: counts.trivia,
			line: '25개 분야, 해설과 함께',
			href: '/trivia',
			sub: [
				{ label: '바로 풀기', href: '/play?filter=trivia' },
				{ label: '단계 도전', href: '/trivia/stages' },
				{ label: '친구와 대결', href: '/trivia/duel' },
				{ label: '분야별 문제', href: '/trivia#fields' }
			]
		},
		{
			key: 'discover',
			name: '발견형',
			count: counts.discover,
			line: '예시 속 규칙을 찾아요',
			href: '/discover',
			sub: [
				{ label: '단계 도전', href: '/discover/stages' },
				{ label: '바로 풀기', href: '/play?filter=puzzle' },
				{ label: '푸는 법', href: '/guide' }
			]
		},
		{
			key: 'cube',
			name: '전개도',
			count: counts.cube,
			line: '머릿속으로 접어 주사위 맞히기',
			href: '/cubenet',
			sub: [
				{ label: '바로 풀기', href: '/cubenet' },
				{ label: '단계 도전', href: '/cubenet/stages' },
				{ label: '푸는 법', href: '/cubenet/guide' }
			]
		},
		// 새 놀이 셋(12/10) — 쌓기나무는 오늘의 10문제 5번 칸에도 나온다
		{
			key: 'stack',
			name: '쌓기나무',
			count: STACK_STAGES.length,
			unit: '판',
			line: '그림 보고 쌓기나무 세기',
			href: '/stack',
			sub: [
				{ label: '단계 도전', href: '/stack' },
				{ label: '공간지각 테스트', href: '/space-test' }
			],
			fresh: true
		},
		{
			key: 'bee',
			name: '꿀벌 배달',
			count: BEE_STAGES.length,
			unit: '판',
			line: '잎을 놓아 꿀 배달 길 잇기',
			href: '/bee',
			sub: [{ label: '단계 도전', href: '/bee' }],
			fresh: true
		},
		{
			key: 'hide',
			name: '동물 숨바꼭질',
			count: HIDE_STAGES.length,
			unit: '판',
			line: '숨은 동물 자리 기억하기',
			href: '/hide',
			sub: [{ label: '단계 도전', href: '/hide' }],
			fresh: true
		},
		// 띠 계산기(12/29) — 읽을거리 안에 있지만 해를 넣어 보는 도구라 카드로 연다
		{
			key: 'zodiac',
			name: '띠 계산기',
			count: 0,
			cnt: '2027 정미년',
			line: '태어난 해로 내 띠 찾기',
			href: '/read/zodiac-year',
			sub: [{ label: '바로 찾기', href: '/read/zodiac-year' }],
			fresh: true
		},
		// 네 글자 이어 말하기(12/30) — 여럿이 화면을 보고 외치는 놀이
		{
			key: 'four',
			name: '이어 말하기',
			count: 0,
			cnt: '네 글자 · 속담',
			line: '앞 두 글자 보고 3초 안에 외치기',
			href: '/four-letters',
			sub: [
				{ label: '바로 하기', href: '/four-letters' },
				{ label: '제시어 보기', href: '/four-letters#list' }
			],
			fresh: true
		},
		// 연표 퀴즈(12/31) — 사건 카드를 연표의 알맞은 자리에 끼운다
		{
			key: 'time',
			name: '연표 퀴즈',
			count: 0,
			cnt: '한국사 · 세계사',
			line: '무엇이 먼저일까, 사건 끼워 넣기',
			href: '/timeline',
			sub: [
				{ label: '바로 하기', href: '/timeline' },
				{ label: '연표 보기', href: '/timeline#table' }
			],
			fresh: true
		},
		{
			key: 'mix',
			name: '무한 연습',
			count: counts.discover + counts.trivia + counts.match + counts.cube,
			line: '유형 · 분야 골라 계속',
			href: '/play',
			sub: []
		}
	]);
</script>

<div class="games" class:full>
	{#each games as g (g.key)}
		<div class="game">
			<a class="main" href={g.href}>
				<div class="vis {g.key}" aria-hidden="true">
					{#if g.key === 'match'}
						<MatchstickBoard board={demo} picked={null} onstick={() => {}} interactive={false} />
					{:else if g.key === 'cho'}
						<span class="tile">ㅅ</span><span class="tile">ㄱ</span><span class="tile">ㅊ</span>
					{:else if g.key === 'trivia'}
						<span class="qb">A</span><span class="ql"></span>
						<span class="qb on">B</span><span class="ql on"></span>
						<span class="qb">C</span><span class="ql"></span>
					{:else if g.key === 'discover'}
						<span class="rr">나무 → 2</span>
						<span class="rr">가나다 → 1</span>
						<span class="rr">고구마 → <b>?</b></span>
					{:else if g.key === 'kkeut'}
						<span class="tile">기</span><span class="tile on">차</span><span class="arr">→</span><span class="tile on">차</span><span class="tile">표</span>
					{:else if g.key === 'cw'}
						{#each ['가', '나', '', '다', '', '라', '마', '바', '사'] as c, i (i)}<span class="cwc" class:blk={!c}>{c}</span>{/each}
					{:else if g.key === 'sdk'}
						{#each ['1', '', '3', '', '', '3', '', '1', '3', '', '', '2', '', '2', '1', ''] as c, i (i)}<span class="cwc">{c}</span>{/each}
					{:else if g.key === 'scr'}
						<span class="tile">기</span><span class="tile">사</span><span class="tile">과</span><span class="arr">→</span><span class="tile on">?</span>
					{:else if g.key === 'eq'}
						<span class="eqv">🍎+🍎=6<br />🍎+🍌=<b>?</b></span>
					{:else if g.key === 'gugu'}
						<span class="eqv">7 × 6 = 42<br />7 × 7 = <b>?</b></span>
					{:else if g.key === 'vocab'}
						<span class="tile">심</span><span class="tile">심</span><span class="tile">한</span><span class="arr">→</span><span class="tile on">?</span>
					{:else if g.key === 'react'}
						<span class="eqv">🔴 → 🟢<br />👆 ms</span>
					{:else if g.key === 'memory'}
						<span class="eqv">3 · 8 · 1 · 5<br />🧠 → ?</span>
					{:else if g.key === 'maze'}
						<span class="eqv">● ┐ ┘<br />└ ┐ 🏁</span>
					{:else if g.key === 'spot'}
						<span class="eqv">● ▲ ■<br />● ★ ■</span>
					{:else if g.key === 'stack'}
						{@html stackDemo}
					{:else if g.key === 'bee'}
						<span class="eqv">🐝 → 🍃<br />↓ 🐻</span>
					{:else if g.key === 'hide'}
						<span class="eqv">🌿🐰🌿<br />🦔🌿🌿</span>
					{:else if g.key === 'zodiac'}
						<span class="eqv">🐴 2026<br />🐑 2027</span>
					{:else if g.key === 'four'}
						<span class="tile">고</span><span class="tile">속</span><span class="tile on">?</span><span class="tile on">?</span>
					{:else if g.key === 'time'}
						<span class="eqv">1392 조선<br /><b>?</b> 콜럼버스</span>
					{:else if g.key === 'cube'}
						<CubeDie view={[2, 3, 4]} size={52} />
					{:else}
						<span class="inf">∞</span>
					{/if}
				</div>
				<div class="txt">
					<b>{g.name}{#if g.fresh}<i>새 놀이</i>{/if}</b>
					<span class="cnt">{g.cnt ?? `${g.count.toLocaleString()}${g.unit ?? '문제'}`}</span>
					<span class="line">{g.line}</span>
				</div>
			</a>
			{#if full && g.sub.length}
				<!-- 갈래가 넷이면 2×2 — 한 줄에 넷이면 칸이 85px로 좁아져 「오늘의 성냥개비」가 두 줄로 접혔다(10/20 사용자 휴대폰) -->
				<div class="subs" class:two={g.sub.length >= 4}>
					{#each g.sub as s (s.label)}
						<a href={s.href}>{s.label}</a>
					{/each}
				</div>
			{/if}
		</div>
	{/each}
</div>

<style>
	.games {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 10px;
	}
	.games.full {
		grid-template-columns: 1fr;
	}
	/* 메인 2열에서 일곱째 「무한 연습」이 혼자 남아 오른쪽이 비었다(11/11 점검) — 홀수 끝 칸은 한 줄을 다 쓴다 */
	.games:not(.full) .game:last-child:nth-child(odd) {
		grid-column: span 2;
	}
	.game {
		background: var(--panel);
		border: 0;
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-2);
		transition:
			transform var(--dur-press) var(--ease-out),
			box-shadow var(--dur-s) var(--ease-out);
		overflow: hidden;
		display: flex;
		flex-direction: column;
	}
	.game:has(.main:active) {
		transform: scale(0.97);
		box-shadow: var(--shadow-1);
	}
	.main {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 10px;
		text-decoration: none;
		color: inherit;
		flex: 1;
		-webkit-tap-highlight-color: transparent;
	}
	.full .main {
		flex-direction: row;
		align-items: center;
		padding: 12px;
	}
	.vis {
		height: 72px;
		border-radius: var(--radius-sm);
		background: var(--panel-2);
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 5px;
		overflow: hidden;
	}
	.full .vis {
		width: 112px;
		flex: none;
	}
	.vis.match {
		background: var(--board-bg);
		padding: 0 4px;
	}
	.vis.match :global(.mboard) {
		padding: 6px 4px;
		background: transparent;
	}
	.tile {
		width: 26px;
		height: 30px;
		border-radius: 8px;
		background: var(--panel);
		border: 1.5px solid var(--border-strong);
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: 900;
		font-size: 15px;
	}
	.vis.cw {
		display: grid;
		grid-template-columns: repeat(3, 18px);
		gap: 2px;
	}
	.cwc {
		height: 18px;
		border-radius: 4px;
		border: 1.5px solid var(--border-strong);
		background: var(--panel);
		display: grid;
		place-items: center;
		font-size: 10px;
		font-weight: 900;
	}
	.cwc.blk {
		background: var(--text);
		border-color: var(--text);
	}
	.vis.sdk {
		display: grid;
		grid-template-columns: repeat(4, 14px);
		gap: 2px;
	}
	.vis.sdk .cwc {
		height: 14px;
		font-size: 9px;
	}
	.vis.scr,
	.vis.vocab {
		gap: 3px;
		white-space: nowrap;
	}
	.vis.scr .tile,
	.vis.vocab .tile {
		width: 20px;
		font-size: 13px;
	}
	.eqv {
		font-size: 13px;
		font-weight: 800;
		line-height: 1.5;
		text-align: center;
	}
	.vis.kkeut {
		gap: 3px;
		white-space: nowrap;
	}
	.vis.kkeut .tile {
		width: 20px;
		font-size: 13px;
	}
	.tile.on {
		border-color: var(--accent);
		color: var(--accent-text);
		background: var(--accent-soft);
	}
	.arr {
		font-size: 12px;
		font-weight: 800;
		color: var(--muted);
	}
	.vis.trivia {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 4px 6px;
		align-content: center;
		padding: 0 14px;
	}
	.qb {
		width: 15px;
		height: 15px;
		border-radius: 50%;
		border: 1px solid var(--border-strong);
		background: var(--panel);
		font-size: 9px;
		font-weight: 800;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--muted);
	}
	.qb.on {
		background: var(--accent);
		border-color: var(--accent);
		color: #fff;
	}
	.ql {
		height: 6px;
		border-radius: 3px;
		background: var(--border);
	}
	.ql.on {
		background: #b8dcc6;
	}
	.vis.discover {
		flex-direction: column;
		gap: 1px;
		font-size: 12px;
		font-weight: 700;
		color: var(--muted);
	}
	.rr b {
		color: var(--accent-2);
	}
	.vis.stack :global(svg) {
		height: 64px;
		width: auto;
	}
	.vis.stack :global(text) {
		display: none;
	}
	.inf {
		font-size: 34px;
		font-weight: 900;
		color: var(--accent-text);
	}
	.txt {
		display: flex;
		flex-direction: column;
		gap: 1px;
		min-width: 0;
	}
	.txt b {
		word-break: keep-all;
		font-size: 16px;
		font-weight: 900;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 2px 6px;
	}
	.txt i {
		flex: none;
		white-space: nowrap;
		font-style: normal;
		font-size: 10.5px;
		font-weight: 800;
		color: #fff;
		background: var(--accent-2);
		border-radius: 5px;
		padding: 1px 5px;
	}
	.cnt {
		font-size: 12.5px;
		font-weight: 800;
		color: var(--accent-text);
	}
	.line {
		font-size: 12.5px;
		color: var(--muted);
		line-height: 1.5;
		word-break: keep-all;
	}
	.subs {
		display: flex;
		border-top: 1px solid var(--border);
	}
	.subs a {
		flex: 1;
		text-align: center;
		padding: 10px 4px;
		font-size: 13px;
		font-weight: 700;
		color: var(--text);
		text-decoration: none;
	}
	.subs a + a {
		border-left: 1px solid var(--border);
	}
	.subs a {
		white-space: nowrap;
	}
	.subs.two {
		display: grid;
		grid-template-columns: 1fr 1fr;
	}
	.subs.two a + a {
		border-left: none;
	}
	.subs.two a:nth-child(even) {
		border-left: 1px solid var(--border);
	}
	.subs.two a:nth-child(n + 3) {
		border-top: 1px solid var(--border);
	}
</style>
