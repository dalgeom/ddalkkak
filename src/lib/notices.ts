/**
 * 새 소식(v2, 2026-10-14). 새 놀이·큰 변경을 사이트 안에서 알린다.
 *
 * 10/14 점검: 성냥개비 단계 도전·그림 퍼즐을 만들고도 알릴 길이 없어 메인 푸터에만 걸려 있었다.
 * 새 소식은 이 배열 하나로 관리한다 — 맨 앞이 가장 최근. 화면은 세 군데에서 읽는다.
 *   NewsBar   메인·놀이 맨 위 한 줄(아직 안 본 최근 소식 하나, ✕로 닫기)
 *   NewsSheet 다시 온 사람에게만, 안 본 소식이 있으면 메인에서 한 번 올라오는 시트
 *   /news     전체 목록
 * 공지는 신규 기능만 싣는다(오류 수정·내부 정리는 싣지 않는다).
 */
import { writable } from 'svelte/store';

export interface Notice {
	id: string;
	/** YYYY-MM-DD (KST) */
	date: string;
	title: string;
	body: string;
	href: string;
	cta: string;
}

export const NOTICES: Notice[] = [
	{
		id: '2026-12-31-timeline',
		date: '2026-12-31',
		title: '연표 퀴즈가 생겼어요',
		body: '조선 건국과 콜럼버스, 무엇이 먼저일까요? 사건 카드를 연표의 알맞은 자리에 끼우는 놀이예요. 한국사 · 세계사 · 발명과 생활 가운데 고를 수 있고, 한국과 세계를 나란히 놓은 연표도 있어요.',
		href: '/timeline',
		cta: '연표 퀴즈 하기'
	},
	{
		id: '2026-12-30-four',
		date: '2026-12-30',
		title: '네 글자 이어 말하기가 생겼어요',
		body: '「고속」이 나오면 3초 안에 「버스」를 외치는 놀이예요. 휴대폰이나 TV에 크게 띄우면 여럿이 바로 할 수 있어요. 속담 이어 말하기도 있고, 문제지는 A4로 인쇄돼요.',
		href: '/four-letters',
		cta: '이어 말하기 하기'
	},
	{
		id: '2026-12-30-gugudan',
		date: '2026-12-30',
		title: '구구단 게임과 구구단표가 생겼어요',
		body: '2단부터 9단까지 골라 10문제를 풀어요. 틀린 칸은 끝에 한 번 더 나와요. 구구단표는 A4 한 장으로 인쇄돼요. 3단과 7단이 같은 별을 그린다는 것도 확인해 보세요.',
		href: '/gugudan',
		cta: '구구단 풀기'
	},
	{
		id: '2026-12-29-zodiac',
		date: '2026-12-29',
		title: '내 띠를 바로 알려 주는 계산기가 생겼어요',
		body: '2월에 태어났다면 진짜 띠는 앞 해의 띠일 수도 있어요. 태어난 해를 넣으면 그해 설날이 며칠이었는지, 무슨 띠인지, 육십갑자로 무슨 해인지 보여 드려요. 2027년은 정미년 양띠예요.',
		href: '/read/zodiac-year',
		cta: '내 띠 찾아보기'
	},
	{
		id: '2026-12-28-chosung-flower',
		date: '2026-12-28',
		title: '초성 퀴즈에 꽃 이름 60개가 생겼어요',
		body: 'ㅂㄲ은 벚꽃일까요, 붓꽃일까요? 장미 · 해바라기부터 능소화 · 쑥부쟁이까지, 피는 철과 생김새 힌트를 보며 초성으로 꽃 이름을 맞혀 보세요.',
		href: '/chosung?c=flower',
		cta: '꽃 초성 풀기'
	},
	{
		id: '2026-12-24-new-year',
		date: '2026-12-24',
		title: '설날 · 새해 퀴즈 20문제가 생겼어요',
		body: '제야의 종은 몇 번 칠까요? 새해 첫 해는 어디서 가장 먼저 뜰까요? 초등부터 어른까지, 식구끼리 번갈아 내기 좋은 문제를 모았어요.',
		href: '/play?filter=trivia&field=new-year',
		cta: '설날 · 새해 퀴즈 풀기'
	},
	{
		id: '2026-12-23-chosung-insect',
		date: '2026-12-23',
		title: '초성 퀴즈에 곤충 52개가 생겼어요',
		body: 'ㅈㅅㅍㄷㅇ는 무슨 곤충일까요? 나비 · 매미부터 소금쟁이 · 길앞잡이까지, 생김새와 버릇 힌트를 보며 초성으로 이름을 맞혀 보세요.',
		href: '/chosung#fields',
		cta: '초성 퀴즈에서 곤충 고르기'
	},
	{
		id: '2026-12-22-trivia-christmas',
		date: '2026-12-22',
		title: '상식 퀴즈에 크리스마스 분야가 생겼어요',
		body: '순록은 누가 뿔이 날까요? X-mas의 X는 어디서 왔을까요? 초등부터 어른까지 학년별 크리스마스 상식 20문제를 해설과 함께 풀어 보세요.',
		href: '/play?filter=trivia&field=christmas',
		cta: '크리스마스 퀴즈 풀러 가기'
	},
	{
		id: '2026-12-17-spot-difference',
		date: '2026-12-17',
		title: '새 놀이 — 틀린그림찾기',
		body: '위아래 두 그림에서 다른 곳을 찾아 눌러요. 판마다 새 그림이 만들어지고, 쉬움 3곳 · 보통 5곳 · 어려움 7곳 세 단계예요.',
		href: '/spot-difference',
		cta: '틀린그림찾기 하러 가기'
	},
	{
		id: '2026-12-16-maze',
		date: '2026-12-16',
		title: '새 놀이 — 미로찾기',
		body: '판마다 새로 만들어지는 미로예요. 7×7부터 15×15까지 다섯 단계, 방향 버튼이나 손가락으로 길을 따라 깃발까지 가 보세요.',
		href: '/maze',
		cta: '미로찾기 하러 가기'
	},
	{
		id: '2026-12-19-chosung-drama',
		date: '2026-12-19',
		title: '초성 퀴즈에 드라마 60개가 생겼어요',
		body: 'ㄷㄲㅂ는 무슨 드라마일까요? 대장금 · 겨울연가부터 눈물의 여왕 · 폭싹 속았수다까지, 줄거리 힌트를 보며 초성으로 제목을 맞혀 보세요.',
		href: '/chosung?c=drama',
		cta: '드라마 초성 퀴즈 풀러 가기'
	},
	{
		id: '2026-12-17-chosung-proverb',
		date: '2026-12-17',
		title: '초성 퀴즈에 속담 51개가 생겼어요',
		body: 'ㄴㅇㅅ ㄸ ㅁㄱ는 무슨 속담일까요? 누워서 떡 먹기부터 열 글자짜리 긴 속담까지, 띄어 쓴 초성을 보고 맞혀 보세요.',
		href: '/chosung?c=proverb',
		cta: '속담 초성 퀴즈 풀러 가기'
	},
	{
		id: '2026-12-15-trivia-neologism',
		date: '2026-12-15',
		title: '상식 퀴즈에 신조어 분야가 생겼어요',
		body: '오운완 · 점메추 · 킹받다 · 갓생 · 아보하는 무슨 뜻일까요? 초등부터 어른까지 학년별 신조어 20문제를 해설과 함께 풀어 보세요.',
		href: '/play?filter=trivia&field=neologism',
		cta: '신조어 퀴즈 풀러 가기'
	},
	{
		id: '2026-12-15-memory-test',
		date: '2026-12-15',
		title: '기억력 테스트가 생겼어요',
		body: '숫자가 한 자리씩 나왔다 사라져요. 본 순서대로 누르면 한 자리씩 길어져요. 나는 몇 자리까지 기억할까요?',
		href: '/memory-test',
		cta: '기억력 재 보기'
	},
	{
		id: '2026-12-14-reaction-test',
		date: '2026-12-14',
		title: '반응속도 테스트가 생겼어요',
		body: '빨간 판이 초록으로 바뀌는 순간 눌러 보세요. 다섯 번 재서 평균과 가장 빠른 기록을 ms로 보여 드려요. 1분이면 끝나요.',
		href: '/reaction-test',
		cta: '반응속도 재 보기'
	},
	{
		id: '2026-12-11-space-test',
		date: '2026-12-11',
		title: '공간지각 테스트 10문제가 생겼어요',
		body: '쌓기나무 개수 세기 5문제와 전개도 접기 5문제를 번갈아 풀어 보세요. 3~5분이면 끝나고, 문제마다 푸는 요령을 해설로 보여 드려요. 끝나면 점수와 단계를 알려 드려요.',
		href: '/space-test',
		cta: '공간지각 테스트 풀기'
	},
	{
		id: '2026-12-11-three-plays',
		date: '2026-12-11',
		title: '새 놀이 셋 — 쌓기나무 · 꿀벌 배달 · 동물 숨바꼭질',
		body: '그림 속 쌓기나무를 세고, 잎을 놓아 꿀벌 붕붕이의 길을 꺾어 곰곰에게 꿀을 배달하고, 풀숲에 잠깐 나왔다 숨은 숲속 친구들의 자리를 기억해 찾아요. 셋 다 새싹부터 고수까지 다섯 단계예요. 쌓기나무는 12월 15일부터 오늘의 10문제 5번 칸에도 나와요.',
		href: '/games',
		cta: '새 놀이 보러 가기'
	},
	{
		id: '2026-12-09-vocab-test',
		date: '2026-12-09',
		title: '어휘력 테스트 20문제가 생겼어요',
		body: '금일 · 심심한 사과 · 사료처럼 자주 헷갈리는 낱말 20개의 뜻을 맞혀 보세요. 문제마다 표준국어대사전 뜻풀이와 짧은 설명이 붙고, 끝나면 점수와 틀린 낱말을 한눈에 볼 수 있어요.',
		href: '/vocab-test',
		cta: '어휘력 테스트 풀기'
	},
	{
		id: '2026-12-02-no-sudoku',
		date: '2026-12-02',
		title: '오늘의 10문제에서 미니 스도쿠가 빠졌어요',
		body: '스도쿠 한 판이 10문제 가운데 시간을 너무 많이 차지해, 12월 2일부터 그 칸을 상식 한 문제로 바꿨어요. 이제 10문제는 글자 섞기 · 상식 3 · 그림 방정식 · 발견형 2 · 성냥개비 · 전개도에 보너스 한 문제예요. 스도쿠는 놀이 탭 연습에서 그대로 풀 수 있어요.',
		href: '/sudoku',
		cta: '스도쿠 연습 열기'
	},
	{
		id: '2026-11-25-practice-three',
		date: '2026-11-25',
		title: '미니 스도쿠 · 글자 섞기 · 그림 방정식을 따로 풀 수 있어요',
		body: '오늘의 10문제에 하루 한 판씩만 나오던 세 유형을 놀이 탭에서 원하는 만큼 풀 수 있어요. 스도쿠는 4×4와 6×6이 번갈아 나오고, 글자 섞기는 쉬운 낱말부터, 그림 방정식은 막히면 그림마다 수를 찾는 순서를 한 줄씩 보여 드려요.',
		href: '/games',
		cta: '놀이 탭에서 골라 보기'
	},
	{
		id: '2026-11-24-daily-new-set',
		date: '2026-11-23',
		title: '11월 24일부터 오늘의 10문제가 새 구성으로 바뀌어요',
		body: '1번은 음절을 섞어 둔 낱말을 바로 놓는 글자 섞기로 가볍게 시작해요. 그다음 상식 2 · 그림 방정식 · 미니 스도쿠(4×4와 6×6이 하루씩 번갈아) · 발견형 2 · 성냥 · 전개도 · 보너스 순서예요. 그림 방정식과 미니 스도쿠는 새로 생긴 유형이고, 성냥과 전개도는 하나씩으로 줄였어요. 11월 23일까지의 지난 문제는 그대로 볼 수 있어요.',
		href: '/',
		cta: '오늘의 10문제 풀러 가기'
	},
	{
		id: '2026-11-17-crossword',
		date: '2026-11-17',
		title: '오늘의 가로세로 낱말퍼즐이 생겼어요',
		body: '5×5 작은 판에 가로세로 열쇠를 보고 낱말을 채우는 새 놀이예요. 11월 17일부터 매일 한 판씩 열리고, 다 채우면 낱말마다 사전 뜻풀이를 보여 드려요.',
		href: '/crossword',
		cta: '낱말퍼즐 보러 가기'
	},
	{
		id: '2026-11-17-trivia-pure-korean',
		date: '2026-11-17',
		title: '상식 퀴즈에 순우리말 분야가 생겼어요',
		body: '사흘은 며칠일까요, 고등어 한 손은 몇 마리일까요? 날짜 세기부터 여우비 · 상고대 · 하릴없이까지, 순우리말의 뜻을 묻는 20문제가 새로 생겼어요. 해설마다 표준국어대사전 뜻풀이를 함께 적었어요.',
		href: '/play?filter=trivia&field=pure-korean',
		cta: '순우리말 퀴즈 풀러 가기'
	},
	{
		id: '2026-11-12-trivia-capital-flag',
		date: '2026-11-12',
		title: '상식 퀴즈에 수도 · 국기 분야가 생겼어요',
		body: '캐나다 · 튀르키예처럼 큰 도시와 헷갈리는 수도 20문제, 성조기 줄무늬 수 · 앞뒤가 다른 국기 같은 국기 20문제가 새로 생겼어요. 국기 문제는 국기 그림과 함께 나와요.',
		href: '/play?filter=trivia&field=flag',
		cta: '국기 퀴즈 풀러 가기'
	},
	{
		id: '2026-11-06-chosung-snack-movie',
		date: '2026-11-06',
		title: '초성 퀴즈에 과자 · 영화 분야가 생겼어요',
		body: '새우깡 · 허니버터칩 같은 과자 61개, 기생충 · 서울의봄 같은 영화 68개를 초성으로 맞혀요. 단계 도전 판도 35판 늘었어요.',
		href: '/chosung/movie',
		cta: '영화 초성 풀러 가기'
	},
	{
		id: '2026-11-04-tools',
		date: '2026-11-04',
		title: '수업 · 모임에 쓰는 도구가 늘었어요',
		body: '상식 퀴즈도 TV에 띄울 수 있고, 맞는 식만 넣으면 성냥개비 문제를 만들어 줘요. 초성 · 성냥 문제를 A4 학습지로 인쇄하고, 끝말잇기에서 막힌 글자로 이을 말도 찾아요. 한 쪽에 모아 두었어요.',
		href: '/tools',
		cta: '도구 모음 보기'
	},
	{
		id: '2026-11-04-kkeut',
		date: '2026-11-04',
		title: '끝말잇기가 생겼어요',
		body: '국립국어원 사전 명사 2만 7천여 개로 컴퓨터와 끝말잇기를 해요. 새싹부터 고수까지 5단계 대결, 수 제한 없는 진검승부, 매일 자정에 열리는 「N수 안에 컴퓨터 막기」 퍼즐이 있어요. 판이 끝나면 나온 말의 뜻풀이도 보여 줘요.',
		href: '/kkeut',
		cta: '끝말잇기 하러 가기'
	},
	{
		id: '2026-10-26-chosung-show',
		date: '2026-10-26',
		title: '초성 퀴즈 화면에 띄우기',
		body: '수업이나 모임에서 TV · 프로젝터에 초성을 크게 띄워 다 같이 맞혀요. 분야 · 문제 수 · 난이도를 고르면 누를 때마다 힌트와 정답이 나와요. 발표용 리모컨으로도 넘길 수 있어요.',
		href: '/chosung/show',
		cta: '띄우기 화면 열기'
	},
	{
		id: '2026-10-21-match-solve',
		date: '2026-10-21',
		title: '성냥개비 정답 찾기',
		body: '어디서 본 성냥개비 문제든 식을 넣으면 답을 찾아 드려요. 두 자리 수도 되고, 2개 옮기기 · 빼기 · 더하기 문제도 풀어요. 어느 성냥을 어디로 옮기는지 그림으로 보여 줘요.',
		href: '/matchstick/solve',
		cta: '정답 찾아보기'
	},
	{
		id: '2026-10-20-cho-cube-stages',
		date: '2026-10-20',
		title: '초성 · 전개도도 단계 도전',
		body: '초성 퀴즈 64판, 전개도 퍼즐 24판을 쉬운 것부터 나눴어요. 한 판에 5문제, 3문제 이상 맞히면 다음 판이 열려요.',
		href: '/chosung/stages',
		cta: '초성 단계 도전 하러 가기'
	},
	{
		id: '2026-10-20-discover-stages',
		date: '2026-10-20',
		title: '규칙 찾기 퍼즐 단계 도전',
		body: '어렵기만 하던 발견형 퍼즐을 새싹부터 고수까지 74판으로 나눴어요. 새싹은 누구나 바로 풀리고, 고수는 머리를 제대로 굴려야 해요. 오늘의 10문제도 쉬운 문제부터 나와요.',
		href: '/discover/stages',
		cta: '새싹부터 풀어 보기'
	},
	{
		id: '2026-10-20-trivia-stages',
		date: '2026-10-20',
		title: '상식 퀴즈 단계 도전',
		body: '새싹부터 어려움까지 75판이에요. 한 판에 5문제, 3문제 이상 맞히면 다음 판이 열려요. 자신 있으면 어려움부터 시작해도 돼요.',
		href: '/trivia/stages',
		cta: '단계 도전 하러 가기'
	},
	{
		id: '2026-10-20-match-duel',
		date: '2026-10-20',
		title: '성냥개비 대결',
		body: '성냥 하나만 옮기는 5문제를 풀고 링크를 보내면 친구가 같은 문제로 도전해요. 친구가 결과를 돌려보내면 누가 이겼는지 나란히 보여 줘요.',
		href: '/matchstick/duel',
		cta: '대결 시작하기'
	},
	{
		id: '2026-10-15-chosung-100',
		date: '2026-10-15',
		title: '초성 퀴즈 100문제 더',
		body: '동물, 음식, 과일·채소, 나라, 사자성어에 20개씩 더했어요. 북극곰, 마카롱, 두리안, 아이슬란드, 학수고대까지 모두 324문제예요.',
		href: '/chosung',
		cta: '초성 퀴즈 풀기'
	},
	{
		id: '2026-10-14-feedback',
		date: '2026-10-14',
		title: '의견 보내기',
		body: '재미없던 문제, 너무 어려운 문제, 있었으면 하는 문제나 기능을 화면 위 말풍선으로 보내 주세요. 하나하나 읽어요.',
		href: '/games?feedback=1',
		cta: '의견 보내러 가기'
	},
	{
		id: '2026-10-14-trivia-duel',
		date: '2026-10-14',
		title: '상식 퀴즈 대결',
		body: '상식 10문제를 풀고 링크를 보내면 친구가 같은 문제로 도전해요. 점수가 같으면 빠른 쪽이 이겨요.',
		href: '/trivia/duel',
		cta: '대결 시작하기'
	},
	{
		id: '2026-10-14-v2',
		date: '2026-10-14',
		title: '딸깍이 새로워졌어요',
		body: '오늘 · 놀이 · 기록 세 갈래로 정리했어요. 놀이에서 모든 퍼즐을 한눈에 고를 수 있어요.',
		href: '/games',
		cta: '놀이 둘러보기'
	},
	{
		id: '2026-10-14-match-picture',
		date: '2026-10-14',
		title: '성냥개비 그림 퍼즐 10문제',
		body: '성냥을 옮겨 정사각형을 만들고, 강아지를 돌려세우고, ㅁ을 ㄹ로 바꿔 보세요.',
		href: '/matchstick/picture',
		cta: '그림 퍼즐 풀기'
	},
	{
		id: '2026-10-14-match-stages',
		date: '2026-10-14',
		title: '성냥개비 단계 도전 60단계',
		body: '쉬운 문제부터 차근차근. 뒤로 가면 성냥 2개 옮기기, 빼기, 더하기 문제도 나와요.',
		href: '/matchstick#stages',
		cta: '1단계부터 도전하기'
	}
];

/** 이 날수 안의 소식만 「새」 소식으로 띄운다 */
const FRESH_DAYS = 14;

/** markSeen이 불릴 때마다 1씩 오른다 — 띠(NewsBar) · 헤더 종의 점이 다시 읽는다(닫아도 점이 남아 있었다) */
export const seenTick = writable(0);
/** 메인에서 새 소식 시트가 이번에 뜰 차례이거나 떠 있다 — 그동안 띠는 숨긴다(같은 소식이 띠와 시트에 두 번 보였다, 10/14) */
export const newsSheetActive = writable(false);
const KEY = 'ddal.news.seen';

/** 오늘(KST) 기준 FRESH_DAYS 안의 소식 */
export function freshNotices(nowMs: number): Notice[] {
	const today = new Date(nowMs + 9 * 3600e3).toISOString().slice(0, 10);
	const cut = new Date(Date.parse(today) - FRESH_DAYS * 86400e3).toISOString().slice(0, 10);
	return NOTICES.filter((n) => n.date >= cut && n.date <= today);
}

export function loadSeen(): string[] {
	try {
		return JSON.parse(localStorage.getItem(KEY) || '[]');
	} catch {
		return [];
	}
}

export function markSeen(ids: string[]): void {
	try {
		const seen = new Set(loadSeen());
		ids.forEach((id) => seen.add(id));
		localStorage.setItem(KEY, JSON.stringify([...seen]));
	} catch {
		/* 사생활 보호 창 — 다음에 또 보일 뿐이다 */
	}
	seenTick.update((n) => n + 1);
}

/** 새 소식 말고 딸깍 기록이 하나라도 있으면 다시 온 사람.
    이번 방문을 시작할 때 한 번만 판정한다 — 처음 온 사람도 한 문제를 풀면 기록이 생겨서,
    홈으로 돌아오면 「다시 온 사람」이 되어 새 소식 시트가 이어서 풀기를 가렸다(11/12 점검) */
export function isReturning(): boolean {
	try {
		const memo = sessionStorage.getItem('ddal-returning');
		if (memo) return memo === '1';
		let r = false;
		for (let i = 0; i < localStorage.length; i++) {
			const k = localStorage.key(i) ?? '';
			if (k.startsWith('ddal.') && !k.startsWith('ddal.news')) r = true;
		}
		sessionStorage.setItem('ddal-returning', r ? '1' : '0');
		return r;
	} catch {
		return false;
	}
}
