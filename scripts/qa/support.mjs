import { launch, sleep } from './cdp.mjs';
// 후원 시트(12/2) — 헤더 버튼 · 시트 열림 · 계좌 글자 · 복사 · 좁은 화면 넘침
const ACCOUNT = '3333-01-6238718';
const b = await launch('support');
const fails = [];
const check = (ok, msg) => { console.log(`${ok ? '통과' : '실패'} ${msg}`); if (!ok) fails.push(msg); };

for (const w of [375, 320]) {
	await b.viewport(w, 812);
	await b.go('/', 2500);
	const r = await b.ev(`const s = document.querySelector('header .sbtn'); const r = s && s.getBoundingClientRect();
		return { has: !!s, vis: !!r && r.width > 0 && r.height >= 28 && r.right <= innerWidth,
			logo: !!document.querySelector('header .logo'), over: document.documentElement.scrollWidth - innerWidth };`);
	check(r.has && r.vis, `${w}px 버튼 보임 · 높이 28 이상 · 화면 안`);
	check(r.logo, `${w}px header .logo 그대로`);
	check(r.over <= 0, `${w}px 가로 넘침 없음(${r.over})`);
}

// 수화 전 누름은 사라질 수 있어 열릴 때까지 최대 세 번 누른다
let s = { open: false, n: '' };
for (let i = 0; i < 3 && !s.open; i++) {
	await b.ev(`document.querySelector('header .sbtn').click(); return 1;`); await sleep(1000);
	s = await b.ev(`const sh = [...document.querySelectorAll('.sheet.show')].find((x) => x.textContent.includes('${ACCOUNT}'));
		return { open: !!sh, n: sh ? sh.querySelector('.num')?.textContent.trim() : '' };`);
}
check(s.open && s.n === ACCOUNT, '시트 열림 · 계좌 글자');

// 복사 — clipboard API 경로(값 가로채기)
const c1 = await b.ev(`window.__cp = ''; navigator.clipboard.writeText = async (t) => { window.__cp = t; };
	[...document.querySelectorAll('.sheet.show .send')].pop().click(); await new Promise((r) => setTimeout(r, 300));
	return { v: window.__cp, t: [...document.querySelectorAll('.sheet.show .send')].pop().textContent.trim() };`);
check(c1.v === ACCOUNT && c1.t === '복사했어요', `복사 값 · 문구(${c1.v} · ${c1.t})`);

// 폴백 — clipboard API가 없을 때도 오류 없이 결과 문구가 나온다
const c2 = await b.ev(`navigator.clipboard.writeText = () => Promise.reject(new Error('x'));
	[...document.querySelectorAll('.sheet.show .send')].pop().click(); await new Promise((r) => setTimeout(r, 300));
	const t = [...document.querySelectorAll('.sheet.show .send')].pop().textContent.trim();
	const e = document.querySelector('.sheet.show .err');
	return { t, err: e ? e.textContent.trim() : '' };`);
check(c2.t === '복사했어요' || c2.err.length > 0, `폴백 결과 문구(${c2.t}${c2.err ? ' · ' + c2.err : ''})`);

// 스스로 뜨지 않는다 — 새로 열면 시트가 닫혀 있다
await b.go('/', 2500);
const auto = await b.ev(`return [...document.querySelectorAll('.sheet.show')].some((x) => x.textContent.includes('${ACCOUNT}'));`);
check(!auto, '첫 화면에서 스스로 안 뜸');

await b.close();
console.log('오류', b.errors.length ? b.errors : '없음');
if (fails.length || b.errors.length) process.exitCode = 1;
