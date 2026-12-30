import { AVOID_WORDS } from '$lib/avoidWords';
import { CHOSUNG_WORDS, chosungOf } from '$lib/chosung';
import { CHOSUNG_CATEGORIES } from '$lib/data/chosung';
import { FIELDS, fieldOf } from '$lib/chosungFind';

// 초성으로 단어 찾기(2026-11-05) — 검색은 브라우저에서 한다. 「자주 쓰는 초성」 표는 빌드에 구워 HTML에 남긴다.
export const prerender = true;

export async function load({ fetch }) {
	const r = await fetch('/kkeut/words.json');
	if (!r.ok) throw new Error('words.json 없음');
	const j: { words: string[]; easy: string[] } = await r.json();
	// 초성 퀴즈 정답 낱말은 뺀다 — 도구가 정답을 풀어 주면 퀴즈가 무너진다. 대신 화면에서 힌트부터 보여 준다(12/30)
	const quiz = new Set(CHOSUNG_WORDS.map((w) => w.word));
	// 아이 · 수업에서도 쓰는 쪽이라 함께 보기 어려운 말도 뺀다(12/30 — ㅈㅅ 예시 첫 낱말이 그랬다)
	const hide = [...new Set([...quiz, ...AVOID_WORDS])];
	const hidden = new Set(hide);
	const easy = new Set(j.easy);
	// 쉬운 두 글자 말이 많은 초성부터 — 처음 온 사람이 눌러 볼 예시
	const by = new Map<string, string[]>();
	for (const w of j.words) {
		if (w.length !== 2 || !easy.has(w) || hidden.has(w)) continue;
		const k = chosungOf(w);
		const a = by.get(k);
		if (a) a.push(w);
		else by.set(k, [w]);
	}
	const common = [...by]
		.sort((a, b) => b[1].length - a[1].length)
		.slice(0, 24)
		.map(([cho, ws]) => ({ cho, n: ws.length, ex: ws.slice(0, 3) }));
	// 분야 거르기(11/5) — 뜻풀이 조각 19개를 읽어 분야마다 낱말을 모은다
	const defs: Record<string, string> = {};
	for (let n = 0; n < 19; n++) {
		const d = await fetch(`/kkeut/defs/${n}.json`);
		if (d.ok) Object.assign(defs, await d.json());
	}
	const fields: Record<string, string[]> = Object.fromEntries(FIELDS.map((f) => [f.slug, []]));
	for (const w of j.words) {
		if (hidden.has(w)) continue;
		const f = fieldOf(w, defs[w]);
		if (f) fields[f].push(w);
	}
	if (fields.animal.length < 100) throw new Error('분야 낱말이 너무 적음 — 뜻풀이 조각을 못 읽었나');
	return { fields, names: Object.fromEntries(CHOSUNG_CATEGORIES.map((c) => [c.slug, c.name])), dict: j.words.length, total: j.words.length - j.words.filter((w) => hidden.has(w)).length, quiz: j.words.filter((w) => quiz.has(w)).length, topics: CHOSUNG_CATEGORIES.length, hide, common };
}
