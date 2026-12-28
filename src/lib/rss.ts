import { ARTICLES } from './articles';
import { NOTICES } from './notices';

/**
 * RSS에 싣는 것 — 읽을거리(본문 전체)와 새 소식이 가리키는 쪽. 새 소식을 적으면 여기도 따라간다.
 * 색인하는 쪽(sitemap에 있는 쪽)만 싣는다. rss.test.ts가 대조한다. 날짜는 실제로 낸 날이다.
 */
export type RssItem = { path: string; title: string; description: string; date: string; body?: string };

const SITE = 'https://ddalkkak.app';

/** 새 소식에 없거나, 새 소식 주소가 그 쪽을 바로 가리키지 않는 쪽 */
const EXTRA: RssItem[] = [
	{ path: '/chosung/flower', date: '2026-12-28', title: '꽃 이름 초성 퀴즈 60문제', description: '초성만 보고 꽃 이름을 맞혀요. 두 글자 꽃 19개부터 다섯 글자 꽃까지, 막히면 피는 철이나 생김새 힌트가 열려요.' },
	{ path: '/chosung/insect', date: '2026-12-23', title: '곤충 초성 퀴즈 52문제', description: '초성만 보고 곤충 이름을 맞혀요. 막히면 생김새나 버릇을 알려 주는 힌트가 한 줄 열려요.' },
	{ path: '/cubenet/nets', date: '2026-12-23', title: '주사위 전개도 11가지 — 접어 보기 · 도안 인쇄', description: '정육면체 전개도 11가지를 화면에서 접어 보고, 풀칠 날개가 달린 도안을 A4로 인쇄해요.' },
	{ path: '/crossword/make', date: '2026-12-11', title: '낱말퍼즐 만들기', description: '낱말을 한 줄에 하나씩 넣으면 가로세로 낱말퍼즐 판을 짜 드려요. 문제 쪽과 답 쪽을 A4로 인쇄할 수 있어요.' },
	{ path: '/trivia/capital', date: '2026-11-10', title: '수도 퀴즈', description: '가장 큰 도시가 수도가 아닌 나라, 수도를 옮긴 나라, 수도가 둘 이상인 나라를 정답과 해설로 풀어요.' },
	{ path: '/matchstick/answer', date: '2026-10-29', title: '자주 찾는 성냥개비 문제 정답 모음', description: '검색으로 많이 찾는 성냥개비 문제의 정답과 풀이를 그림으로 보여 드려요.' }
];

/** 새 소식 주소 → 색인하는 쪽 주소. 단계 도전 · 대결 · 메인처럼 싣지 않는 곳은 null */
export function canonicalPath(href: string): string | null {
	const u = new URL(href, SITE);
	const field = u.searchParams.get('field');
	if (u.pathname === '/play' && field) return `/trivia/${field}`;
	const cho = u.searchParams.get('c');
	if (u.pathname === '/chosung' && cho) return `/chosung/${cho}`;
	if (u.search || u.pathname === '/' || /\/(stages|duel)$/.test(u.pathname)) return null;
	return u.pathname;
}

/** 최신순, 한 쪽에 하나 */
export function rssItems(): RssItem[] {
	const all: RssItem[] = [
		...EXTRA,
		...NOTICES.flatMap((n) => {
			const path = canonicalPath(n.href);
			return path ? [{ path, title: n.title, description: n.body, date: n.date }] : [];
		}),
		...ARTICLES.map((a) => ({ path: `/read/${a.slug}`, title: a.title, description: a.description, date: a.date, body: a.body }))
	].sort((a, b) => b.date.localeCompare(a.date));
	const seen = new Set<string>();
	return all.filter((i) => !seen.has(i.path) && seen.add(i.path));
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const cdata = (s: string) => `<![CDATA[${s.replace(/\]\]>/g, ']]]]><![CDATA[>')}]]>`;
const rfc822 = (d: string) => {
	const [, day, mon, year] = new Date(`${d}T00:00:00Z`).toUTCString().split(' ');
	return `${day} ${mon} ${year} 00:00:00 +0900`;
};

export function rssXml(items: RssItem[]): string {
	return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>딸깍</title>
<link>${SITE}/</link>
<description>매일 새로 열리는 두뇌 퍼즐과 퀴즈 — 새로 생긴 놀이와 읽을거리</description>
<language>ko</language>
<atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
${items
	.map(
		(i) =>
			`<item><title>${esc(i.title)}</title><link>${SITE}${i.path}</link><guid isPermaLink="true">${SITE}${i.path}</guid><pubDate>${rfc822(i.date)}</pubDate><description>${esc(i.description)}</description>${i.body ? `<content:encoded>${cdata(i.body.replace(/(href|src)="\//g, `$1="${SITE}/`))}</content:encoded>` : ''}</item>`
	)
	.join('\n')}
</channel>
</rss>
`;
}
