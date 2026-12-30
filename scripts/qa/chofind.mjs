// 초성으로 답 찾기(2026-12-30) — 「ㅇㄹㅁ 동물」에 「없어요」라고 답하지 않는지. 분야 쪽 찾기 칸 네 곳과 /chosung/find의 정답 카드.
import { launch, OUT } from './cdp.mjs';
const BASE = process.env.QA_BASE || 'https://ddalkkak.app';
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };
const html = async (p) => (await (await fetch(BASE + p)).text()).replace(/<script[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, '');

const animal = await html('/chosung/animal');
ok('원본 HTML — 실린 얼룩말은 있고, 안 실린 비둘기는 없음', animal.includes('얼룩말') && !animal.includes('비둘기'));
for (const s of ['animal', 'country', 'fruit-vegetable', 'food']) ok(`${s} 쪽에 찾기 칸`, (await html('/chosung/' + s)).includes('찾는 초성이 있나요'));
ok('꽃 쪽에는 찾기 칸 없음', !(await html('/chosung/flower')).includes('찾는 초성이 있나요'));

const b = await launch('chofind');
const wait = (cond) => b.ev(`for (let i = 0; i < 100 && !(${cond}); i++) await new Promise((r) => setTimeout(r, 100)); await new Promise((r) => setTimeout(r, 200)); return !!(${cond});`);
const open = async (slug) => { await b.go('/chosung/' + slug, 300); if (!(await wait(`(() => { const c = document.querySelector('a.cta.top'); return c && Object.getOwnPropertySymbols(c).some((k) => k.description === 'events'); })()`))) ok(slug + ' 화면이 눌릴 준비가 됨', false); };
const ask = async (q, enter) => {
	await b.ev(`const i = document.querySelector('.cfind input'); i.value = ${JSON.stringify(q)}; i.dispatchEvent(new Event('input', { bubbles: true })); ${enter ? 'i.form.requestSubmit();' : "document.querySelector('.cfind button[type=submit]').click();"} await new Promise((r) => setTimeout(r, 500)); return 1;`);
	return b.ev(`const c = document.querySelector('.cfind'); return { path: location.pathname, text: c.innerText.replace(/\\s+/g, ' '), hint: [...c.querySelectorAll('.hint')].map((x) => x.innerText), word: [...c.querySelectorAll('.word')].map((x) => x.innerText), more: decodeURIComponent(c.querySelector('a')?.getAttribute('href') ?? '') };`);
};
const reveal = (root) => b.ev(`document.querySelector('${root} .hits button').click(); await new Promise((r) => setTimeout(r, 350)); return [...document.querySelectorAll('${root} .word')].map((x) => x.innerText).join();`);
const size = (root) => b.ev(`const c = document.querySelector('${root}'); return { over: document.documentElement.scrollWidth - innerWidth, low: [...c.querySelectorAll('button, a, input:not([type=hidden])')].filter((e) => e.getBoundingClientRect().height < 44).length, cut: [...c.querySelectorAll('button, p, b, li')].filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').length };`);

for (const [w, h] of [[390, 844], [320, 568], [1280, 900]]) {
	await b.viewport(w, h, w < 900);
	await open('animal');
	await b.shot(OUT + `chofind-top-${w}.jpg`);
	const a = await ask('ㅇㄹㅁ');
	ok(`${w} 동물 ㅇㄹㅁ — 힌트부터, 낱말은 아직`, a.path === '/chosung/animal' && a.hint.length === 1 && !a.word.length && a.text.includes('1개') && a.more === '/chosung/find?q=ㅇㄹㅁ&c=animal', JSON.stringify(a));
	ok(`${w} 「정답 보기」를 누르면 얼룩말`, (await reveal('.cfind')) === '얼룩말');
	await b.ev(`document.querySelector('.cfind').scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 200)); return 1;`);
	await b.shot(OUT + `chofind-animal-${w}.jpg`);
	const s = await size('.cfind');
	ok(`${w} 분야 칸 넘침 · 낮은 단추 없음`, s.over <= 0 && !s.low && !s.cut, JSON.stringify(s));

	await b.go('/chosung/find?c=animal&q=' + encodeURIComponent('ㅇㄹㅁ'), 500);
	await wait(`document.querySelector('.quiz')`);
	const f = await b.ev(`const x = document.querySelector('.box'); return { t: x.innerText.replace(/\\s+/g, ' '), word: x.querySelectorAll('.word').length };`);
	ok(`${w} 찾기 도구 ㅇㄹㅁ 동물 — 정답 카드가 나오고 「맞는 말이 없어요」는 안 나옴`, f.t.includes('정답이 1개 있어요') && !f.t.includes('맞는 말이 없어요') && !f.word && !f.t.includes('얼룩말'), f.t.slice(-150));
	ok(`${w} 도구에서도 누르면 얼룩말`, (await reveal('.quiz')) === '얼룩말');
	const t = await size('.quiz');
	ok(`${w} 도구 카드 넘침 · 낮은 단추 없음`, t.over <= 0 && !t.low && !t.cut, JSON.stringify(t));
	await b.shot(OUT + `chofind-tool-${w}.jpg`);
}

await b.viewport(390, 844, true);
await open('fruit-vegetable');
const fr = await ask('ㅅㄱ', true);
ok('과일채소 ㅅㄱ — 엔터로도 셋', fr.hint.length === 3 && fr.path === '/chosung/fruit-vegetable', fr.text);
const fr2 = await ask('ㅅㄹ');
ok('다른 초성을 찾으면 바뀜(석류)', fr2.hint.length === 1 && (await reveal('.cfind')) === '석류');
const no = await ask('ㅃㅉㄸ');
ok('없는 초성 — 없다고 말하고 분야를 붙여 사전으로 이어 줌', !no.hint.length && no.text.includes('이름이 없어요') && no.more === '/chosung/find?q=ㅃㅉㄸ&c=fruit-vegetable', no.more);
const bad = await ask('사과');
ok('초성이 아니면 넣는 법을 알려 줌', bad.text.includes('글자 수만큼') && !bad.more, bad.text);
await open('country');
ok('나라 ㅇㄱ에 답', (await ask('ㅇㄱ')).hint.length >= 1);
await open('food');
ok('음식 ㅂㅂㅂ에 답', (await ask('ㅂㅂㅂ')).hint.length >= 1);
const fno = await ask('ㅃㅉㄸ');
ok('음식은 분야를 떼고 사전으로 이어 줌', fno.more === '/chosung/find?q=ㅃㅉㄸ', fno.more);
await b.go('/chosung/find?q=' + encodeURIComponent('ㅃㅉㄸ'), 500);
await wait(`document.querySelector('.sum')`);
ok('도구 — 사전에도 퀴즈에도 없으면 그대로 없다고 말함', await b.ev(`return document.querySelector('.box').innerText.includes('사전에 맞는 명사가 없어요') && !document.querySelector('.quiz');`));
await b.go('/chosung/find?q=' + encodeURIComponent('ㅅㄹ'), 500);
await wait(`document.querySelector('.quiz')`);
const all = await b.ev(`return { cats: [...document.querySelectorAll('.quiz .cat')].map((x) => x.innerText), words: document.querySelectorAll('.words li').length };`);
ok('도구 전체 — 정답 카드에 분야 이름, 사전 결과도 함께', all.cats.length > 1 && all.cats.includes('과일·채소') && all.words > 5, JSON.stringify(all));
await b.shot(OUT + 'chofind-all.jpg');

// 은행에 없는 다른 정답(공룡 · 황새 …)도 맞음, 초성만 같은 아무 말은 까닭을 말함
const ALSO = { ㄱㄹ: '공룡', ㅇㅇ: '잉어', ㄲㅊ: '꽁치', ㅎㅅ: '황새', ㅎㅁ: '해마', ㅂㅇ: '복어', ㄱㅈ: '가재', ㅈㄱ: '전갈', ㅅㅇ: '숭어', ㄷㅈ: '들쥐', ㅁㅅ: '무스', ㅊㅅ: '촉새', ㄱㅇ: '광어', ㅈㅂ: '전복' };
await b.go('/chosung?c=animal', 500);
await wait(`document.querySelector('form.ans input')`);
const type = (t) => b.ev(`const i = document.querySelector('form.ans input'); i.value = ${JSON.stringify(t)}; i.dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 60)); i.form.requestSubmit(); await new Promise((r) => setTimeout(r, 250)); return document.querySelector('.feedback')?.innerText ?? '';`);
let cho = '', n = 0;
for (; n < 80; n++) {
	cho = await b.ev(`return [...document.querySelectorAll('.tile')].map((x) => x.innerText).join('');`);
	if (ALSO[cho]) break;
	await b.ev(`[...document.querySelectorAll('button')].find((x) => x.innerText.trim() === '정답 보기').click(); await new Promise((r) => setTimeout(r, 120)); [...document.querySelectorAll('button')].find((x) => x.innerText.trim().startsWith('다음 문제')).click(); await new Promise((r) => setTimeout(r, 120)); return 1;`);
}
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const junk = [...cho].map((c) => String.fromCharCode(0xac00 + CHO.indexOf(c) * 588 + 18 * 28)).join('');
const m1 = await type(junk);
ok(`초성만 같은 말(${junk}) — 초성은 맞다고 말해 줌`, m1 === '초성은 맞아요! 그런데 준비한 답은 아니에요', m1);
await b.shot(OUT + 'chofind-miss.jpg');
const m2 = await type(ALSO[cho] ?? '?');
ok(`${cho}에 「${ALSO[cho]}」도 정답(${n + 1}번째 문제)`, m2.includes('정답이에요') && m2.includes('준비한 답은'), m2);
await b.shot(OUT + 'chofind-also.jpg');
await b.close();
console.log(fail ? `실패 ${fail}` : '모두 통과');
process.exit(fail ? 1 : 0);
