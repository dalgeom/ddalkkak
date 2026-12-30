// /matchstick 「성냥개비 문제 모음 10개」(2026-12-30) — 원본 HTML에 문제 · 정답 10개 · 정답 열기 · 직접 옮겨 보기로 그 식이 열림 · 나오면 보던 자리 · 폭.
import { launch, OUT } from './cdp.mjs';
const BASE = process.env.QA_BASE || 'https://ddalkkak.app';
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };

const html = (await (await fetch(BASE + '/matchstick')).text()).replace(/<script[\s\S]*?<\/script>/g, '');
const answers = (html.match(/class="pans[ "]/g) || []).length;
ok('원본 HTML에 문제 그림 10개와 정답 10개', (html.match(/id="pick-\d+"/g) || []).length === 10 && answers === 10, `정답 ${answers}`);

const b = await launch('matchpicks');
// 개발 서버는 화면이 눌리기까지 시간이 들쭉날쭉하다 — 단추에 누름 처리가 붙을 때까지 기다린다
const open = async () => {
	await b.go('/matchstick', 200);
	const ready = await b.ev(`
		const on = () => { const c = document.querySelector('.ptry'); return !!c && Object.getOwnPropertySymbols(c).some((k) => k.description === 'events'); };
		for (let i = 0; i < 100 && !on(); i++) await new Promise((r) => setTimeout(r, 100));
		await new Promise((r) => setTimeout(r, 500)); return on();`);
	if (!ready) ok('화면이 눌릴 준비가 됨', false, '10초 넘게 기다림');
};
for (const [w, h] of [[390, 844], [320, 568], [1280, 900]]) {
	await b.viewport(w, h, w < 700);
	await open();
	const st = await b.ev(`
		const L = [...document.querySelectorAll('.picks li')];
		for (const l of L) l.querySelector('summary').click();
		await new Promise((r) => setTimeout(r, 2200));
		return { n: L.length, boards: L.map((l) => l.querySelectorAll('.mboard').length), over: document.documentElement.scrollWidth - innerWidth,
			cut: [...document.querySelectorAll('.picks h3, .picks p, .picks button, .picks summary')].filter((e) => e.scrollWidth > e.clientWidth + 1).length,
			small: [...document.querySelectorAll('.picks button, .picks summary')].filter((e) => e.getBoundingClientRect().height < 44).length };`);
	ok(`${w} 열 문제 모두 정답을 열면 답 그림이 나옴`, st.n === 10 && st.boards.every((x) => x === 2), st.boards.join(' '));
	ok(`${w} 옆으로 넘치거나 잘린 글 · 44px보다 낮은 단추 없음`, st.over <= 0 && !st.cut && !st.small, `넘침 ${st.over} · 잘림 ${st.cut} · 낮음 ${st.small}`);
	await b.ev(`document.querySelector('.picks').scrollIntoView(); return 1;`);
	await b.shot(OUT + `matchpicks-${w}.jpg`);
	await b.ev(`document.querySelector('#pick-9').scrollIntoView({ block: 'center' }); return 1;`);
	await b.shot(OUT + `matchpicks-9-${w}.jpg`);
}
await b.viewport(390, 844, true);
for (const no of [2, 9]) {
	await open();
	const r = await b.ev(`
		const li = document.querySelector('#pick-${no}');
		const want = li.querySelector('.mboard .sr-only').textContent.trim();
		li.querySelector('.ptry').click(); await new Promise((r) => setTimeout(r, 700));
		const got = document.querySelector('.mboard .sr-only')?.textContent.trim();
		const board = document.querySelector('.mboard')?.getBoundingClientRect();
		const seen = !!board && board.top >= 0 && board.bottom <= innerHeight, menu = !!document.querySelector('.picks');
		history.back(); await new Promise((r) => setTimeout(r, 900));
		const back = document.querySelector('#pick-${no}')?.getBoundingClientRect();
		return { want, got, seen, menu, back: !!back && back.top < innerHeight && back.bottom > 0 };`);
	ok(`문제 ${no} 직접 옮겨 보기 — 그 식이 판에 놓이고 화면 안에 보임`, r.want === r.got && r.seen && !r.menu, `${r.want} / ${r.got}`);
	ok(`문제 ${no} 뒤로가기 — 보던 문제 자리로`, r.back);
}
await b.close();
console.log(fail ? `실패 ${fail}` : '모두 통과');
process.exit(fail ? 1 : 0);
