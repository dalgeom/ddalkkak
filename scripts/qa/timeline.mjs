// /timeline 연표 퀴즈(2026-12-31) — 연표 HTML · 갈래 · 맞게 놓기 · 틀리면 제자리 · 기회 셋 · 끝 · 최고 기록 · 키보드 · 낮은 단추 · 폭.
import { launch, OUT } from './cdp.mjs';
const BASE = process.env.QA_BASE || 'https://ddalkkak.app';
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };

const html = (await (await fetch(BASE + '/timeline')).text()).replace(/<script[\s\S]*?<\/script>/g, '');
const text = html.replace(/<[^>]+>/g, ' ');
const rows = html.match(/<th scope="row"/g)?.length ?? 0;
ok('원본 HTML에 연표 줄 · 뜻밖의 앞뒤 · 요령', rows > 90 && ['뜻밖의 앞뒤 여덟', '연표를 외우는 요령', '이성계가 조선을 세움', '콜럼버스가 대서양을 건넘'].every((x) => text.includes(x)), `${rows}줄`);
ok('제목에 연표 · 순서', /<title>[^<]*연표[^<]*순서/.test(html));
// 연표를 읽어 답을 안다 — 화면의 「해」와 사건 이름
const year = {};
for (const [, y, cells] of html.matchAll(/<th scope="row"[^>]*>([^<]+)<\/th>([\s\S]*?)<\/tr>/g))
	for (const t of cells.replace(/<[^>]+>/g, '|').split(/\||·/).map((x) => x.trim()).filter(Boolean)) year[t] = y.startsWith('전') ? -Number(y.slice(1)) : Number(y);
// 이름에 가운뎃점이 든 사건은 잘린다 — 앞 조각으로 찾는다
const yearOf = (t) => year[t] ?? year[t.split('·').at(-1).trim()] ?? year[t.split('·')[0].trim()];

const b = await launch('timeline');
const wait = (cond) => b.ev(`for (let i = 0; i < 100 && !(${cond}); i++) await new Promise((r) => setTimeout(r, 100)); return !!(${cond});`);
const open = async () => {
	await b.go('/timeline', 200);
	if (!(await wait(`(() => { const c = document.querySelector('.go'); return c && Object.getOwnPropertySymbols(c).some((k) => k.description === 'events'); })()`))) ok('화면이 눌릴 준비가 됨', false);
};
const click = (q) => b.ev(`const e = ${q}; if (!e) return false; e.click(); await new Promise((r) => setTimeout(r, 500)); return true;`);
const st = () => b.ev(`const t = (e) => e?.innerText.replace(/\\s+/g, ' ').trim() ?? ''; return { hand: t(document.querySelector('.face .ti')), yr: t(document.querySelector('.yr')), line: [...document.querySelectorAll('.line .card')].map((c) => ({ y: t(c.querySelector('b')), t: t(c.querySelector('span')) })), slots: document.querySelectorAll('.slot').length, left: 3 - document.querySelectorAll('.lives .off').length, score: Number(t(document.querySelector('.sc b')) || 0), big: t(document.querySelector('.big')), best: t(document.querySelector('.best')) };`);
const num = (y) => (y.startsWith('기원전') ? -1 : 1) * Number(y.replace(/\D/g, ''));
const sorted = (l) => l.every((c, i) => !i || num(l[i - 1].y) <= num(c.y));
const slotFor = (s, right) => { const y = yearOf(s.hand); const ys = s.line.map((c) => num(c.y)); let i = ys.filter((v) => v < y).length; return right ? i : i > 0 ? 0 : ys.length; };
const put = (i) => click(`document.querySelectorAll('.slot')[${i}]`);
const next = () => click(`document.querySelector('.nx')`);
const fit = () => b.ev(`return { over: document.documentElement.scrollWidth - innerWidth, low: [...document.querySelectorAll('.board button')].filter((e) => e.getBoundingClientRect().height < 44).map((e) => e.innerText.slice(0, 12)), cut: [...document.querySelectorAll('.board button, .hand, .face p, table td, table th')].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.innerText.slice(0, 20)) };`);

for (const [w, h] of [[390, 844], [320, 568], [1280, 900]]) {
	await b.viewport(w, h, w < 900);
	await open();
	const f0 = await fit();
	ok(`${w} 표지 넘침 · 잘림 · 낮은 단추 없음`, f0.over <= 0 && !f0.low.length && !f0.cut.length, JSON.stringify(f0));
	await b.shot(OUT + `timeline-${w}.jpg`);
	await click(`document.querySelector('.go')`);
	let s = await st();
	ok(`${w} 시작 — 카드 한 장 놓여 있고 자리 둘 · 손에 든 카드에 연도 없음`, s.line.length === 1 && s.slots === 2 && s.hand && !s.yr && s.left === 3, JSON.stringify(s));
	await b.shot(OUT + `timeline-ask-${w}.jpg`);
	let good = 0, unknown = '';
	for (let i = 0; i < 6; i++) {
		s = await st();
		if (yearOf(s.hand) === undefined) { unknown = s.hand; break; }
		await put(slotFor(s, true));
		const r = await st();
		if (/맞아요/.test(r.yr) && r.score === i + 1 && r.line.length === i + 2 && sorted(r.line)) good++;
		if (i === 5) await b.shot(OUT + `timeline-shown-${w}.jpg`);
		await next();
	}
	ok(`${w} 알맞은 자리 여섯 번 — 모두 맞고 연표는 늘 순서대로`, good === 6, unknown ? '연도 모름: ' + unknown : String(good));
	const f1 = await fit();
	const top = await b.ev(`const r = document.querySelector('.hand').getBoundingClientRect(); scrollTo(0, document.body.scrollHeight / 4); await new Promise((q) => setTimeout(q, 300)); const s = document.querySelector('.hand').getBoundingClientRect(); return { top: s.top, h: s.height, ih: innerHeight };`);
	ok(`${w} 놀이 화면 넘침 · 잘림 · 낮은 단추 없음 · 손에 든 카드가 따라옴`, f1.over <= 0 && !f1.low.length && !f1.cut.length && top.h < top.ih / 2, JSON.stringify([f1, top]));
	await b.shot(OUT + `timeline-mid-${w}.jpg`);
	let moved = 0;
	for (let i = 0; i < 3; i++) {
		s = await st();
		await put(slotFor(s, false));
		const r = await st();
		if (/아쉬워요/.test(r.yr) && r.left === 2 - i && sorted(r.line)) moved++;
		if (i === 0) await b.shot(OUT + `timeline-wrong-${w}.jpg`);
		await next();
	}
	ok(`${w} 틀리면 기회가 줄고 제자리로 옮겨짐(세 번)`, moved === 3, String(moved));
	const e = await st();
	ok(`${w} 끝 — 6개 · 연표 열 장은 그대로 남음`, /^6/.test(e.big) && e.line.length === 10 && !e.slots, JSON.stringify([e.big, e.line.length, e.best]));
	await b.shot(OUT + `timeline-end-${w}.jpg`);
	await click(`document.querySelector('.line .card')`);
	ok(`${w} 끝난 뒤 카드를 누르면 이야기`, await b.ev(`return (document.querySelector('.line .card em')?.innerText.length ?? 0) > 10;`));
	await b.ev(`document.querySelector('.about').scrollIntoView(); return 1;`);
	await b.shot(OUT + `timeline-about-${w}.jpg`);
	await b.ev(`document.querySelector('.table').scrollIntoView(); return 1;`);
	await b.shot(OUT + `timeline-table-${w}.jpg`);
	const fa = await b.ev(`[...document.querySelectorAll('button')].find((x) => /연표 모두 보기/.test(x.innerText))?.click(); await new Promise((r) => setTimeout(r, 500)); return { over: document.documentElement.scrollWidth - innerWidth, rows: document.querySelectorAll('tbody tr').length };`);
	ok(`${w} 연표를 다 펼쳐도 옆으로 안 넘침`, fa.over <= 0 && fa.rows > 90, JSON.stringify(fa));
}

await b.viewport(390, 844, true);
await open();
ok('다시 열면 최고 기록', await wait(`/내 최고 기록 6개/.test(document.querySelector('.setup .best')?.innerText ?? '')`));
for (const [name, no] of [['한국사', /로마|미국|에펠/], ['발명과 생활', /조선|고려|백제/]]) {
	await open();
	await click(`[...document.querySelectorAll('.modes4 button')].find((x) => x.innerText.trim() === ${JSON.stringify(name)})`);
	await click(`document.querySelector('.go')`);
	const seen = [];
	for (let i = 0; i < 5; i++) { const s = await st(); seen.push(s.hand); await put(Math.max(0, slotFor(s, true))); await next(); }
	ok(`${name}만 고르면 그 갈래만 나옴`, seen.length === 5 && !seen.some((t) => no.test(t)), seen.join(' / '));
}
// 키보드 — 시작하면 손에 든 카드로, 놓으면 「다음 카드」로 초점이 간다
await open();
await click(`document.querySelector('.go')`);
const k1 = await b.ev(`return document.activeElement?.classList.contains('hand');`);
await put(0);
const k2 = await b.ev(`return document.activeElement?.classList.contains('nx');`);
ok('초점이 놀이를 따라감', k1 && k2, `${k1} ${k2}`);
await b.ev(`localStorage.setItem('ddal.timeline.best', '{깨진 값'); return 1;`);
await open();
ok('저장된 기록이 깨져 있어도 열림', await click(`document.querySelector('.go')`) && (await st()).slots === 2);
if (b.errors.length) ok('콘솔 오류 없음', false, b.errors.join(' | '));
await b.close();
console.log(fail ? `실패 ${fail}` : '모두 통과');
process.exit(fail ? 1 : 0);
