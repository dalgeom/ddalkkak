// 놀이 화면 폭(2026-12-10) — 12/9 어휘력 테스트(/vocab-test) 문제 화면이 가운데로 줄었다가 정답 뒤 다시 커진 채 운영에 나갔다.
// main.page는 세로 flex라, 자식에 margin:0 auto가 있으면 stretch가 꺼져 내용 폭으로 줄어든다(고치는 법: width:100%).
// 규칙: main.page 직계 자식 중 max-width가 있는 요소는 폭 = min(max-width, page 내용 폭) ±1px.
// 대상: 놀이 탭(/games) 카드의 a.main 쪽 전부 첫 화면 + /vocab-test 표지 → 문제 → 정답 뒤 → 결과(단계 사이 폭 같음). 가로 넘침도 본다.
import { launch, sleep } from './cdp.mjs';

const b = await launch('width');
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };
// 의도적으로 좁은 요소 — 「쪽 선택자: 이유」로 적는다
const NARROW = {};

const measure = () => b.ev(`
	const page = document.querySelector('main.page');
	if (!page) return { bad: ['main.page 없음'], roots: [] };
	const cs = getComputedStyle(page);
	const inner = page.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
	const bad = [], roots = [];
	for (const el of page.children) {
		const s = getComputedStyle(el);
		if (s.maxWidth === 'none' || s.display === 'none' || s.position === 'absolute' || s.position === 'fixed') continue;
		const want = Math.min(parseFloat(s.maxWidth) || Infinity, inner);
		const w = el.getBoundingClientRect().width;
		const sel = el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/)[0] : '');
		roots.push(Math.round(w));
		if (Math.abs(w - want) > 1) bad.push(sel + ' ' + Math.round(w) + '/' + Math.round(want));
	}
	return { bad, roots, over: document.documentElement.scrollWidth - innerWidth };
`);
const check = async (label, path) => {
	const m = await measure();
	const bad = m.bad.filter((x) => !NARROW[path + ' ' + x.split(' ')[0]]);
	ok(`${label} 루트 폭`, bad.length === 0, bad.join(', ') || m.roots.join(','));
	ok(`${label} 가로 넘침 없음`, m.over <= 0, String(m.over));
	return m.roots;
};

for (const [w, h, mobile] of [[390, 844, true], [1280, 900, false]]) {
	await b.viewport(w, h, mobile);
	await b.go('/games', 1000);
	const paths = await b.ev(`return [...new Set([...document.querySelectorAll('.games .game a.main')].map((a) => new URL(a.href).pathname + new URL(a.href).search))];`);
	ok(`${w} 놀이 탭 카드 읽음`, paths.length >= 10, String(paths.length));
	for (const p of paths) {
		await b.go(p, 1200);
		await check(`${w} ${p}`, p);
	}

	// 어휘력 테스트 단계마다
	await b.go('/vocab-test', 1200);
	const r0 = await check(`${w} /vocab-test 표지`, '/vocab-test');
	await b.ev(`[...document.querySelectorAll('button')].find((x) => x.innerText.includes('테스트 시작'))?.click(); return 1;`);
	await sleep(500);
	const r1 = await check(`${w} /vocab-test 문제`, '/vocab-test');
	await b.ev(`document.querySelector('.choice')?.click(); return 1;`);
	await sleep(400);
	const r2 = await check(`${w} /vocab-test 정답 뒤`, '/vocab-test');
	let reached = false;
	for (let i = 0; i < 25 && !reached; i++) {
		await b.ev(`document.querySelector('.choice:not([disabled])')?.click(); return 1;`);
		await sleep(200);
		await b.ev(`document.querySelector('.card .btn.wide')?.click(); return 1;`);
		await sleep(250);
		reached = await b.ev(`return !document.querySelector('.choice');`);
	}
	ok(`${w} /vocab-test 결과 화면까지 감`, reached);
	await sleep(500);
	const r3 = await check(`${w} /vocab-test 결과`, '/vocab-test');
	ok(`${w} /vocab-test 단계 사이 폭 같음`, new Set([r0[0], r1[0], r2[0], r3[0]]).size === 1, [r0[0], r1[0], r2[0], r3[0]].join(' → '));
}

// 320px 단추 줄(12/28) — 「모르겠어요」 · 「힌트 (+10초)」가 두 줄로 꺾였다. 꺾임과 넘침을 함께 본다(한 줄로 고정하면 넘칠 수 있다)
await b.viewport(320, 740);
for (const p of ['/discover/stages/2-1', '/play?filter=puzzle', '/play?filter=trivia', '/play?filter=match', '/play?filter=cube', '/q/nm-4100-trap', '/q/nm-percent-updown', '/matchstick/duel']) {
	await b.go(p, 800);
	let m = null;
	for (let i = 0; i < 20 && !m; i++) {
		m = await b.ev(`const bs = [...document.querySelectorAll('.actions button, .controls button, button.btn-outline')].filter((e) => e.offsetParent); if (!bs.length) return null;
			const lines = (e) => { const g = document.createRange(); g.selectNodeContents(e); return new Set([...g.getClientRects()].filter((x) => x.width > 1).map((x) => Math.round(x.top))).size; };
			const box = document.querySelector('.actions, .controls');
			return { t: bs.map((e) => e.innerText.trim() + ' ' + Math.round(e.getBoundingClientRect().width)), wrap: bs.filter((e) => lines(e) > 1).map((e) => e.innerText.trim()), over: Math.max(document.documentElement.scrollWidth - innerWidth, box ? box.scrollWidth - box.clientWidth : 0, ...bs.map((e) => e.scrollWidth - e.clientWidth)) };`);
		if (!m) await sleep(300);
	}
	ok(`320 ${p} 단추 글자가 한 줄이고 넘치지 않음`, m && !m.wrap.length && m.over <= 0, JSON.stringify(m));
}

await b.close();
console.log('오류', b.errors.length ? b.errors : '없음');
if (fail || b.errors.length) process.exitCode = 1;
