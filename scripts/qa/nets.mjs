// 주사위 전개도 11가지(2026-12-23) — /cubenet/nets. 고르기 → 접기 → 면 그림 바꾸기 → 인쇄 도안.
import { launch, sleep, OUT } from './cdp.mjs';
const b = await launch('nets');
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };
const over = () => b.ev(`return document.documentElement.scrollWidth - innerWidth;`);
/** 바닥이 아닌 다섯 면이 얼마나 접혔나 — transform 행렬의 m33이 1이면 펼침, 0이면 직각 */
const bend = () => b.ev(`return [...document.querySelectorAll('.scene .face')].map(e => { const t = getComputedStyle(e).transform; const m = t === 'none' ? new DOMMatrix() : new DOMMatrix(t); return Math.round(m.m33 * 100) / 100; });`);

for (const [w, h] of [[390, 844], [320, 568], [1280, 900]]) {
	await b.viewport(w, h, w < 700);
	await b.go('/cubenet/nets', 1500);
	// 앱이 살아날 때까지(빈 칸을 눌러 표시가 바뀌면 준비 끝) — 첫 클릭이 준비 전에 들어가 사라지던 것
	for (let i = 0; i < 20; i++) { if (await b.ev(`const m = document.querySelectorAll('.marks button'); m[2].click(); await new Promise(r => setTimeout(r, 150)); const on = m[2].getAttribute('aria-pressed') === 'true'; if (on) m[0].click(); return on;`)) break; await sleep(300); }
	const s0 = await b.ev(`return { n: document.querySelectorAll('.thumb').length, on: [...document.querySelectorAll('.thumb')].findIndex(e => e.getAttribute('aria-pressed') === 'true'), line: document.querySelector('.line').innerText, min: Math.min(...[...document.querySelectorAll('.thumb')].flatMap(e => { const r = e.getBoundingClientRect(); return [r.width, r.height]; })) };`);
	ok(`${w} 전개도 버튼 11개 · 첫째가 골라짐 · 44px 이상`, s0.n === 11 && s0.on === 0 && s0.min >= 44, JSON.stringify({ n: s0.n, min: Math.round(s0.min) }));
	ok(`${w} 가로 넘침 없음`, (await over()) <= 0);
	const flat = await bend();
	ok(`${w} 처음에는 펼쳐져 있음`, flat.length === 6 && flat.every((x) => x === 1), JSON.stringify(flat));

	// 다른 무리(계단)를 고르면 선택 표시와 설명이 바뀐다
	await b.ev(`document.querySelectorAll('.thumb')[9].click(); return 1;`); await sleep(500);
	const s1 = await b.ev(`return { on: [...document.querySelectorAll('.thumb')].findIndex(e => e.getAttribute('aria-pressed') === 'true'), line: document.querySelector('.line').innerText, faces: document.querySelectorAll('.scene .face').length };`);
	ok(`${w} 계단형을 고르면 선택 · 설명이 바뀜`, s1.on === 9 && s1.line !== s0.line && s1.line.includes('계단') && s1.faces === 6, s1.line);

	// 접기 버튼 — 다섯 면이 직각으로, 정육면체의 여섯 면이 됨
	await b.ev(`document.querySelector('#fold').click(); return 1;`); await sleep(2600);
	const f1 = await bend();
	ok(`${w} 접어 보기 — 다섯 면이 직각`, f1.filter((x) => x === 0).length === 5, JSON.stringify(f1));
	ok(`${w} 버튼이 「다시 펼치기」로`, (await b.ev(`return document.querySelector('#fold').innerText;`)).includes('다시 펼치기'));
	await b.shot(`${OUT}nets-fold-${w}.jpg`);
	// 슬라이더 — 반쯤
	await b.ev(`const i = document.querySelector('.slide input'); i.value = '0.5'; i.dispatchEvent(new Event('input', { bubbles: true })); return 1;`); await sleep(400);
	const f2 = await bend();
	ok(`${w} 슬라이더로 반쯤 접힘`, f2.filter((x) => x > 0.6 && x < 0.8).length === 5, JSON.stringify(f2));

	// 면 그림 — 눈 21개 · 짝 색 세 가지가 두 번씩 · 빈 칸은 0
	const seen = {};
	for (const i of [0, 1, 2]) {
		await b.ev(`document.querySelectorAll('.marks button')[${i}].click(); return 1;`); await sleep(250);
		seen[i] = await b.ev(`const s = document.querySelector('.scene'); const c = {}; s.querySelectorAll('svg rect').forEach(e => { const f = e.getAttribute('fill'); if (f) c[f] = (c[f] ?? 0) + 1; }); return { dots: s.querySelectorAll('svg circle').length, colors: Object.values(c).join() };`);
	}
	ok(`${w} 주사위 눈 21개 · 짝 색 2·2·2 · 빈 칸 0`, seen[0].dots === 21 && seen[1].colors === '2,2,2' && seen[2].dots === 0 && !seen[2].colors, JSON.stringify(seen));

	// 끌어서 돌리기
	const r0 = await b.ev(`document.querySelector('.stage').scrollIntoView({ block: 'center' }); const r = document.querySelector('.stage').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, t: document.querySelector('.scene').innerHTML };`);
	await b.ev(`const s = document.querySelector('.stage'); s.setPointerCapture = () => {}; const p = (t, x) => s.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 1, clientX: x, clientY: ${r0.y} })); p('pointerdown', ${r0.x}); p('pointermove', ${r0.x} + 80); p('pointerup', ${r0.x} + 80); return 1;`); await sleep(300);
	ok(`${w} 끌면 돌아감`, (await b.ev(`return document.querySelector('.scene').innerHTML;`)) !== r0.t);

	// 다른 전개도를 고르면 다시 펼쳐진다
	await b.ev(`document.querySelectorAll('.thumb')[0].click(); return 1;`); await sleep(1800);
	ok(`${w} 새로 고르면 펼친 채로 시작`, (await bend()).every((x) => x === 1));
	await b.ev(`scrollTo(0, 0); return 1;`); await sleep(300);
	await b.shot(`${OUT}nets-top-${w}.jpg`);
}

// 인쇄 — 열한 가지 모두 도안 하나 · 면 6 · 날개 7 · A4 안(182 × 269mm), 앱 화면은 안 찍힌다
await b.viewport(794, 1123, false);
await b.go('/cubenet/nets', 1200);
await b.ev(`document.querySelectorAll('.marks button')[0].click(); return 1;`);
const MM = 96 / 25.4;
for (let i = 0; i < 11; i++) {
	await b.ev(`document.querySelectorAll('.thumb')[${i}].click(); return 1;`); await sleep(120);
	await b.send('Emulation.setEmulatedMedia', { media: 'print' }); await sleep(120);
	const p = await b.ev(`const s = document.querySelector('.print-sheet'); const n = s.querySelectorAll('svg.net'); const r = n[0].getBoundingClientRect(); return { nets: n.length, face: n[0].querySelectorAll('.pface').length, glue: n[0].querySelectorAll('.glue').length, w: r.width, h: s.getBoundingClientRect().height, cell: n[0].querySelector('.pface rect').getBoundingClientRect().width, other: [...document.body.children].filter(e => e !== s && getComputedStyle(e).display !== 'none' && !/SCRIPT|STYLE/.test(e.tagName)).length };`);
	ok(`인쇄 ${i + 1}번 — 도안 하나 · 면 6 · 날개 7 · A4 안 · 한 칸 42mm`, p.nets === 1 && p.face === 6 && p.glue === 7 && p.w <= 182 * MM && p.h <= 269 * MM && Math.abs(p.cell - 42 * MM) < 1.5 && p.other === 0, `폭 ${Math.round(p.w / MM)}mm · 높이 ${Math.round(p.h / MM)}mm · 칸 ${Math.round(p.cell / MM)}mm · 다른 요소 ${p.other}`);
	if (i === 0 || i === 10) await b.shot(`${OUT}nets-print-${i + 1}.jpg`);
	await b.send('Emulation.setEmulatedMedia', { media: '' });
}

ok('콘솔 오류 없음', b.errors.length === 0, b.errors.slice(0, 2).join(' | '));
await b.close();
console.log(fail ? `실패 ${fail}개` : '전부 통과');
process.exit(fail ? 1 : 0);
