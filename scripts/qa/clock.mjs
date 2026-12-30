// /read/clock-angle 시계 각도 계산기(2026-12-30) — 원본 HTML에 답 · 시각 고르기 · 분침 끌기(12를 넘으면 시침도) · 거꾸로 찾기 · 폭.
import { launch, OUT } from './cdp.mjs';
const BASE = process.env.QA_BASE || 'https://ddalkkak.app';
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };

const text = (await (await fetch(BASE + '/read/clock-angle')).text()).replace(/<script[\s\S]*?<\/script>/g, '').replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
ok('원본 HTML에 자주 찾는 시각의 답', ['3시 15분 7.5도', '3시 40분 130도', '6시 30분 15도', '12시 30분 165도'].every((x) => text.includes(x)));

const b = await launch('clockangle');
const open = async () => {
	await b.go('/read/clock-angle', 200);
	const ready = await b.ev(`
		const on = () => { const c = document.querySelector('.clk .chip'); return !!c && Object.getOwnPropertySymbols(c).some((k) => k.description === 'events'); };
		for (let i = 0; i < 100 && !on(); i++) await new Promise((r) => setTimeout(r, 100));
		await new Promise((r) => setTimeout(r, 300)); return on();`);
	if (!ready) ok('화면이 눌릴 준비가 됨', false, '10초 넘게 기다림');
};
const ans = () => b.ev(`return document.querySelector('.clk .ans').innerText.trim();`);
for (const [w, h] of [[390, 844], [320, 568], [1280, 900]]) {
	await b.viewport(w, h, w < 700);
	await open();
	const st = await b.ev(`
		const s = document.querySelector('.clk'), top = s.getBoundingClientRect().top;
		return { ans: s.querySelector('.ans').innerText.trim(), top: Math.round(top), over: document.documentElement.scrollWidth - innerWidth, times: s.querySelectorAll('.times .chip').length,
			cut: [...s.querySelectorAll('.calc li, .chip, .back')].filter((e) => e.scrollWidth > e.clientWidth + 1).length,
			low: [...s.querySelectorAll('button, select, input')].filter((e) => e.getBoundingClientRect().height < 44).length };`);
	ok(`${w} 처음 6시 30분 15도 · 15도가 되는 시각 22개`, st.ans === '15도' && st.times === 22, JSON.stringify(st));
	ok(`${w} 넘침 · 잘림 · 44px보다 낮은 칸 없음`, st.over <= 0 && !st.cut && !st.low, `넘침 ${st.over} · 잘림 ${st.cut} · 낮음 ${st.low}`);
	await b.ev(`scrollTo(0, 0); return 1;`);
	await b.shot(OUT + `clockangle-${w}.jpg`);
	await b.ev(`document.querySelector('.clk .calc').scrollIntoView(); return 1;`);
	await b.shot(OUT + `clockangle-b-${w}.jpg`);
}
await b.viewport(390, 844, true);
await open();
await b.ev(`const s = document.querySelectorAll('.clk select'); s[0].value = '11'; s[0].dispatchEvent(new Event('change', { bubbles: true })); s[1].value = '11'; s[1].dispatchEvent(new Event('change', { bubbles: true })); await new Promise((r) => setTimeout(r, 200)); return 1;`);
ok('11시 11분을 고르면 90.5도 · 360에서 빼는 줄', (await ans()) === '90.5도' && (await b.ev(`return document.querySelector('.clk .calc').innerText.includes('360 − 269.5');`)), await ans());
// 분침 끌기: 11시 50분에서 12를 지나 10분으로 → 12시 10분(시침도 넘어감) 55도
await b.ev(`const s = document.querySelectorAll('.clk select')[1]; s.value = '50'; s.dispatchEvent(new Event('change', { bubbles: true })); await new Promise((r) => setTimeout(r, 150)); document.querySelector('.clk .face').scrollIntoView({ block: 'center' }); return 1;`);
const c = await b.ev(`const r = document.querySelector('.clk svg').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, R: r.width * 0.33 };`);
const pt = (m) => ({ x: c.x + c.R * Math.sin((m * Math.PI) / 30), y: c.y - c.R * Math.cos((m * Math.PI) / 30) });
const mouse = (type, m) => b.send('Input.dispatchMouseEvent', { type, ...pt(m), button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 });
await mouse('mousePressed', 50);
for (const m of [52, 55, 58, 0, 3, 6, 10]) await mouse('mouseMoved', m);
await mouse('mouseReleased', 10);
const d = await b.ev(`await new Promise((r) => setTimeout(r, 200)); return [...document.querySelectorAll('.clk select')].map((s) => s.value).join(':');`);
ok('분침을 끌어 12를 지나면 시침도 다음 시로', d === '0:10' && (await ans()) === '55도', `${d} ${await ans()}`);
await b.ev(`const i = document.querySelector('.clk input'); i.value = '90'; i.dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 200)); [...document.querySelectorAll('.clk .times .chip')].find((x) => x.innerText.trim() === '3시').click(); await new Promise((r) => setTimeout(r, 200)); return 1;`);
ok('90도로 거꾸로 찾아 3시를 누르면 시계가 3시로', (await ans()) === '90도');
const back = await b.ev(`await new Promise((r) => setTimeout(r, 900)); const r = document.querySelector('.clk svg').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight;`);
ok('아래 목록에서 눌러도 시계가 화면 안에 보임', back);
await b.close();
console.log(fail ? `실패 ${fail}` : '모두 통과');
process.exit(fail ? 1 : 0);
