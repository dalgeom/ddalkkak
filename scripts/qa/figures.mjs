// /trivia/figures 힌트 셋 인물 퀴즈(2026-12-30) — 30명 HTML · 첫 힌트 바로 보임 · 점수 셈 · 끝 · 세 판 · 기록 · 폭.
import { launch, OUT } from './cdp.mjs';
const BASE = process.env.QA_BASE || 'https://ddalkkak.app';
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };

const html = (await (await fetch(BASE + '/trivia/figures')).text()).replace(/<script[\s\S]*?<\/script>/g, '').replace(/<!--.*?-->/g, '');
const text = html.replace(/<[^>]+>/g, '');
ok('원본 HTML에 문제 30개 · 정답 30개 · 상식 24문제', (html.match(/class="three/g) || []).length === 30 && ['고기반찬', '훈민정음', '토이 스토리', '글씨체 수업'].every((x) => text.includes(x)) && (html.match(/class="ask/g) || []).length === 24, `${(html.match(/class="three/g) || []).length}명 · ${(html.match(/class="ask/g) || []).length}문제`);
ok('제목과 H1이 「인물 퀴즈」로 시작', /<title>인물 퀴즈/.test(html) && /<h1[^>]*>인물 퀴즈/.test(html));
const other = await (await fetch(BASE + '/trivia/space')).text();
ok('다른 분야 쪽에는 안 나옴', !other.includes('힌트 셋, 누구일까요'));

const b = await launch('figures');
const wait = (cond) => b.ev(`for (let i = 0; i < 100 && !(${cond}); i++) await new Promise((r) => setTimeout(r, 100)); await new Promise((r) => setTimeout(r, 200)); return !!(${cond});`);
const open = async () => { await b.go('/trivia/figures', 200); if (!(await wait(`(() => { const c = document.querySelector('.figs .ctl button'); return c && Object.getOwnPropertySymbols(c).some((k) => k.description === 'events'); })()`))) ok('화면이 눌릴 준비가 됨', false); };
const click = (t) => b.ev(`const e = [...document.querySelectorAll('.figs button')].find((x) => x.innerText.trim().startsWith(${JSON.stringify(t)})); if (!e) return false; e.click(); await new Promise((r) => setTimeout(r, 80)); return true;`);
const st = () => b.ev(`const s = document.querySelector('.figs'); const g = (q) => s.querySelector(q)?.innerText.trim() ?? ''; return { pos: g('.top b'), pt: g('.top span'), n: s.querySelectorAll('.hints li:not(.shut)').length, h: g('.hints li:not(.shut)'), name: g('.name'), btn: [...s.querySelectorAll('.ctl button')].map((x) => x.innerText.trim()), big: g('.big'), missed: [...s.querySelectorAll('.missed li')].map((x) => x.innerText.trim()), rounds: [...s.querySelectorAll('.rounds button')].map((x) => x.innerText.trim() + (x.getAttribute('aria-pressed') === 'true' ? '*' : '')) };`);

for (const [w, h] of [[390, 844], [320, 568], [1280, 900]]) {
	await b.viewport(w, h, w < 900);
	await open();
	const c = await b.ev(`const f = document.querySelector('.figs'); const btn = [...f.querySelectorAll('button')]; const hint = f.querySelector('.hints li').getBoundingClientRect(); return { over: document.documentElement.scrollWidth - innerWidth, low: btn.filter((e) => e.getBoundingClientRect().height < 44).length, cut: btn.filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.innerText), hint: Math.round(hint.bottom + scrollY), H: innerHeight };`);
	ok(`${w}×${h} 넘침 · 낮은 단추 · 잘린 글자 없음`, c.over <= 0 && !c.low && !c.cut.length, JSON.stringify(c));
	if (w === 390) ok('첫 힌트가 첫 화면 안에 보임', c.hint < c.H - 70, `${c.hint} / ${c.H}`);
	await b.shot(OUT + `figures-${w}.jpg`);
	await click('힌트 하나 더'); await click('힌트 하나 더'); await click('정답 보기');
	await b.ev(`document.querySelector('.figs .box').scrollIntoView({ block: 'start' }); await new Promise((r) => setTimeout(r, 300)); return 1;`);
	await b.shot(OUT + `figures-open-${w}.jpg`);
	const o = await b.ev(`return { over: document.documentElement.scrollWidth - innerWidth, cut: [...document.querySelectorAll('.figs button')].filter((e) => e.scrollWidth > e.clientWidth + 1).length };`);
	ok(`${w}×${h} 정답을 연 뒤에도 넘침 없음`, o.over <= 0 && !o.cut, JSON.stringify(o));
	await b.ev(`[...document.querySelectorAll('h2')].find((x) => x.innerText.startsWith('인물 퀴즈 문제 모음')).scrollIntoView(); await new Promise((r) => setTimeout(r, 300)); return 1;`);
	await b.shot(OUT + `figures-list-${w}.jpg`);
}

await b.viewport(390, 844, true);
await open();
const s0 = await st();
ok('누르지 않아도 첫 힌트 하나 · 지금 3점', s0.pos === '1 / 10' && s0.n === 1 && s0.pt.includes('3점') && !s0.name, JSON.stringify(s0));
await click('힌트 하나 더');
const s1 = await st();
ok('힌트를 열면 둘 · 2점', s1.n === 2 && s1.pt.includes('2점'));
await click('힌트 하나 더');
const s2 = await st();
ok('셋째에서 1점 · 「힌트 하나 더」 사라짐', s2.n === 3 && s2.pt.includes('1점') && s2.btn.join() === '정답 보기', s2.btn.join());
await click('정답 보기');
const s3 = await st();
ok('정답과 뒷이야기', !!s3.name && s3.btn.join() === '못 맞혔어요,맞혔어요 +1', JSON.stringify(s3.btn));
await click('맞혔어요');
const names = [s3.name];
for (let i = 1; i < 10; i++) {
	if (i === 1) await click('힌트 하나 더');
	await click('정답 보기');
	names.push((await st()).name);
	await click(i >= 8 ? '못 맞혔어요' : '맞혔어요');
}
const e = await st();
ok('끝 — 1 + 2 + 3×6 = 21점 · 다시 볼 사람 둘', e.big === '30점 만점에 21점' && e.missed.join() === names.slice(8).join(), JSON.stringify([e.big, e.missed]));
ok('열 명 모두 다름', new Set(names).size === 10, names.join(' '));
await b.shot(OUT + 'figures-end.jpg');
await click('2판 풀기');
const n2 = await st();
ok('둘째 판은 다른 사람 · 첫 판에 기록', n2.pos === '1 / 10' && n2.h !== s0.h && n2.rounds[0].includes('21점') && n2.rounds[1].endsWith('*'), n2.rounds.join(' | '));
await open();
ok('다시 들어와도 기록이 남음', (await st()).rounds[0].includes('21점'));
const d = await b.ev(`const f = [...document.querySelectorAll('.three')].map((o) => o.closest('li.q').querySelector('details')); return { n: f.length, open: f.filter((x) => x.open).length };`);
ok('모음의 정답 30개는 접혀 있음', d.n === 30 && !d.open, JSON.stringify(d));
await b.close();
console.log(fail ? `실패 ${fail}` : '모두 통과');
process.exit(fail ? 1 : 0);
