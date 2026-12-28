// 네이버 모바일 검색 첫 화면에 딸깍(사이트 쪽 · 블로그 글)이 나오는지 잰다. 읽기 전용.
// 「순위」가 아니라 「첫 화면 노출 여부」다. 하루 한 번만 돌린다(약 50건 · 1.5초 간격).
//
//   node scripts/naver-rank.mjs           # 표만
//   node scripts/naver-rank.mjs --save    # .claude/tmp/naver-rank-날짜.json에도 저장(다음 날 비교용)
//
// 12/17 진단: 검색 유입의 대부분이 네이버인데 매일 보고에서 네이버 순위를 「모름」으로 두었다.
import { mkdirSync, writeFileSync } from 'node:fs';

const KEYWORDS = [
	// 초성 — 분야 쪽 /chosung/*
	'초성퀴즈', '초성퀴즈 문제', '초성 퀴즈 사이트', '초성퀴즈 동물', '초성퀴즈 음식', '초성퀴즈 과일',
	'초성퀴즈 채소', '초성퀴즈 나라', '사자성어 초성퀴즈', '과자 초성퀴즈', '영화 초성퀴즈', '속담 초성퀴즈',
	'치매 초성퀴즈', '드라마 초성퀴즈', '곤충초성퀴즈', '초성퀴즈 곤충', '두글자 꽃 이름', '꽃이름 초성', '두글자 과일',
	// 상식 — /trivia/*
	'상식퀴즈', '상식퀴즈 모음', '일반상식 퀴즈', '한국사 퀴즈', '지리 퀴즈', '문학 퀴즈', '맞춤법 퀴즈',
	'수도 퀴즈', '국기 퀴즈', '순우리말 퀴즈', '신조어 퀴즈', '우주 퀴즈', '음악 퀴즈', '과학 상식퀴즈',
	'역사 상식퀴즈', '세계사 퀴즈', '사자성어 퀴즈', '속담 퀴즈', '스포츠 퀴즈', '동물 퀴즈',
	// 놀이 이름
	'성냥개비 퀴즈', '성냥개비 문제', '성냥개비 퍼즐', '전개도 문제', '끝말잇기', '낱말퍼즐', '스도쿠',
	'미로찾기', '틀린그림찾기', '반응속도 테스트', '기억력 테스트', '어휘력 테스트', '두뇌 퀴즈',
	'넌센스 퀴즈',
	// 전개도 도구(12/23) — /cubenet/nets. 50 → 54개라 앞 기록과 분모가 다르다
	'정육면체 전개도 11가지', '주사위 전개도', '주사위 전개도 도안', '정육면체 전개도 사이트'
];
const CONTROL = { q: '초성퀴즈 동물', path: '/chosung/animal' };
const UA =
	'Mozilla/5.0 (Linux; Android 14; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function measure(q) {
	const res = await fetch(`https://m.search.naver.com/search.naver?query=${encodeURIComponent(q)}`, {
		headers: { 'User-Agent': UA, 'Accept-Language': 'ko-KR,ko;q=0.9' }
	});
	const raw = await res.text();
	if (!res.ok || raw.length < 5000) return { q, fail: `HTTP ${res.status} · ${raw.length}B` };
	// 주소가 %2F 꼴로 인코딩되어 들어 있기도 하다 — 풀어서 센다. 검색어 자체가 되비치는 칸은 query=에 있어 주소 꼴과 다르다.
	let html = raw;
	try { html = decodeURIComponent(raw.replace(/%(?![0-9A-Fa-f]{2})/g, '%25')); } catch {}
	const site = [...new Set([...html.matchAll(/ddalkkak\.app(\/[a-z0-9/_-]*)?/g)].map((m) => (m[1] || '/').replace(/\/$/, '') || '/'))].filter((p) => !p.startsWith('/favicon'));
	const blog = [...new Set([...html.matchAll(/blog\.naver\.com\/ddalkkak_app\/(\d{6,})/g)].map((m) => m[1]))];
	return { q, site: site.sort(), blog: blog.sort() };
}

const control = await measure(CONTROL.q);
if (control.fail || !control.site.includes(CONTROL.path)) {
	console.log(`양성 대조 실패 — 「${CONTROL.q}」에서 ${CONTROL.path}이 안 잡힘 (${control.fail ?? '사이트 ' + control.site.join(' ')})`);
	console.log('도구가 죽었거나 네이버 구조가 바뀜, 또는 그 쪽이 첫 화면에서 빠짐 — 손으로 확인. 결과를 증거로 쓰지 않는다.');
	process.exit(1);
}
console.log(`양성 대조 통과 — 「${CONTROL.q}」 → ${CONTROL.path}\n`);

const rows = [];
let failStreak = 0;
for (const q of KEYWORDS) {
	await sleep(1500);
	const r = q === CONTROL.q ? control : await measure(q);
	rows.push(r);
	failStreak = r.fail ? failStreak + 1 : 0;
	const tag = r.fail ? `측정 실패 (${r.fail})` : r.site.length ? `사이트 ${r.site.join(' ')}${r.blog.length ? ` · 블로그 ${r.blog.length}` : ''}` : r.blog.length ? `블로그만 ${r.blog.length} (${r.blog.join(' ')})` : '없음';
	console.log(`${q.padEnd(14, '　')} ${tag}`);
	if (failStreak >= 3) { console.log('\n측정 실패 3연속 — 차단 가능성. 중단하고 결과를 증거로 쓰지 않는다.'); process.exit(1); }
}

const ok = rows.filter((r) => !r.fail);
const siteN = ok.filter((r) => r.site.length).length;
const blogOnly = ok.filter((r) => !r.site.length && r.blog.length).length;
const none = ok.length - siteN - blogOnly;
console.log(`\n[네이버 첫 화면] 사이트 쪽 ${siteN} / ${rows.length} · 블로그만 ${blogOnly} · 없음 ${none} · 측정 실패 ${rows.length - ok.length}`);
if (siteN === 0 && blogOnly === 0) console.log('전 검색어가 「없음」 — 차단 · 구조 변경 의심. 결과를 증거로 쓰지 않는다.');

if (process.argv.includes('--save')) {
	const d = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
	mkdirSync('.claude/tmp', { recursive: true });
	writeFileSync(`.claude/tmp/naver-rank-${d}.json`, JSON.stringify({ date: d, rows }, null, 1));
	console.log(`저장: .claude/tmp/naver-rank-${d}.json`);
}
