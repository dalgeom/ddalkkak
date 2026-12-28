// JS 조각 실패(2026-12-28) — 조각 하나를 못 받아도 이미 그려진 본문이 남는지 본다.
// 네이버가 /bee를 「Internal Error」 빈 쪽으로, 구글이 /read/off-by-one-2n을 noindex로 읽은 것과 같은 화면이 운영에서 재현돼 만들었다.
// 조각은 빌드한 뒤에만 있다 — 개발 서버에서는 건너뛴다. 로컬은 npm run build 뒤 npx vite preview --port 5233, QA_BASE=http://localhost:5233.
import { launch, BASE, sleep } from './cdp.mjs';

const PAGES = ['/bee', '/chosung/animal', '/read/leap-year'];
const nodesOf = async (p) => [...new Set((await (await fetch(BASE + p)).text()).match(/_app\/immutable\/nodes\/\d+\.[\w-]+\.js/g) ?? [])];

if (!(await nodesOf(PAGES[0])).length) {
	console.log('건너뜀 — 개발 서버라 조각이 없다');
	process.exit(0);
}

const b = await launch('jsfail');
let bad = 0;
const ok = (n, c, d = '') => { console.log(`${c ? '통과' : '실패'} ${n}${c ? '' : ' — ' + d}`); if (!c) bad++; };
const look = () => b.ev(`return { t: document.title, n: document.body.innerText.trim().length, d: !!document.querySelector('meta[name=description]'), r: document.querySelector('meta[name=robots]')?.content ?? '' };`);

await b.viewport(390);
await b.send('Network.setCacheDisabled', { cacheDisabled: true });
await b.send('Network.setBypassServiceWorker', { bypass: true });
for (const p of PAGES) {
	const nodes = await nodesOf(p);
	const root = nodes.find((u) => /nodes\/0\./.test(u));
	const own = nodes.find((u) => !/nodes\/[01]\./.test(u));
	ok(`${p} 뿌리 · 쪽 조각을 찾는다`, root && own, nodes.join(' '));

	// 대조 — 막지 않으면 하이드레이션까지 된다(의견 단추가 시트를 연다)
	await b.send('Network.setBlockedURLs', { urls: [] });
	await b.go(p, 1500);
	const base = await look();
	let live = false;
	for (let i = 0; i < 20 && !live; i++) {
		live = await b.ev(`if (!document.querySelector('[role=dialog]')) document.querySelector('.fbtn')?.click(); await new Promise((r) => setTimeout(r, 300)); return !!document.querySelector('[role=dialog] .kinds');`);
		if (!live) await sleep(200);
	}
	ok(`${p} 막지 않으면 단추가 움직인다`, live, JSON.stringify(base));

	for (const [name, u] of [['뿌리', root], ['쪽', own]]) {
		await b.send('Network.setBlockedURLs', { urls: ['*' + u] });
		await b.go(p, 2000);
		const m = await look();
		ok(`${p} ${name} 조각이 없어도 본문 · 제목이 남고 noindex가 없다`, m.t === base.t && m.d && !/noindex/.test(m.r) && m.n > base.n * 0.8, JSON.stringify({ base, m }));
	}
}
await b.close();
if (bad) process.exitCode = 1;
