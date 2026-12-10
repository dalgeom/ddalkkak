// 새 놀이 입구 — 공지에 올린 놀이는 오늘 · 놀이 탭 카드(GameCards)에도 입구가 있어야 한다(2026-12-10).
// 12/9 어휘력 테스트(/vocab-test)가 공지에만 있고 카드가 없는 채로 운영에 나갔다.
// 「공지 href가 카드 어딘가(main 또는 sub 링크)에 있다」를 본다. 그 앞 공지는 /tools · /matchstick/solve 같은
// 하위 쪽 공지가 섞여 있어 기준일(12/09)부터만 센다.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { NOTICES } from './notices';

const SINCE = '2026-12-09';
// 카드가 필요 없는 공지(기능 변경 안내 등) — 이유와 함께 적는다
const NO_CARD = new Set<string>([]);

const src = readFileSync(new URL('./components/GameCards.svelte', import.meta.url), 'utf8');
const cardHrefs = new Set([...src.matchAll(/href: '([^'#?]+)/g)].map((m) => m[1]));
const path = (h: string) => h.split(/[?#]/)[0];

describe('새 놀이 입구', () => {
	it('GameCards의 href를 읽는다', () => {
		expect(cardHrefs.size).toBeGreaterThanOrEqual(10);
	});
	it('기준일 뒤 공지의 놀이는 카드에도 있다', () => {
		const missing = NOTICES.filter((n) => n.date >= SINCE && !NO_CARD.has(n.id))
			.map((n) => path(n.href))
			.filter((p) => p !== '/' && p !== '/games' && !cardHrefs.has(p));
		expect(missing).toEqual([]);
	});
});
