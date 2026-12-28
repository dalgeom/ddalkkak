// 성냥 「다른 모양 숫자」 안내(2026-12-28) — 의견 「9-2=7도 가능하지 않나요?」. 네 개짜리 7을 만들면 까닭을 알려 주고 판은 되돌린다.
import { launch, sleep, OUT } from './cdp.mjs';
const b = await launch('altshape');
let bad = 0;
const ok = (n, c, d = '') => { console.log(`${c ? '통과' : '실패'} ${n}${c ? '' : ' — ' + d}`); if (!c) bad++; };
const tap = async (loc) => { await b.ev(`document.querySelector('.mboard [data-loc="${loc}"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })); return 1;`); await sleep(300); };
const lit = () => b.ev(`return [...document.querySelectorAll('.mboard .stick.lit')].map((s) => s.getAttribute('data-loc')).sort().join(' ');`);
const until = async (c) => { for (let i = 0; i < 40; i++) { if (await b.ev(`return !!(${c});`)) return true; await sleep(250); } return false; };

await b.viewport(320, 740);
// 무한 연습 665번 = 9 − 2 = 4
await b.go('/matchstick?p=665', 1500);
await until(`[...document.querySelectorAll('button')].some((x) => /무한 연습/.test(x.innerText))`);
await b.ev(`[...document.querySelectorAll('button')].find((x) => /무한 연습/.test(x.innerText))?.click(); return 1;`);
ok('판이 뜬다', await until(`document.querySelector('.mboard .stick.lit')`));
await sleep(600);
let before = await lit();
await tap('g2-g'); await tap('g2-a'); await sleep(700);
let m = await b.ev(`const f = document.querySelector('.feedback'); return { t: f?.innerText.trim(), over: document.documentElement.scrollWidth - innerWidth };`);
ok('4의 가운데를 위로 옮기면 까닭이 뜬다', /9 − 2 = 7로 보이지만, 여기서는 7을 성냥 세 개로/.test(m.t ?? ''), JSON.stringify(m));
ok('320px에서 넘치지 않고 판은 처음으로 돌아온다', m.over <= 0 && (await lit()) === before, JSON.stringify(m));
await b.shot(OUT + 'altshape.jpg');
await tap('g2-g'); await tap('g2-e'); await sleep(700);
m = await b.ev(`return document.querySelector('.feedback')?.innerText.trim();`);
ok('그냥 틀린 식은 예전 문구 그대로', /아직 아니에요/.test(m ?? '') && !/보이지만/.test(m ?? ''), m);

// 대결 씨앗 16의 첫 판 = 9 − 4 = 2. 안내가 떠도 판은 이어지고 맞힌 수는 그대로
await b.go('/matchstick/duel?s=16', 1500);
await until(`document.querySelector('.mboard .stick.lit')`);
before = await lit();
await tap('g1-g'); await tap('g1-a'); await sleep(700);
m = await b.ev(`return { t: document.querySelector('main').innerText.replace(/\\s+/g, ' '), sc: document.querySelector('.sc')?.textContent.trim() };`);
ok('대결에서도 까닭이 뜨고 판 · 맞힌 수가 그대로다', /9 − 7 = 2로 보이지만/.test(m.t) && /맞힌 수 0/.test(m.sc ?? '') && (await lit()) === before, JSON.stringify(m).slice(0, 400));

console.log('오류', b.errors.length ? b.errors : '없음');
await b.close();
if (bad || b.errors.length) process.exitCode = 1;
