// 쪽이 네이버 웹 검색에 담겼는지 「site:주소」로 잰다. 읽기 전용, 1.2초 간격.
//
//   MSYS_NO_PATHCONV=1 node scripts/naver-index.mjs /maze /sudoku   # 그 쪽만(평소)
//   node scripts/naver-index.mjs --all                              # 사이트맵 전체, 날짜별 해설 제외(약 2분 반, 주간 회고 때만)
//
// 12/24 진단: 10/14 이후 만든 쪽이 /kkeut 하나 빼고 모두 빠져 있었는데 두 달 동안 몰랐다.
// 검색어가 결과 화면에 그대로 찍히므로 글자가 아니라 결과 링크(href)로 센다. 없는 주소를 넣은 음성 대조로 확인한다.
const SITE = 'https://ddalkkak.app';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function indexed(path) {
	const res = await fetch(`https://search.naver.com/search.naver?where=web&query=${encodeURIComponent('site:ddalkkak.app' + path)}`, {
		headers: { 'User-Agent': UA, 'Accept-Language': 'ko-KR,ko;q=0.9' }
	});
	let html = await res.text();
	if (!res.ok || html.length < 5000) return null; // 막힘 — 「없음」으로 세지 않는다
	try { html = decodeURIComponent(html.replace(/%(?![0-9A-Fa-f]{2})/g, '%25')); } catch {}
	return [...html.matchAll(/href="https?:\/\/(?:www\.)?ddalkkak\.app(\/[^"?#]*)?/g)].some((m) => (m[1] || '/') === path);
}

let paths = process.argv.slice(2).filter((a) => a.startsWith('/'));
if (process.argv.includes('--all')) {
	const xml = await (await fetch(`${SITE}/sitemap.xml?nocache=${Date.now()}`)).text();
	paths = [...xml.matchAll(/<loc>https:\/\/ddalkkak\.app([^<]*)<\/loc>/g)].map((m) => m[1] || '/').filter((p) => !/\/answer\/20\d\d-/.test(p));
}
if (!paths.length) { console.log('쪽을 적거나 --all을 붙인다'); process.exit(1); }

const pos = await indexed('/chosung/animal'); await sleep(1200);
const neg = await indexed('/no-such-page-zzz');
if (pos !== true || neg !== false) {
	console.log(`대조 실패(있는 쪽 ${pos} · 없는 쪽 ${neg}) — 이번 결과는 쓰지 않는다`);
	process.exit(2);
}
console.log('대조 통과: /chosung/animal 있음 · /no-such-page-zzz 없음');
const n = { 있음: 0, 없음: 0, 모름: 0 };
for (const p of paths) {
	await sleep(1200);
	const r = await indexed(p);
	const s = r === null ? '모름' : r ? '있음' : '없음';
	n[s]++;
	console.log(`${s}  ${p}`);
}
console.log(`네이버 색인: 있음 ${n.있음} · 없음 ${n.없음} · 모름 ${n.모름} / ${paths.length}쪽`);
