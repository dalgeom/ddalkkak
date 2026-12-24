/**
 * 날짜별 문제은행 크기 — 그날의 세트는 그날 자정 시점의 은행으로 계산한다.
 *
 * 왜 있나: buildDailySet의 순열은 은행 크기(n)로 섞인다. 문제를 추가해 은행이
 * 자라면 순열이 통째로 재편되어 "오늘의 문제"가 낮에 바뀌고, 지난 아카이브도
 * 소급 재편된다. 8/11 GN 피드백(아침에 푼 1번 문제가 오후에 사라짐)으로
 * 발각됐다. 각 날을 그날의 크기로 고정하면 언제 계산해도 같은 세트가 나온다.
 *
 * 규칙:
 *   - 새 문제는 반드시 배열 끝에 붙인다(프리픽스 슬라이스의 전제).
 *   - 문제를 추가하는 PR은 { fromDay: 내일, ... } 엔트리를 여기 함께 추가한다.
 *     bankHistory.test.ts가 마지막 엔트리와 실제 배열 길이의 일치를 강제한다.
 *   - 삭제는 금지다. 빼야 하면 문제를 교체(내용 수정)로 처리한다 — 길이가
 *     줄면 과거 날짜의 프리픽스가 어긋난다. 교체 시 분야(fieldOfChip)도 보존할 것.
 *   - 문제 추가는 **주 1회 묶음**으로만 한다(월요일 권장). v1 시절엔 추가마다
 *     순열이 재편되어 같은 문제가 닷새에 세 번 나가는 일이 있었다(8월,
 *     cal-month-letters). PICK_V2_START_DAY(20680)부터는 안정 뽑기(v2)라 추가가
 *     간격을 깨진 않지만, 배치 추가는 여전히 이력 관리를 단순하게 유지해 준다.
 *
 * 값의 출처: scripts/bank-history.mjs가 git 이력에서 복원했다. 8/4 이후는
 * 순수 append-only라 정확하고, 그 전(삭제 2건이 있던 7월)은 재현이 불가능해
 * 7/30 정리 직후 값으로 접었다 — 그 시기 방문자는 사실상 0명이었다.
 * 복원의 검증: 20676(8/11)을 20676 시점 크기로 계산하면 그날 아침 GN
 * 댓글러가 본 문제(sh-sym-vertical)가 정확히 나온다.
 */
import { SITE_START_DAY } from './game';

export type BankSizes = { discover: number; trivia: number };

const BANK_HISTORY: ({ fromDay: number } & BankSizes)[] = [
	{ fromDay: SITE_START_DAY, discover: 200, trivia: 405 }, // 7월 상태로 접음
	{ fromDay: 20670, discover: 303, trivia: 405 }, // 8/4 배포분, 다음 날부터
	{ fromDay: 20671, discover: 306, trivia: 408 }, // 8/5
	{ fromDay: 20672, discover: 309, trivia: 411 }, // 8/6
	{ fromDay: 20673, discover: 312, trivia: 414 }, // 8/7
	{ fromDay: 20676, discover: 315, trivia: 417 }, // 8/10
	{ fromDay: 20677, discover: 318, trivia: 420 }, // 8/11
	{ fromDay: 20678, discover: 321, trivia: 423 }, // 8/12 배포분, 8/13부터 출제
	{ fromDay: 20679, discover: 324, trivia: 426 }, // 8/13 배포분, 8/14부터 출제
	{ fromDay: 20690, discover: 330, trivia: 426 }, // 8/24 배포분, 8/25부터 출제
	{ fromDay: 20693, discover: 333, trivia: 426 }, // 8/27 배포분, 8/28부터 출제
	{ fromDay: 20697, discover: 336, trivia: 426 }, // 8/31 배포분, 9/1부터 출제
	{ fromDay: 20698, discover: 339, trivia: 426 }, // 9/1 배포분, 9/2부터 출제
	{ fromDay: 20704, discover: 342, trivia: 426 }, // 9/7 배포분, 9/8부터 출제
	{ fromDay: 20705, discover: 345, trivia: 426 }, // 9/8 배포분, 9/9부터 출제
	{ fromDay: 20706, discover: 348, trivia: 426 }, // 9/9 배포분, 9/10부터 출제
	{ fromDay: 20707, discover: 351, trivia: 426 }, // 9/10 배포분, 9/11부터 출제
	{ fromDay: 20711, discover: 354, trivia: 426 }, // 9/14 배포분, 9/15부터 출제
	{ fromDay: 20712, discover: 357, trivia: 426 }, // 9/15 배포분, 9/16부터 출제
	{ fromDay: 20725, discover: 357, trivia: 441 }, // 9/28 배포분(상식 15개), 9/29부터 출제
	{ fromDay: 20726, discover: 360, trivia: 441 }, // 9/29 배포분, 9/30부터 출제
	{ fromDay: 20728, discover: 363, trivia: 441 }, // 10/1 배포분, 10/2부터 출제
	{ fromDay: 20733, discover: 366, trivia: 471 }, // 10/6 배포분(맞춤법 30개 신설), 10/7부터 출제
	{ fromDay: 20734, discover: 369, trivia: 471 }, // 10/7 배포분(발견형 3개), 10/8부터 출제
	{ fromDay: 20739, discover: 371, trivia: 471 }, // 10/12 배포분(발견형 2개), 10/13부터 출제
	{ fromDay: 20740, discover: 373, trivia: 471 }, // 10/13 배포분(발견형 2개), 10/14부터 출제
	{ fromDay: 20741, discover: 375, trivia: 471 }, // 10/14 배포분(발견형 2개), 10/15부터 출제
	{ fromDay: 20742, discover: 377, trivia: 471 }, // 10/15 배포분(발견형 2개: 피아노 건반 · 토너먼트), 10/16부터 출제
	{ fromDay: 20747, discover: 380, trivia: 471 }, // 10/20 배포분(발견형 3개: 새싹 가위바위보 · 새싹 다리 수 · 쉬움 달력 화살표), 10/21부터 출제
	{ fromDay: 20748, discover: 383, trivia: 476 }, // 10/21 배포분(발견형 3개: 새싹 2+1 · 새싹 고무줄 · 고수 톱니 고리 / 상식 고수 5개 tv-500~504), 10/22부터 출제
	{ fromDay: 20749, discover: 386, trivia: 491 }, // 10/22 배포분(발견형 3개: 새싹 배달비 · 새싹 종이컵 · 고수 모눈 대각선 / 상식 15개: 고수 tv-505~514 — 고수 판이 첫날 바닥났다, 새싹 tv-515~519), 10/23부터 출제
	{ fromDay: 20750, discover: 389, trivia: 501 }, // 10/23 배포분(발견형 3개: 새싹 학년 · 고수 멈춘 에스컬레이터 · 고수 트랙 출발선 / 상식 10개: 고수 tv-520~524, 새싹 tv-525~529), 10/24부터 출제
	{ fromDay: 20753, discover: 392, trivia: 506 }, // 10/26 배포분(발견형 3개: 새싹 김 수수께끼 · 고수 ▣ 정사각형 자르기 · 고수 휴지 두께 / 상식 5개: 고수 tv-530~534), 10/27부터 출제
	{ fromDay: 20754, discover: 395, trivia: 511 }, // 10/27 배포분(발견형 3개: 새싹 쓰다 클럽 · 새싹 끝말 고리 · 고수 21 부르기 / 상식 5개: 고수 tv-535~539), 10/28부터 출제
	{ fromDay: 20755, discover: 398, trivia: 516 }, // 10/28 배포분(발견형 3개: 새싹 울음소리 이름 클럽 · 고수 업다운 64 · 고수 종이띠 접어 자르기 / 상식 5개: 고수 tv-540~544 / 초성 새싹 5낱말), 10/29부터 출제
	{ fromDay: 20756, discover: 401, trivia: 521 }, // 10/29 배포분(발견형 3개: 새싹 무패 승점 9 · 4단계 다섯 번 나오는 요일 · 고수 사다리 완전 거꾸로 / 상식 5개: 고수 tv-545~549 / 초성 새싹 5낱말), 10/30부터 출제
	{ fromDay: 20757, discover: 404, trivia: 526 }, // 10/30 단계 채우기(발견형 3개: 새싹 아파트 37번째 집 · 4단계 종이 찢기 2026 · 고수 동전 4개씩 뒤집기 / 상식 5개: 고수 tv-550~554 / 초성 새싹 5낱말), 10/31부터 적용
	{ fromDay: 20760, discover: 407, trivia: 531 }, // 11/2 단계 채우기(발견형 3개: 새싹 club-jaru, 고수 card-15-fork · cup-pack-17 / 상식 고수 5개)
	{ fromDay: 20761, discover: 410, trivia: 536 }, // 11/3 단계 채우기(발견형 3개: 새싹 club-honorific, 4단계 election-min-9, 고수 tray-line-3, 상식 고수 5개)
	{ fromDay: 20762, discover: 413, trivia: 541 }, // 11/4 단계 채우기(발견형 3개: 새싹 scale-zero-55 · 어려움 corridor-robots-18 · 고수 ktx-meet-9, 상식 고수 5개 tv-565~569)
	{ fromDay: 20763, discover: 414, trivia: 546 }, // 11/5 단계 채우기(발견형 1개: 고수 cal-monday-80 — 검수에서 둘 반려, 상식 고수 5개)
	{ fromDay: 20764, discover: 417, trivia: 551 }, // 11/5 오후 추가(발견형 1개: 보통 apt-floor-stops — 미리 푼 11/6 세트를 지키려고 11/7부터) + 11/6 추가(발견형 2개: 새싹 club-joined-pair · 쉬움 microwave-seconds, 상식 5개: 고수 tv-575~579)
	{ fromDay: 20767, discover: 421, trivia: 556 }, // 11/6 저녁 추가(발견형 2개: 새싹 club-wears-down · 고수 finger-count-bounce) — 미리 푼 11/7~11/9 세트를 지키려고 11/10부터
	// + 11/9 단계 채우기(발견형 2개: 새싹 club-air-filled · club-dissolves — 고수 후보 둘 반려, 상식 고수 5개 tv-580~584)
	{ fromDay: 20768, discover: 425, trivia: 561 }, // 11/9 저녁 추가(발견형 1개: 고수 seat-fill-13) — 미리 푼 11/10 세트를 지키려고 11/11부터 + 11/10 단계 채우기(발견형 club-twist-open · club-floats · faro-shuffle-16, 상식 고수 5개 tv-585~589)
	{ fromDay: 20769, discover: 428, trivia: 606 }, // 11/11 단계 채우기(발견형 3 · 상식 고수 5 tv-630~634) + 국기 분야 신설(상식 20개 tv-610~629, /trivia/flag) · 11/10 수도 분야 신설(상식 20개 tv-590~609, /trivia/capital) — 미리 푼 11/11 세트를 지키려고 11/12부터
	{ fromDay: 20770, discover: 431, trivia: 611 }, // 11/12 단계 채우기(발견형 3 club-wheels · club-sound-alert · double-plus-100 · 상식 고수 5 tv-635~639) — 11/13부터
	{ fromDay: 20771, discover: 432, trivia: 616 }, // 11/13 단계 채우기(발견형 1 club-heats-up — club-sticky 반려, 상식 고수 5 tv-640~644) — 11/14부터
	{ fromDay: 20774, discover: 433, trivia: 621 }, // 11/16 단계 채우기(발견형 1 club-on-trees — 후보 7개 중 6개 반려, 상식 고수 5 tv-645~649) — 11/17부터
	{ fromDay: 20775, discover: 436, trivia: 626 }, // 11/17 단계 채우기(발견형 3 club-own-light · club-see-through · club-springs-back — 후보 6개 중 3개 반려, 상식 고수 5 tv-650~654) — 11/18부터
	{ fromDay: 20776, discover: 439, trivia: 651 }, // 11/18 순우리말 분야 신설(상식 20개 tv-655~674, /trivia/pure-korean) + 단계 채우기(발견형 3 club-has-teeth · season-number · club-folds, 상식 5 tv-675~679) — 11/19부터
	{ fromDay: 20777, discover: 442, trivia: 656 }, // 11/19 단계 채우기(발견형 3 club-on-a-string · clock-red-3 · club-has-hole — 후보 5개 중 2개 반려, 상식 5 어려움 tv-680~682 · 고수 tv-683~684) — 11/20부터
	{ fromDay: 20781, discover: 445, trivia: 661 }, // 11/23 단계 채우기(발견형 3 candle-digits · club-has-handle · club-needs-two, 상식 5 어른 tv-685~689) — 11/24부터
	{ fromDay: 20782, discover: 447, trivia: 666 }, // 11/24 단계 채우기(발견형 2 club-has-shell · floor-no-4 — 후보 3개 중 1개 반려, 상식 고수 5 tv-690~694) — 11/25부터
	{ fromDay: 20783, discover: 448, trivia: 671 }, // 11/25 단계 채우기(발견형 1 club-one-use — 후보 3개 중 2개 반려, 상식 고수 5 tv-695~699) — 11/26부터
	{ fromDay: 20784, discover: 449, trivia: 676 }, // 11/26 단계 채우기(발견형 1 club-plugs-in, 상식 고수 5 tv-700~704) — 11/27부터
	{ fromDay: 20785, discover: 450, trivia: 681 }, // 11/27 단계 채우기(발견형 1 club-wind-moves, 상식 고수 5 tv-705~709) — 11/28부터
	{ fromDay: 20788, discover: 453, trivia: 686 }, // 11/30 단계 채우기(발견형 새싹 3 club-sticky · club-swells-in-water · club-squeeze-out, 상식 고수 5 tv-710~714) — 12/1부터
	{ fromDay: 20795, discover: 453, trivia: 691 }, // 12/7 단계 채우기(상식 고수 5 tv-715~719 — 후보 7개 중 2개 반려, tier_end 상식 n=1 12/4) — 12/8부터
	{ fromDay: 20804, discover: 453, trivia: 711 }, // 12/15 신조어 분야 신설(상식 20개 tv-720~739, /trivia/neologism) — 미리 푼 12/16 세트를 지키려고 12/17부터
	{ fromDay: 20810, discover: 453, trivia: 731 }, // 12/22 크리스마스 분야 신설(상식 20개 tv-740~759, /trivia/christmas) — 12/23부터
	{ fromDay: 20813, discover: 453, trivia: 751 } // 12/24 새해·설날 분야 신설(상식 20개 tv-760~779, /trivia/new-year) — 미리 푼 12/25 세트를 지키려고 12/26부터
];

/** day의 세트를 계산할 때 쓸 은행 크기 — fromDay가 day 이하인 마지막 엔트리 */
export function bankSizesAt(day: number): BankSizes {
	let cur = BANK_HISTORY[0];
	for (const h of BANK_HISTORY) {
		if (h.fromDay > day) break;
		cur = h;
	}
	return { discover: cur.discover, trivia: cur.trivia };
}

/** 테스트가 마지막 엔트리를 실제 배열 길이와 대조할 때 쓴다 */
export const BANK_HISTORY_LAST = BANK_HISTORY[BANK_HISTORY.length - 1];
export const BANK_HISTORY_ALL: readonly ({ fromDay: number } & BankSizes)[] = BANK_HISTORY;
