/**
 * 초성 퀴즈 — 초성 뽑기·채점.
 *
 * 2026-09-29 자동완성 실측으로 만들었다. 「초성 퀴즈 사이트」「초성 퀴즈 게임」이
 * 네이버·구글 양쪽에 뜨고(바로 풀 곳을 찾는 수요), 구글 트렌드 한국 12개월 평균이
 * 「상식 퀴즈」의 1.8배였다. 네이버 절대 검색량은 재지 못했다 — 효과는 노출로 판정한다.
 */
import { CHOSUNG_CATEGORIES, type ChosungEntry } from './data/chosung';
import { CHOSUNG_ALSO } from './data/chosungAlso';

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
	토이스토리: '토이 스토리',
	// 12/16 속담 — 초성도 띄어 보인다(shownCho)
	누워서떡먹기: '누워서 떡 먹기',
	식은죽먹기: '식은 죽 먹기',
	그림의떡: '그림의 떡',
	꿩먹고알먹고: '꿩 먹고 알 먹고',
	누워서침뱉기: '누워서 침 뱉기',
	우물안개구리: '우물 안 개구리',
	하늘의별따기: '하늘의 별 따기',
	발없는말이천리간다: '발 없는 말이 천 리 간다',
	소잃고외양간고친다: '소 잃고 외양간 고친다',
	티끌모아태산: '티끌 모아 태산',
	가는날이장날: '가는 날이 장날',
	공든탑이무너지랴: '공든 탑이 무너지랴',
	도토리키재기: '도토리 키 재기',
	등잔밑이어둡다: '등잔 밑이 어둡다',
	바늘도둑이소도둑된다: '바늘 도둑이 소도둑 된다',
	빈수레가요란하다: '빈 수레가 요란하다',
	세살버릇여든까지간다: '세 살 버릇 여든까지 간다',
	시작이반이다: '시작이 반이다',
	쇠귀에경읽기: '쇠귀에 경 읽기',
	엎질러진물: '엎질러진 물',
	웃는얼굴에침못뱉는다: '웃는 얼굴에 침 못 뱉는다',
	호랑이도제말하면온다: '호랑이도 제 말 하면 온다',
	백지장도맞들면낫다: '백지장도 맞들면 낫다',
	금강산도식후경: '금강산도 식후경',
	낫놓고기역자도모른다: '낫 놓고 기역 자도 모른다',
	믿는도끼에발등찍힌다: '믿는 도끼에 발등 찍힌다',
	아니땐굴뚝에연기날까: '아니 땐 굴뚝에 연기 날까',
	가재는게편: '가재는 게 편',
	개밥에도토리: '개밥에 도토리',
	수박겉핥기: '수박 겉 핥기',
	달면삼키고쓰면뱉는다: '달면 삼키고 쓰면 뱉는다',
	미운놈떡하나더준다: '미운 놈 떡 하나 더 준다',
	병주고약준다: '병 주고 약 준다',
	비온뒤에땅이굳어진다: '비 온 뒤에 땅이 굳어진다',
	산넘어산: '산 넘어 산',
	제눈에안경: '제 눈에 안경',
	남의떡이더커보인다: '남의 떡이 더 커 보인다',
	빛좋은개살구: '빛 좋은 개살구',
	울며겨자먹기: '울며 겨자 먹기',
	꼬리가길면밟힌다: '꼬리가 길면 밟힌다',
	갈수록태산: '갈수록 태산',
	고생끝에낙이온다: '고생 끝에 낙이 온다',
	말이씨가된다: '말이 씨가 된다',
	혹떼러갔다혹붙여온다: '혹 떼러 갔다 혹 붙여 온다',
	짚신도제짝이있다: '짚신도 제짝이 있다',
	바람앞의등불: '바람 앞의 등불',
	새발의피: '새 발의 피',
	김칫국부터마신다: '김칫국부터 마신다',
	칼로물베기: '칼로 물 베기',
	천리길도한걸음부터: '천 리 길도 한 걸음부터',
	아는길도물어가라: '아는 길도 물어 가라',
	// 12/19 드라마 — 답을 보일 때만 띄운다(초성은 붙인 그대로)
	태양의후예: '태양의 후예',
	오징어게임: '오징어 게임',
	사랑의불시착: '사랑의 불시착',
	더글로리: '더 글로리',
	이상한변호사우영우: '이상한 변호사 우영우',
	눈물의여왕: '눈물의 여왕',
	선재업고튀어: '선재 업고 튀어',
	동백꽃필무렵: '동백꽃 필 무렵',
	호텔델루나: '호텔 델루나',
	별에서온그대: '별에서 온 그대',
	꽃보다남자: '꽃보다 남자',
	해를품은달: '해를 품은 달',
	나의아저씨: '나의 아저씨',
	슬기로운의사생활: '슬기로운 의사생활',
	이태원클라쓰: '이태원 클라쓰',
	재벌집막내아들: '재벌집 막내아들',
	시크릿가든: '시크릿 가든',
	미스터션샤인: '미스터 션샤인',
	파리의연인: '파리의 연인',
	폭싹속았수다: '폭싹 속았수다',
	지금우리학교는: '지금 우리 학교는',
	나의해방일지: '나의 해방일지',
	우리들의블루스: '우리들의 블루스',
	그해우리는: '그 해 우리는',
	스물다섯스물하나: '스물다섯 스물하나',
	갯마을차차차: '갯마을 차차차',
	김비서가왜그럴까: '김비서가 왜 그럴까',
	또오해영: '또 오해영',
	쌈마이웨이: '쌈, 마이웨이',
	하얀거탑: '하얀 거탑',
	천국의계단: '천국의 계단',
	신사의품격: '신사의 품격',
	구르미그린달빛: '구르미 그린 달빛',
	육룡이나르샤: '육룡이 나르샤',
	경이로운소문: '경이로운 소문',
	낭만닥터김사부: '낭만닥터 김사부',
	아내의유혹: '아내의 유혹',
	비밀의숲: '비밀의 숲'
};
export const shownWord = (word: string) => SPACED[word] ?? word;

/**
 * 화면에 보일 초성 — 속담만 띄어 보인다(12/16). 영화 등은 띄어 보이는 낱말이어도 초성은 붙여 둔다.
 * 분야로 가른다: SPACED로 가르면 「서울의봄」 초성까지 띄어진다. 오답 비교 · 채점은 chosungOf 그대로.
 */
const SPACED_CHO = new Set(CHOSUNG_CATEGORIES.find((c) => c.slug === 'proverb')?.words.map((w) => w[0]));
export const shownCho = (word: string) => (SPACED_CHO.has(word) ? chosungOf(shownWord(word)) : chosungOf(word));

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
	{ fromDay: 20788, counts: { animal: 103, food: 99, 'fruit-vegetable': 83, country: 68, idiom: 79, snack: 71, movie: 85 } },
	// 12/16 묶음 — 속담 분야 새로 (51)
	{ fromDay: 20804, counts: { animal: 103, food: 99, 'fruit-vegetable': 83, country: 68, idiom: 79, snack: 71, movie: 85, proverb: 51 } },
	// 12/19 묶음 — 드라마 분야 새로 (60)
	{ fromDay: 20806, counts: { animal: 103, food: 99, 'fruit-vegetable': 83, country: 68, idiom: 79, snack: 71, movie: 85, proverb: 51, drama: 60 } },
	// 12/24 묶음 — 곤충 분야 새로 (52, 앞의 열은 동물 분야에도 있다)
	{ fromDay: 20811, counts: { animal: 103, food: 99, 'fruit-vegetable': 83, country: 68, idiom: 79, snack: 71, movie: 85, proverb: 51, drama: 60, insect: 52 } },
	// 12/29 묶음 — 꽃 분야 새로 (60, 새싹 11 — 12/26 초성 단계 끝을 깬 사람이 있어 새싹 채우기를 겸한다)
	{ fromDay: 20816, counts: { animal: 103, food: 99, 'fruit-vegetable': 83, country: 68, idiom: 79, snack: 71, movie: 85, proverb: 51, drama: 60, insect: 52, flower: 60 } }
];

const toWord = (slug: string) => ([word, hint, alts]: ChosungEntry) => ({ word, hint, alts: alts ?? [], category: slug });

export const CHOSUNG_WORDS: ChosungWord[] = CHOSUNG_BATCHES.flatMap((b, bi) =>
	CHOSUNG_CATEGORIES.flatMap((c) =>
		c.words.slice(bi ? CHOSUNG_BATCHES[bi - 1].counts[c.slug] ?? 0 : 0, b.counts[c.slug] ?? 0).map(toWord(c.slug))
	)
);

/**
 * 앞 분야에 이미 나온 낱말인가 — 곤충 분야의 나비 · 매미 등 열 개는 동물 분야에도 있다(12/23).
 * 분야를 고르면 그대로 나오고, 전체에서 섞어 뽑는 곳과 단계 판에서는 한 번만 나오게 뺀다.
 */
const FIRST = new Map<string, ChosungWord>();
for (const w of CHOSUNG_WORDS) if (!FIRST.has(w.word)) FIRST.set(w.word, w);
export const isRepeat = (w: ChosungWord) => FIRST.get(w.word) !== w;
/** 겹치는 낱말을 한 번만 센 수 — 화면에 적는 총수는 이것을 쓴다 */
export const CHOSUNG_TOTAL = FIRST.size;

export function categoryBySlug(slug: string) {
	return CHOSUNG_CATEGORIES.find((c) => c.slug === slug);
}

const norm = (s: string) => s.replace(/\s+/g, '').trim();

/**
 * 채점. 정답 낱말·다른 표기에 더해, **같은 분야에서 초성이 같은 낱말**도 받는다
 * (ㄱㄹ에 고래를 냈는데 기린을 쳐도 맞다). 규칙에 맞는 낱말을 찾는 놀이이지
 * 출제자의 머릿속을 맞히는 놀이가 아니다. 은행에 없는 흔한 말은 chosungAlso.ts에 적어 두고 함께 받는다(12/30).
 */
export function isCorrect(target: ChosungWord, answer: string): boolean {
	const a = norm(answer);
	if (!a) return false;
	if (a === target.word || target.alts.includes(a)) return true;
	const cho = chosungOf(target.word);
	if (chosungOf(a) === cho && CHOSUNG_ALSO[target.category]?.includes(a)) return true;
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
