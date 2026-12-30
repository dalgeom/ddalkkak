<script lang="ts">
	import CubeNetFigure from '$lib/components/CubeNetFigure.svelte';
	import CubeDie from '$lib/components/CubeDie.svelte';
	import { FACES, whyWrong, type CubeNetProblem } from '$lib/cubenet';

	/**
	 * 전개도 한 문제(2026-10-20, 단계 도전용) — 판정은 무한 연습과 같다: 두 번 틀리면 정답을 보여 준다.
	 * 해설은 마주 보는 면 짝(마주 본 두 면은 한 화면에 같이 보이지 않는다). 다 끝나면 onsettle(맞았나).
	 */
	// bare: 질문 줄과 기본 해설을 숨긴다 — 질문과 풀이를 따로 적는 /cubenet 문제 모음(12/30)이 쓴다
	let { problem, onsettle, bare = false }: { problem: CubeNetProblem; onsettle: (ok: boolean) => void; bare?: boolean } = $props();

	let picked = $state<number | null>(null);
	let wrong = $state(0);
	let judged = $state(false);
	let msg = $state('');

	function choose(i: number) {
		if (judged) return;
		picked = i;
		if (i === problem.answer) {
			judged = true;
			msg = '딸깍! 맞혔어요';
			onsettle(true);
		} else if (++wrong >= 2) {
			judged = true;
			msg = '정답을 확인했어요';
			onsettle(false);
		} else msg = '아쉬워요 — 한 번 더 골라볼까요?';
	}
</script>

{#if !bare}<div class="qtext">이 전개도를 접어 주사위를 만들면, 어떤 모양이 될까요?</div>{/if}
<div class="netbox rise-soft">
	<CubeNetFigure rows={problem.net.rows} cells={problem.net.cells} faceOf={problem.net.faceOf} />
</div>
<div class="opts">
	{#each problem.options as opt, i (i)}
		<button class="opt tap" class:ok={judged && i === problem.answer} class:bad={picked === i && i !== problem.answer} class:pop-ok={judged && i === problem.answer && picked === i} class:shake={picked === i && i !== problem.answer} disabled={judged} onclick={() => choose(i)}>
			<span class="b">{['A', 'B', 'C', 'D'][i]}</span>
			<CubeDie view={opt} size={84} />
			{#if judged && i === problem.answer && picked === i}<span class="burst" aria-hidden="true">{#each Array(8) as _, j (j)}<i style="--i:{j}"></i>{/each}</span>{/if}
		</button>
	{/each}
</div>
{#if msg}{#key wrong}<p class="msg" class:okm={judged && picked === problem.answer} class:pop-ok={judged && picked === problem.answer}>{msg}</p>{/key}{/if}
{#if judged && !bare}
	<p class="explain rise" style="--i:1">
		<b>해설</b> 마주 보는 면은
		{#each problem.opposites as [a, b], k (k)}{FACES[a].name} ↔ {FACES[b].name}{k < problem.opposites.length - 1 ? ', ' : ''}{/each}
		세 쌍이에요. 마주 본 두 면은 한 화면에 같이 보이지 않아요.
		{#each problem.options as opt, i (i)}{#if i !== problem.answer}{@const w = whyWrong(problem, opt)}<span class="why"
					><b>{['A', 'B', 'C', 'D'][i]}</b> — {#if w.kind === 'opp'}마주 보는 {FACES[w.a].name} ↔ {FACES[w.b].name} 두 면이 같이 보여요 — 주사위에선 안 돼요{:else}만들 수 있는 모양을 거울에 비춘 것이라 세 면이 도는 방향이 반대예요{/if}</span
				>{/if}{/each}
	</p>
{/if}

<style>
	.qtext {
		margin-top: 14px;
		font-size: 17px;
		font-weight: 700;
		line-height: 1.5;
		word-break: keep-all;
	}
	.netbox {
		margin: 14px 0;
		display: flex;
		justify-content: center;
		padding: 16px 12px;
		background: var(--panel-2);
		border-radius: var(--radius-lg);
	}
	.opts {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 10px;
	}
	.opt {
		position: relative;
		display: flex;
		justify-content: center;
		padding: 12px 6px;
		border-radius: var(--radius-md);
		border: 2px solid transparent;
		background: var(--panel);
		box-shadow: var(--shadow-1);
		cursor: pointer;
		transition:
			transform 160ms var(--ease-out),
			background var(--dur-move) ease,
			border-color var(--dur-move) ease,
			box-shadow var(--dur-move) ease;
	}
	.opt:focus-visible {
		outline: none;
		border-color: var(--accent);
	}
	.opt:disabled {
		cursor: default;
	}
	.opt.ok {
		border-color: var(--accent);
		background: var(--correct-bg);
		box-shadow: 0 0 0 4px rgba(47, 143, 91, 0.14);
	}
	.opt.bad {
		border-color: var(--danger);
		background: var(--danger-bg);
		box-shadow: none;
	}
	.b {
		position: absolute;
		top: 7px;
		left: 9px;
		min-width: 22px;
		min-height: 22px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border-radius: var(--radius-pill);
		background: var(--panel-2);
		font-size: 12px;
		font-weight: 800;
		color: var(--muted);
	}
	.opt.ok .b {
		background: var(--btn-face);
		color: #fff;
	}
	.msg {
		margin-top: 14px;
		font-size: 16px;
		font-weight: 900;
		color: var(--danger);
	}
	.msg.okm {
		color: var(--accent-text);
	}
	.explain {
		margin-top: 10px;
		padding: 16px 16px 18px;
		background: var(--panel);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-1);
		font-size: 15.5px;
		line-height: 1.7;
		color: var(--text);
		word-break: keep-all;
	}
	.explain b {
		color: var(--ink-strong);
		margin-right: 6px;
	}
	.why {
		display: block;
		margin-top: 4px;
	}
</style>
