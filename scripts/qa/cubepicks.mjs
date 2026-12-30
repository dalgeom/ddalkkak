// /cubenet 「전개도 문제 6개」(2026-12-30) — 원본 HTML에 정답과 풀이 6개 · 맞히면 풀이가 열림 · 두 번 틀리면 정답과 풀이 · 단계 도전과 공간지각 화면의 기본 해설은 그대로 · 폭.
import { launch, OUT } from './cdp.mjs';
const BASE = process.env.QA_BASE || 'https://ddalkkak.app';
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };

const html = (await (await fetch(BASE + '/cubenet')).text()).replace(/<script[\s\S]*?<\/script>/g, '');
const answers = (html.match(/class="pans[ "]/g) || []).length;
ok('원본 HTML에 정답과 풀이 6개', answers === 6 && (html.match(/시계 방향으로 /g) || []).length >= 6, `정답 ${answers}`);

const b = await launch('cubepicks');
// 단추에 누름 처리가 붙을 때까지 기다린다(개발 서버는 들쭉날쭉하다)
const open = async (path, sel) => {
	await b.go(path, 200);
	const ready = await b.ev(`
		const on = () => { const c = document.querySelector('${sel}'); return !!c && Object.getOwnPropertySymbols(c).some((k) => k.description === 'events'); };
		for (let i = 0; i < 100 && !on(); i++) await new Promise((r) => setTimeout(r, 100));
		await new Promise((r) => setTimeout(r, 400)); return on();`);
	if (!ready) ok(`${path} 화면이 눌릴 준비가 됨`, false, '10초 넘게 기다림');
};
for (const [w, h] of [[390, 844], [320, 568], [1280, 900]]) {
	await b.viewport(w, h, w < 700);
	await open('/cubenet', '.picks .opt');
	const r = await b.ev(`
		const L = [...document.querySelectorAll('.picks li')], wait = (ms) => new Promise((r) => setTimeout(r, ms));
		const ans = L.map((l) => 'ABCD'.indexOf(l.querySelector('.pans b').textContent.trim()));
		const shut = L.every((l) => !l.querySelector('details').open);
		for (const [i, l] of L.entries()) {
			const o = [...l.querySelectorAll('.opt')];
			if (i % 2 === 0) o[ans[i]].click();
			else { const w = [0, 1, 2, 3].filter((k) => k !== ans[i]); o[w[0]].click(); await wait(60); o[w[1]].click(); }
			await wait(60);
		}
		await wait(700);
		return { n: L.length, shut, open: L.every((l) => l.querySelector('details').open),
			msg: L.map((l) => l.querySelector('.msg')?.textContent.trim()), right: L.every((l, i) => l.querySelectorAll('.opt')[ans[i]].classList.contains('ok')),
			extra: document.querySelectorAll('.picks .explain, .picks .qtext').length, over: document.documentElement.scrollWidth - innerWidth,
			cut: [...document.querySelectorAll('.picks h2, .picks h3, .picks p, .picks summary, .picks .opt')].filter((e) => e.scrollWidth > e.clientWidth + 1).length };`);
	ok(`${w} 여섯 문제 — 처음엔 풀이가 닫혀 있고, 끝나면 열리며 정답 보기에 표시`, r.n === 6 && r.shut && r.open && r.right && !r.extra, `n ${r.n} · 겹친 해설 ${r.extra}`);
	ok(`${w} 맞히면 딸깍, 두 번 틀리면 정답 확인`, r.msg.every((m, i) => (i % 2 ? /정답을 확인/ : /딸깍/).test(m ?? '')), r.msg.join(' / '));
	ok(`${w} 옆으로 넘치거나 잘린 글 없음`, r.over <= 0 && !r.cut, `넘침 ${r.over} · 잘림 ${r.cut}`);
	await b.ev(`document.querySelector('.picks').scrollIntoView(); return 1;`);
	await b.shot(OUT + `cubepicks-${w}.jpg`);
	await b.ev(`document.querySelectorAll('.picks li')[4].scrollIntoView(); scrollBy(0, -70); return 1;`);
	await b.shot(OUT + `cubepicks-5-${w}.jpg`);
}
// 같은 부품을 쓰는 단계 도전은 질문 줄과 기본 해설이 그대로 나와야 한다
await b.viewport(390, 844, true);
await open('/cubenet/stages/2-1', '.opt');
const st = await b.ev(`const q = !!document.querySelector('.qtext'); for (let i = 0; i < 4 && !document.querySelector('.explain'); i++) { document.querySelectorAll('.opt')[i]?.click(); await new Promise((r) => setTimeout(r, 150)); } return { q, e: document.querySelector('.explain')?.innerText.slice(0, 40) };`);
ok('단계 도전 화면은 질문 줄과 기본 해설이 그대로', st.q && /마주 보는 면/.test(st.e ?? ''), st.e);
await b.close();
console.log(fail ? `실패 ${fail}` : '모두 통과');
process.exit(fail ? 1 : 0);
