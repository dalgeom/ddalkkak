// /four-letters 네 글자 이어 말하기(2026-12-30) — 제시어 HTML · 시간이 끝나면 답 · 판정 셈 · 뒤로가기 · 키 · 새로 섞기 · 인쇄 · 폭.
import { launch, OUT } from './cdp.mjs';
import { writeFileSync } from 'node:fs';
const BASE = process.env.QA_BASE || 'https://ddalkkak.app';
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };

const html = (await (await fetch(BASE + '/four-letters')).text()).replace(/<script[\s\S]*?<\/script>/g, '').replace(/<!--.*?-->/g, '');
const main = html.replace(/<[^>]+>/g, '');
ok('원본 HTML에 제시어 · 속담 · 센 수', ['고속버스', '일석이조', '김치찌개', '네덜란드', '티끌 모아', '2,777개', '1,910가지', '고무장갑'].every((x) => main.includes(x)));
ok('제목과 H1에 「초성」 없음', !/초성/.test(html.match(/<title>[^<]*/)[0] + html.match(/<h1[\s\S]*?<\/h1>/)[0]));

const b = await launch('four');
const sleep = (ms) => b.ev(`await new Promise((r) => setTimeout(r, ${ms})); return 1;`);
const click = (t, box = 'document') => b.ev(`const e = [...${box}.querySelectorAll('button')].find((x) => x.innerText.trim().startsWith(${JSON.stringify(t)})); if (!e) return false; e.click(); await new Promise((r) => setTimeout(r, 120)); return true;`);
const st = () => b.ev(`const s = document.querySelector('.stage'); if (!s) return null; const g = (q) => s.querySelector(q)?.innerText.trim() ?? ''; return { pos: g('.pos'), cue: g('.cue'), rest: g('.rest'), meta: g('.meta'), ready: !!s.querySelector('.ready'), big: g('.big'), missed: [...s.querySelectorAll('.missed li')].map((x) => x.innerText.trim()), btn: [...s.querySelectorAll('.ctl button')].map((x) => x.innerText.trim()) };`);
const untilAsk = async () => { for (let i = 0; i < 40; i++) { const s = await st(); if (s && !s.ready) return s; await sleep(100); } return null; };
const key = (k) => b.ev(`document.activeElement?.blur(); window.dispatchEvent(new KeyboardEvent('keydown', { key: ${JSON.stringify(k)}, bubbles: true, cancelable: true })); await new Promise((r) => setTimeout(r, 120)); return 1;`).catch(() => 0);
const open = async () => {
	await b.go('/four-letters', 200);
	const ready = await b.ev(`const on = () => { const c = document.querySelector('.setup .start'); return !!c && Object.getOwnPropertySymbols(c).some((k) => k.description === 'events'); }; for (let i = 0; i < 100 && !on(); i++) await new Promise((r) => setTimeout(r, 100)); await new Promise((r) => setTimeout(r, 300)); return on();`);
	if (!ready) ok('화면이 눌릴 준비가 됨', false, '10초 넘게 기다림');
};
const fit = () => b.ev(`const s = document.querySelector('.stage'); const W = innerWidth, H = innerHeight; const out = [...s.querySelectorAll('.word, .meta, .also, .ctl button, .tool, .big, .missed li')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.left < -1 || r.right > W + 1 || r.bottom > H + 1 || r.top < -1); }).map((e) => e.className + ' ' + e.innerText.slice(0, 20)); const w = s.querySelector('.word')?.getBoundingClientRect(), m = s.querySelector('.meta')?.getBoundingClientRect(); return { out, hit: !!w && !!m && w.bottom > m.top + 1, low: [...s.querySelectorAll('button')].filter((e) => e.getBoundingClientRect().height < 44).length };`);

for (const [w, h] of [[390, 844], [320, 568], [1280, 900], [844, 390]]) {
	await b.viewport(w, h, w < 900);
	await open();
	const c = await b.ev(`return { over: document.documentElement.scrollWidth - innerWidth, low: [...document.querySelectorAll('.setup button, .printrow button')].filter((e) => e.getBoundingClientRect().height < 44).length, cut: [...document.querySelectorAll('.setup button, .words li')].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.innerText).slice(0, 4), wrap: [...document.querySelectorAll('.words li')].filter((e) => e.getBoundingClientRect().height > 40).length };`);
	ok(`${w}×${h} 설정 화면 넘침 · 잘림 · 낮은 단추 없음`, c.over <= 0 && !c.low && !c.cut.length && !c.wrap, JSON.stringify(c));
	await b.shot(OUT + `four-${w}.jpg`);
	await b.ev(`document.querySelector('#list').scrollIntoView(); return 1;`);
	await b.shot(OUT + `four-list-${w}.jpg`);
	await click('네 글자 10문제');
	await untilAsk();
	await b.shot(OUT + `four-ask-${w}.jpg`);
	const f1 = await fit();
	await click('답 보기', "document.querySelector('.stage')");
	await sleep(400);
	const f2 = await fit();
	await b.shot(OUT + `four-open-${w}.jpg`);
	ok(`${w}×${h} 진행 화면이 화면 안 · 글자 안 겹침`, !f1.out.length && !f2.out.length && !f1.hit && !f2.hit && !f1.low && !f2.low, JSON.stringify([f1, f2]));
	// 이것도 정답이 가장 많은 「교통」(아홉 개)도 화면 안
	await b.ev(`const s = document.querySelector('.stage'); s.querySelector('.also').textContent = '이것도 정답 · 교통경찰 · 교통사고 · 교통수단 · 교통순경 · 교통안전 · 교통정리 · 교통지옥 · 교통질서 · 교통체증'; await new Promise((r) => setTimeout(r, 200)); return 1;`);
	const f4 = await fit();
	ok(`${w}×${h} 이것도 정답 아홉 개도 화면 안`, !f4.out.length && !f4.hit, JSON.stringify(f4));
	await b.shot(OUT + `four-also-${w}.jpg`);
	// 가장 긴 속담도 화면 안
	await b.ev(`history.back(); await new Promise((r) => setTimeout(r, 500)); return 1;`);
	await click('속담', "document.querySelector('.setup')");
	await click('속담 10문제');
	await untilAsk();
	await b.ev(`const s = document.querySelector('.stage'); s.querySelector('.cue').textContent = '아니 땐 굴뚝에'; return 1;`);
	await click('답 보기', "document.querySelector('.stage')");
	await b.ev(`const s = document.querySelector('.stage'); s.querySelector('.rest').textContent = '떡 하나 더 준다고 합니다'; await new Promise((r) => setTimeout(r, 350)); return 1;`);
	const f3 = await fit();
	ok(`${w}×${h} 긴 속담도 화면 안`, !f3.out.length && !f3.hit, JSON.stringify(f3));
	await b.shot(OUT + `four-prov-${w}.jpg`);
}

await b.viewport(390, 844, true);
await open();
await click('먹을거리', "document.querySelector('.setup')");
await click('먹을거리 10문제');
const s0 = await st();
ok('시작하면 준비부터', s0?.ready === true);
const s1 = await untilAsk();
ok('첫 문제 — 앞 두 글자만 보임', s1.pos.startsWith('1 / 10') && /^[가-힣]{2}$/.test(s1.cue) && s1.rest === '○○' && s1.btn.join() === '답 보기', JSON.stringify(s1));
await sleep(3300);
const s2 = await st();
ok('3초가 지나면 답이 저절로 열림', /^[가-힣]{2}$/.test(s2.rest) && s2.meta.startsWith('땡') && s2.btn.join() === '못 했다,말했다', JSON.stringify(s2));
ok('나온 말이 먹을거리 제시어', main.includes(s2.cue + s2.rest));
await click('못 했다', "document.querySelector('.stage')");
const cues = [s2.cue];
for (let i = 1; i < 10; i++) {
	const s = await st();
	cues.push(s.cue);
	if (i % 2) { await key('ArrowRight'); await key(i === 5 ? 'ArrowLeft' : 'ArrowRight'); }
	else { await click('답 보기', "document.querySelector('.stage')"); await click('말했다', "document.querySelector('.stage')"); }
}
const e = await st();
ok('열 문제 모두 다른 앞말', new Set(cues).size === 10, cues.join(' '));
ok('끝 — 10개 중 8개 · 못 이은 말 둘', e.big === '10개 중 8개' && e.missed.length === 2 && e.missed[0] === s2.cue + s2.rest, JSON.stringify(e));
ok('이어서 맞힌 줄 4', (await b.ev(`return document.querySelector('.stage .small').innerText;`)).includes('4개'));
const fe = await fit();
ok('끝 화면도 화면 안', !fe.out.length && !fe.low, JSON.stringify(fe));
await b.shot(OUT + 'four-end.jpg');
await click('새 문제로', "document.querySelector('.stage')");
const a1 = await untilAsk();
ok('한 판 더 — 앞 판과 다른 문제로 다시 1번', a1.pos.startsWith('1 / 10') && !cues.includes(a1.cue), a1.cue);
await b.ev(`history.back(); await new Promise((r) => setTimeout(r, 500)); return 1;`);
const gone = await b.ev(`return { stage: !!document.querySelector('.stage'), path: location.pathname, best: document.querySelector('.best').innerText, scroll: document.documentElement.style.overflow };`);
ok('뒤로가기로 설정 화면에 · 최고 기록 남음 · 스크롤 풀림', !gone.stage && gone.path === '/four-letters' && gone.best.includes('4개') && gone.scroll === '', JSON.stringify(gone));
await sleep(3500);
ok('닫은 뒤 시계가 화면을 다시 띄우지 않음', !(await st()));

const pdf = await b.send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true });
const buf = Buffer.from(pdf.data, 'base64');
writeFileSync(OUT + 'four.pdf', buf);
const pages = (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
ok('인쇄는 문제지 · 답지 두 장', pages === 2, `${pages}장`);
await b.close();
console.log(fail ? `실패 ${fail}` : '모두 통과');
process.exit(fail ? 1 : 0);
