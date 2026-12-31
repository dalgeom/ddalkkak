/**
 * 딸깍 점검 한 번에 — `npm run qa`
 *
 *   npm run qa                         운영(ddalkkak.app) 전체
 *   npm run qa -- --only sheet,webkit  일부만
 *   QA_BASE=http://localhost:5231 npm run qa   로컬 개발 서버(npx vite dev --port 5231)
 *
 * 화면을 바꾼 작업은 이게 다 통과하고 docs/qa-checklist.md를 대조한 뒤에만 「완료」라고 보고한다(CLAUDE.md).
 * 2026-10-14 하루에 구역 붙음 · 시트 ✕ · 닫을 때 깜빡임 · 홈 바 · 스플래시 반복을 사용자가 먼저 찾았다 —
 * 그 하나하나가 아래 시험 항목이 됐다.
 *
 * GA · 광고 요청은 막고 정답률 · 알림 · 의견 서버 기록은 가로채므로 운영 숫자가 섞이지 않는다.
 * 결과 · 스크린샷: E:/tmp/ddal-qa (QA_TMP로 바꿀 수 있다)
 */
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const ALL = [
	['sweep', '전 화면 훑기 — 390·320px 콘솔 오류 · 가로 넘침 · 깨진 이미지 · 내부 링크'],
	['gaps', '구역 간격 실측 — 붙음(8px 미만) · 겹친 여백(40px 초과)'],
	['flow', '흐름 37개 — 데일리 완주 · 결과 · 재방문 · 유형별 · 기록 · 탭'],
	['sheet', '아래 시트 · 스플래시 — 실제 터치로 끌기 · 튕기기 · 뒤로가기 · 홈 바'],
	['lock', '시트 열린 동안 뒤 화면 스크롤 잠금'],
	['support', '후원 시트 — 버튼 · 열림 · 계좌 복사 · 좁은 화면'],
	['webkit', '아이폰 엔진(WebKit) — 깜빡임 · 스플래시 · 작은 화면 넘침'],
	['pushinapp', '인앱 알림 우회 — 네이버 앱 크롬 카드 · intent 주소 · ?push=1 도착 카드 · 폭'],
	['show', '초성 퀴즈 띄우기 — 화면 덮기 · 초성 크기 · 리모컨 · 뒤로가기 · 입구'],
	['chotoday', '초성 분야 풀이 → 오늘의 10문제 카드 — 다섯 번째에만 뜸'],
	['gointro', '곧장 온 사람의 1번 위 안내 — 오늘 구성 한 줄 · 폭 · 판정하면 사라짐 · 홈 시작엔 없음'],
	['readplay', '글 → 문제 → 글 왕복 — 마방진 글 끝 카드 · 출처 문구 · 해설 링크 · 폭'],
	['zodiac', '띠 계산기 — 설날 앞뒤 · 직접 적기 · 범위 밖 안내 · 카드 안 · 육십갑자표 60칸 · 폭'],
	['gugudan', '구구단 — 보기 · 빈칸 두 방식 · 틀린 칸 다시 · 기록 · 표 72칸 · 별 여덟 · 인쇄 한 장 · 폭'],
	['chopairs', '같은 초성, 다른 분야 10묶음 — 정답 HTML · 초성 일치 · 눌러서 열기 · 폭'],
	['timeline', '연표 퀴즈 — 연표 HTML · 갈래 · 맞음 · 틀림 · 끝 · 최고 기록 · 키보드 · 폭'],
	['triviagrade', '상식 학년 골라 풀기 — 20문제 · 새로 섞기 · 오늘 문제로 돌아오기 · 저장 안 섞임 · 폭'],
	['four', '네 글자 이어 말하기 — 제시어 HTML · 시간 끝 · 판정 · 뒤로가기 · 키 · 인쇄 · 폭'],
	['reload', '진행 화면에서 새로고침한 뒤에도 뒤로가기로 닫힘 — 네 글자 · 초성 · 상식 · 성냥'],
	['figures', '힌트 셋 인물 퀴즈 — 30명 HTML · 첫 힌트 · 점수 · 세 판 · 기록 · 폭'],
	['chofirst', '초성 분야 쪽 — 첫소리로 찾기 · 어려운 이름 · 눌러 열림 · 폭'],
	['chofind', '초성으로 답 찾기 — 분야 쪽 찾기 칸 · 찾기 도구의 정답 카드 · 이어 주기 · 폭'],
	['clock', '시계 각도 계산기 — 답 HTML · 고르기 · 분침 끌기 · 거꾸로 찾기 · 폭'],
	['cubepicks', '전개도 문제 6개 — 정답 HTML · 판정 · 풀이 열림 · 단계 도전 해설 그대로 · 폭'],
	['matchpicks', '성냥개비 문제 모음 10개 — 정답 HTML · 답 그림 · 직접 옮겨 보기 · 보던 자리 · 폭'],
	['triviatoday', '상식 날마다 20문제 — 날짜 · 정답 HTML · 몇 개 맞혔는지 · 이어 풀기 · 어제 답 무시 · 폭'],
	['altshape', '성냥 다른 모양 숫자 — 네 개짜리 7을 만들면 까닭 안내 · 되돌림 · 대결 · 320px'],
	['wrongnote', '흔한 오답 까닭 — 적어 둔 오답엔 까닭 · 아닌 오답엔 예전 문구 · 보기형 · 이어서 정답 · 320px'],
	['playkeys', '무한 연습 단축키 — 1~4 · Enter · Space · 입력칸 · 시트'],
	['kkeut', '끝말잇기 — 퍼즐 성공 · 연속 · 거절 문구 · 기권 · 뜻풀이 · 입력창 · 폭 · 출처'],
	['crossword', '낱말퍼즐 — 칸 고르기 · 방향 바꾸기 · 글자 수 경고 · 글자 열기 · 채점 · 이어 풀기 · 결과 · 해설 링크 · 폭'],
	['newplay', '놀이 연습 세 쪽 — 스도쿠 · 글자 섞기 · 그림 방정식 첫 판 · 답 보기 · 다음 판 · 이어 풀기 · 놀이 탭 카드 · 폭'],
	['width', '놀이 화면 폭 — 루트가 내용 폭으로 줄지 않음 · 어휘력 단계별 폭 같음 · 넘침 · 320px 단추 글자 한 줄'],
	['field', '상식 분야만 풀기 — 분야 쪽 버튼 · 그 분야만 · 고른 칩 보임 · 전체로 바꾸면 주소 정리 · 폭'],
	['idiomhome', '홈 「많이 찾는 분야」 줄 · 사자성어 쪽 속담 구역 — 링크 넷 · 200 · 폭 · 문학 쪽엔 없음'],
	['back', '푸는 중 뒤로가기 — 10문제 · 초성 · 성냥이 직전 쪽이 아니라 그 놀이 메뉴로'],
	['resume', '데일리 이어 풀기 — 답하고 나갔다 오면 홈 숫자 · 판정한 문제는 넘김'],
	['thin', '얇은 쪽 — 사이트맵 쪽마다 본문 한글 200자 미만이면 실패(목록 쪽 제외)'],
	['jsfail', 'JS 조각 실패 — 조각을 못 받아도 본문 · 제목이 남고 noindex가 없음(빌드한 곳에서만)'],
	['nets', '주사위 전개도 11가지 — 고르기 · 접기 · 면 그림 · 인쇄 도안(면 6 · 날개 7 · A4 폭) · 폭'],
	['tools', '도구 — 단어 찾기 · 성냥 문제 만들기 · 상식 띄우기 · 학습지 · 도구 모음 · 폭'],
	['crossmake', '낱말퍼즐 만들기 — 예시 판 · 엇갈림 · 사전 초안 표시 · 고치기 · 인쇄지 · 출처 · 폭']
];
const oi = process.argv.indexOf('--only');
const only = oi > 0 ? process.argv[oi + 1].split(',') : null;
const list = ALL.filter(([k]) => !only || only.includes(k));

console.log(`딸깍 점검 — ${process.env.QA_BASE || 'https://ddalkkak.app'}\n`);
const summary = [];
for (const [k, what] of list) {
	const t0 = Date.now();
	process.stdout.write(`▶ ${k}  ${what}\n`);
	const r = spawnSync(process.execPath, [join(HERE, k + '.mjs')], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env: process.env, maxBuffer: 64 << 20, timeout: 30 * 60e3 });
	const out = (r.stdout || '') + (r.stderr || '');
	const fails = out.split('\n').filter((l) => /^실패|Error|예외/.test(l));
	const pass = r.status === 0;
	summary.push([k, pass, Math.round((Date.now() - t0) / 1000), fails]);
	console.log(pass ? `  통과 (${summary.at(-1)[2]}초)` : `  실패 (${summary.at(-1)[2]}초)\n${out.split('\n').slice(-25).map((l) => '    ' + l).join('\n')}`);
}
console.log('\n── 요약 ──');
for (const [k, pass, s, fails] of summary) console.log(`${pass ? '통과' : '실패'}  ${k.padEnd(7)} ${s}초${fails.length ? '  ' + fails.slice(0, 3).join(' / ') : ''}`);
const bad = summary.filter(([, p]) => !p).length;
console.log(bad ? `\n실패 ${bad}개 — 완료 보고 금지. 고치고 다시 돌린다.` : '\n전부 통과 — docs/qa-checklist.md 대조까지 하고 보고한다.');
process.exitCode = bad ? 1 : 0;
