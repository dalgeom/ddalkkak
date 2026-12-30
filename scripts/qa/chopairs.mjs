// /chosung 「같은 초성, 다른 분야」(2026-12-30) — 원본 HTML에 묶음 10 · 정답이 묶음 초성과 같음 · 눌러서 열기 · 폭 · 「분야 골라 풀기」 그대로.
import { launch, OUT } from './cdp.mjs';
const BASE = process.env.QA_BASE || 'https://ddalkkak.app';
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const choOf = (w) => [...w].map((c) => CHO[Math.floor((c.charCodeAt(0) - 0xac00) / 588)]).join('');

const html = (await (await fetch(BASE + '/chosung')).text()).replace(/<script[\s\S]*?<\/script>/g, '');
const sets = (html.match(/class="sec pairs[\s\S]*?<\/section>/)?.[0] ?? '').split('<li').slice(1).map((s) => ({
	cho: s.match(/<h3 aria-label="([^"]+)"/)?.[1], words: [...s.matchAll(/class="pw[^"]*" aria-label="([^"]+)"/g)].map((m) => m[1]) }));
ok('원본 HTML에 묶음 10개, 정답의 초성이 모두 그 묶음과 같음', sets.length === 10 && sets.every((s) => s.words.length >= 2 && s.words.every((w) => choOf(w) === s.cho)), sets.map((s) => s.cho + s.words.length).join(' '));

const b = await launch('chopairs');
for (const [w, h] of [[390, 844], [320, 568], [1280, 900]]) {
	await b.viewport(w, h, w < 700);
	await b.go('/chosung', 1500);
	const st = await b.ev(`
		const D = [...document.querySelectorAll('.pairs details')], shut = D.filter((d) => !d.open).length;
		for (const d of D) d.querySelector('summary').click();
		await new Promise((r) => setTimeout(r, 900));
		return { n: D.length, shut, open: D.filter((d) => d.open && d.querySelector('.pw span').getBoundingClientRect().height > 30).length,
			over: document.documentElement.scrollWidth - innerWidth,
			cut: [...document.querySelectorAll('.pairs summary *, .pairs p, .pairs h3')].filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').length,
			low: [...document.querySelectorAll('.pairs summary')].filter((e) => e.getBoundingClientRect().height < 44).length };`);
	ok(`${w} 처음에는 모두 닫혀 있고 누르면 정답이 열림`, st.n > 20 && st.shut === st.n && st.open === st.n, `${st.open}/${st.n}`);
	ok(`${w} 옆으로 넘치거나 잘린 글 · 44px보다 낮은 줄 없음`, st.over <= 0 && !st.cut && !st.low, `넘침 ${st.over} · 잘림 ${st.cut} · 낮음 ${st.low}`);
	await b.ev(`document.querySelector('.pairs').scrollIntoView(); return 1;`);
	await b.shot(OUT + `chopairs-${w}.jpg`);
}
await b.close();
console.log(fail ? `실패 ${fail}` : '모두 통과');
process.exit(fail ? 1 : 0);
