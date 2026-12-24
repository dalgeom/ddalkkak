import { describe, it, expect } from 'vitest';
import { rssItems, rssXml, canonicalPath } from './rss';
import { GET } from '../routes/sitemap.xml/+server';

const sitemap = async () => {
	const xml = await ((await (GET as unknown as () => Response)()) as Response).text();
	return new Set([...xml.matchAll(/<loc>https:\/\/ddalkkak\.app([^<]*)<\/loc>/g)].map((m) => m[1] || '/'));
};

describe('rss', () => {
	it('싣는 쪽은 모두 sitemap에 있는 색인 쪽이다', async () => {
		const map = await sitemap();
		expect(map.size).toBeGreaterThan(100);
		expect(rssItems().map((i) => i.path).filter((p) => !map.has(p))).toEqual([]);
	});
	it('한 쪽은 한 번만, 최신순', () => {
		const items = rssItems();
		expect(items.length).toBeGreaterThan(30);
		expect(new Set(items.map((i) => i.path)).size).toBe(items.length);
		expect(items.map((i) => i.date)).toEqual(items.map((i) => i.date).sort().reverse());
	});
	it('새 소식 주소를 색인 쪽 주소로 바꾼다', () => {
		expect(canonicalPath('/play?filter=trivia&field=new-year')).toBe('/trivia/new-year');
		expect(canonicalPath('/chosung?c=drama')).toBe('/chosung/drama');
		expect(canonicalPath('/matchstick#stages')).toBe('/matchstick');
		expect(canonicalPath('/games?feedback=1')).toBeNull();
		expect(canonicalPath('/trivia/duel')).toBeNull();
	});
	it('날짜는 한국 시간 RFC 822, 본문 링크는 전체 주소', () => {
		const xml = rssXml([{ path: '/a', title: 'A & B', description: '<x>', date: '2026-12-24', body: '<a href="/sudoku">]]></a>' }]);
		expect(xml).toContain('<pubDate>24 Dec 2026 00:00:00 +0900</pubDate>');
		expect(xml).toContain('A &amp; B');
		expect(xml).toContain('href="https://ddalkkak.app/sudoku"');
		expect(xml).toContain(']]]]><![CDATA[>');
	});
	it('사이트맵에 놀이 전체 쪽이 있다', async () => {
		expect((await sitemap()).has('/games')).toBe(true);
	});
});
