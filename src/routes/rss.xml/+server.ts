import { rssItems, rssXml } from '$lib/rss';
import type { RequestHandler } from './$types';

/* RSS(12/24) — 10/14 이후 만든 쪽이 네이버에 담기지 않아 새 쪽을 알리는 길을 하나 더 둔다. 네이버 서치어드바이저에 제출한다. */
export const prerender = true;

export const GET: RequestHandler = () =>
	new Response(rssXml(rssItems()), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
