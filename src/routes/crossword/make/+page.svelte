<script lang="ts">
	import { tick } from 'svelte';
	import { track } from '$lib/analytics';
	import OtherGames from '$lib/components/OtherGames.svelte';
	import PrintSheet from '$lib/components/PrintSheet.svelte';
	import { MAX_WORDS, checkLayout, hideAnswer, makeLayout, parseInput, type Layout } from '$lib/crosswordMake';

	/*
	 * 낱말퍼즐 만들기(2026-12-11) — 낱말을 넣으면 가로세로 낱말퍼즐 판을 짜고, 열쇠가 빈 낱말은 사전 뜻풀이를 초안으로 채운다.
	 * 왜: 오늘의 낱말퍼즐(/crossword)은 푸는 쪽이다. 수업 · 모임에서 단원 낱말로 퍼즐을 내는 사람에게는 만드는 쪽이 필요하다.
	 * 판 짜기는 브라우저 안에서만 돈다(crosswordMake.ts). 뜻풀이는 끝말잇기 · 낱말퍼즐이 쓰는 사전 조각에서
	 * 필요한 초성 조각만 받는다. 사전엔 낱말마다 뜻이 하나뿐이고 속된 뜻도 있어서 「사전 초안」으로 표시하고 고쳐 쓰게 한다.
	 * 계측: cmake_run · cmake_bad · cmake_again · cmake_print
	 */

	const EXAMPLE = [
		'사과나무: 봄에 흰 꽃이 피고 가을에 빨간 열매가 열리는 나무',
		'나비: 봄 꽃밭을 날아다니는 날개 고운 곤충',
		'무지개: 비 갠 하늘에 뜨는 일곱 빛깔 띠',
		'비행기',
		'개나리: 이른 봄에 노란 꽃이 피는 나무',
		'과자',
		'기차',
		'자동차'
	].join('\n');

	let text = $state('');
	let err = $state('');
	let layout = $state<Layout | null>(null);
	let seed = $state(1);
	let clues = $state<Record<string, string>>({});
	/** 사전에서 가져와 아직 손대지 않은 열쇠 */
	let draft = $state<Record<string, boolean>>({});
	let showAns = $state(false);
	let busy = $state(false);
	let resEl = $state<HTMLElement>();

	const cho = (w: string) => Math.floor((w.charCodeAt(0) - 0xac00) / 588);

	async function loadDefs(words: string[]) {
		const need = [...new Set(words.map(cho))];
		const parts: Record<string, string>[] = await Promise.all(
			need.map((n) =>
				fetch(`/kkeut/defs/${n}.json`)
					.then((r) => r.json())
					.catch(() => ({}))
			)
		);
		const out: Record<string, string> = {};
		for (const w of words) for (const p of parts) if (p[w]) out[w] = p[w];
		return out;
	}

	async function run() {
		const { items, bad, over } = parseInput(text);
		if (bad.length) {
			err = `한글 2~8글자 낱말만 넣을 수 있어요: ${bad.slice(0, 3).join(', ')}${bad.length > 3 ? ' …' : ''}`;
			track('cmake_bad', { n: bad.length });
			return;
		}
		if (items.length < 2) {
			err = '낱말을 두 개 이상, 한 줄에 하나씩 넣어 주세요.';
			track('cmake_bad', { n: 0 });
			return;
		}
		err = over ? `낱말은 ${MAX_WORDS}개까지예요. 뒤의 ${over}개는 뺐어요.` : '';
		busy = true;
		const need = items.filter((x) => !x.clue).map((x) => x.word);
		const defs = need.length ? await loadDefs(need) : {};
		const c: Record<string, string> = {};
		const d: Record<string, boolean> = {};
		for (const x of items) {
			if (x.clue) c[x.word] = x.clue;
			else if (defs[x.word]) {
				c[x.word] = hideAnswer(defs[x.word], x.word);
				d[x.word] = true;
			} else c[x.word] = '';
		}
		clues = c;
		draft = d;
		seed = 1;
		layout = makeLayout(
			items.map((x) => x.word),
			seed
		);
		showAns = false;
		busy = false;
		track('cmake_run', {
			n: items.length,
			crosses: layout.crosses,
			drafts: Object.keys(d).length,
			empty: items.filter((x) => !c[x.word]).length
		});
		await tick();
		resEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}

	function again() {
		if (!layout) return;
		seed++;
		layout = makeLayout(
			layout.words.map((w) => w.word),
			seed
		);
		track('cmake_again', { seed, crosses: layout.crosses });
	}

	function print() {
		track('cmake_print', { n: layout?.words.length ?? 0 });
		window.print();
	}

	let across = $derived(layout ? layout.words.filter((w) => w.dir === 'across') : []);
	let down = $derived(layout ? layout.words.filter((w) => w.dir === 'down') : []);
	let broken = $derived(layout ? checkLayout(layout).length > 0 : false);
	let emptyN = $derived(layout ? layout.words.filter((w) => !clues[w.word]?.trim()).length : 0);

	const ld = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: '낱말퍼즐 만들기',
		url: 'https://ddalkkak.app/crossword/make',
		applicationCategory: 'EducationalApplication',
		operatingSystem: 'Any',
		inLanguage: 'ko',
		isAccessibleForFree: true,
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
		description:
			'낱말을 넣으면 가로세로 낱말퍼즐 판을 짜 주고, 열쇠가 빈 낱말은 한국어기초사전 뜻풀이를 초안으로 채워 주는 무료 도구. A4 학습지(문제 쪽 · 답 쪽) 인쇄를 지원한다.',
		publisher: { '@type': 'Organization', name: '딸깍', url: 'https://ddalkkak.app' }
	});
</script>

<svelte:head>
	<title>낱말퍼즐 만들기 — 낱말을 넣으면 가로세로 퍼즐이 나와요 | 딸깍 퍼즐</title>
	<meta
		name="description"
		content="낱말을 한 줄에 하나씩 넣으면 가로세로 낱말퍼즐 판을 짜 드려요. 열쇠를 안 적은 낱말은 사전 뜻풀이로 초안을 채워 주고, 문제 쪽 · 답 쪽을 A4 학습지로 인쇄할 수 있어요. 수업 · 모임용 무료 도구."
	/>
	<link rel="canonical" href="https://ddalkkak.app/crossword/make" />
	<meta property="og:title" content="낱말퍼즐 만들기 | 딸깍 퍼즐" />
	<meta property="og:description" content="낱말을 넣으면 가로세로 낱말퍼즐을 짜고, A4 학습지로 인쇄해요." />
	<meta property="og:url" content="https://ddalkkak.app/crossword/make" />
	{@html `<script type="application/ld+json">${ld}</` + `script>`}
</svelte:head>

<article>
	<header class="cover">
		<nav class="crumb" aria-label="위치">
			<a href="/crossword">낱말퍼즐</a><span aria-hidden="true">›</span><span>퍼즐 만들기</span>
		</nav>
		<h1>낱말퍼즐<br /><b>만들기</b></h1>
		<p class="lead">
			낱말을 한 줄에 하나씩 넣으면 가로세로 퍼즐 판을 짜 드려요. 열쇠를 안 적은 낱말은 사전 뜻풀이로 초안을 채워 드리니,
			고쳐 쓰고 A4 학습지로 인쇄하세요.
		</p>
	</header>

	<section class="box" aria-label="퍼즐 만들기">
		<label class="lbl" for="words">낱말 (한 줄에 하나 · 열쇠는 「낱말: 열쇠」)</label>
		<textarea
			id="words"
			class="ta"
			class:bad={!!err && !layout}
			bind:value={text}
			oninput={() => (err = '')}
			rows="8"
			autocomplete="off"
			spellcheck="false"
			placeholder={'사과나무: 봄에 흰 꽃이 피는 나무\n나비\n무지개'}
		></textarea>
		<p class="hint">한글 2~8글자 낱말을 {MAX_WORDS}개까지 넣을 수 있어요. 열쇠를 비워 두면 사전 뜻풀이를 초안으로 넣어 드려요.</p>
		{#if err}<p class="err" role="alert">{err}</p>{/if}
		<button type="button" class="go" disabled={!text.trim() || busy} onclick={run}>{busy ? '짜는 중…' : '퍼즐 만들기'}</button>
		<div class="exs">
			<span>예시</span>
			<button
				type="button"
				class="exq"
				onclick={() => {
					text = EXAMPLE;
					err = '';
					run();
				}}>봄 낱말 8개</button
			>
		</div>
	</section>

	{#if layout}
		<section class="sec res" bind:this={resEl} aria-live="polite">
			<h2 class="sh">낱말 {layout.words.length}개 · 엇갈린 칸 {layout.crosses}개</h2>
			<p class="sub">
				{layout.rows}줄 {layout.cols}칸 판이에요. 엇갈린 칸이 적으면 「다시 짜기」로 다른 배치를 볼 수 있어요. 같은 글자가 없는
				낱말은 한 칸 띄워 따로 놓아요.
			</p>
			{#if broken}<p class="err" role="alert">판을 짜다 문제가 생겼어요. 다시 짜기를 눌러 주세요.</p>{/if}

			<div class="board" style="--cols:{layout.cols}" role="img" aria-label="낱말퍼즐 판 {layout.rows}줄 {layout.cols}칸">
				{#each layout.cells as c, i (i)}
					{#if c}
						<span class="cell"
							>{#if layout.numbers[i]}<i>{layout.numbers[i]}</i>{/if}{#if showAns}<b>{c}</b>{/if}</span
						>
					{:else}
						<span class="void"></span>
					{/if}
				{/each}
			</div>

			<div class="row2">
				<button type="button" class="sm" class:on={showAns} onclick={() => (showAns = !showAns)}
					>{showAns ? '답 가리기' : '답 보기'}</button
				>
				<button type="button" class="sm" onclick={again}>다시 짜기</button>
			</div>

			{#each [{ name: '가로 열쇠', list: across }, { name: '세로 열쇠', list: down }] as g (g.name)}
				{#if g.list.length}
					<h3 class="ch">{g.name}</h3>
					<ul class="clues">
						{#each g.list as w (w.dir + w.num)}
							<li>
								<label class="cn" for="c-{w.dir}-{w.num}">{w.num}. <span>{w.word} · {w.word.length}글자</span></label>
								<input
									id="c-{w.dir}-{w.num}"
									class="ci"
									class:empty={!clues[w.word]?.trim()}
									bind:value={clues[w.word]}
									oninput={() => (draft[w.word] = false)}
									placeholder="열쇠를 적어 주세요"
								/>
								{#if draft[w.word]}<span class="dr">사전 초안 · 확인하고 고쳐 쓰세요</span>{/if}
							</li>
						{/each}
					</ul>
				{/if}
			{/each}
			{#if emptyN}<p class="sub">열쇠가 빈 낱말이 {emptyN}개 있어요. 사전에 없는 낱말이에요 — 직접 적어 주세요.</p>{/if}
		</section>

		<div class="dock">
			<span class="dn">낱말 {layout.words.length}개 퍼즐</span>
			<button type="button" class="db" onclick={print}>인쇄</button>
		</div>
	{/if}

	<section class="sec">
		<h2 class="sh">이렇게 짜요</h2>
		<p class="mp">
			긴 낱말부터 판에 놓아요. 다음 낱말은 이미 놓인 낱말과 같은 글자가 있는 자리를 찾아 수직으로 엇갈리게 놓고, 다른 낱말과
			옆으로 붙어 엉뚱한 낱말이 생기지 않게 해요. 엇갈릴 수 있는 자리가 여럿이면 엇갈리는 칸이 많고 판이 덜 넓어지는 자리를
			골라요. 순서를 조금씩 바꿔 여러 번 짠 뒤 엇갈린 칸이 가장 많고 판이 가장 작은 것을 보여 드려요.
		</p>
		<p class="mp">
			한글 낱말은 영어보다 같은 글자를 나눠 쓰는 일이 드물어요. 과일 이름 열다섯 개를 넣어도 서로 같은 음절이 있는 짝이 몇
			안 돼요. 그래서 엇갈릴 곳이 없는 낱말은 버리지 않고 한 칸 띄워 따로 놓아요. 넣은 낱말은 모두 판에 들어가요. 서로 많이
			엇갈리는 퍼즐을 원하면 「사과나무 · 나비 · 비행기」처럼 끝 글자와 첫 글자가 이어지는 낱말을 섞어 넣어 보세요.
		</p>
		<p class="mp">
			열쇠를 적지 않은 낱말은 <a href="https://krdict.korean.go.kr" rel="noopener">한국어기초사전</a>의 뜻풀이를 가져와 초안으로
			넣어요. 뜻풀이 속에 답 낱말이 그대로 있으면 ○로 가려요. 사전의 한 가지 뜻만 실려 있어 의도한 뜻과 다를 수 있으니
			확인하고 고쳐 쓰세요. 사전에 없는 낱말은 열쇠 칸이 비어 있으니 직접 적어 주세요.
		</p>

		<h2 class="sh">수업 · 모임에서 쓰는 법</h2>
		<ol class="steps">
			<li>단원에서 배운 낱말, 모임 주제에 맞는 낱말을 열 개 안팎으로 골라 넣어요.</li>
			<li>열쇠를 읽어 보고 너무 쉽거나 답이 둘인 것은 고쳐 써요. 「사전 초안」 표시가 붙은 열쇠는 특히 한 번 더 읽어요.</li>
			<li><b>인쇄</b>를 누르면 A4에 문제 쪽(빈 판과 열쇠)과 답 쪽이 따로 나와요. 답 쪽은 진행자가 들고 있으면 돼요.</li>
		</ol>
		<p class="mp">
			좋은 열쇠는 답을 바로 말하지 않으면서도 하나로 좁혀 줘요. 「과일」보다 「껍질을 벗겨 먹는 노란 과일」이 낫고, 글자 수를
			알려 주는 것만으로도 막힌 사람이 다시 생각해 볼 수 있어요. 매일 새 퍼즐을 풀어 보려면 <a href="/crossword"
				>오늘의 낱말퍼즐</a
			>로 가세요.
		</p>
		<p class="src">
			뜻풀이: <a href="https://krdict.korean.go.kr" rel="noopener">한국어기초사전(국립국어원)</a>,
			<a href="https://creativecommons.org/licenses/by-sa/2.0/kr/" rel="noopener">CC BY-SA 2.0 KR</a> ·
			<a href="/kkeut/LICENSE.txt">목록 파일 안내</a>
		</p>
	</section>

	<OtherGames />
</article>

{#if layout}
	<PrintSheet>
		<h1 class="p-h">낱말퍼즐</h1>
		<p class="p-n">이름 ________________ · 열쇠를 읽고 빈칸에 낱말을 채우세요.</p>
		<div class="p-board" style="--cols:{layout.cols}">
			{#each layout.cells as c, i (i)}
				{#if c}<span class="p-c">{#if layout.numbers[i]}<i>{layout.numbers[i]}</i>{/if}</span>{:else}<span></span>{/if}
			{/each}
		</div>
		<div class="p-cl">
			{#each [{ name: '가로', list: across }, { name: '세로', list: down }] as g (g.name)}
				{#if g.list.length}
					<div>
						<h2 class="p-g">{g.name}</h2>
						<ol class="p-ol">
							{#each g.list as w (w.dir + w.num)}
								<li>{w.num}. {clues[w.word]?.trim() || '(열쇠 없음)'} ({w.word.length}글자)</li>
							{/each}
						</ol>
					</div>
				{/if}
			{/each}
		</div>
		<p class="p-f">
			ddalkkak.app/crossword/make 에서 만들었어요 · 뜻풀이: 한국어기초사전(국립국어원), CC BY-SA 2.0 KR
		</p>
		<div class="p-break"></div>
		<h1 class="p-h">답</h1>
		<div class="p-board" style="--cols:{layout.cols}">
			{#each layout.cells as c, i (i)}
				{#if c}<span class="p-c">{#if layout.numbers[i]}<i>{layout.numbers[i]}</i>{/if}<b>{c}</b></span>{:else}<span
					></span>{/if}
			{/each}
		</div>
		<p class="p-f">
			가로 {across.map((w) => `${w.num}. ${w.word}`).join(' · ')} / 세로 {down.map((w) => `${w.num}. ${w.word}`).join(' · ')}
		</p>
	</PrintSheet>
{/if}

<style>
	.box {
		margin-top: 18px;
		background: var(--panel);
		border: 1px solid var(--border-strong);
		border-radius: 16px;
		padding: 16px;
		display: flex;
		flex-direction: column;
	}
	.lbl {
		font-size: 13px;
		font-weight: 800;
		color: var(--muted);
		margin: 0 2px 8px;
		word-break: keep-all;
	}
	.ta {
		font: inherit;
		font-size: 16px;
		line-height: 1.6;
		color: var(--text);
		background: var(--bg);
		border: 1.5px solid var(--border-strong);
		border-radius: 12px;
		padding: 12px 14px;
		min-width: 0;
		min-height: 180px;
		resize: vertical;
	}
	.ta:focus {
		outline: none;
		border-color: var(--accent);
	}
	.ta.bad {
		border-color: #d9534f;
	}
	.ta::placeholder {
		color: var(--muted-2);
	}
	.hint {
		margin: 8px 2px 14px;
		font-size: 12.5px;
		color: var(--muted);
		line-height: 1.6;
		word-break: keep-all;
	}
	.err {
		margin: 0 2px 14px;
		font-size: 13.5px;
		line-height: 1.6;
		color: #c0392b;
		word-break: keep-all;
	}
	.go {
		font: inherit;
		min-height: 54px;
		border: 0;
		border-radius: 14px;
		background: var(--accent);
		color: #fff;
		font-size: 16px;
		font-weight: 800;
		cursor: pointer;
		box-shadow: 0 5px 0 var(--accent-press);
	}
	.go:active:not(:disabled) {
		transform: translateY(2px);
		box-shadow: 0 3px 0 var(--accent-press);
	}
	.go:disabled {
		opacity: 0.45;
		cursor: default;
	}
	.exs {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px;
		margin-top: 14px;
		font-size: 13px;
		color: var(--muted);
		font-weight: 700;
	}
	.exq {
		font: inherit;
		font-size: 13.5px;
		font-weight: 800;
		min-height: 36px;
		padding: 0 12px;
		border-radius: 999px;
		border: 1px solid var(--border-strong);
		background: var(--panel-2);
		color: var(--text);
		cursor: pointer;
		white-space: nowrap;
	}
	.sec {
		margin-top: 26px;
	}
	.res {
		scroll-margin-top: 70px;
	}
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
		line-height: 1.65;
		word-break: keep-all;
	}
	/* 판 — 칸 수에 맞춰 줄이되 한 칸 40px을 넘지 않는다 */
	.board {
		display: grid;
		grid-template-columns: repeat(var(--cols), minmax(0, 40px));
		justify-content: center;
		gap: 2px;
		margin: 6px 0 12px;
		overflow-x: auto;
	}
	.cell {
		position: relative;
		aspect-ratio: 1;
		background: var(--panel);
		border: 1.5px solid var(--border-strong);
		border-radius: 4px;
		display: flex;
		align-items: center;
		justify-content: center;
		min-width: 0;
	}
	.cell i {
		position: absolute;
		top: 1px;
		left: 2px;
		font-style: normal;
		font-size: 9px;
		font-weight: 800;
		color: var(--muted);
		line-height: 1;
	}
	.cell b {
		font-size: clamp(11px, 4vw, 18px);
		font-weight: 800;
		color: var(--accent-text);
	}
	.void {
		aspect-ratio: 1;
	}
	.row2 {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 6px;
	}
	.sm {
		font: inherit;
		min-height: 44px;
		border-radius: 10px;
		border: 1px solid var(--border);
		background: var(--panel-2);
		color: var(--text);
		font-size: 14px;
		font-weight: 800;
		cursor: pointer;
	}
	.sm.on {
		background: var(--accent);
		border-color: var(--accent);
		color: #fff;
	}
	.ch {
		font-size: 15px;
		font-weight: 800;
		margin: 20px 2px 8px;
	}
	.clues {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.cn {
		display: block;
		font-size: 13.5px;
		font-weight: 800;
		margin: 0 2px 4px;
	}
	.cn span {
		color: var(--muted);
		font-weight: 700;
	}
	.ci {
		font: inherit;
		width: 100%;
		box-sizing: border-box;
		font-size: 15px;
		color: var(--text);
		background: var(--bg);
		border: 1px solid var(--border-strong);
		border-radius: 10px;
		padding: 10px 12px;
		min-height: 44px;
	}
	.ci:focus {
		outline: none;
		border-color: var(--accent);
	}
	.ci.empty {
		border-color: #d9534f;
	}
	.dr {
		display: inline-block;
		margin: 4px 2px 0;
		font-size: 12px;
		font-weight: 800;
		color: #b26a00;
		word-break: keep-all;
	}
	.dock {
		position: sticky;
		bottom: calc(72px + env(safe-area-inset-bottom));
		z-index: 30;
		display: flex;
		align-items: center;
		gap: 6px;
		margin-top: 14px;
		padding: 8px 8px 8px 14px;
		background: var(--panel);
		border: 1px solid var(--border-strong);
		border-radius: 14px;
		box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
	}
	.dn {
		flex: 1;
		min-width: 0;
		font-size: 13.5px;
		font-weight: 800;
		word-break: keep-all;
	}
	.db {
		font: inherit;
		min-height: 44px;
		padding: 0 16px;
		border-radius: 10px;
		border: 0;
		background: var(--accent);
		color: #fff;
		font-size: 14px;
		font-weight: 800;
		cursor: pointer;
		white-space: nowrap;
	}
	.mp {
		margin: 0 2px 12px;
		font-size: 14px;
		line-height: 1.8;
		word-break: keep-all;
	}
	.mp a {
		color: var(--accent-text);
		font-weight: 700;
	}
	.steps {
		margin: 0 0 12px;
		padding-left: 22px;
		font-size: 14px;
		line-height: 1.8;
		word-break: keep-all;
	}
	.src {
		margin-top: 20px;
		font-size: 12px;
		color: var(--muted-2);
		line-height: 1.6;
		word-break: keep-all;
	}
	.src a {
		color: inherit;
	}

	/* 인쇄 쪽 — 화면에서는 PrintSheet가 숨긴다 */
	.p-h {
		font-size: 18pt;
		margin: 0 0 4pt;
	}
	.p-n,
	.p-f {
		margin: 0 0 10pt;
		font-size: 10pt;
		color: #444;
	}
	.p-board {
		display: grid;
		grid-template-columns: repeat(var(--cols), minmax(0, 11mm));
		gap: 0;
		margin: 0 0 12pt;
	}
	.p-board > span {
		aspect-ratio: 1;
	}
	.p-c {
		position: relative;
		border: 1px solid #000;
		margin: -0.5px;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.p-c i {
		position: absolute;
		top: 1pt;
		left: 1.5pt;
		font-style: normal;
		font-size: 7pt;
	}
	.p-c b {
		font-size: 14pt;
	}
	.p-cl {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0 14pt;
		break-inside: avoid;
	}
	.p-g {
		font-size: 12pt;
		margin: 0 0 4pt;
	}
	.p-ol {
		list-style: none;
		margin: 0 0 10pt;
		padding: 0;
		font-size: 10.5pt;
		line-height: 1.6;
	}
	.p-break {
		break-after: page;
	}
</style>
