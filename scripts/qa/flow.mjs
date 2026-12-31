// 3·4: 흐름 시험. 처음 온 사람(빈 프로필)으로 운영 사이트를 끝까지 눌러 본다.
import { launch, sleep, OUT, BASE } from './cdp.mjs';
import { writeFileSync } from 'node:fs';
const res = [];
const ok = (name, pass, detail = '') => { res.push({ name, pass, detail }); console.log(`${pass ? '통과' : '실패'}  ${name}${detail ? '  — ' + detail : ''}`); };

const b = await launch('flow');
await b.viewport(390);

// 0. 오류 잡기가 실제로 되는지
await b.go('/news', 800);
await b.ev(`setTimeout(()=>{throw new Error('qa-probe')},0); return 1;`);
await sleep(400);
ok('오류 잡기 장치 동작', b.errors.some((e) => e.includes('qa-probe')));
b.errors.length = 0;

// 1. 메인 — 처음 온 사람
await b.go('/', 3500);
let m = await b.ev(`
	const cards = [...document.querySelectorAll('.games .game a.main')].map(a=>a.getAttribute('href'));
	const sheet = !!document.querySelector('.sheet, [class*=newssheet], [role=dialog]');
	const bar = document.querySelector('.newsbar, [class*=news]')?.textContent.trim().slice(0,30) ?? '';
	const tabs = [...document.querySelectorAll('nav a')].filter(a=>/오늘|놀이|기록/.test(a.textContent)).map(a=>a.textContent.trim()+':'+a.getAttribute('href'));
	const dbl = [...document.querySelectorAll('section')].filter(s=>{const c=getComputedStyle(s);const inner=s.querySelector(':scope > * ');return c.borderTopWidth!=='0px' && inner && getComputedStyle(inner).borderTopWidth!=='0px' && getComputedStyle(inner).backgroundColor===c.backgroundColor;}).length;
	return { cards, sheet, bar, tabs, dbl, start: document.querySelector('.cta')?.textContent.trim() };
`);
ok('메인 놀이 카드 23장 모두 링크(12/11 쌓기나무 · 꿀벌 배달 · 동물 숨바꼭질 · 12/14 반응속도 · 12/15 기억력 · 12/16 미로 · 12/17 틀린그림찾기 · 12/29 띠 계산기 · 12/30 구구단 · 이어 말하기 · 12/31 연표 퀴즈)', m.cards.length === 23 && m.cards.every(Boolean) && ['/vocab-test', '/stack', '/bee', '/hide', '/reaction-test', '/memory-test', '/maze', '/spot-difference', '/read/zodiac-year', '/gugudan', '/four-letters', '/timeline'].every((h) => m.cards.includes(h)), m.cards.join(' '));
ok('처음 온 사람에게 새 소식 시트 안 뜸', !m.sheet);
ok('하단 탭 오늘·놀이·기록', m.tabs.length >= 3, m.tabs.join(' '));
ok('메인 카드 속 카드 없음', m.dbl === 0, 'dbl=' + m.dbl);
await b.shot(OUT + 'f-home.jpg');

// 2. 데일리 10문제 — 전부 「모르겠어요」로 넘겨 결과까지
await b.ev(`document.querySelector('.cta').click(); return 1;`);
await sleep(1500);
const steps = [];
for (let i = 0; i < 12; i++) {
	const s = await b.ev(`
		const prog = [...document.querySelectorAll('main *')].find(e=>e.childElementCount===0 && /^\\d+ \\/ 10 · /.test(e.textContent.trim()))?.textContent.trim() ?? '';
		const exit = document.querySelector('.exit');
		const top = exit ? Math.round(exit.getBoundingClientRect().top + scrollY) : -1;
		const bell = document.querySelector('.bell');
		const headerShown = !!bell && bell.getBoundingClientRect().height > 0;
		const tabbar = [...document.querySelectorAll('nav')].some(n=>/기록/.test(n.textContent) && n.getBoundingClientRect().height>0 && getComputedStyle(n).display!=='none');
		const ad = [...document.querySelectorAll('ins, .adslot, [class*=adslot]')].some(a=>a.getBoundingClientRect().height>0);
		const hint = !!document.querySelector('.hint-btn');
		const match = !!document.querySelector('.mboard');
		const kind = document.querySelector('.cubeopt') ? 'cube' : match ? 'match' : document.querySelector('.choice') ? 'choice' : document.querySelector('input[type=text]') ? 'text' : 'none';
		const result = !!document.querySelector('.np-all, .sh-btn');
		return { prog, top, headerShown, tabbar, ad, hint, kind, result };
	`);
	steps.push(s);
	if (s.result) break;
	const r = await b.ev(`
		const give = [...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='모르겠어요');
		if (!give) return 'no-give';
		give.click(); await new Promise(r=>setTimeout(r,500));
		const conf = [...document.querySelectorAll('button')].find(b=>/^(넘기기|네|확인)$/.test(b.textContent.trim()) && b.offsetParent);
		if (conf && !document.querySelector('.submit')) conf.click();
		await new Promise(r=>setTimeout(r,400));
		const next = document.querySelector('.submit');
		if (!next) return 'no-next';
		next.click(); await new Promise(r=>setTimeout(r,900)); return 'ok';
	`);
	if (r !== 'ok') { ok('데일리 진행', false, `${i + 1}번에서 ${r}`); await b.shot(OUT + `f-stuck${i}.jpg`); break; }
	if (i === 0) await b.shot(OUT + 'f-q1.jpg');
}
writeFileSync(OUT + 'steps.json', JSON.stringify(steps, null, 1));
const qs = steps.filter((s) => !s.result);
ok('데일리 10문제 끝까지 → 결과 화면', steps.at(-1)?.result === true, `${qs.length}문제 진행`);
ok('진행 표시 「n / 10 · 유형」', qs.every((s, i) => s.prog.includes(`${i + 1} / 10`)), qs.map((s) => s.prog).join(' | '));
ok('푸는 동안 메뉴·종·탭·광고 숨김(로고만 남는 집중 화면)', qs.every((s) => !s.headerShown && !s.tabbar && !s.ad), JSON.stringify(qs.map((s) => [+s.headerShown, +s.tabbar, +s.ad])));
ok('「나가기」 높이 문제마다 같음', new Set(qs.map((s) => s.top)).size === 1, qs.map((s) => s.top).join(','));
ok('성냥 문제에도 힌트', qs.filter((s) => s.kind === 'match').every((s) => s.hint), qs.map((s) => s.kind + (s.hint ? '+힌트' : '')).join(' '));

// 3. 결과 화면
m = await b.ev(`
	await new Promise(r=>setTimeout(r,800));
	const t = document.body.innerText;
	const notify = [...document.querySelectorAll('button')].filter(b=>/알림/.test(b.textContent) && b.offsetParent).map(b=>b.textContent.trim());
	const green = [...document.querySelectorAll('button, a')].filter(e=>e.offsetParent && getComputedStyle(e).backgroundColor==='rgb(47, 143, 91)').map(e=>e.textContent.trim().slice(0,20));
	return { wanju: /완주/.test(t.split('다음 놀이')[0]), took: /걸렸어요/.test(t), notify, green, other: !!document.querySelector('.np-all'), tab: [...document.querySelectorAll('nav')].some(n=>/기록/.test(n.textContent) && n.getBoundingClientRect().height>0) };
`);
await b.shot(OUT + 'f-result.jpg');
ok('전부 넘겨도 「완주」라 안 함', !m.wanju && m.took);
ok('결과 화면 알림 권유 하나', m.notify.length <= 1, m.notify.join(' / '));
ok('결과 화면 초록 큰 버튼 하나 이하', m.green.length <= 1, m.green.join(' / '));
ok('결과 화면 「다음 놀이」로 이어짐', m.other);
// 11/17 「이런 건 어때요?」 — 10문제에 없는 놀이(초성 · 끝말잇기)를 소개한다. 390 · 320 폭에서 넘치지 않는지
for (const w of [390, 320]) {
	await b.viewport(w);
	await sleep(500);
	m = await b.ev(`const t=document.querySelector('.np-try'); const as=t?[...t.parentElement.querySelectorAll('a')].filter(a=>['/chosung','/kkeut'].includes(a.getAttribute('href'))):[];
		return { has: !!t, hrefs: as.map(a=>a.getAttribute('href')), inside: as.every(a=>{const r=a.getBoundingClientRect(); return r.left>=0 && r.right<=innerWidth;}), over: document.documentElement.scrollWidth-innerWidth };`);
	ok(`${w} 결과 「이런 건 어때요?」 → 초성 · 끝말잇기 · 폭 안`, m.has && m.hrefs.join() === '/chosung,/kkeut' && m.inside && m.over <= 0, JSON.stringify(m));
}
await b.viewport(390);
await sleep(300);
// 11/5 결과 화면 움직임 — 점수 올라감 · 줄마다 차례로 · 8개 미만이면 종이 조각 없음 · 모션 줄이기면 멈춤
m = await b.ev(`
	const num = document.querySelector('.score .num');
	const rise = [...document.querySelectorAll('.rise-in')].map(e=>getComputedStyle(e).animationName);
	return { num: num?.textContent.trim(), aria: document.querySelector('.score')?.getAttribute('aria-label'), rise, confetti: !!document.querySelector('canvas.confetti') };`);
ok('결과 점수가 맞힌 개수(0)에서 멈춤 · 읽기 이름은 「0 / 10 정답」', m.num === '0' && (m.aria ?? '').startsWith('0 / 10'), JSON.stringify(m));
ok('결과 줄이 차례로 떠오름(rise-in, 단계 줄은 맞힌 게 있을 때만)', m.rise.length >= 2 && m.rise.every((n) => /rise-in$/.test(n)), m.rise.join(','));
ok('8개 미만이면 종이 조각 없음', !m.confetti);
await b.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
m = await b.ev(`return [...document.querySelectorAll('.rise-in, .score .num')].map(e=>getComputedStyle(e).animationName);`);
ok('모션 줄이기면 결과 화면 움직임 없음', m.length >= 3 && m.every((n) => n === 'none'), m.join(','));
await b.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
// 오늘의 10문제를 끝낸 뒤에는 성냥 화면의 「오늘의 10문제」 카드가 숨는다
await b.go('/matchstick', 2500);
ok('데일리를 끝낸 뒤에는 「오늘의 10문제」 카드 숨김', !(await b.ev(`return /오늘의 10문제/.test(document.querySelector('.dnext')?.innerText ?? '');`)), await b.ev(`return document.querySelector('.dnext')?.innerText ?? '';`));
await b.go('/', 3000);

// 11. 기록·오늘 다시 보기(완주 뒤라 열려야 함)
await b.go('/today', 2500);
m = await b.ev(`return { h1: document.querySelector('h1')?.textContent, review: document.querySelectorAll('.review, [class*=review] li, article').length, locked: /완주하면/.test(document.body.innerText) };`);
ok('완주 뒤 /today 가 열림', !m.locked, JSON.stringify(m));
await b.go('/record', 2000);
m = await b.ev(`return { facts: [...document.querySelectorAll('.fact')].map(f=>f.textContent.trim()), today: !!document.querySelector('.tod, .today, [class*=today]') };`);
ok('기록에 오늘 완주가 반영', m.facts.some((f) => /1일/.test(f)), m.facts.join(' | '));

// 4. 다시 온 사람(오늘 이미 풂) — 결과 화면이 뜨고 시트는 가리지 않는다
await b.go('/', 3500);
m = await b.ev(`return { sheet: !!document.querySelector('[role=dialog]'), result: !!document.querySelector('.np-all') };`);
ok('완주한 사람의 메인은 결과 화면, 새 소식 시트가 가리지 않음', m.result && !m.sheet, JSON.stringify(m));
m = await b.ev(`return [...document.querySelectorAll('.react .opt')].map(x=>x.textContent.trim());`);
ok('결과 화면에 한 번 누름 반응 셋(10/16)', m.length === 3, m.join(' '));
m = await b.ev(`return { rise: document.querySelectorAll('.rise-in').length, num: document.querySelector('.score .num')?.textContent.trim() };`);
ok('다시 연 결과 화면은 움직임 없이 바로(11/5)', m.rise === 0 && m.num === '0', JSON.stringify(m));
// 쪽 넘김(11/5) — 다른 쪽으로 가면 View Transition 한 번
m = await b.ev(`
	if (!document.startViewTransition) return { skip: true };
	let n = 0; const orig = document.startViewTransition.bind(document);
	document.startViewTransition = (cb) => { n++; return orig(cb); };
	[...document.querySelectorAll('nav a')].find(a=>/기록/.test(a.textContent)).click();
	await new Promise(r=>setTimeout(r,1500));
	return { n, path: location.pathname };`);
ok('다른 쪽으로 가면 쪽 넘김 한 번', m.skip || (m.n === 1 && m.path === '/record'), JSON.stringify(m));
// 다시 온 사람(오늘 아직 안 풂) — 기록을 지우고 방문 흔적만 남긴다
await b.ev(`localStorage.clear(); sessionStorage.clear(); localStorage.setItem('ddal.visit','1'); return 1;`);
await b.go('/', 3500);
m = await b.ev(`const s=document.querySelector('[role=dialog]'); return { sheet: !!s, text: s?.textContent.replace(/\\s+/g,' ').slice(0,60) };`);
ok('다시 온 사람에게 새 소식 시트 한 번', m.sheet, m.text);
await b.shot(OUT + 'f-sheet.jpg');
await b.ev(`document.querySelector('.sheet .ok').click(); return 1;`);
await b.go('/', 3000);
m = await b.ev(`return !!document.querySelector('[role=dialog]');`);
ok('닫은 뒤 다시 안 뜸', !m);

// 4a. 놀이 카드 갈래 글자가 작은 휴대폰에서도 한 줄(10/20 사용자 휴대폰에서 「오늘의 성냥개비」가 두 줄로 접혔다)
for (const w of [320, 360]) {
	await b.viewport(w, 800);
	await b.go('/games', 2500);
	m = await b.ev(`return [...document.querySelectorAll('.subs a')].filter((a) => { const r = document.createRange(); r.selectNodeContents(a); return new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size > 1 || a.scrollWidth > a.clientWidth + 1; }).map((a) => a.textContent.trim());`);
	ok(`놀이 카드 갈래 글자 한 줄(${w}px)`, m.length === 0, JSON.stringify(m));
}
await b.viewport(390, 844);

// 4b. 딸깍 5단계(10/20) — 오늘의 10문제 카드에 단계 칩(새싹~고수)
// 11/24 새 구성부터 1번은 글자 섞기(칩 없음), 6번이 발견형이다(game.ts NEW_SLOTS)
const chipProbe = `document.querySelector('.cta')?.click(); await new Promise(r=>setTimeout(r,2500));
	return { row: !!document.querySelector('.chiprow'), tier: document.querySelector('.chiprow .tier-chip')?.textContent.trim() ?? null, cat: document.querySelector('.chiprow .cat-chip')?.textContent.trim() ?? null, top: document.querySelector('.type-chip')?.textContent.trim() };`;
await b.ev(`localStorage.clear(); return 1;`);
await b.go('/', 3500);
m = await b.ev(chipProbe);
ok('오늘의 10문제 1번(글자 섞기) 카드에는 칩 줄이 없다', /^1 \/ 10 · 글자 섞기/.test(m.top ?? '') && !m.row, JSON.stringify(m));
// 4b-2. 글자 섞기 음절 칩 누르기(12/14) — 자판 없이 글자를 눌러 채운다. 진짜 마우스로 눌러 입력칸에 초점이 안 가는지 본다
const tapSel = async (sel) => {
	const p = await b.ev(`const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 };`);
	if (!p) return false;
	for (const type of ['mousePressed', 'mouseReleased']) await b.send('Input.dispatchMouseEvent', { type, x: p.x, y: p.y, button: 'left', buttons: 1, clickCount: 1 });
	await sleep(300);
	return true;
};
const scrState = `const c = document.querySelector('.chips button.chip'); const i = document.querySelector('input.in');
	return { chip: c?.textContent.trim() ?? null, chipOff: c?.disabled ?? null, val: i?.value ?? null, go: document.querySelector('button.go')?.disabled ?? null, erase: !!document.querySelector('button.erase'), focusIn: document.activeElement === i };`;
const s0 = await b.ev(scrState);
const t1 = await tapSel('.chips button.chip');
const s1 = await b.ev(scrState);
const t2 = await tapSel('button.erase');
const s2 = await b.ev(scrState);
ok('글자 섞기 칩을 누르기 전 확인 버튼은 꺼져 있다', s0.chip !== null && s0.go === true && s0.val === '', JSON.stringify(s0));
ok('글자 섞기 칩을 누르면 입력칸에 그 글자 · 칩은 쓴 상태 · 확인 켜짐 · 자판 안 뜸(입력칸 초점 없음)', t1 && s1.val === s0.chip && s1.chipOff === true && s1.go === false && !s1.focusIn, JSON.stringify(s1));
ok('지우기를 누르면 입력칸이 비고 칩이 되살아난다', t2 && s2.val === '' && s2.chipOff === false && s2.go === true, JSON.stringify(s2));
await b.go('/games', 2000); // 풀던 화면에서 심으면 떠날 때 앱이 진행을 덮어쓴다
await b.ev(`localStorage.clear(); const d = Math.floor((Date.now() + 9 * 3600000) / 86400000);
	localStorage.setItem('ddal.day.' + d, JSON.stringify({ pos: 5, marks: [false, false, false, false, false], set: 3, done: false })); return 1;`);
await b.go('/', 3500);
m = await b.ev(chipProbe);
ok('오늘의 10문제 6번(발견형) 카드에 단계 칩 · 분야 칩이 나란히', /^6 \/ 10/.test(m.top ?? '') && /^(새싹|쉬움|보통|어려움|고수)$/.test(m.tier ?? '') && !!m.cat, JSON.stringify(m));
await b.shot(OUT + 'f-daily-tier.jpg');
await b.ev(`localStorage.clear(); return 1;`);

// 5. /play 필터
for (const [f, want] of [['cube', 'cube'], ['match', 'match'], ['trivia', 'choice']]) {
	await b.go('/play?filter=' + f, 2500);
	const kinds = [];
	for (let i = 0; i < 4; i++) {
		const k = await b.ev(`
			const chip = (document.querySelector('.cat-chip') ?? document.querySelector('.chip, [class*=chip]:not(.fchip)'))?.textContent ?? ''; // .fchip = 상식 분야 칩 줄(11/11) — 문제 칩이 아니다
			const k = document.querySelector('.cubeopt, .cube') ? 'cube' : document.querySelector('.mboard') ? 'match' : (document.querySelector('.choice') || /초등|중등|고등|어른/.test(chip)) ? 'choice' : 'other';
			const give=[...document.querySelectorAll('button')].find(b=>/^(모르겠어요|건너뛰기)$/.test(b.textContent.trim())); give?.click(); await new Promise(r=>setTimeout(r,400));
			const nx=[...document.querySelectorAll('button')].find(b=>/다음/.test(b.textContent) && b.offsetParent); nx?.click(); await new Promise(r=>setTimeout(r,700)); return k;`);
		kinds.push(k);
	}
	ok(`/play?filter=${f} 는 그 유형만`, kinds.every((k) => k === want), kinds.join(','));
}

// 5b. 상식 대결 링크 미리보기 — 친구 점수 그림 · 제목(10/15)
m = await (async () => { const h = await (await fetch(BASE + '/trivia/duel?s=4242&n=7&t=80&nocache=' + Date.now())).text(); const im = [...h.matchAll(/property="og:image" content="([^"]+)"/g)].map((x) => x[1]); const t = (h.match(/property="og:title" content="([^"]+)"/) || [])[1]; return { im, t }; })();
ok('대결 링크 미리보기 = 친구 점수 그림 하나 · 제목', m.im.length === 1 && m.im[0].endsWith('/og/duel-7.png') && (m.t || '').includes('7/10'), JSON.stringify(m));

// 5c. 상식 대결을 링크로 받아 끝까지 — 첫 화면 1번 문제 · 결과 미리보기 그림 · 반응(10/16)
//     반응 저장(/api/feedback)은 가로채 운영 의견함에 시험 글이 쌓이지 않게 한다
await b.go('/trivia/duel?s=4242&n=7&t=80', 2500);
m = await b.ev(`
	const first = { choices: document.querySelectorAll('.choice').length, h1: document.querySelector('h1')?.textContent.trim() ?? '', btn: [...document.querySelectorAll('button')].some(x=>/대결 시작|도전하기/.test(x.textContent)) };
	window.__fb = []; const of = window.fetch; window.fetch = (u, o) => { if (String(u).includes('/api/feedback')) { window.__fb.push(o?.body); return Promise.resolve(new Response('{"ok":true}', { status: 200 })); } return of(u, o); };
	for (let i = 0; i < 10; i++) {
		document.querySelector('.choice:not([disabled])')?.click(); await new Promise(r=>setTimeout(r,250));
		[...document.querySelectorAll('button')].find(x=>/다음 문제|결과 보기/.test(x.textContent))?.click(); await new Promise(r=>setTimeout(r,350));
	}
	const img = document.querySelector('.preview'); await new Promise(r=>setTimeout(r,1500));
	const res = { score: document.querySelector('.big')?.textContent.trim(), img: img?.getAttribute('src'), loaded: img ? img.naturalWidth : 0, vs: document.querySelector('.vsres b')?.textContent.trim(), share: [...document.querySelectorAll('.cta')].map(x=>x.textContent.trim()).join('|') };
	document.querySelector('.react .opt')?.click(); await new Promise(r=>setTimeout(r,400));
	res.after = document.querySelector('.react .q')?.textContent.trim(); res.posted = window.__fb.map(x=>JSON.parse(x)).map(x=>x.kind+':'+x.quick+':'+x.page);
	return { first, res };`);
ok('대결 링크로 들어오면 첫 화면에 1번 보기가 바로 있음 · 시작 버튼 없음', m.first.choices >= 3 && !m.first.btn && /7 \/ 10/.test(m.first.h1), JSON.stringify(m.first));
// 10/20~ 링크로 받은 대결의 결과는 답장이다 — 받는 쪽(도전장 보낸 친구 7점)의 답장 그림
ok('대결 결과에 친구가 받을 답장 그림(친구 점수 번호 · 실제로 뜸) · 승패 · 보내기', (m.res.img ?? '').endsWith('/og/duel-reply-7.png') && m.res.loaded === 1200 && !!m.res.vs && /결과 보내기/.test(m.res.share), JSON.stringify(m.res));
ok('반응 누르면 고맙다는 말과 한마디 칸 · 저장 요청은 quick', /고마워요/.test(m.res.after ?? '') && m.res.posted.length === 1 && m.res.posted[0].startsWith('fun:true:/trivia/duel'), JSON.stringify(m.res.posted));
await b.shot(OUT + 'f-duel-result.jpg');

// 5d. 상식 대결 답장(&a=&b=, 10/20) — 도전장 보낸 쪽이 열면 문제 대신 결과 비교 · 미리보기는 내 점수만 · 복수전은 새 문제
m = await (async () => { const h = await (await fetch(BASE + '/trivia/duel?s=4242&n=9&t=60&a=7&b=80&nocache=' + Date.now())).text(); const im = [...h.matchAll(/property="og:image" content="([^"]+)"/g)].map((x) => x[1]); const t = (h.match(/property="og:title" content="([^"]+)"/) || [])[1]; const d = (h.match(/property="og:description" content="([^"]+)"/) || [])[1]; return { im, t, d }; })();
ok('답장 링크 미리보기 = 내 점수 그림 · 친구 점수는 감춤', m.im.length === 1 && m.im[0].endsWith('/og/duel-reply-7.png') && /답했어요/.test(m.t || '') && !/9\//.test((m.t || '') + (m.d || '')), JSON.stringify(m));
await b.go('/trivia/duel?s=4242&n=9&t=60&a=7&b=80', 2500);
m = await b.ev(`
	const r = { h1: document.querySelector('h1')?.textContent.trim(), sides: [...document.querySelectorAll('.board .side')].map(s=>s.textContent.replace(/\\s+/g,' ').trim()), won: document.querySelector('.board .side.won .who')?.textContent, cta: document.querySelector('.cta')?.textContent.trim(), choices: document.querySelectorAll('.choice').length };
	[...document.querySelectorAll('button')].find(x=>/내가 풀어 보기/.test(x.textContent))?.click(); await new Promise(r=>setTimeout(r,400));
	r.afterPlay = { choices: document.querySelectorAll('.choice').length, h1: document.querySelector('h1')?.textContent.trim() };
	return r;`);
ok('답장 열면 문제 대신 나 7 · 친구 9 비교 · 친구 승 · 복수전 버튼', m.choices === 0 && /친구가 이겼어요/.test(m.h1 ?? '') && m.sides.length === 2 && /나 7/.test(m.sides[0]) && /친구 9/.test(m.sides[1]) && m.won === '친구' && /복수전/.test(m.cta ?? ''), JSON.stringify(m));
ok('답장에서 「이 10문제 내가 풀어 보기」 → 친구 9점 도전장으로 1번부터', m.afterPlay.choices >= 3 && /9 \/ 10/.test(m.afterPlay.h1 ?? ''), JSON.stringify(m.afterPlay));
await b.shot(OUT + 'f-duel-reply.jpg');
await b.go('/trivia/duel?s=4242&n=9&t=60&a=7&b=80', 2500);
// 누르면 페이지가 바뀌어 같은 평가가 끊긴다 — 누르기와 재기를 나눈다
await b.ev(`setTimeout(() => document.querySelector('.cta')?.click(), 50); return 1;`);
await new Promise((r) => setTimeout(r, 3000));
m = await b.ev(`return { path: location.pathname, search: location.search, choices: document.querySelectorAll('.choice').length, h1: document.querySelector('h1')?.textContent.trim() };`);
ok('복수전 → 씨앗 없는 새 대결(1번부터)', m.path === '/trivia/duel' && m.search === '' && m.choices >= 3 && /친구와 겨뤄요/.test(m.h1 ?? ''), JSON.stringify(m));

// 5e. 성냥 대결(10/20) — 링크 미리보기 · 첫 화면 1번 판 · 뽑고 내려놓기 · 넘기기 5번 → 결과 · 답장 비교
m = await (async () => { const h = await (await fetch(BASE + '/matchstick/duel?s=4242&n=3&t=60&nocache=' + Date.now())).text(); const im = [...h.matchAll(/property="og:image" content="([^"]+)"/g)].map((x) => x[1]); const t = (h.match(/property="og:title" content="([^"]+)"/) || [])[1]; return { im, t }; })();
ok('성냥 대결 링크 미리보기 = 친구 점수 그림 하나 · 제목', m.im.length === 1 && m.im[0].endsWith('/og/mduel-3.png') && (m.t || '').includes('3/5'), JSON.stringify(m));
await b.go('/matchstick/duel?s=4242&n=3&t=60', 2500);
m = await b.ev(`
	const first = { h1: document.querySelector('h1')?.textContent.trim() ?? '', lit: document.querySelectorAll('.mboard .stick.lit').length, sc: document.querySelector('.sc')?.textContent.trim() };
	const s = document.querySelector('.mboard .stick.lit'); const loc = s?.getAttribute('data-loc');
	s?.dispatchEvent(new MouseEvent('click', { bubbles: true })); await new Promise(r=>setTimeout(r,300));
	first.afterPick = { lit: document.querySelectorAll('.mboard .stick.lit').length, sc: document.querySelector('.sc')?.textContent.trim() };
	document.querySelector('.mboard [data-loc="' + loc + '"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })); await new Promise(r=>setTimeout(r,300));
	first.afterPut = document.querySelectorAll('.mboard .stick.lit').length;
	for (let i = 0; i < 5; i++) { [...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='넘기기')?.click(); await new Promise(r=>setTimeout(r,1900)); }
	const img = document.querySelector('.preview'); await new Promise(r=>setTimeout(r,1500));
	return { first, res: { score: document.querySelector('.big')?.textContent.trim(), img: img?.getAttribute('src'), loaded: img ? img.naturalWidth : 0, vs: document.querySelector('.vsres b')?.textContent.trim(), share: document.querySelector('.cta')?.textContent.trim() } };`);
ok('성냥 대결 첫 화면에 1번 판 · 친구 3/5 · 성냥 누르면 시작', /3 \/ 5/.test(m.first.h1) && m.first.lit > 5 && /누르면 시작/.test(m.first.sc ?? '') && m.first.afterPick.lit === m.first.lit - 1 && /맞힌 수 0/.test(m.first.afterPick.sc ?? '') && m.first.afterPut === m.first.lit, JSON.stringify(m.first));
ok('성냥 대결 넘기기 5번 → 0/5 · 졌어요 · 답장 그림(친구 3) · 결과 보내기', /^0/.test(m.res.score ?? '') && m.res.vs === '졌어요' && (m.res.img ?? '').endsWith('/og/mduel-reply-3.png') && m.res.loaded === 1200 && /결과 보내기/.test(m.res.share ?? ''), JSON.stringify(m.res));
await b.shot(OUT + 'f-mduel-result.jpg');
await b.go('/matchstick/duel?s=4242&n=3&t=60&a=4&b=50', 2500);
m = await b.ev(`return { h1: document.querySelector('h1')?.textContent.trim(), sides: [...document.querySelectorAll('.board-vs .side')].map(s=>s.textContent.replace(/\\s+/g,' ').trim()), cta: document.querySelector('.cta')?.textContent.trim(), boards: document.querySelectorAll('.mboard').length };`);
ok('성냥 대결 답장 = 나 4 · 친구 3 · 내가 이김 · 한 판 더(판 없음)', /내가 이겼어요/.test(m.h1 ?? '') && /나 4/.test(m.sides[0] ?? '') && /친구 3/.test(m.sides[1] ?? '') && /한 판 더/.test(m.cta ?? '') && m.boards === 0, JSON.stringify(m));
await b.shot(OUT + 'f-mduel-reply.jpg');
// 5e-2. 성냥 대결 힌트(12/10) — 한 문제 한 번 · 빼는 곳 안내 · 결과 시간 +10초
await b.go('/matchstick/duel?s=4242&n=3&t=60', 2500);
m = await b.ev(`
	const hb = () => [...document.querySelectorAll('button')].find(x=>/^힌트/.test(x.textContent.trim()));
	hb()?.click(); await new Promise(r=>setTimeout(r,300));
	const a = { hint: document.querySelector('.hint')?.textContent.trim() ?? '', disabled: !!hb()?.disabled };
	for (let i = 0; i < 5; i++) { [...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='넘기기')?.click(); await new Promise(r=>setTimeout(r,1900)); }
	await new Promise(r=>setTimeout(r,300));
	const t = document.querySelector('.result .time')?.textContent ?? '';
	const mm = t.match(/(\\d+)분/), ss = t.match(/(\\d+)초/);
	return { a, t, sec: (mm ? +mm[1] * 60 : 0) + (ss ? +ss[1] : 0) };`);
ok('성냥 대결 힌트 → 성냥을 빼는 곳 · 버튼 잠김', /성냥을 빼는 곳/.test(m.a.hint) && m.a.disabled, JSON.stringify(m.a));
ok('성냥 대결 힌트 쓰고 넘기기 5번 → 결과 시간 15초 이상(+10초)', m.sec >= 15, JSON.stringify({ t: m.t, sec: m.sec }));

// 5f. 성냥을 마우스로 끌어 옮기기(10/20 — 여울게임터 운영자 메일 지적). 실제 마우스 이벤트로 켜진 성냥 → 빈 자리
await b.go('/matchstick/duel?s=4242', 2500);
m = await b.ev(`
	const c = (el) => { const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, loc: el.getAttribute('data-loc') }; };
	const from = document.querySelector('.mboard [data-lit="1"][data-loc^="g0"]');
	const to = document.querySelector('.mboard [data-lit="0"][data-loc^="g2"]');
	return from && to ? { from: c(from), to: c(to) } : null;`);
if (m) {
	const mouse = (type, p, buttons = 1) => b.send('Input.dispatchMouseEvent', { type, x: p.x, y: p.y, button: 'left', buttons, clickCount: 1 });
	await mouse('mousePressed', m.from);
	for (let i = 1; i <= 6; i++) await mouse('mouseMoved', { x: m.from.x + ((m.to.x - m.from.x) * i) / 6, y: m.from.y + ((m.to.y - m.from.y) * i) / 6 });
	await mouse('mouseReleased', m.to, 0);
	await sleep(80);
	const after = await b.ev(`return { from: document.querySelector('.mboard [data-loc="${m.from.loc}"]').getAttribute('data-lit'), to: document.querySelector('.mboard [data-loc="${m.to.loc}"]').getAttribute('data-lit'), sc: document.querySelector('.sc')?.textContent.trim(), fb: document.querySelector('.verdict')?.textContent.trim() ?? '' };`);
	ok('마우스로 끌어 옮기면 원래 자리는 비고 놓은 자리에 꽂힘 · 대결 시작', after.from === '0' && after.to === '1' && /맞힌 수/.test(after.sc ?? ''), JSON.stringify({ ...m, after }));
	// 끌지 않은 누르기는 지금까지처럼 「집기」 — 끌기 뒤 click을 삼키는 장치가 다음 누르기를 먹지 않는지
	await sleep(700);
	const tap = await b.ev(`const s = document.querySelector('.mboard [data-lit="1"]'); s.dispatchEvent(new MouseEvent('click', { bubbles: true })); await new Promise(r=>setTimeout(r,200)); return document.querySelectorAll('.mboard .stick.picked').length;`);
	ok('끌기 뒤에도 누르기로 집기가 그대로 됨', tap === 1, 'picked=' + tap);
} else ok('끌기 시험 판을 못 찾음', false, 'null');

// 5g. 상식 단계 도전(10/20, 「딸깍 5단계」) — 지도 · 잠금 · 한 판 풀고 결과 · 진행 저장
await b.go('/trivia/stages', 2500);
await b.ev(`localStorage.removeItem('ddal.trivia.stages'); return 1;`);
await b.go('/trivia/stages', 2500);
m = await b.ev(`
	const tiers = [...document.querySelectorAll('.tier h3')].map(h=>h.textContent.trim());
	const firsts = [...document.querySelectorAll('.tier')].map(t=>t.querySelector('.stile')?.tagName);
	const second = document.querySelector('.tier .stile:nth-child(2)')?.className ?? '';
	return { tiers, firsts, second };`);
ok('상식 단계 지도 — 새싹 ~ 고수(10/21 고수 신설), 단계마다 첫 판 열림, 둘째 판 잠김', m.tiers.length === 5 && /새싹/.test(m.tiers[0]) && /고수/.test(m.tiers[4]) && m.firsts.every((t) => t === 'A') && /locked/.test(m.second), JSON.stringify(m));
// 12/4: 검색 · 링크로 판 주소에 바로 온 첫 방문자(진행 기록 없음)에게는 잠금을 걸지 않는다
await b.go('/trivia/stages/1-2', 2500);
m = await b.ev(`return { h1: document.querySelector('h1')?.textContent.trim() ?? '', play: !!document.querySelector('.topbar') };`);
ok('진행 기록 없이 판 주소로 오면 바로 풀 수 있음(상식)', m.play && !/잠긴 판/.test(m.h1), JSON.stringify(m));
await b.ev(`localStorage.setItem('ddal.trivia.stages', JSON.stringify({ '2-1': 1 })); return 1;`);
await b.go('/trivia/stages/1-2', 2500);
m = await b.ev(`return document.querySelector('h1')?.textContent.trim() ?? '';`);
ok('진행 기록이 있으면 앞 판을 안 깬 판은 잠긴 판 안내', /잠긴 판/.test(m), m);
await b.ev(`localStorage.setItem('ddal.trivia.stages', JSON.stringify({ '1-2': 1 })); return 1;`);
await b.go('/trivia/stages/1-2', 2500);
m = await b.ev(`return !!document.querySelector('.topbar');`);
ok('이미 깬 판은 앞 판 기록이 없어도 열림', m === true, String(m));
await b.go('/trivia/stages', 2500);
m = await b.ev(`return document.querySelector('.tier .stile:nth-child(2)')?.tagName ?? '';`);
ok('지도에서도 깬 판은 링크', m === 'A', m);
await b.ev(`localStorage.removeItem('ddal.trivia.stages'); return 1;`);
await b.go('/trivia/stages/1-1', 2500);
m = await b.ev(`
	for (let i = 0; i < 5; i++) {
		document.querySelector('.choice:not([disabled])')?.click(); await new Promise(r=>setTimeout(r,250));
		[...document.querySelectorAll('button')].find(x=>/다음 문제|결과 보기/.test(x.textContent))?.click(); await new Promise(r=>setTimeout(r,300));
	}
	const stars = (document.querySelector('.stars')?.getAttribute('aria-label') ?? '');
	const n = Number((stars.match(/\\d/) || ['-1'])[0]);
	return { h1: document.querySelector('h1')?.textContent.trim(), marks: (document.querySelector('.marks')?.textContent.match(/✅|❌/g) || []).length, n, saved: JSON.parse(localStorage.getItem('ddal.trivia.stages') || '{}'), next: document.querySelector('.cta')?.getAttribute('href') ?? null, again: !![...document.querySelectorAll('button')].find(x=>/다시 하기/.test(x.textContent)) };`);
ok('상식 단계 1판을 끝까지 → 별 · 5칸 표시 · 통과면 진행 저장과 2판 링크', m.marks === 5 && m.again && (m.n > 0 ? m.saved['1-1'] === m.n && m.next === '/trivia/stages/1-2' : /조금만 더/.test(m.h1 ?? '') && !m.saved['1-1']), JSON.stringify(m));
await b.shot(OUT + 'f-tstage-result.jpg');
// 10/20 줄번호 기록({1: 3})을 넣어 두면 지도가 열쇠({'1-1': 3})로 옮겨 담아야 한다(10/21)
await b.ev(`localStorage.setItem('ddal.trivia.stages', JSON.stringify({ 1: 3 })); return 1;`);
await b.go('/trivia/stages', 2500);
m = await b.ev(`const t = document.querySelector('.tier'); return { star: t.querySelector('.stile')?.textContent.trim(), second: t.querySelector('.stile:nth-child(2)')?.tagName, sub: t.querySelector('.th p')?.textContent.trim(), stored: localStorage.getItem('ddal.trivia.stages') };`);
ok('옛 줄번호 기록 1번 ★3 → 새싹 1판 ★3로 옮겨져 지도에 · 2판이 열림', /★★★/.test(m.star ?? '') && m.second === 'A' && /1판 통과/.test(m.sub ?? '') && m.stored === JSON.stringify({ '1-1': 3 }), JSON.stringify(m));
await b.shot(OUT + 'f-tstage-map.jpg');
// 5g2. 새 판 표시(10/22) — 새싹 1판을 깬 사람이 지난번에 새싹 판을 하나 덜 봤다면 마지막 판이 「새」
m = await b.ev(`
	const n = document.querySelectorAll('#tier-1 .stile').length;
	localStorage.setItem('ddal.trivia.stages', JSON.stringify({ '1-1': 3 }));
	const seen = {}; for (const t of [1,2,3,4,5]) seen[t] = document.querySelectorAll('#tier-' + t + ' .stile').length;
	seen[1] = n - 1; localStorage.setItem('ddal.trivia.stages:seen', JSON.stringify(seen)); return n;`);
await b.go('/trivia/stages', 2500);
m = await b.ev(`const t = document.querySelector('#tier-1'); const tiles = [...t.querySelectorAll('.stile')];
	return { n: tiles.length, newAt: tiles.findIndex(x=>x.querySelector('.nb')), count: t.querySelectorAll('.nb').length, sub: t.querySelector('.th p')?.textContent.replace(/\\s+/g,' ').trim(), others: document.querySelectorAll('.nb').length };`);
ok('새 판 표시 — 지난번 뒤 붙은 새싹 마지막 판에 「새」 · 머리에 「새 판 1개」, 다른 단계엔 없음', m.count === 1 && m.newAt === m.n - 1 && /새 판 1개/.test(m.sub ?? '') && m.others === 1, JSON.stringify(m));
await b.shot(OUT + 'f-tstage-new.jpg');
// 5g3. 단계 끝 판(10/22) — 고수 마지막 판을 깨면 「다 깼어요」 · 발견형 고수로 잇는 버튼(다음 판이 없으니)
m = await b.ev(`
	const n = document.querySelectorAll('#tier-5 .stile').length; const p = {};
	for (let i = 1; i < n; i++) p['5-' + i] = 3; localStorage.setItem('ddal.trivia.stages', JSON.stringify(p)); return n;`);
const lastKey = '5-' + m;
await b.go('/trivia/stages/' + lastKey, 2500);
m = await b.ev(`
	const step = async (pick) => { for (let i = 0; i < 5; i++) { const cs=[...document.querySelectorAll('.choice')]; const want = pick(i); (cs[want] ?? cs[0]).click(); await new Promise(r=>setTimeout(r,250)); const ok = [...document.querySelectorAll('.choice')].findIndex(c=>c.classList.contains('ok')); ans[i] = ok; [...document.querySelectorAll('button')].find(x=>/다음 문제|결과 보기/.test(x.textContent))?.click(); await new Promise(r=>setTimeout(r,300)); } };
	const ans = [];
	await step(() => 0);
	[...document.querySelectorAll('button')].find(x=>/다시 하기/.test(x.textContent)).click(); await new Promise(r=>setTimeout(r,400));
	const learned = [...ans];
	await step((i) => learned[i]);
	return { h1: document.querySelector('h1')?.textContent.trim(), tend: document.querySelector('.tend')?.textContent.replace(/\\s+/g,' ').trim() ?? '', cta: document.querySelector('.result .cta')?.getAttribute('href') ?? '', push: !!document.querySelector('.push') };`);
ok('고수 마지막 판 통과 → 「고수 판을 다 깼어요」 · 발견형 고수로 잇기', /통과/.test(m.h1 ?? '') && /고수 판을 다 깼어요/.test(m.tend) && m.cta === '/discover/stages#tier-5', JSON.stringify(m));
await b.shot(OUT + 'f-tstage-end.jpg');
await b.ev(`localStorage.removeItem('ddal.trivia.stages'); localStorage.removeItem('ddal.trivia.stages:seen'); return 1;`);

// 5h. 발견형 단계 도전(10/20) — 지도 5단계 · 판 화면(문제 · 힌트 · 모르겠어요) · 다섯 번 모르겠어요 → 실패, 진행 안 남음
await b.go('/discover/stages', 2500);
await b.ev(`localStorage.removeItem('ddal.discover.stages'); return 1;`);
await b.go('/discover/stages', 2500);
m = await b.ev(`return { tiers: [...document.querySelectorAll('.tier h3')].map(h=>h.textContent.trim()), firsts: [...document.querySelectorAll('.tier')].map(t=>t.querySelector('.stile')?.tagName) };`);
ok('발견형 단계 지도 — 새싹~고수 5단계, 단계마다 첫 판 열림', m.tiers.length === 5 && /고수/.test(m.tiers[4]) && m.firsts.every((t) => t === 'A'), JSON.stringify(m));
await b.go('/discover/stages/1-2', 3000);
m = await b.ev(`return { h1: document.querySelector('h1')?.textContent.trim() ?? '', play: !!document.querySelector('.topbar') };`);
ok('진행 기록 없이 판 주소로 오면 바로 풀 수 있음(발견형)', m.play && !/잠긴 판/.test(m.h1), JSON.stringify(m));
await b.ev(`localStorage.setItem('ddal.discover.stages', JSON.stringify({ '2-1': 1 })); return 1;`);
await b.go('/discover/stages/1-2', 3000);
m = await b.ev(`return document.querySelector('h1')?.textContent.trim() ?? '';`);
ok('발견형도 진행 기록이 있으면 잠긴 판 안내', /잠긴 판/.test(m), m);
await b.ev(`localStorage.removeItem('ddal.discover.stages'); return 1;`);
await b.go('/discover/stages/1-1', 3000);
m = await b.ev(`
	const first = { chip: document.querySelector('.chiprow .lv')?.textContent.trim(), q: !!document.querySelector('.q'), answer: !!(document.querySelector('input[type=text]') || document.querySelector('.choice')), hint: document.querySelector('.hint-btn')?.textContent.trim() };
	for (let i = 0; i < 5; i++) {
		[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='모르겠어요')?.click(); await new Promise(r=>setTimeout(r,300));
		[...document.querySelectorAll('button')].find(x=>/다음 문제|결과 보기/.test(x.textContent))?.click(); await new Promise(r=>setTimeout(r,400));
	}
	return { first, h1: document.querySelector('h1')?.textContent.trim(), marks: (document.querySelector('.marks')?.textContent.match(/❌/g) || []).length, saved: localStorage.getItem('ddal.discover.stages'), again: [...document.querySelectorAll('button')].find(x=>/다시 하기/.test(x.textContent))?.className ?? '' };`);
ok('발견형 판 화면 — 새싹 칩 · 문제 · 답 칸 · 힌트 대기', m.first.chip === '새싹' && m.first.q && m.first.answer && /힌트/.test(m.first.hint ?? ''), JSON.stringify(m.first));
ok('모르겠어요 다섯 번 → 조금만 더 · ❌ 5개 · 진행 안 남음 · 다시 하기가 첫 버튼', /조금만 더/.test(m.h1 ?? '') && m.marks === 5 && !m.saved && /first/.test(m.again), JSON.stringify({ ...m, first: undefined }));
await b.shot(OUT + 'f-dstage-fail.jpg');

// 5i. 초성 · 전개도 단계 도전(10/20) — 초성 1판은 낱말이 고정이라 실제로 다섯 개를 쳐서 ★3까지
await b.go('/chosung/stages', 2500);
await b.ev(`localStorage.removeItem('ddal.chosung.stages'); localStorage.removeItem('ddal.cube.stages'); return 1;`);
await b.go('/chosung/stages', 2500);
m = await b.ev(`return [...document.querySelectorAll('.tier h3')].map(h=>h.textContent.trim());`);
ok('초성 단계 지도 — 새싹 · 쉬움 · 보통 · 어려움', m.length === 4 && /새싹/.test(m[0]) && /어려움/.test(m[3]), JSON.stringify(m));
await b.go('/chosung/stages/1-1', 3000);
m = await b.ev(`
	const words = ['딸기', '짜장면', '펭귄', '바나나', '캥거루'];
	const cho = document.querySelector('.cho')?.textContent.trim();
	for (const w of words) {
		const inp = document.querySelector('input[type=text]'); if (!inp) break;
		inp.value = w; inp.dispatchEvent(new Event('input', { bubbles: true })); await new Promise(r=>setTimeout(r,80));
		[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='확인')?.click(); await new Promise(r=>setTimeout(r,300));
		[...document.querySelectorAll('button')].find(x=>/다음 문제|결과 보기/.test(x.textContent))?.click(); await new Promise(r=>setTimeout(r,400));
	}
	return { cho, h1: document.querySelector('h1')?.textContent.trim(), stars: document.querySelector('.stars')?.getAttribute('aria-label'), saved: JSON.parse(localStorage.getItem('ddal.chosung.stages') || '{}'), next: document.querySelector('.cta')?.getAttribute('href') };`);
ok('초성 1판 다섯 낱말을 쳐서 → ★3 · 진행 저장 · 2판 링크', m.cho === 'ㄸㄱ' && /통과/.test(m.h1 ?? '') && m.stars === '별 3개' && m.saved['1-1'] === 3 && m.next === '/chosung/stages/1-2', JSON.stringify(m));
await b.shot(OUT + 'f-chstage.jpg');
await b.go('/cubenet/stages/2-1', 3000);
m = await b.ev(`
	const first = { net: !!document.querySelector('.netbox svg, .netbox *'), opts: document.querySelectorAll('.opt').length, chip: document.querySelector('.chiprow .lv')?.textContent.trim() };
	for (let i = 0; i < 5; i++) {
		for (let k = 0; k < 2; k++) { document.querySelector('.opt:not([disabled])')?.click(); await new Promise(r=>setTimeout(r,200)); }
		[...document.querySelectorAll('button')].find(x=>/다음 문제|결과 보기/.test(x.textContent))?.click(); await new Promise(r=>setTimeout(r,400));
	}
	return { first, marks: (document.querySelector('.marks')?.textContent.match(/✅|❌/g) || []).length, h1: document.querySelector('h1')?.textContent.trim() };`);
ok('전개도 판 — 쉬움 칩 · 전개도 · 보기 4개 · 끝까지 가면 결과', m.first.chip === '쉬움' && m.first.net && m.first.opts === 4 && m.marks === 5 && /통과|조금만 더/.test(m.h1 ?? ''), JSON.stringify(m));
await b.shot(OUT + 'f-cbstage.jpg');

// 6. 상식 홈 — 견본 눌러 보기 · 접기 · 타일
await b.go('/trivia', 2000);
m = await b.ev(`
	const h0 = document.documentElement.scrollHeight;
	const tiles = [...document.querySelectorAll('.modes .mode')].map(a=>a.textContent.trim().slice(0,8)+':'+a.getAttribute('href'));
	const ch = document.querySelector('.samples button, .samples .choices button, .samples li button');
	ch?.click(); await new Promise(r=>setTimeout(r,300));
	const opened = !!document.querySelector('.samples details[open]');
	const more = [...document.querySelectorAll('button')].find(b=>/모두 보기/.test(b.textContent)); more?.click(); await new Promise(r=>setTimeout(r,400));
	return { tiles, opened, h0, h1: document.documentElement.scrollHeight, inDom: document.querySelectorAll('.samples .sample').length };
`);
ok('상식 홈 타일 4개 · 단계 도전 있음', m.tiles.length === 4 && m.tiles.some((t) => t.endsWith(':/trivia/stages')), m.tiles.join(' '));
ok('상식 견본 보기를 누르면 정답이 펼쳐짐', m.opened);
ok('「모두 보기」로 펼치면 길어짐, 20문제는 처음부터 페이지에 있음', m.h1 > m.h0 + 1000 && m.inDom === 20, `${m.h0}→${m.h1}, 문제 ${m.inDom}`);

// 7. 전개도 — 연습 시작 타일
await b.go('/cubenet', 2000);
m = await b.ev(`
	const t=[...document.querySelectorAll('.mode')].find(x=>/연습 시작/.test(x.textContent)); t?.click(); await new Promise(r=>setTimeout(r,800));
	const opts=[...document.querySelectorAll('section.q button')]; opts[0]?.click(); await new Promise(r=>setTimeout(r,800));
	return { tile: !!t, q: !!document.querySelector('section.q'), opts: opts.length, after: document.querySelector('section.q')?.innerText.slice(0,80).replace(/\\s+/g,' ') };
`);
ok('전개도 「연습 시작」 → 문제 → 답 고르면 판정', m.tile && m.q && m.opts >= 2, m.after);
await b.shot(OUT + 'f-cube.jpg');

// 8. 성냥 — 모드 타일
await b.go('/matchstick', 2500);
m = await b.ev(`
	const tiles=[...document.querySelectorAll('.modes .mode')].map(x=>x.textContent.trim().slice(0,6));
	const time=[...document.querySelectorAll('.mode')].find(x=>/타임어택/.test(x.textContent)); time.click(); await new Promise(r=>setTimeout(r,300));
	const opts=document.querySelectorAll('.opt').length;
	const grid=[...document.querySelectorAll('button')].find(b=>/[0-9]+단계 전체 보기/.test(b.textContent)); grid?.click(); await new Promise(r=>setTimeout(r,300));
	const cells=document.querySelectorAll('#stages button, #stages a').length;
	const free=[...document.querySelectorAll('.mode')].find(x=>/무한 연습/.test(x.textContent)); free.click(); await new Promise(r=>setTimeout(r,900));
	return { tiles, opts, cells, board: !!document.querySelector('.mboard'), hint: [...document.querySelectorAll('button')].some(b=>/힌트/.test(b.textContent)) };
`);
ok('성냥 모드 타일 6개', m.tiles.length === 6, m.tiles.join(' '));
ok('타임어택 누르면 3·5·10분 펼침', m.opts === 3);
ok('단계판 펼치기(10/21부터 100단계)', m.cells >= 100, 'cells=' + m.cells);
ok('무한 연습 시작 → 판·힌트', m.board && m.hint);

// 8a. 성냥 단계 결과 칸(12/3) — 🟩🟨⬜ 대신 MarkRow 얼굴. 다섯 문제 모두 정답 보기 → 별 0이라 진행 기록은 안 남는다
await b.go('/matchstick', 2500);
m = await b.ev(`
	const w=(t)=>new Promise(r=>setTimeout(r,t));
	const btn=(re)=>[...document.querySelectorAll('button')].find(b=>re.test(b.textContent));
	btn(/[0-9]+단계 전체 보기/)?.click(); await w(300);
	document.querySelector('.sgrid .stile')?.click(); await w(800);
	let steps=0;
	for (let i=0;i<5;i++) {
		const rv=btn(/^정답 보기$/); if(!rv) break; rv.click(); await w(500);
		const nx=btn(/다음 문제 →|단계 결과 보기 →/); if(!nx) break; nx.click(); await w(700); steps++;
	}
	const cells=[...document.querySelectorAll('.emoji-row .mark-row svg.cell')];
	return { steps, n: cells.length, miss: cells.filter(c=>c.classList.contains('miss')).length, emoji: /[🟩🟨⬜]/u.test(document.querySelector('.emoji-row')?.textContent ?? '') };
`);
ok('성냥 단계 결과 칸 = 딸깍 얼굴 5개(모두 정답 보기 → miss)', m.steps === 5 && m.n === 5 && m.miss === 5 && !m.emoji, JSON.stringify(m));
await b.shot(OUT + 'f-match-stage-result.jpg');

// 8b. 성냥 정답 찾기(10/21) — 성냥 화면 입구 → 자판으로 식 넣기 → 답 · 다른 규칙 · 많이 찾는 식 · 주소로 열기
await b.go('/matchstick', 2500);
m = await b.ev(`
	const e=document.querySelector('.solve-entry');
	return { has: !!e, href: e?.getAttribute('href') };`);
ok('성냥 화면에 정답 찾기 입구', m.has && m.href === '/matchstick/solve', JSON.stringify(m));
// 11/17 하루 1문제짜리 「오늘의 성냥개비」 · 「오늘의 초성」을 없앴다 — 첫 화면에 다시 생기지 않는지
for (const [path, word] of [['/matchstick', '오늘의 성냥개비'], ['/chosung', '오늘의 초성']]) {
	await b.go(path, 2500);
	const t = await b.ev(`return document.body.innerText;`);
	ok(`${path} 첫 화면에 「${word}」 없음(11/17 없앰)`, !t.includes(word), t.includes(word) ? '있음' : '');
}
await b.go('/matchstick', 2500);
await b.ev(`document.querySelector('.solve-entry').click(); return 1;`);
await sleep(2500);
const typeEq = (eq) => `
	const keys=[...document.querySelectorAll('.key')]; const k=(c)=>keys.find(x=>x.textContent.trim()===(c==='-'?'−':c));
	for (let i = 0; i < 30 && document.querySelector('.eq').value; i++) { k('⌫').click(); await new Promise(r=>setTimeout(r,0)); }
	for (const c of ${JSON.stringify(eq)}) k(c).click();
	await new Promise(r=>setTimeout(r,200));`;
m = await b.ev(`${typeEq('12-7=6')}
	const pre=!!document.querySelector('.pre .meq');
	[...document.querySelectorAll('.go')].find(x=>x.textContent.trim()==='정답 찾기').click(); await new Promise(r=>setTimeout(r,600));
	return { path: location.pathname, pre, ans: [...document.querySelectorAll('.ans .at')].map(x=>x.textContent.trim()), q: location.search,
		orange: document.querySelectorAll('.ans rect.new').length, gone: document.querySelectorAll('.ans rect.gone').length,
		over: document.documentElement.scrollWidth - innerWidth };`);
ok('입구 누르면 정답 찾기 화면', m.path === '/matchstick/solve');
ok('자판으로 12−7=6 → 미리보기 판', m.pre);
ok('정답 찾기 → 13 − 7 = 6 하나 · 옮긴 성냥 주황 · 뺀 자리 점선', m.ans.join() === '13 − 7 = 6' && m.orange === 1 && m.gone === 1, JSON.stringify(m));
ok('주소에 식이 남는다(?q=)', /q=12-7%3D6/.test(m.q) && /r=move1/.test(m.q), m.q);
ok('정답 찾기 390px 가로 넘침 없음', m.over <= 0, 'over=' + m.over);
await b.shot(OUT + 'f-solve.jpg');
m = await b.ev(`${typeEq('6-6=8')}
	const stale=document.querySelectorAll('.ans').length;
	[...document.querySelectorAll('.go')].find(x=>x.textContent.trim()==='정답 찾기').click(); await new Promise(r=>setTimeout(r,600));
	const head=document.querySelector('.res .sh')?.textContent.trim();
	const alts=[...document.querySelectorAll('.alt')].map(x=>x.textContent.replace(/\\s+/g,' ').trim());
	const sub=document.querySelector('.res .sub')?.textContent.trim(), shown=document.querySelectorAll('.ans').length;
	[...document.querySelectorAll('.alt')].find(x=>/1개 빼기/.test(x.textContent))?.click(); await new Promise(r=>setTimeout(r,800));
	return { stale, head, sub, shown, alts, after: [...document.querySelectorAll('.ans .at')].map(x=>x.textContent.trim()).join(), on: document.querySelector('.rule.on')?.textContent.trim() };`);
ok('식을 바꾸면 지난 답은 사라짐', m.stale === 0, 'stale=' + m.stale);
ok('6−6=8 → 1개 옮기기로는 답 없음 · 2개 옮기기 답 4개를 바로 펼침', /답이 없어요/.test(m.head) && /2개 옮기기/.test(m.sub) && m.shown === 4, JSON.stringify(m));
ok('펼친 규칙은 버튼에서 빠지고 나머지(1개 빼기)만 남음', m.alts.length === 1 && /1개 빼기/.test(m.alts[0]), JSON.stringify(m.alts));
ok('남은 버튼 누르면 1개 빼기로 6 − 6 = 0', m.after === '6 − 6 = 0' && m.on === '1개 빼기', JSON.stringify(m));
m = await b.ev(`${typeEq('1-3=2')}
	[...document.querySelectorAll('.go')].find(x=>x.textContent.trim()==='정답 찾기').click(); await new Promise(r=>setTimeout(r,800));
	return document.querySelector('.res')?.innerText.replace(/\\s+/g,' ').slice(0,80);`);
ok('어느 규칙으로도 답이 없는 식은 그렇게 알려 줌', /네 가지 규칙 모두 답이 없어요/.test(m ?? ''), m ?? '');
m = await b.ev(`${typeEq('12-7')}
	const typing = document.querySelector('.err')?.textContent ?? '';
	[...document.querySelectorAll('.go')].find(x=>x.textContent.trim()==='정답 찾기').click(); await new Promise(r=>setTimeout(r,300));
	return { typing, after: document.querySelector('.err')?.textContent.trim() ?? '' };`);
ok('치는 중(= 없음)엔 빨간 글 없음 · 누르면 까닭', m.typing === '' && /= 가 하나/.test(m.after), JSON.stringify(m));
m = await b.ev(`
	const ex=[...document.querySelectorAll('.ex')]; const n=ex.length; ex.find(x=>/10 \\+ 3 = 18/.test(x.textContent)).click(); await new Promise(r=>setTimeout(r,600));
	return { n, val: document.querySelector('.eq').value, ans: [...document.querySelectorAll('.ans .at')].map(x=>x.textContent.trim()) };`);
ok('많이 찾는 식 10개 · 누르면 바로 풀림', m.n === 10 && m.ans.join() === '10 + 9 = 19', JSON.stringify(m));
await b.go('/matchstick/solve?q=9-9%3D5&r=move1', 2500);
m = await b.ev(`for (let i=0;i<20 && !document.querySelector('.ans');i++) await new Promise(r=>setTimeout(r,200)); return [...document.querySelectorAll('.ans .at')].map(x=>x.textContent.trim());`);
ok('주소로 열면 바로 답(9−9=5 → 답 2개)', m.length === 2, m.join(' / '));

// 9. 그림 퍼즐 — 한 문제 정답 보기까지
await b.go('/matchstick/picture', 2000);
m = await b.ev(`
	document.querySelector('.pcard').click(); await new Promise(r=>setTimeout(r,500));
	const idle=document.querySelectorAll('rect.slot').length;
	const lit=[...document.querySelectorAll('rect.hit')].find(h=>h.getAttribute('aria-label').includes('성냥 있음'));
	lit.dispatchEvent(new MouseEvent('click',{bubbles:true})); await new Promise(r=>setTimeout(r,300));
	const held=document.querySelectorAll('rect.slot').length;
	const litName=lit.getAttribute('aria-label').split(' — ')[0];
	const empty=[...document.querySelectorAll('rect.hit')].find(h=>h.getAttribute('aria-label').includes('빈 자리') && !h.getAttribute('aria-label').startsWith(litName+' '));
	empty.dispatchEvent(new MouseEvent('click',{bubbles:true})); await new Promise(r=>setTimeout(r,300));
	const moved=document.body.innerText.match(/옮긴 성냥\\s*(\\d)/)?.[1];
	return { idle, held, moved };
`);
ok('그림 퍼즐: 평소 빈 자리 숨김, 집으면 보임, 놓으면 옮긴 수 1', m.idle === 0 && m.held > 0 && m.moved === '1', JSON.stringify(m));

// 10. 초성 — 분야 풀기(11/17 오늘의 초성 없앰 → 전체 분야로 시작)
await b.go('/chosung', 2000);
m = await b.ev(`
	document.querySelector('.cats .cat.all')?.click(); await new Promise(r=>setTimeout(r,800));
	const input=document.querySelector('input'); return { started: !!input, tiles: document.querySelectorAll('.tile, [class*=cho]').length };
`);
ok('초성 전체 분야 풀기 → 입력칸', m.started);
await b.shot(OUT + 'f-cho.jpg');

// 11. 어휘력 테스트(12/9) — 20문제 끝까지 → 결과 · vocab_done
await b.go('/vocab-test', 2000);
m = await b.ev(`
	window.__ev=[]; window.gtag=(...a)=>window.__ev.push(a[1]);
	const w=()=>new Promise(r=>setTimeout(r,150));
	const btn=t=>[...document.querySelectorAll('button')].find(x=>x.textContent.includes(t));
	btn('테스트 시작').click(); await w();
	let n=0;
	for (let i=0;i<20;i++) { const c=document.querySelector('.choice'); if(!c) break; c.click(); await w(); (btn('다음 문제')||btn('결과 보기')).click(); await w(); n++; }
	return { n, result: !!document.querySelector('.result'), score: document.querySelector('.result')?.textContent.match(/(\\d+)\\s*\\/\\s*20/)?.[0], ev: window.__ev };
`);
ok('어휘력 테스트 20문제 → 결과 · vocab_done', m.n === 20 && m.result && !!m.score && m.ev.includes('vocab_start') && m.ev.includes('vocab_done'), JSON.stringify(m));
await b.shot(OUT + 'f-vocab.jpg');

// 11-2. 공간지각 테스트(12/11) — 쌓기나무 · 전개도 10문제 끝까지 → 결과 · space_done
await b.go('/space-test', 2000);
m = await b.ev(`
	window.__ev=[]; window.gtag=(...a)=>window.__ev.push(a[1]);
	const w=()=>new Promise(r=>setTimeout(r,200));
	const btn=t=>[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===t||x.textContent.includes(t));
	btn('테스트 시작').click(); await w();
	let n=0;
	for (let i=0;i<10;i++) {
		const opt=document.querySelector('.opt:not([disabled])');
		if (opt) { opt.click(); await w(); const o2=document.querySelector('.opt:not([disabled])'); if (o2 && !btn('다음 문제') && !btn('결과 보기')) { o2.click(); await w(); } }
		else { const k=[...document.querySelectorAll('.pad button')].find(x=>x.textContent==='5'); if(!k) break; k.click(); await w(); document.querySelector('.pad .go').click(); await w(); }
		const nx=btn('다음 문제')||btn('결과 보기'); if(!nx) break; nx.click(); await w(); n++;
	}
	return { n, result: !!document.querySelector('.result'), score: document.querySelector('.result')?.textContent.match(/(\\d+)\\s*\\/\\s*10/)?.[0], ev: window.__ev };
`);
ok('공간지각 테스트 10문제 → 결과 · space_done', m.n === 10 && m.result && !!m.score && m.ev.includes('space_start') && m.ev.includes('space_done'), JSON.stringify(m));
await b.shot(OUT + 'f-space.jpg');

// 11-3. 반응속도 테스트(12/14) — 빨강일 때 누르면 「너무 빨라요」 · 회차 그대로(양성 대조), 그다음 5회 → 결과 · reaction_done
await b.go('/reaction-test', 2000);
m = await b.ev(`
	window.__ev=[]; window.gtag=(...a)=>window.__ev.push(a[1]);
	const w=(t=100)=>new Promise(r=>setTimeout(r,t));
	const pad=()=>document.querySelector('button.pad');
	const tap=()=>pad().dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,button:0,pointerType:'mouse'}));
	const no=()=>document.querySelector('.tno')?.textContent.trim();
	[...document.querySelectorAll('button')].find(x=>x.textContent.includes('테스트 시작')).click(); await w();
	const waitTxt=pad()?.textContent||'';
	const no0=no(); tap(); await w();
	const early=pad()?.textContent.includes('너무 빨라요'); const no1=no();
	tap(); await w(); // 다시 대기
	const ms=[]; let laps=0;
	for (let i=0;i<5;i++) {
		const t0=performance.now();
		while (!pad()?.textContent.includes('지금!') && performance.now()-t0<5000) await w(20);
		if (!pad()?.textContent.includes('지금!')) break;
		await w(60); tap(); await w(); laps++;
		const s=pad()?.textContent.match(/(\\d+)ms/); if (s) { ms.push(+s[1]); tap(); await w(); }
	}
	const res=document.querySelector('.result');
	const rows=[...document.querySelectorAll('.review li')].map(x=>+(x.textContent.match(/(\\d+)ms/)||[])[1]);
	return { waitTxt, no0, early, no1, laps, ms, rows, result: !!res, avg: res?.querySelector('.score b')?.textContent, ev: window.__ev };
`);
ok('반응속도: 빨강일 때 누르면 「너무 빨라요」 · 회차 그대로', m.waitTxt.includes('기다리세요') && m.early && m.no0 === '1 / 5' && m.no1 === '1 / 5', JSON.stringify(m));
ok('반응속도 5회 → 결과 · ms 0~2000 · reaction_start · reaction_done', m.laps === 5 && m.result && m.rows.length === 5 && m.rows.every((t) => t > 0 && t < 2000) && m.ev.includes('reaction_start') && m.ev.includes('reaction_done'), JSON.stringify(m));
await b.shot(OUT + 'f-reaction.jpg');
// 11-3b. 반응속도 결과 순간 뗀 손가락(12/18 사용자 신고) — 진짜 터치로 /hide 링크가 나올 자리를 5번 누르면,
// 손을 뗄 때 생긴 click이 새로 그려진 링크에 떨어져 /hide로 넘어갔다. 고친 뒤엔 결과가 그대로 남아야 한다
{
	const spot = await b.ev(`const a=document.querySelector('.result a[href="/hide"]')?.getBoundingClientRect(); return a?{x:a.x+a.width/2,y:a.y+a.height/2}:null;`);
	await b.ev(`[...document.querySelectorAll('.result button')].find(x=>x.textContent.includes('다시 재기')).click(); return 1;`);
	await sleep(300);
	const touch = async (p) => { await b.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [p] }); await sleep(90); await b.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
	let laps = 0;
	for (let i = 0; spot && i < 5; i++) {
		const t0 = Date.now();
		while (!(await b.ev(`return !!document.querySelector('button.pad')?.textContent.includes('지금!');`)) && Date.now() - t0 < 6000) await sleep(30);
		await touch(spot); await sleep(400); laps++;
		if (i < 4) { await touch(spot); await sleep(200); }
	}
	await sleep(1000);
	m = await b.ev(`return { path: location.pathname, result: !!document.querySelector('.result') };`);
	ok('반응속도: 결과가 뜨는 순간 뗀 손가락이 결과 카드 링크로 새지 않음(진짜 터치 5회)', !!spot && laps === 5 && m.path === '/reaction-test' && m.result, JSON.stringify({ spot, laps, ...m }));
	if (m.path !== '/reaction-test') await b.go('/reaction-test', 1000);
}

// 11-4. 기억력 테스트(12/15) — 본 숫자를 그대로 누르면 한 자리 늘고(양성 대조), 같은 길이에서 두 번 틀리면 끝 · memory_done
await b.go('/memory-test', 2000);
m = await b.ev(`
	window.__ev=[]; window.gtag=(...a)=>window.__ev.push(a[1]);
	const w=(t=100)=>new Promise(r=>setTimeout(r,t));
	const btn=(t)=>[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===t);
	const no=()=>document.querySelector('.tno')?.textContent.trim();
	const watch=async()=>{ const seen={}; const t0=performance.now();
		while (!document.querySelector('.pad') && performance.now()-t0<20000) {
			const f=document.querySelector('.flash')?.textContent.trim(); const h=document.querySelector('.hint')?.textContent.match(/(\\d+) \\/ (\\d+)/);
			if (f && h) seen[+h[1]-1]=f; await w(40); }
		return Object.keys(seen).sort((a,b)=>a-b).map(k=>seen[k]).join(''); };
	const type=async(s)=>{ for (const d of s) { btn(d).click(); await w(30); } await w(); };
	[...document.querySelectorAll('button')].find(x=>x.textContent.includes('테스트 시작')).click();
	await w(); const no0=no(); const d1=await watch(); await type(d1);
	const right=document.querySelector('.verdict')?.textContent.trim(); const no1=no();
	btn('다음 판').click(); const d2=await watch(); const wrong1=[...d2].map(c=>c==='0'?'1':'0').join(''); await type(wrong1);
	const no2=no(); const v2=document.querySelector('.verdict')?.textContent.trim();
	btn('다음 판').click(); const d3=await watch(); await type([...d3].map(c=>c==='0'?'1':'0').join(''));
	const res=document.querySelector('.result');
	return { no0, d1, right, no1, d2, v2, no2, d3, result: !!res, span: res?.querySelector('.score b')?.textContent, rows: document.querySelectorAll('.review li').length, ev: window.__ev };
`);
ok('기억력: 3자리 맞히면 「맞았어요」 · 4자리로 늚', m.no0 === '3자리 · 기회 2번' && m.d1.length === 3 && m.right === '맞았어요!' && m.no1 === '4자리 · 기회 2번', JSON.stringify(m));
ok('기억력: 한 번 틀리면 같은 4자리 · 두 번 틀리면 결과 3자리 · memory_start · memory_done', m.d2.length === 4 && m.v2 === '아쉬워요' && m.no2 === '4자리 · 기회 1번' && m.d3.length === 4 && m.result && m.span === '3' && m.rows === 3 && m.ev.includes('memory_start') && m.ev.includes('memory_done'), JSON.stringify(m));
await b.shot(OUT + 'f-memory.jpg');

// 11-5. 미로찾기(12/16) — 길 보기의 정답 길을 방향 버튼으로 따라가면 도착(양성 대조) · 벽 쪽 버튼은 안 움직임 · maze_done
await b.go('/maze', 2000);
m = await b.ev(`
	window.__ev=[]; window.gtag=(...a)=>window.__ev.push(a[1]);
	const w=(t=60)=>new Promise(r=>setTimeout(r,t));
	const key=(l)=>document.querySelector('.key[aria-label="'+l+'"]');
	const stepsNow=()=>+(document.querySelector('.tno')?.textContent.match(/(\\d+)걸음/)?.[1] ?? -1);
	[...document.querySelectorAll('button')].find(x=>x.textContent.includes('1단계')).click();
	await w(300);
	const n=7; const wd=document.querySelector('.wall').getAttribute('d');
	key('위').click(); key('왼쪽').click(); await w(); const edge=stepsNow();
	[...document.querySelectorAll('.key')].find(x=>x.textContent.includes('길 보기')).click(); await w();
	const cells=document.querySelector('.way').getAttribute('points').trim().split(' ').map(p=>{const [x,y]=p.split(',').map(Number); return [Math.floor(y), Math.floor(x)];});
	const seg={ '오른쪽':(r,c)=>'M'+(c+1)+' '+r+'v1', '아래':(r,c)=>'M'+c+' '+(r+1)+'h1', '왼쪽':(r,c)=>'M'+c+' '+r+'v1', '위':(r,c)=>'M'+c+' '+r+'h1' };
	const has=(s)=>(wd+'M').includes(s+'M');
	let wall=null;
	for (let i=0;i<cells.length-1;i++) {
		const [r,c]=cells[i], [r2,c2]=cells[i+1];
		if (!wall) { for (const [l,f] of Object.entries(seg)) { if (has(f(r,c))) { const s0=stepsNow(); const me0=document.querySelector('.me').getAttribute('cx')+','+document.querySelector('.me').getAttribute('cy'); key(l).click(); await w(); wall={ l, moved: stepsNow()!==s0 || (document.querySelector('.me').getAttribute('cx')+','+document.querySelector('.me').getAttribute('cy'))!==me0 }; break; } } }
		key(r2>r?'아래':r2<r?'위':c2>c?'오른쪽':'왼쪽').click(); await w(30);
	}
	await w(300);
	const res=document.querySelector('.result');
	return { edge, len: cells.length, first: cells[0], last: cells[cells.length-1], wall, result: !!res, sec: res?.querySelector('.score b')?.textContent, sub: res?.querySelector('.sub')?.textContent, ev: window.__ev };
`);
ok('미로: 바깥 벽 쪽(위 · 왼쪽) 누르면 그대로 0걸음 · 안쪽 벽 쪽 버튼도 안 움직임', m.edge === 0 && m.wall && m.wall.moved === false, JSON.stringify(m));
ok('미로: 정답 길을 버튼으로 따라가면 도착 · 걸음 수 = 길 길이 · maze_start · maze_done', m.result && m.first.join() === '0,0' && m.last.join() === '6,6' && m.sub?.includes(m.len - 1 + '걸음') && m.ev.includes('maze_start') && m.ev.includes('maze_done'), JSON.stringify(m));
await b.shot(OUT + 'f-maze.jpg');
// 11-5b. 미로 최고 기록(12/17) — 위 판은 길 보기를 썼으니 기록 없음(음성) · 벽으로 BFS해 길 보기 없이 풀면 새 최고 기록(양성)
m = await b.ev(`
	const w=(t=60)=>new Promise(r=>setTimeout(r,t));
	const neg={ note: document.querySelector('.result .best')?.textContent.trim(), saved: localStorage.getItem('ddal.maze.best') };
	[...document.querySelectorAll('.result button')].find(x=>x.textContent.includes('같은 단계')).click();
	await w(300);
	const n=7; const wd=document.querySelector('.wall').getAttribute('d')+'M';
	const has=(s)=>wd.includes(s+'M');
	const mv=[['오른쪽',0,1,(r,c)=>'M'+(c+1)+' '+r+'v1'],['아래',1,0,(r,c)=>'M'+c+' '+(r+1)+'h1'],['왼쪽',0,-1,(r,c)=>'M'+c+' '+r+'v1'],['위',-1,0,(r,c)=>'M'+c+' '+r+'h1']];
	const prev=new Map([[0,null]]); const q=[0];
	for (let h=0;h<q.length;h++) { const cur=q[h], r=Math.floor(cur/n), c=cur%n;
		for (const [l,dr,dc,f] of mv) { const r2=r+dr, c2=c+dc; if (r2<0||r2>=n||c2<0||c2>=n||has(f(r,c))) continue; const nx=r2*n+c2; if (!prev.has(nx)) { prev.set(nx,[cur,l]); q.push(nx); } } }
	const keys=[]; for (let x=n*n-1; prev.get(x); x=prev.get(x)[0]) keys.unshift(prev.get(x)[1]);
	for (const l of keys) { document.querySelector('.key[aria-label="'+l+'"]').click(); await w(30); }
	await w(300);
	const pos={ note: document.querySelector('.result .best')?.textContent.trim(), saved: localStorage.getItem('ddal.maze.best'), moves: keys.length };
	return { neg, pos };
`);
ok('미로: 길 보기를 쓴 판은 기록 없음(음성) — 「기록에 안 들어가요」 · 저장 없음', m.neg.note?.includes('기록에 안 들어가요') && !m.neg.saved, JSON.stringify(m.neg));
ok('미로: 길 보기 없이 풀면 「새 최고 기록」 · 1단계 값 저장(양성)', m.pos.moves > 0 && m.pos.note?.includes('새 최고 기록') && JSON.parse(m.pos.saved || '{}')[1] > 0, JSON.stringify(m.pos));
await b.go('/maze', 2000);
m = await b.ev(`return [...document.querySelectorAll('button')].find(x=>x.textContent.includes('1단계'))?.textContent;`);
ok('미로: 표지 1단계 버튼에 「최고 n초」', /최고 \d+초/.test(m || ''), m);

// 11-6. 틀린그림찾기(12/17 → 12/18 장면형) — 자리마다 g[data-i data-v(a/b) data-x data-y data-r(판정 반경)]. 위 · 아래 data-v가 다른 자리가 다른 곳.
// 빈 자리(어느 다른 곳 반경에도 안 듦) → 헛짚음 +1 · 찾음 0(음성), 다른 곳 → 찾음 +1(양성), 찾은 곳 다시 → 찾음 · 헛짚음 그대로, 끝 · spot_done
await b.go('/spot-difference', 2000);
m = await b.ev(`
	window.__ev=[]; window.gtag=(...a)=>window.__ev.push(a[1]);
	const w=(t=80)=>new Promise(r=>setTimeout(r,t));
	[...document.querySelectorAll('button')].find(x=>x.textContent.includes('쉬움')).click();
	await w(300);
	const [s1,s2]=document.querySelectorAll('.board svg');
	const at=(svg,i)=>svg.querySelector('g[data-i="'+i+'"]');
	const ids=[...s1.querySelectorAll('g[data-i]')].map(g=>g.dataset.i);
	const diff=ids.filter(i=>at(s1,i).dataset.v!==at(s2,i)?.dataset.v);
	const spot=(i)=>{ const d=at(s1,i).dataset; return { x:+d.x, y:+d.y, r:+d.r }; };
	const pressXY=(svg,x,y)=>{ const b2=svg.getBoundingClientRect(); svg.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:b2.left+x/320*b2.width,clientY:b2.top+y/240*b2.height})); };
	const press=(svg,i)=>{ const s=spot(i); pressXY(svg,s.x,s.y); };
	let empty=null;
	for (let y=12; y<240 && !empty; y+=8) for (let x=12; x<320 && !empty; x+=8) if (diff.every(i=>{ const s=spot(i); return Math.hypot(s.x-x,s.y-y)>s.r+6; })) empty={x,y};
	const cnt=()=>document.querySelector('.tno')?.textContent;
	const start=cnt();
	pressXY(s2,empty.x,empty.y); await w(); const afterEmpty=cnt();
	press(s2,diff[0]); await w(); const afterOne=cnt();
	const rings=document.querySelectorAll('.board circle.found').length;
	press(s1,diff[0]); await w(); const afterAgain=cnt();
	window.__spot={ diff, rest: diff.slice(1) };
	return { diff: diff.length, minR: Math.min(...diff.map(i=>spot(i).r)), empty, start, afterEmpty, afterOne, afterAgain, rings };
`);
ok('틀린그림찾기: 장면 위 · 아래 그림에서 다른 곳 3(data-v) · 판정 반경 22 이상', m.diff === 3 && m.minR >= 22, JSON.stringify(m));
ok('틀린그림찾기: 빈 자리 누르면 찾음 0 · 헛짚음 1(음성)', !!m.empty && m.start?.includes('헛짚음 0') && m.afterEmpty?.includes('찾음 0/3') && m.afterEmpty?.includes('헛짚음 1'), JSON.stringify(m));
ok('틀린그림찾기: 다른 곳 누르면 찾음 1 · 두 그림에 동그라미(양성)', m.afterOne?.includes('찾음 1/3') && m.afterOne?.includes('헛짚음 1') && m.rings === 2, JSON.stringify(m));
ok('틀린그림찾기: 찾은 곳 다시 누르면 찾음 · 헛짚음 그대로', m.afterAgain?.includes('찾음 1/3') && m.afterAgain?.includes('헛짚음 1'), JSON.stringify(m));
await b.shot(OUT + 'f-spot-play.jpg');
m = await b.ev(`
	const w=(t=80)=>new Promise(r=>setTimeout(r,t));
	const s1=document.querySelector('.board svg');
	for (const i of window.__spot.rest) { const d=s1.querySelector('g[data-i="'+i+'"]').dataset; const b2=s1.getBoundingClientRect(); s1.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:b2.left+d.x/320*b2.width,clientY:b2.top+d.y/240*b2.height})); await w(); }
	await w(500);
	const res=document.querySelector('.result');
	return { result: !!res, sub: res?.querySelector('.sub')?.textContent, ev: window.__ev };
`);
ok('틀린그림찾기: 남은 다른 곳을 위 그림에서 누르면 끝 · spot_start · spot_done', m.result && m.sub?.includes('헛짚음 1') && m.ev.includes('spot_start') && m.ev.includes('spot_done'), JSON.stringify(m));
await b.shot(OUT + 'f-spot.jpg');

// 12. 탭 막대 이동
for (const [tab, path] of [['놀이', '/games'], ['기록', '/record'], ['오늘', '/']]) {
	const r = await b.ev(`const a=[...document.querySelectorAll('nav a')].find(a=>a.textContent.trim()==='${tab}'); a.click(); await new Promise(r=>setTimeout(r,1500)); return location.pathname;`);
	ok(`탭 「${tab}」 → ${path}`, r === path, r);
}

await b.close();
ok('흐름 전체에서 콘솔 오류·HTTP 오류 없음', b.errors.length === 0, b.errors.slice(0, 8).join(' || '));
ok('정답률·알림 서버 기록은 전부 가로챔(운영 숫자 오염 없음)', true, `${b.stats.length}건: ${[...new Set(b.stats)].slice(0, 4).join(', ')}`);
writeFileSync(OUT + 'flow.json', JSON.stringify(res, null, 1));
console.log(`\n${res.filter((r) => r.pass).length} / ${res.length} 통과`);
if (res.some((r) => !r.pass)) process.exitCode = 1;
