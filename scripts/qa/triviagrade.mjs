// /trivia 학년 골라 풀기(2026-12-31) — 고른 학년 문제만 20개 · 맞힌 수 · 새로 섞기 · 오늘 문제로 돌아오면 고른 답 그대로 · 저장 안 섞임 · 아래 난이도 줄 · 폭.
import { launch, OUT } from './cdp.mjs';
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };
const b = await launch('triviagrade');
const wait = (cond) => b.ev(`for (let i = 0; i < 100 && !(${cond}); i++) await new Promise((r) => setTimeout(r, 100)); await new Promise((r) => setTimeout(r, 200)); return !!(${cond});`);
const open = async () => {
	await b.go('/trivia', 200);
	if (!(await wait(`(() => { const c = document.querySelector('.who button'); return c && Object.getOwnPropertySymbols(c).some((k) => k.description === 'events'); })()`))) ok('화면이 눌릴 준비가 됨', false);
};
const who = (t) => b.ev(`[...document.querySelectorAll('.who button')].find((x) => x.innerText.trim() === ${JSON.stringify(t)}).click(); return 1;`);
const st = () => b.ev(`const S = [...document.querySelectorAll('.samples .sample')]; return { h: document.querySelector('.list h2').innerText.trim(), n: S.length, grades: [...new Set(S.map((s) => s.querySelector('.grade').innerText.trim()))], q: S.map((s) => s.querySelector('.q').innerText.trim()), verdict: document.querySelectorAll('.verdict').length, on: document.querySelector('.who .on').innerText.trim(), done: document.querySelector('.done')?.innerText.replace(/\\s+/g, ' ') ?? '' };`);
const all = (right) => b.ev(`[...document.querySelectorAll('button')].find((x) => /모두 보기/.test(x.textContent))?.click(); for (const s of document.querySelectorAll('.samples .sample')) { const a = s.querySelector('.ans b').textContent.trim(); [...s.querySelectorAll('.choice')].find((x) => (x.textContent.trim().slice(1).trim() === a) === ${right}).click(); } await new Promise((r) => setTimeout(r, 400)); return 1;`);
for (const [w, h] of [[390, 844], [320, 568], [1280, 900]]) {
	await b.viewport(w, h, w < 900);
	await open();
	await b.ev(`localStorage.removeItem('ddal.trivia.today'); return 1;`);
	await open();
	const t0 = await st();
	ok(`${w} 처음은 오늘 문제 — 네 학년 섞여 20문제`, t0.n === 20 && t0.grades.length === 4 && t0.on === '오늘 문제', JSON.stringify([t0.h, t0.grades]));
	await b.ev(`document.querySelector('.samples .choice').click(); return 1;`);
	await b.ev(`document.querySelector('.list').scrollIntoView(); scrollBy(0, -70); return 1;`);
	await b.shot(OUT + `triviagrade-today-${w}.jpg`);
	await who('고등학생');
	await wait(`/고등학생/.test(document.querySelector('.list h2').innerText)`);
	await wait(`scrollY === (window.__y ??= scrollY)`);
	const g = await st();
	ok(`${w} 고등학생 — 고등 문제만 20개 · 고른 답 없음`, g.h === '고등학생 상식 퀴즈 20문제' && g.n === 20 && g.grades.join() === '고등' && g.verdict === 0 && g.on === '고등학생', JSON.stringify([g.h, g.n, g.grades, g.verdict]));
	await b.shot(OUT + `triviagrade-high-${w}.jpg`);
	await all(true);
	const d = await st();
	ok(`${w} 다 맞히면 20개 · 오늘 문제 기록에 안 섞임`, /고등학생 20문제 중 20개 맞혔어요/.test(d.done) && (await b.ev(`return Object.keys(JSON.parse(localStorage.getItem('ddal.trivia.today')).picked).length;`)) === 1, d.done);
	const f = await b.ev(`document.querySelector('.done').scrollIntoView({ block: 'center' }); return { over: document.documentElement.scrollWidth - innerWidth, low: [...document.querySelectorAll('.who button, .grade-row, .again')].filter((e) => e.getBoundingClientRect().height < 44).length, cut: [...document.querySelectorAll('.who button, .grade-row, .done, .choice')].filter((e) => e.scrollWidth > e.clientWidth + 1).length };`);
	ok(`${w} 넘침 · 잘림 · 낮은 단추 없음`, f.over <= 0 && !f.low && !f.cut, JSON.stringify(f));
	await b.shot(OUT + `triviagrade-done-${w}.jpg`);
	await b.ev(`document.querySelector('.again').click(); return 1;`);
	await wait(`!document.querySelector('.verdict')`);
	const g2 = await st();
	ok(`${w} 새로 섞기 — 다른 묶음 · 여전히 고등`, g2.grades.join() === '고등' && g2.q.join() !== g.q.join() && g2.verdict === 0);
	await who('오늘 문제');
	await wait(`/오늘 문제/.test(document.querySelector('.who .on').innerText)`);
	const back = await st();
	ok(`${w} 오늘 문제로 돌아오면 고른 답 그대로`, back.h === t0.h && back.verdict === 1 && back.q.join() === t0.q.join());
	await b.ev(`document.querySelector('.grades').scrollIntoView({ block: 'center' }); return 1;`);
	await b.shot(OUT + `triviagrade-rows-${w}.jpg`);
	await b.ev(`[...document.querySelectorAll('.grade-row')].find((x) => /중학생/.test(x.innerText)).click(); return 1;`);
	const ok3 = await wait(`/중학생 상식 퀴즈 20문제/.test(document.querySelector('.list h2').innerText)`);
	await b.ev(`await new Promise((r) => setTimeout(r, 900)); return 1;`);
	const y = await b.ev(`return document.querySelector('.list h2').getBoundingClientRect().top;`);
	ok(`${w} 아래 난이도 줄을 눌러도 문제로 올라감`, ok3 && y > 40 && y < h / 2, `제목 위치 ${Math.round(y)}`);
}
// 받아 오지 못하면 까닭을 말하고 보던 문제를 지킨다
await b.send('Network.setBlockedURLs', { urls: ['*/trivia/show/deck*'] });
await open();
await who('초등학생');
ok('못 받아 오면 알려 주고 오늘 문제는 그대로', (await wait(`document.querySelector('.err')`)) && (await st()).n === 20);
await b.close();
console.log(fail ? `실패 ${fail}` : '모두 통과');
process.exit(fail ? 1 : 0);
