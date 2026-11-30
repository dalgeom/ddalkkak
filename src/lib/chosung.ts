/**
 * 초성 퀴즈 — 초성 뽑기·채점.
 *
 * 2026-09-29 자동완성 실측으로 만들었다. 「초성 퀴즈 사이트」「초성 퀴즈 게임」이
 * 네이버·구글 양쪽에 뜨고(바로 풀 곳을 찾는 수요), 구글 트렌드 한국 12개월 평균이
 * 「상식 퀴즈」의 1.8배였다. 네이버 절대 검색량은 재지 못했다 — 효과는 노출로 판정한다.
 */
import { CHOSUNG_CATEGORIES, type ChosungEntry } from './data/chosung';

const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';

/** 한글 음절은 초성으로, 그 밖의 글자는 그대로 둔다 */
export function chosungOf(word: string): string {
	return [...word]
		.map((ch) => {
			const c = ch.charCodeAt(0) - 0xac00;
			return c >= 0 && c < 11172 ? CHO[Math.floor(c / 588)] : ch;
		})
		.join('');
}

/**
 * 화면에 보일 때만 띄어 쓰는 낱말(11/12 점검 — 「헤어질결심」처럼 영화 제목이 붙어 보였다).
 * 채점 · 초성 · 기록 키는 붙인 낱말 그대로 쓴다. 띄어 쓴 글자를 빼면 원래 낱말과 같아야 한다(chosung.test.ts).
 */
export const SPACED: Record<string, string> = {
	태극기휘날리며: '태극기 휘날리며',
	왕의남자: '왕의 남자',
	서울의봄: '서울의 봄',
	광해왕이된남자: '광해, 왕이 된 남자',
	살인의추억: '살인의 추억',
	헤어질결심: '헤어질 결심',
	엽기적인그녀: '엽기적인 그녀',
	수상한그녀: '수상한 그녀',
	인사이드아웃: '인사이드 아웃',
	쥬라기공원: '쥬라기 공원',
	쥐라기공원: '쥐라기 공원',
	보헤미안랩소디: '보헤미안 랩소디',
	나홀로집에: '나 홀로 집에',
	이웃집토토로: '이웃집 토토로',
	반지의제왕: '반지의 제왕',
	미녀와야수: '미녀와 야수',
	토이스토리: '토이 스토리'
};
export const shownWord = (word: string) => SPACED[word] ?? word;

export type ChosungWord = { word: string; hint: string; alts: string[]; category: string };

/**
 * 낱말을 늘린 이력. 분야마다 새 낱말은 words 끝에 붙이고, 전체 목록(CHOSUNG_WORDS)은 묶음 순서로 쌓는다.
 * 그래야 앞 묶음 낱말의 번호가 그대로라 지난 날의 오늘의 초성과 기기에 남은 기록이 안 바뀐다.
 * 마지막 묶음의 수는 words 길이와 같아야 한다(chosung.test.ts).
 */
export const CHOSUNG_BATCHES: { fromDay: number; counts: Record<string, number> }[] = [
	{ fromDay: 0, counts: { animal: 52, food: 48, 'fruit-vegetable': 42, country: 42, idiom: 40 } },
	// 10/15 배포, 10/16(20742)부터 오늘의 초성이 324개 순서로 돈다
	{ fromDay: 20742, counts: { animal: 72, food: 68, 'fruit-vegetable': 62, country: 62, idiom: 60 } },
	// 10/21 배포(새싹 5낱말: 병아리 · 송아지 · 주먹밥 · 호빵 · 한국), 10/22(20748)부터 오늘의 초성이 329개 순서로 돈다
	{ fromDay: 20748, counts: { animal: 74, food: 70, 'fruit-vegetable': 62, country: 63, idiom: 60 } },
	// 10/22 배포(새싹 5낱말: 올빼미 · 솜사탕 · 팝콘 · 컵라면 · 군고구마), 10/23(20749)부터 오늘의 초성이 334개 순서로 돈다
	{ fromDay: 20749, counts: { animal: 75, food: 74, 'fruit-vegetable': 62, country: 63, idiom: 60 } },
	// 10/23 배포(새싹 5낱말: 금붕어 · 바나나우유 · 감귤 · 방울토마토 · 단호박), 10/24(20750)부터 오늘의 초성이 339개 순서로 돈다
	{ fromDay: 20750, counts: { animal: 76, food: 75, 'fruit-vegetable': 65, country: 63, idiom: 60 } },
	// 10/26 배포(새싹 5낱말: 젖소 · 떡꼬치 · 김말이 · 청포도 · 일편단심), 10/27(20753)부터 오늘의 초성이 344개 순서로 돈다
	{ fromDay: 20753, counts: { animal: 77, food: 77, 'fruit-vegetable': 66, country: 63, idiom: 61 } },
	// 10/27 배포(새싹 5낱말: 황소 · 호두과자 · 소시지 · 완두콩 · 무용지물), 10/28(20754)부터 오늘의 초성이 349개 순서로 돈다
	{ fromDay: 20754, counts: { animal: 78, food: 79, 'fruit-vegetable': 67, country: 63, idiom: 62 } },
	// 10/28 배포(새싹 5낱말: 기러기 · 달고나 · 탕후루 · 샤인머스캣 · 구사일생), 10/29(20755)부터 오늘의 초성이 354개 순서로 돈다
	{ fromDay: 20755, counts: { animal: 79, food: 81, 'fruit-vegetable': 68, country: 63, idiom: 63 } },
	// 10/29 배포(새싹 5낱말: 까마귀 · 매미 · 닭강정 · 자몽 · 백전백승), 10/30(20756)부터 오늘의 초성이 359개 순서로 돈다
	{ fromDay: 20756, counts: { animal: 81, food: 82, 'fruit-vegetable': 69, country: 63, idiom: 64 } },
	// 10/30 배포(새싹 5낱말: 거위 · 고등어 · 계란찜 · 땅콩 · 이열치열), 10/31(20757)부터 오늘의 초성이 364개 순서로 돈다
	{ fromDay: 20757, counts: { animal: 83, food: 83, 'fruit-vegetable': 70, country: 63, idiom: 65 } },
	// 11/2 묶음 — 노루 · 붕어 · 참치 · 곶감 · 쑥갓 (새싹 채우기)
	{ fromDay: 20760, counts: { animal: 85, food: 85, 'fruit-vegetable': 71, country: 63, idiom: 65 } },
	// 11/3 묶음 — 지렁이 · 무당벌레 · 깍두기 · 수정과 · 토란 (새싹 채우기)
	{ fromDay: 20761, counts: { animal: 87, food: 87, 'fruit-vegetable': 72, country: 63, idiom: 65 } },
	// 11/4 묶음 — 올챙이 · 조개 · 김치전 · 냉이 · 쪽파 (새싹 채우기)
	{ fromDay: 20762, counts: { animal: 89, food: 88, 'fruit-vegetable': 74, country: 63, idiom: 65 } },
	// 11/5 묶음 — 멸치 · 미꾸라지 · 꽈배기 · 부침개 · 열무 (새싹 채우기)
	{ fromDay: 20763, counts: { animal: 91, food: 90, 'fruit-vegetable': 75, country: 63, idiom: 65 } },
	// 11/6 묶음 — 과자 · 영화 분야 새로 (과자 61 · 영화 68)
	{ fromDay: 20764, counts: { animal: 91, food: 90, 'fruit-vegetable': 75, country: 63, idiom: 65, snack: 61, movie: 68 } },
	// 11/10 묶음 — 청설모 · 사슴벌레 · 잔치국수 · 삼각김밥 · 애호박 (새싹 채우기)
	{ fromDay: 20767, counts: { animal: 93, food: 92, 'fruit-vegetable': 76, country: 63, idiom: 65, snack: 61, movie: 68 } },
	// 11/11 묶음 — 십시일반 · 팔방미인 · 신데렐라 · 인어공주 · 백설공주 (새싹 채우기 — 사자성어 · 영화가 얇다)
	{ fromDay: 20768, counts: { animal: 93, food: 92, 'fruit-vegetable': 76, country: 63, idiom: 67, snack: 61, movie: 71 } },
	// 11/12 묶음 — 천차만별 · 마들렌 · 츄러스 · 피노키오 · 라푼젤 (새싹 채우기 — 사자성어 · 과자 · 영화가 얇다)
	{ fromDay: 20769, counts: { animal: 93, food: 92, 'fruit-vegetable': 76, country: 63, idiom: 68, snack: 63, movie: 73 } },
	// 11/13 묶음 — 동상이몽 · 소탐대실 · 박장대소 · 모아나 · 쿵푸팬더 (새싹 채우기)
	{ fromDay: 20770, counts: { animal: 93, food: 92, 'fruit-vegetable': 76, country: 63, idiom: 71, snack: 63, movie: 75 } },
	// 11/14 묶음 — 자포자기 · 나무늘보 · 엄마손파이 · 미니언즈 · 라따뚜이 (새싹 채우기)
	{ fromDay: 20771, counts: { animal: 94, food: 92, 'fruit-vegetable': 76, country: 63, idiom: 72, snack: 64, movie: 77 } },
	// 11/16 묶음 — 족제비 · 권선징악 · 진퇴양난 · 쌀로별 · 엘리멘탈 (새싹 채우기)
	{ fromDay: 20774, counts: { animal: 95, food: 92, 'fruit-vegetable': 76, country: 63, idiom: 74, snack: 65, movie: 78 } },
	// 11/17 묶음 — 고라니 · 오소리 · 산딸기 · 오징어땅콩 · 트랜스포머 (새싹 채우기)
	{ fromDay: 20775, counts: { animal: 97, food: 92, 'fruit-vegetable': 77, country: 63, idiom: 74, snack: 66, movie: 79 } },
	// 11/18 묶음 — 바다표범 · 호박죽 · 간장게장 · 셀러리 · 과속스캔들 (새싹 채우기)
	{ fromDay: 20776, counts: { animal: 98, food: 94, 'fruit-vegetable': 78, country: 63, idiom: 74, snack: 66, movie: 80 } },
	// 11/19 묶음 — 바티칸 · 스리랑카 · 모나코 · 몰디브 · 쿠웨이트 (새싹 채우기)
	{ fromDay: 20777, counts: { animal: 98, food: 94, 'fruit-vegetable': 78, country: 68, idiom: 74, snack: 66, movie: 80 } },
	// 11/23 묶음 — 양념치킨 · 돼지갈비 · 동그랑땡 · 멸치볶음 · 감자조림 (새싹 채우기)
	{ fromDay: 20781, counts: { animal: 98, food: 99, 'fruit-vegetable': 78, country: 68, idiom: 74, snack: 66, movie: 80 } },
	// 11/24 묶음 — 웨하스 · 오징어집 · 포테토칩 · 인디언밥 · 쌀과자 (새싹 채우기)
	{ fromDay: 20782, counts: { animal: 98, food: 99, 'fruit-vegetable': 78, country: 68, idiom: 74, snack: 71, movie: 80 } },
	// 11/26 묶음 — 거봉 · 천혜향 · 양송이 · 강낭콩 · 청양고추 (새싹 채우기)
	{ fromDay: 20783, counts: { animal: 98, food: 99, 'fruit-vegetable': 83, country: 68, idiom: 74, snack: 71, movie: 80 } },
	// 11/27 묶음 — 알파카 · 비버 · 물소 · 갈치 · 스컹크 (새싹 채우기)
	{ fromDay: 20784, counts: { animal: 103, food: 99, 'fruit-vegetable': 83, country: 68, idiom: 74, snack: 71, movie: 80 } },
	// 11/28 묶음 — 횡설수설 · 비몽사몽 · 일사천리 · 자급자족 · 이실직고 (새싹 채우기)
	{ fromDay: 20785, counts: { animal: 103, food: 99, 'fruit-vegetable': 83, country: 68, idiom: 79, snack: 71, movie: 80 } },
	// 12/1 묶음 — 스타워즈 · 늑대소년 · 코코 · 집으로 · 쥬만지 (영화 새싹 채우기)
	{ fromDay: 20788, counts: { animal: 103, food: 99, 'fruit-vegetable': 83, country: 68, idiom: 79, snack: 71, movie: 85 } }
];

const toWord = (slug: string) => ([word, hint, alts]: ChosungEntry) => ({ word, hint, alts: alts ?? [], category: slug });

export const CHOSUNG_WORDS: ChosungWord[] = CHOSUNG_BATCHES.flatMap((b, bi) =>
	CHOSUNG_CATEGORIES.flatMap((c) =>
		c.words.slice(bi ? CHOSUNG_BATCHES[bi - 1].counts[c.slug] ?? 0 : 0, b.counts[c.slug] ?? 0).map(toWord(c.slug))
	)
);

export function categoryBySlug(slug: string) {
	return CHOSUNG_CATEGORIES.find((c) => c.slug === slug);
}

const norm = (s: string) => s.replace(/\s+/g, '').trim();

/**
 * 채점. 정답 낱말·다른 표기에 더해, **같은 분야에서 초성이 같은 낱말**도 받는다
 * (ㄱㄹ에 고래를 냈는데 기린을 쳐도 맞다). 규칙에 맞는 낱말을 찾는 놀이이지
 * 출제자의 머릿속을 맞히는 놀이가 아니다.
 */
export function isCorrect(target: ChosungWord, answer: string): boolean {
	const a = norm(answer);
	if (!a) return false;
	if (a === target.word || target.alts.includes(a)) return true;
	const cho = chosungOf(target.word);
	return CHOSUNG_WORDS.some(
		(w) => w.category === target.category && w.word === a && chosungOf(w.word) === cho
	);
}

/** 한 분야 안에서 초성이 겹치는 낱말 묶음 — 분야 페이지에 싣고, 테스트가 채점과 맞춰 본다 */
export function collisionsOf(slug: string): { cho: string; words: string[] }[] {
	const by = new Map<string, string[]>();
	for (const w of CHOSUNG_WORDS.filter((x) => x.category === slug)) {
		const k = chosungOf(w.word);
		by.set(k, [...(by.get(k) ?? []), w.word]);
	}
	return [...by].filter(([, ws]) => ws.length > 1).map(([cho, words]) => ({ cho, words }));
}
