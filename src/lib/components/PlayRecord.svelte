<script lang="ts">
	/**
	 * 「딸깍 사람들의 풀이 기록」 — 오늘의 10문제에서 쌓인 그 분야의 풀이 횟수 · 맞힌 수.
	 * 숫자는 scripts/stat-snapshot.mjs가 만든 statSnapshot.ts에서 온다(빌드 때 고정).
	 * 순위를 매기지 않는다 — 같은 묶음 평균을 나란히 적고, 차이가 표준오차 두 배 이상일 때만 「높은 · 낮은 편」.
	 * 풀이 30번 미만이면 아무것도 그리지 않는다.
	 */
	import { STAT_SNAPSHOT, STAT_SINCE, STAT_AS_OF } from '$lib/data/statSnapshot';
	import { MIN_SAMPLE, sumGroups, compareToGroup } from '$lib/stats';

	type Props = {
		/** 'd:<발견형 분야>' · 't:<상식 분야>' · 'match' · 'cube' */
		group: string;
		/** 성냥 메뉴처럼 구역이 카드인 화면 */
		card?: boolean;
	};
	let { group, card = false }: Props = $props();

	const g = STAT_SNAPSHOT.groups[group];
	const md = (s: string) => `${Number(s.slice(5, 7))}월 ${Number(s.slice(8, 10))}일`;
	const pct = (n: number, ok: number) => Math.round((ok / n) * 100);
	const num = (n: number) => n.toLocaleString('ko-KR');

	const family = group.startsWith('d:') ? 'd:' : group.startsWith('t:') ? 't:' : null;
	const avg = family ? sumGroups(STAT_SNAPSHOT.groups, family) : null;
	const familyName = family === 'd:' ? '발견형' : '상식 퀴즈';
	const cmp = g && avg ? compareToGroup(g, avg) : null;
	const playName = group === 'match' ? '성냥개비' : group === 'cube' ? '전개도' : '';
</script>

{#if g && g.n >= MIN_SAMPLE}
	<section class="sec playrec" class:card>
		<h2 class="prh">딸깍 사람들의 풀이 기록</h2>
		{#if family && avg}
			<p class="prp">
				{md(STAT_SINCE)}부터 {md(STAT_AS_OF)}까지 오늘의 10문제에서 이 분야 문제가 <b>{num(g.n)}번</b> 풀렸고
				그중 <b>{num(g.ok)}번</b> 맞혔어요(<b>{pct(g.n, g.ok)}%</b>). 같은 기간 {familyName} 문제 전체는
				{num(avg.n)}번 중 {num(avg.ok)}번({pct(avg.n, avg.ok)}%)이었어요.{#if cmp}{' '}이 분야는 다른 분야들보다 맞힌 비율이 {cmp === 'low' ? '낮은' : '높은'} 편이에요.{/if}
			</p>
		{:else}
			<p class="prp">
				{md(STAT_SINCE)}부터 {md(STAT_AS_OF)}까지 딸깍에서 푼 사람들이 오늘의 10문제 안 {playName} 칸을
				<b>{num(g.n)}번</b> 풀었고 그중 <b>{num(g.ok)}번</b> 맞혔어요(<b>{pct(g.n, g.ok)}%</b>). 이 쪽의 연습 판이
				아니라 오늘의 10문제 안 칸에서 쌓인 숫자예요.
			</p>
		{/if}
		<p class="prn">
			다시 골라서 맞힌 것과 힌트를 본 뒤 맞힌 것도 맞힌 것으로 셌어요. 사람 수가 아니라 풀이 횟수예요.
		</p>
	</section>
{/if}

<style>
	.card {
		margin-top: 0;
		background: var(--panel);
		border: 0;
		box-shadow: var(--shadow-1);
		border-radius: var(--radius-lg);
		padding: 18px 16px;
	}
	.prh {
		font-size: 17px;
		font-weight: 800;
		margin: 0 0 6px 2px;
		word-break: keep-all;
	}
	.prp {
		margin: 0 0 8px 2px;
		font-size: 14px;
		line-height: 1.8;
		color: var(--text);
		word-break: keep-all;
	}
	.prp b {
		font-variant-numeric: tabular-nums;
	}
	.prn {
		margin: 0 0 0 2px;
		font-size: 12.5px;
		line-height: 1.7;
		color: var(--muted);
		word-break: keep-all;
	}
</style>
