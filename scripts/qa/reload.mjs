// 진행 화면에서 새로고침하고 다시 시작해도 뒤로가기로 닫히는지(2026-12-30).
// 새로고침한 방문 기록에 「진행 중」 표시가 남아, 뒤로 가면 그 표시로 돌아와 화면이 안 닫히던 결함.
import { launch } from './cdp.mjs';
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };
const PAGES = [
	['/four-letters', '.setup .start'],
	['/chosung/show', 'button.cta'],
	['/trivia/show', 'button.cta'],
	['/matchstick/make', '.dock .db', '/matchstick/make?q=6%2B3%3D9&r=move1']
];
const b = await launch('reload');
await b.viewport(390, 844, true);
const wait = (cond) => b.ev(`for (let i = 0; i < 80 && !(${cond}); i++) await new Promise((r) => setTimeout(r, 100)); await new Promise((r) => setTimeout(r, 250)); return !!(${cond});`);
for (const [path, q, url] of PAGES) {
	const start = async () => {
		await b.go(url ?? path, 200);
		const ready = await wait(`(() => { const c = document.querySelector('${q}'); return c && !c.disabled && Object.getOwnPropertySymbols(c).some((k) => k.description === 'events'); })()`);
		if (ready) await b.ev(`document.querySelector('${q}').click(); return 1;`);
		return ready && (await wait(`document.querySelector('[role="dialog"].stage')`));
	};
	const a = await start();
	const again = await start();
	await b.ev(`history.back(); return 1;`);
	const closed = await wait(`!document.querySelector('[role="dialog"].stage')`);
	const at = await b.ev(`return location.pathname;`);
	ok(`${path} — 새로고침 뒤 다시 시작해도 뒤로가기로 닫힘`, a && again && closed && at === path, JSON.stringify({ a, again, closed, at }));
}
await b.close();
console.log(fail ? `실패 ${fail}` : '모두 통과');
process.exit(fail ? 1 : 0);
