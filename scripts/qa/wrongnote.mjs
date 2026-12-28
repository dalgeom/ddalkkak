// 흔한 오답 까닭(2026-12-28) — 틀리면 「아직이에요」만 떠서 왜 틀렸는지 몰랐다. 적어 둔 오답엔 까닭, 아닌 오답엔 예전 문구가 떠야 한다.
import { launch, sleep, OUT } from './cdp.mjs';
const b = await launch('wrongnote');
let bad = 0;
const ok = (n, c, d = '') => { console.log(`${c ? '통과' : '실패'} ${n}${c ? '' : ' — ' + d}`); if (!c) bad++; };
const see = () => b.ev(`const f = document.querySelector('.feedback'); return { t: f?.innerText.replace(/\\s+/g, ' ').trim() ?? '', ok: !!f?.classList.contains('ok'), over: document.documentElement.scrollWidth - innerWidth, hint: document.querySelector('.hint-btn')?.innerText ?? '' };`);
const type = async (v) => {
	await b.ev(`const i = document.querySelector('input[aria-label="정답 입력"]'); i.focus(); i.value = ${JSON.stringify(v)}; i.dispatchEvent(new Event('input', { bubbles: true })); return 1;`);
	await sleep(150);
	await b.ev(`document.querySelector('input[aria-label="정답 입력"]').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); return 1;`);
	await sleep(600);
	return see();
};

// 첫 힌트는 처음부터 열려 있다. 눌러서 힌트가 나올 때까지 기다려야 화면이 살아난 뒤에 답을 넣는다
const open = async (p) => {
	await b.go(p, 1000);
	for (let i = 0; i < 40; i++) {
		if (await b.ev(`if (document.querySelector('.hint-box')) return true; document.querySelector('.hint-btn')?.click(); return false;`)) return;
		await sleep(250);
	}
	ok(p + ' 화면이 살아난다', false, '10초 동안 힌트가 안 열림');
};

await b.viewport(320, 740);
await open('/q/nm-4100-trap');
let m = await see();
ok('둘째 힌트는 틀리기 전에는 기다린다', /초 뒤 힌트/.test(m.hint), m.hint);
m = await type('1234');
ok('아무 오답은 예전 문구 그대로', /아직이에요/.test(m.t) && !/함정/.test(m.t), JSON.stringify(m));
ok('오답 뒤에는 둘째 힌트가 열린다(예전 그대로)', /힌트 보기 \(2/.test(m.hint), m.hint);
m = await type('5000');
ok('5000에는 까닭이 뜬다', /함정에 걸린 답이에요/.test(m.t) && !m.ok, JSON.stringify(m));
ok('320px에서 넘치지 않는다', m.over <= 0, JSON.stringify(m));
await b.shot(OUT + 'wrongnote-320.jpg');
m = await type('4100');
ok('이어서 맞히면 정답으로 받는다', m.ok && /맞혔어요/.test(m.t), JSON.stringify(m));

// 숫자가 가까워 예전에는 「거의 다 왔어요」가 뜨던 답
await open('/q/sh-rotate-180');
m = await type('97');
ok('적지 않은 가까운 답은 「거의 다 왔어요」 그대로', /거의 다 왔어요/.test(m.t), JSON.stringify(m));
m = await type('89');
ok('89는 까닭이 「거의 다 왔어요」보다 먼저다', /앞뒤 순서도/.test(m.t) && !/거의/.test(m.t), JSON.stringify(m));

await open('/q/nm-percent-updown');
await b.ev(`[...document.querySelectorAll('.choice')].find((x) => /원래 가격 그대로/.test(x.innerText)).click(); return 1;`);
await sleep(600);
m = await see();
ok('보기형도 첫 오답에 까닭이 뜨고 한 번 더 고를 수 있다', /오른 뒤의 가격/.test(m.t) && !(await b.ev(`return document.querySelector('.choice').disabled;`)), JSON.stringify(m));
await b.ev(`[...document.querySelectorAll('.choice')].find((x) => /비싸다/.test(x.innerText)).click(); return 1;`);
await sleep(600);
m = await see();
ok('두 번째 오답이면 예전처럼 정답을 보여 준다', /정답을 확인했어요/.test(m.t), JSON.stringify(m));

console.log('오류', b.errors.length ? b.errors : '없음');
await b.close();
if (bad || b.errors.length) process.exitCode = 1;
