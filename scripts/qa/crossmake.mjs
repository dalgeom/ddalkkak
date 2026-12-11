// 낱말퍼즐 만들기(/crossword/make, 2026-12-11) — 예시 버튼으로 판이 나오는지(양성), 엇갈림, 사전 초안 표시와 편집,
// 가로 넘침, 인쇄할 때 학습지만 보이는지, 화면 · 인쇄지 출처 문구.
import { launch, sleep, OUT } from './cdp.mjs';
const b = await launch('crossmake');
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };
const until = async (cond) => { for (let i = 0; i < 50; i++) { if (await b.ev(`return !!(${cond});`)) return true; await sleep(300); } return false; };
const over = () => b.ev(`return document.documentElement.scrollWidth - innerWidth;`);

for (const [w, h] of [[390, 844], [320, 568], [1280, 720]]) {
	await b.viewport(w, h, w < 1000);
	await b.go('/crossword/make', 800);
	await until(`document.querySelector('.exq')`);
	await sleep(300);
	await b.ev(`document.querySelector('.exq').click(); return 1;`);
	const made = await until(`document.querySelectorAll('.board .cell').length > 0 && document.querySelectorAll('.clues li').length === 8`);
	const st = await b.ev(`return {
		cells: document.querySelectorAll('.board .cell').length,
		clues: document.querySelectorAll('.clues li').length,
		title: document.querySelector('.res .sh')?.innerText ?? '',
		drafts: document.querySelectorAll('.clues .dr').length,
		filled: [...document.querySelectorAll('.clues .ci')].filter(e => e.value.trim()).length,
		src: /한국어기초사전/.test(document.body.innerText) && !!document.querySelector('a[href*="by-sa/2.0/kr"]') };`);
	const cross = Number((st.title.match(/엇갈린 칸 (\d+)/) ?? [])[1] ?? 0);
	ok(`${w} 예시 → 판 · 낱말 8개 열쇠`, made && st.cells > 0 && st.clues === 8, JSON.stringify(st));
	ok(`${w} 엇갈린 칸 1개 이상`, cross >= 1, st.title);
	ok(`${w} 빈 열쇠에 사전 초안 · 표시`, st.drafts >= 1 && st.filled >= 4, `초안 ${st.drafts} · 채움 ${st.filled}`);
	ok(`${w} 화면 출처 문구`, st.src);
	// 초안 하나를 고쳐 쓰면 그 낱말의 표시가 사라진다
	const ed = await b.ev(`
		const li = [...document.querySelectorAll('.clues li')].find(l => l.querySelector('.dr'));
		const inp = li.querySelector('.ci'); inp.value = '고쳐 쓴 열쇠'; inp.dispatchEvent(new Event('input', { bubbles: true }));
		await new Promise(r => setTimeout(r, 200));
		return { gone: !li.querySelector('.dr'), left: document.querySelectorAll('.clues .dr').length, val: inp.value };`);
	ok(`${w} 초안을 고치면 표시가 사라짐`, ed.gone && ed.left === st.drafts - 1 && ed.val === '고쳐 쓴 열쇠', JSON.stringify(ed));
	const sheet = await b.ev(`const s = document.querySelector('body > .print-sheet'); return { boards: s?.querySelectorAll('.p-board').length, brk: !!s?.querySelector('.p-break'), mine: /고쳐 쓴 열쇠/.test(s?.innerText ?? ''), src: /한국어기초사전/.test(s?.innerText ?? '') };`);
	ok(`${w} 인쇄지 — 문제 판 · 답 판 · 쪽 나눔 · 고친 열쇠 · 출처`, sheet.boards === 2 && sheet.brk && sheet.mine && sheet.src, JSON.stringify(sheet));
	ok(`${w} 가로 넘침 없음`, (await over()) <= 0, String(await over()));
	await b.ev(`document.querySelector('.res').scrollIntoView(); return 1;`);
	await b.shot(`${OUT}crossmake-${w}.jpg`);
	await b.send('Emulation.setEmulatedMedia', { media: 'print' });
	const pr = await b.ev(`const s = document.querySelector('body > .print-sheet'); return { sheet: getComputedStyle(s).display !== 'none', app: [...document.body.children].filter(e => e !== s && getComputedStyle(e).display !== 'none' && e.offsetHeight > 0).length };`);
	await b.send('Emulation.setEmulatedMedia', { media: '' });
	ok(`${w} 인쇄할 때 학습지만 보임`, pr.sheet && pr.app === 0, JSON.stringify(pr));
}

// 들어가는 길 — 낱말퍼즐 쪽 · 도구 모음
await b.viewport(390, 844, true);
await b.go('/crossword', 1200);
ok('낱말퍼즐 쪽에 만들기 입구', await b.ev(`return !!document.querySelector('a[href="/crossword/make"]');`));
await b.go('/tools', 1200);
ok('도구 모음에 만들기 카드', await b.ev(`return !!document.querySelector('a[href="/crossword/make"]');`));

await b.close();
console.log('오류', b.errors.length ? b.errors : '없음');
if (fail || b.errors.length) process.exitCode = 1;
