/**
 * /chosung 첫 쪽 「같은 초성, 다른 분야」 문제 모음 — 초성은 같은데 분야를 바꾸면 답이 달라지는 낱말 묶음.
 * 네이버에서 「ㅅㄹ 초성 과일」 「초성 ㄷㅈ 동물」처럼 초성과 분야를 붙여 찾는다(12/30 검색어 원본).
 * 힌트는 은행(data/chosung.ts) 것을 그대로 쓴다 — 여기에는 낱말만 적는다.
 */
import { CHOSUNG_CATEGORIES } from './data/chosung';
import { CHOSUNG_WORDS, chosungOf, isRepeat } from './chosung';

const PAIRS: string[][] = [
	['석류', '슈렉', '수련'],
	['망고', '물개', '몽골', '모기'],
	['김치', '고추', '갈치'],
	['우동', '인도', '앵두'],
	['멜론', '명량', '목련'],
	['홍시', '황소', '한산'],
	['자몽', '주몽', '장미'],
	['다람쥐', '도라지'],
	['불고기', '북극곰'],
	['한라봉', '홈런볼']
];

export const CHOSUNG_PAIRS = PAIRS.map((words) => ({
	cho: chosungOf(words[0]),
	words: words.map((word) => {
		const w = CHOSUNG_WORDS.find((x) => x.word === word && !isRepeat(x))!;
		return { word, hint: w.hint, field: CHOSUNG_CATEGORIES.find((c) => c.slug === w.category)!.name };
	})
}));

/** 초성이 몇 가지이고, 그중 분야가 둘 이상 겹치는 것 · 겹치는 것 중 두 글자가 몇 가지인가 */
export const CHO_COUNT = (() => {
	const m = new Map<string, Set<string>>();
	for (const w of CHOSUNG_WORDS) {
		if (isRepeat(w)) continue;
		const k = chosungOf(w.word);
		m.set(k, (m.get(k) ?? new Set()).add(w.category));
	}
	const shared = [...m].filter(([, c]) => c.size >= 2);
	return { all: m.size, shared: shared.length, two: shared.filter(([k]) => k.length === 2).length };
})();
