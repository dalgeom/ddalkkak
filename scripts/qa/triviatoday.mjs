// /trivia 날마다 바뀌는 20문제(2026-12-30) — 날짜 · 정답과 해설이 HTML에 · 고르면 몇 개 맞혔는지 · 다시 열면 이어짐 · 어제 답은 무시 · 끝 상자 · 폭.
import { launch, OUT } from './cdp.mjs';
const BASE = process.env.QA_BASE || 'https://ddalkkak.app';
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };
const KEY = 'ddal.trivia.today';

// 1. 원본 HTML — 로봇이 읽는 글
const kst = new Date(Date.now() + 9 * 3600e3);
const label = `${kst.getUTCMonth() + 1}월 ${kst.getUTCDate()}일`;
const html = await (await fetch(BASE + '/trivia')).text();
const body = html.replace(/<script[\s\S]*?<\/script>/g, '');
ok('원본 HTML에 오늘 날짜(한국)와 20문제', body.includes(`${label} 상식 퀴즈 20문제`) && (body.match(/class="sample/g) || []).filter((x) => x).length >= 20, label);
// 해설 글에도 「정답은」이 있으므로 답 상자(class="ans")로 센다
const answers = (body.match(/class="ans[ "]/g) || []).length;
ok('원본 HTML에 정답 20개', answers === 20, String(answers));
ok('안내 글에 날마다 바뀐다는 말', body.includes('밤 12시가 지나면 새 문제로 바뀌어요'));

const b = await launch('triviatoday');
// 개발 서버는 화면이 눌리기까지 1.5~4.3초로 들쭉날쭉하다 — 고정 시간 대신 보기 단추에 누름 처리가 붙을 때까지 기다린다
const open = async () => {
	await b.go('/trivia', 200);
	const ready = await b.ev(`
		const on = () => { const c = document.querySelector('.samples .choice'); return !!c && Object.getOwnPropertySymbols(c).some((k) => k.description === 'events'); };
		for (let i = 0; i < 100 && !on(); i++) await new Promise((r) => setTimeout(r, 100));
		await new Promise((r) => setTimeout(r, 300));
		return on();`);
	if (!ready) ok('화면이 눌릴 준비가 됨', false, '10초 넘게 기다림');
};
for (const [w, h] of [[390, 844], [320, 568]]) {
	await b.viewport(w, h, true);
	await open();
	await b.ev(`localStorage.removeItem('${KEY}'); return 1;`);
	await open();
	ok(`${w} 처음엔 고른 답이 없음`, (await b.ev(`return document.querySelectorAll('.verdict').length;`)) === 0);

	// 첫 문제는 맞히고 둘째는 틀린다
	const two = await b.ev(`
		const S = [...document.querySelectorAll('.samples .sample')];
		const hit = (s, right) => { const a = s.querySelector('.ans b').textContent.trim(); const c = [...s.querySelectorAll('.choice')].find((x) => (x.textContent.trim().slice(1).trim() === a) === right); c.click(); };
		hit(S[0], true); hit(S[1], false); await new Promise((r) => setTimeout(r, 300));
		return S.slice(0, 2).map((s) => s.querySelector('.verdict').innerText.replace(/\\s+/g, ' '));`);
	ok(`${w} 맞힌 문제와 틀린 문제의 말 · 2개 풀고 1개 맞힘`, /딸깍/.test(two[0]) && /아쉬워요/.test(two[1]) && two.every((x) => x.includes('2개 풀고 1개 맞힘')), two.join(' / '));

	await open();
	const back = await b.ev(`return [...document.querySelectorAll('.verdict')].map((x) => x.innerText.replace(/\\s+/g, ' '));`);
	ok(`${w} 다시 열면 이어짐`, back.length === 2 && back[0].includes('2개 풀고 1개 맞힘'), back.join(' / '));

	// 어제 답이 남아 있으면 버린다
	await b.ev(`const o = JSON.parse(localStorage.getItem('${KEY}')); o.day -= 1; localStorage.setItem('${KEY}', JSON.stringify(o)); return 1;`);
	await open();
	ok(`${w} 어제 날짜로 남은 답은 무시`, (await b.ev(`return document.querySelectorAll('.verdict').length;`)) === 0);
	await b.ev(`localStorage.setItem('${KEY}', '{깨진 값'); return 1;`);
	await open();

	const end = await b.ev(`
		const before = !!document.querySelector('.done');
		[...document.querySelectorAll('button')].find((x) => /모두 보기/.test(x.textContent))?.click();
		for (const s of document.querySelectorAll('.samples .sample')) { const a = s.querySelector('.ans b').textContent.trim(); [...s.querySelectorAll('.choice')].find((x) => x.textContent.trim().slice(1).trim() === a).click(); await new Promise((r) => setTimeout(r, 30)); }
		await new Promise((r) => setTimeout(r, 400));
		const d = document.querySelector('.done'); d?.scrollIntoView({ block: 'center' });
		return { before, text: d?.innerText.replace(/\\s+/g, ' '), over: document.documentElement.scrollWidth - innerWidth, cut: [...document.querySelectorAll('.choice, .done, .verdict')].filter((e) => e.scrollWidth > e.clientWidth + 1).length };`);
	ok(`${w} 깨진 값이어도 열리고, 다 풀면 끝 상자에 20문제 중 20개`, !end.before && /20문제 중 20개 맞혔어요/.test(end.text ?? ''), end.text);
	ok(`${w} 옆으로 넘치거나 잘린 글 없음`, end.over <= 0 && end.cut === 0, `넘침 ${end.over} · 잘림 ${end.cut}`);
	await b.shot(OUT + `triviatoday-${w}.jpg`);
	await b.ev(`document.querySelector('.samples').scrollIntoView(); scrollBy(0, -110); return 1;`);
	await b.shot(OUT + `triviatoday-top-${w}.jpg`);
}
await b.close();
console.log(fail ? `실패 ${fail}` : '모두 통과');
process.exit(fail ? 1 : 0);
