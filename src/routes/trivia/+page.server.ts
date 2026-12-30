import { TRIVIA } from '$lib/trivia';
import { displayChoices, kstDayNumber } from '$lib/game';
import { categoryByName } from '$lib/triviaCategories';
import { triviaToday } from '$lib/triviaToday';

// 상식 퀴즈 소개 랜딩 — 분야·난이도 집계와 맛보기 문제를 SSR로 내린다.
export const prerender = false;

const GRADE_ORDER = ['초등', '중등', '고등', '어른'] as const;

export function load() {
	const byCategory: Record<string, number> = {};
	const byGrade: Record<string, number> = {};
	for (const t of TRIVIA) {
		byCategory[t.category ?? '기타'] = (byCategory[t.category ?? '기타'] ?? 0) + 1;
		byGrade[t.grade ?? '기타'] = (byGrade[t.grade ?? '기타'] ?? 0) + 1;
	}
	const categories = Object.entries(byCategory)
		.sort((a, b) => b[1] - a[1])
		.map(([name, count]) => ({ name, count, slug: categoryByName(name)?.slug ?? '' }));
	const grades = GRADE_ORDER.map((g) => ({ name: g, count: byGrade[g] ?? 0 }));

	// 날짜로 바뀌는 20문제(12/30) — 난이도마다 분야가 겹치지 않게 다섯씩. 고르는 규칙과 되돌리는 스위치는 triviaToday.ts.
	// 10/07에 넷 → 20으로 늘렸다. 네이버 「상식퀴즈」 월 20,940인데 모바일 1쪽은 전부 문제를 줄줄이
	// 푸는 쪽이었고, 이 쪽은 제목에 「상식 퀴즈 471문제」라 써 놓고 문제를 넷만 보여 줬다.
	const day = kstDayNumber(Date.now());
	const picked = triviaToday(day);
	const samples = picked
		.map((raw) => {
			const t = displayChoices(raw); // 게임 화면과 같은 시드 셔플 — 정답이 첫 보기에 몰려 보이지 않게
			return {
				id: t.id,
				category: t.category ?? '',
				grade: t.grade ?? '',
				question: t.blocks[0]?.kind === 'text' ? t.blocks[0].html : '',
				choices: t.choices ?? [],
				answer: t.choices?.[t.answerIndex ?? 0] ?? '',
				explain: t.explain
			};
		});

	const date = new Date(day * 86400000);
	return { total: TRIVIA.length, categories, grades, samples, day, dateLabel: `${date.getUTCMonth() + 1}월 ${date.getUTCDate()}일` };
}
