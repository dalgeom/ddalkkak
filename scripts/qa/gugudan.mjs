// 구구단(/gugudan, 2026-12-30) — 고르기 · 빈칸 두 방식 · 틀린 칸이 끝에 한 번 더 · 기록 · 표 72칸 · 별 여덟 · 인쇄 한 장 · 폭.
import { launch, sleep, OUT } from './cdp.mjs';
const b = await launch('gugudan');
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };
const until = async (cond) => { for (let i = 0; i < 60; i++) { if (await b.ev(`return !!(${cond});`)) return true; await sleep(100); } return false; };
const press = (t) => b.ev(`const x = [...document.querySelectorAll('.proot button')].find((n) => n.innerText.trim().startsWith(${JSON.stringify(t)})); x?.click(); return !!x;`);
const over = () => b.ev(`return document.documentElement.scrollWidth - innerWidth;`);
const cut = () => b.ev(`return [...document.querySelectorAll('.proot button, .ask, .tcard li')].filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').map((e) => e.innerText.slice(0, 20));`);
// 지금 문제를 읽어 답(또는 틀린 답)을 누른다
const answer = (right) => b.ev(`const t = document.querySelector('.ask').innerText.replace(/\\s+/g, ''); const m = t.match(/^(\\d+)×(\\d+|\\?)=(\\d+|\\?)$/); if (!m) return 'x ' + t;
	const a = m[2] === '?' ? Number(m[3]) / Number(m[1]) : Number(m[1]) * Number(m[2]);
	const k = [...document.querySelectorAll('.key')].find((x) => (Number(x.innerText) === a) === ${right}); k.click(); return t;`);

for (const [w, h] of [[390, 844], [320, 568]]) {
	await b.viewport(w, h, true);
	await b.go('/gugudan', 1200);
	await b.ev(`localStorage.removeItem('ddal.gugudan.best'); return 1;`);
	// 화면은 살아날 때 기록을 한 번만 읽는다 — 지운 뒤 다시 열어야 앞 폭의 기록이 안 남는다(남으면 더 느린 판에 「새 기록」이 안 뜨는 게 맞다)
	await b.go('/gugudan', 1200);
	// 화면이 살아난 뒤에 잰다 — 단추를 눌러 고른 표시가 바뀔 때까지
	await until(`(() => { const x = [...document.querySelectorAll('.dans button')]; x[1].click(); return x[1].getAttribute('aria-pressed') === 'true'; })()`);
	ok(`${w} 앞 폭의 기록이 남지 않음`, !/최고 기록/.test(await b.ev(`return document.querySelector('.best').innerText;`)));
	const c = await b.ev(`return { li: document.querySelectorAll('.tcard li').length, bad: [...document.querySelectorAll('.tcard li')].filter((x) => { const n = x.innerText.match(/\\d+/g).map(Number); return n[0] * n[1] !== n[2]; }).length, start: Math.round(document.querySelector('.start').getBoundingClientRect().bottom) };`);
	ok(`${w} 표 72칸이 모두 맞음`, c.li === 72 && c.bad === 0, JSON.stringify(c));
	if (w === 390) ok('390 시작 단추가 첫 화면에 보임', c.start < h, `${c.start}/${h}`);
	ok(`${w} 표지 넘침 · 잘림 없음`, (await over()) <= 0 && (await cut()).length === 0, JSON.stringify(await cut()));
	await b.shot(`${OUT}gugudan-cover-${w}.jpg`);

	// 별 여덟 — 이어지는 자리 수
	const len = [];
	for (let d = 2; d <= 9; d++) { await b.ev(`[...document.querySelectorAll('.sdans button')].find((x) => x.innerText.trim() === '${d}단').click(); return 1;`); await sleep(80); len.push(await b.ev(`return document.querySelector('.trace').getAttribute('d').split('L').length - 1;`)); }
	ok(`${w} 별 — 2~9단 이은 선 수`, len.join() === '5,10,5,2,5,10,5,10', len.join());

	// 7단 고르기 — 둘째 문제만 틀리면 그 칸이 끝에 한 번 더
	await press('7단');
	ok(`${w} 시작 단추에 고른 단`, await press('7단 10문제 시작'));
	await until(`document.querySelector('.ask')`);
	const seen = [];
	for (let i = 0; i < 11; i++) {
		ok(`${w} ${i + 1}번째 화면`, await until(`!document.querySelector('.key').disabled`), '');
		seen.push(await answer(i !== 1));
		if (i === 1) {
			await sleep(150);
			const t = await b.ev(`return { tell: document.querySelector('.tell').innerText, good: document.querySelectorAll('.key.good').length, miss: document.querySelectorAll('.key.miss').length };`);
			ok(`${w} 틀리면 까닭 · 정답 칸 표시`, /7/.test(t.tell) && t.good === 1 && t.miss === 1, JSON.stringify(t));
			await b.shot(`${OUT}gugudan-wrong-${w}.jpg`);
			await press('다음 문제');
		}
		await sleep(650);
	}
	ok(`${w} 틀린 칸이 끝에 다시 나옴`, seen[10] === seen[1] && seen.every((x) => x.startsWith('7×')), seen.join(' '));
	ok(`${w} 결과 9 / 10 · 새 기록 · 헷갈린 칸 하나`, (await until(`document.querySelector('.score')`)) && (await b.ev(`return document.querySelector('.score b').innerText === '9' && !!document.querySelector('.stamp') && document.querySelectorAll('.review li').length === 1;`)));
	ok(`${w} 결과 넘침 없음`, (await over()) <= 0);
	await sleep(500);
	await b.shot(`${OUT}gugudan-done-${w}.jpg`);

	// 빈칸 — 섞어서 모두 맞히기
	await press('다른 단 고르기'); await sleep(200);
	ok(`${w} 기록이 표지에 남음`, await b.ev(`return /한 번에 9개/.test(document.querySelector('.best').innerText);`));
	await press('섞어서'); await press('7 × ? = 42'); await press('섞어서 10문제 시작');
	await until(`document.querySelectorAll('.key').length === 9`);
	await b.shot(`${OUT}gugudan-blank-${w}.jpg`);
	for (let i = 0; i < 10; i++) { await until(`document.querySelector('.key') && !document.querySelector('.key').disabled`); await answer(true); await sleep(650); }
	ok(`${w} 빈칸 — 10 / 10이면 헷갈린 칸 없음`, (await until(`document.querySelector('.score')`)) && (await b.ev(`return document.querySelector('.score b').innerText === '10' && !document.querySelector('.review') && !!document.querySelector('.clean');`)));
	const ev = await b.ev(`return (window.dataLayer ?? []).map((x) => x[1]).filter((x) => /gugudan/.test(x));`);
	ok(`${w} gugudan_start · gugudan_done 두 번씩`, ev.filter((x) => x === 'gugudan_start').length === 2 && ev.filter((x) => x === 'gugudan_done').length === 2, ev.join());
}

// 인쇄 — 표만 A4 한 장
const MM = 96 / 25.4;
await b.viewport(794, 1123);
await b.go('/gugudan', 1000);
await b.send('Emulation.setEmulatedMedia', { media: 'print' });
await sleep(200);
const p = await b.ev(`const s = document.querySelector('.print-sheet'); return { n: s.querySelectorAll('.pc span').length, h: s.getBoundingClientRect().height, other: [...document.body.children].filter((e) => e !== s && getComputedStyle(e).display !== 'none' && !/SCRIPT|STYLE/.test(e.tagName)).length };`);
ok('인쇄 — 72칸 · A4 한 장 안 · 표만', p.n === 72 && p.h < 269 * MM && p.other === 0, `${Math.round(p.h / MM)}mm · ${JSON.stringify(p)}`);
await b.shot(`${OUT}gugudan-print.jpg`);
await b.send('Emulation.setEmulatedMedia', { media: '' });

// 움직임 끔 — 별이 멈춘 그림으로도 다 보인다
await b.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await b.go('/gugudan', 800);
ok('움직임을 꺼도 별이 다 그려져 있음', await b.ev(`const s = getComputedStyle(document.querySelector('.trace')); return s.animationName === 'none' && parseFloat(s.strokeDashoffset) === 0;`));

ok('콘솔 오류 없음', b.errors.length === 0, b.errors.slice(0, 2).join(' | '));
await b.close();
console.log(fail ? `실패 ${fail}` : '모두 통과');
process.exit(fail ? 1 : 0);
