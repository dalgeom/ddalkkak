import { describe, it, expect } from 'vitest';
import { CHOSUNG_CATEGORIES } from './data/chosung';
import { chosungOf, shownWord } from './chosung';
import { MATCH_KINDS, kindOf } from './matchstickKinds';
import { MATCH_LEVELS, levelOf } from './matchstickLevels';
import { parseEq, isSolved } from './matchstick';
import PROBLEMS from './data/matchstick-problems.json';

/**
 * 초성 분야·성냥개비 유형 페이지의 두 번째 글(guide·extra)에 적은 수치를 실제 데이터와
 * 맞춰 본다. 9/30에 「같은 틀에 낱말만 바뀐 페이지」로 보이지 않게 분야마다 세어 본 사실로
 * 글을 채웠다 — 숫자가 틀리면 그 글은 없는 게 낫다. 낱말·문제가 늘어 어긋나면 여기서 깨진다.
 */
const words = (slug: string) => CHOSUNG_CATEGORIES.find((c) => c.slug === slug)!.words.map((w) => w[0]);
const ending = (slug: string, tail: string) => words(slug).filter((w) => w.endsWith(tail));
const byLen = (slug: string, n: number) => words(slug).filter((w) => w.length === n);

describe('초성 분야 두 번째 글의 수치', () => {
	it('동물: 「리」 10 · 「이」 9 · 「어」 7 · 「새」 2 · 글자 수 46/47/10', () => {
		expect(words('animal').length).toBe(103);
		expect(ending('animal', '리').length).toBe(10);
		expect(ending('animal', '이').length).toBe(9);
		expect(ending('animal', '어').sort()).toEqual(['악어', '오징어', '문어', '상어', '금붕어', '붕어', '고등어'].sort());
		expect(ending('animal', '새')).toEqual(['앵무새', '참새']);
		expect([2, 3, 4].map((n) => byLen('animal', n).length)).toEqual([46, 47, 10]);
		expect(byLen('animal', 4).sort()).toEqual(['고슴도치', '불가사리', '반딧불이', '카멜레온', '하이에나', '무당벌레', '미꾸라지', '사슴벌레', '나무늘보', '바다표범'].sort());
		expect(chosungOf('독수리')).toBe('ㄷㅅㄹ');
		expect(chosungOf('부엉이')).toBe('ㅂㅇㅇ');
	});

	it('음식: 꼬리 찌개 4 · 밥 6 · 탕 4(솜사탕 뺌) · 면 5 · 국수 4 · 국 3 = 26, 세 글자 47, 두 글자 30, 다섯 글자 4', () => {
		expect(words('food').length).toBe(99);
		const tails = ['찌개', '밥', '탕', '면', '국수', '국'].map((t) => ending('food', t).filter((w) => w !== '솜사탕').length);
		expect(tails).toEqual([4, 6, 4, 5, 4, 3]);
		expect(tails.reduce((a, b) => a + b)).toBe(26);
		expect(byLen('food', 3).length).toBe(47);
		expect(byLen('food', 2).length).toBe(30);
		expect(chosungOf('칼국수')).toBe(chosungOf('콩국수'));
		expect(byLen('food', 5).sort()).toEqual(['순두부찌개', '아이스크림', '오므라이스', '바나나우유'].sort());
		expect(chosungOf('순두부찌개')).toBe('ㅅㄷㅂㅉㄱ');
		expect(chosungOf('김치찌개')).toBe('ㄱㅊㅉㄱ');
	});

	it('과일·채소: 두 글자 48 · 네 글자 6 · 과일 37 + 토마토 · 방울토마토 + 채소 44 · 「추」 8', () => {
		const ws = words('fruit-vegetable');
		expect(ws.length).toBe(83);
		expect(byLen('fruit-vegetable', 2).length).toBe(48);
		expect(ending('fruit-vegetable', '추').length).toBe(8);
		expect(byLen('fruit-vegetable', 4).sort()).toEqual(['파인애플', '블루베리', '브로콜리', '파프리카', '아보카도', '청양고추'].sort());
		// 첫 묶음은 과일 20 → 토마토 → 채소 21, 10/15 묶음은 과일 10 → 채소 10 순서로 적혀 있다
		expect(ws.indexOf('토마토')).toBe(20);
		expect(ws.slice(0, 20)).toContain('코코넛');
		expect(ws.slice(21, 42).length).toBe(21);
		expect(ws.slice(42, 52)).toContain('리치');
		expect(ws.slice(52, 62)).toContain('양상추');
		// 10/23 묶음은 감귤(과일) → 방울토마토(헷갈리는 쪽) → 단호박(채소)
		expect(ws.slice(62, 65)).toEqual(['감귤', '방울토마토', '단호박']);
		// 10/26 묶음은 청포도(과일), 10/27 묶음은 완두콩(채소), 10/28 묶음은 샤인머스캣(과일), 10/29 묶음은 자몽(과일), 10/30 묶음은 땅콩(채소), 11/2 묶음은 쑥갓(채소), 11/3 묶음은 토란(채소), 11/4 묶음은 냉이 · 쪽파(채소), 11/5 묶음은 열무(채소), 11/10 묶음은 애호박(채소), 11/17 묶음은 산딸기(과일), 11/18 묶음은 셀러리(채소), 11/26 묶음은 거봉 · 천혜향(과일) → 양송이 · 강낭콩 · 청양고추(채소)
		expect(ws.slice(65)).toEqual(['청포도', '완두콩', '샤인머스캣', '자몽', '땅콩', '쑥갓', '토란', '냉이', '쪽파', '열무', '애호박', '산딸기', '셀러리', '거봉', '천혜향', '양송이', '강낭콩', '청양고추']);
		expect(ws.slice(0, 20).length + ws.slice(42, 52).length + 1 + 1 + 1 + 1 + 1 + 2).toBe(37);
		expect(ws.slice(21, 42).length + ws.slice(52, 62).length + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 3).toBe(44);
		expect(byLen('animal', 2).length).toBe(46);
	});

	it('나라: 「아」 12 · 「국」 6 · 「드」 6 · 「아」 중 세 글자는 러시아뿐', () => {
		expect(words('country').length).toBe(68);
		const a = ending('country', '아');
		expect(a.length).toBe(12);
		expect(a.filter((w) => w.length <= 4 - 1)).toEqual(['러시아']);
		expect(ending('country', '국').length).toBe(6);
		expect(ending('country', '드').length).toBe(6);
		expect(words('country').filter((w) => chosungOf(w)[0] === 'ㅇ').length).toBe(14);
		expect(chosungOf('핀란드')).toBe(chosungOf('폴란드'));
	});

	it('사자성어: 첫 초성 ㅇ 21 · 되풀이 짝 · 첫 글자 묶음', () => {
		const ws = words('idiom');
		expect(ws.length).toBe(79);
		expect(ws.filter((w) => chosungOf(w)[0] === 'ㅇ').length).toBe(21);
		for (const w of ['우왕좌왕', '이심전심', '설상가상', '애지중지']) expect(w[1], w).toBe(w[3]);
		for (const w of ['막상막하', '백발백중', '동고동락', '자업자득', '반신반의', '자화자찬']) expect(w[0], w).toBe(w[2]);
		for (const w of ['시시비비', '전전긍긍', '유유상종']) expect(w[0], w).toBe(w[1]);
		for (const w of ['일석이조', '일취월장', '일거양득', '일편단심', '동문서답', '동고동락', '동병상련', '우왕좌왕', '우유부단', '이심전심', '이구동성', '십중팔구', '사면초가'])
			expect(ws, w).toContain(w);
	});
});

const P = PROBLEMS as { displayed: string; solution: string }[];
const glyphDigits = (s: string) => s.replace(/[^0-9]/g, '').split('');
const bits = (x: number) => x.toString(2).split('1').length - 1;

describe('성냥개비 두 번째 글의 수치', () => {
	it('한 숫자 안: 293문제, 3→2·9→0 36번, 6→9 21번, 왼쪽 190 · 답 103', () => {
		const self = P.filter((p) => kindOf(p.displayed, p.solution) === 'self');
		expect(self.length).toBe(293);
		const t: Record<string, number> = {};
		let left = 0;
		for (const p of self) {
			const a = parseEq(p.displayed);
			const b = parseEq(p.solution);
			const i = a.glyphs.findIndex((g, j) => g !== b.glyphs[j]);
			const k = `${glyphDigits(p.displayed)[i]}→${glyphDigits(p.solution)[i]}`;
			t[k] = (t[k] ?? 0) + 1;
			const ansLen = p.displayed.split('=')[1].replace(/[^0-9]/g, '').length;
			if (i < a.glyphs.length - ansLen) left++;
		}
		expect(t['3→2']).toBe(36);
		expect(t['9→0']).toBe(36);
		expect(t['6→9']).toBe(21);
		expect(Math.min(...Object.values(t))).toBe(21);
		expect(left).toBe(190);
	});

	it('숫자끼리: 237문제, 8이 내주는 경우 106, 7→1 43, 3→9 46, 답이 끼는 171(98+73)', () => {
		const tr = P.filter((p) => kindOf(p.displayed, p.solution) === 'transfer');
		expect(tr.length).toBe(237);
		const give: Record<string, number> = {};
		const take: Record<string, number> = {};
		const flow = { ansToLeft: 0, leftToAns: 0, leftLeft: 0 };
		for (const p of tr) {
			const a = parseEq(p.displayed);
			const b = parseEq(p.solution);
			const da = glyphDigits(p.displayed);
			const db = glyphDigits(p.solution);
			const ch = a.glyphs.map((g, i) => (g !== b.glyphs[i] ? i : -1)).filter((i) => i >= 0);
			const g = ch.find((i) => bits(a.glyphs[i]) > bits(b.glyphs[i]))!;
			const r = ch.find((i) => bits(a.glyphs[i]) < bits(b.glyphs[i]))!;
			give[`${da[g]}→${db[g]}`] = (give[`${da[g]}→${db[g]}`] ?? 0) + 1;
			take[`${da[r]}→${db[r]}`] = (take[`${da[r]}→${db[r]}`] ?? 0) + 1;
			const ansStart = a.glyphs.length - p.displayed.split('=')[1].replace(/[^0-9]/g, '').length;
			if (g >= ansStart) flow.ansToLeft++;
			else if (r >= ansStart) flow.leftToAns++;
			else flow.leftLeft++;
		}
		expect((give['8→0'] ?? 0) + (give['8→6'] ?? 0) + (give['8→9'] ?? 0)).toBe(106);
		expect(give['7→1']).toBe(43);
		expect(take['3→9']).toBe(46);
		expect(take['1→7']).toBe(38);
		expect(take['5→9']).toBe(38);
		expect(flow).toEqual({ ansToLeft: 98, leftToAns: 73, leftLeft: 66 });
	});

	it('연산자: 211문제, −→+ 152 · +→− 59, 8이 내주는 경우 71', () => {
		const op = P.filter((p) => kindOf(p.displayed, p.solution) === 'operator');
		expect(op.length).toBe(211);
		expect(op.filter((p) => !parseEq(p.displayed).opPlus).length).toBe(152);
		let eight = 0;
		for (const p of op) {
			const da = glyphDigits(p.displayed);
			const db = glyphDigits(p.solution);
			da.forEach((d, i) => {
				if (d === '8' && db[i] !== '8') eight++;
			});
		}
		expect(eight).toBe(71);
	});

	it('어려운 문제: 답은 전부 10~19, 17·18·19가 90개(절반 넘음)', () => {
		const hard = P.filter((p) => levelOf(p.displayed, p.solution) === 'hard');
		const ans = hard.map((p) => Number(p.displayed.split('=')[1]));
		expect(ans.every((n) => n >= 10 && n <= 19)).toBe(true);
		expect(ans.filter((n) => n === 18).length).toBe(40);
		expect(ans.filter((n) => n === 19).length).toBe(30);
		expect(ans.filter((n) => n === 17).length).toBe(20);
	});

	it('풀이 과정에 쓴 두 문제는 데이터에 있고, 그 풀이가 맞고, 대표 문제와 겹치지 않는다', () => {
		for (const [eq, sol, level] of [
			['8 - 2 = 5', '8 - 3 = 5', 'easy'],
			['6 + 5 = 16', '6 + 9 = 15', 'hard']
		] as const) {
			const found = P.find((p) => p.displayed === eq);
			expect(found?.solution, eq).toBe(sol);
			expect(isSolved(parseEq(eq), parseEq(sol))).toBe(true);
			expect(levelOf(eq, sol)).toBe(level);
			const meta = MATCH_LEVELS.find((l) => l.level === level)!;
			expect(meta.featured.map((f) => f.displayed)).not.toContain(eq);
		}
	});

	it('다섯 페이지의 두 번째 글 제목이 모두 다르다', () => {
		const titles = [...MATCH_KINDS, ...MATCH_LEVELS].map((k) => k.extra.title);
		expect(new Set(titles).size).toBe(titles.length);
		const ct = CHOSUNG_CATEGORIES.map((c) => c.guide.title);
		expect(new Set(ct).size).toBe(ct.length);
	});
	it('과자: 71개 · 글자 수 14/38/15/4 · 「칩」 7 · 「스」 9 · 된소리 15 · 「과」 3', () => {
		expect(words('snack').length).toBe(71);
		expect([2, 3, 4, 5].map((n) => byLen('snack', n).length)).toEqual([14, 38, 15, 4]);
		expect(byLen('snack', 5).sort()).toEqual(['허니버터칩', '후렌치파이', '엄마손파이', '오징어땅콩'].sort());
		expect(ending('snack', '칩').length).toBe(7);
		expect(ending('snack', '스').length).toBe(9);
		expect(words('snack').filter((w) => /[ㄲㄸㅃㅆㅉ]/.test(chosungOf(w))).length).toBe(15);
		expect(ending('snack', '과').sort()).toEqual(['약과', '유과', '한과'].sort());
		expect(chosungOf('약과')).toBe(chosungOf('유과'));
	});

	it('영화: 85개 · 글자 수 18/19/28/20 · 첫 초성 ㅇ 16 · ㄱ 12 · 「의」 4 · 「량」 2', () => {
		const ws = words('movie');
		expect(ws.length).toBe(85);
		expect([2, 3, 4].map((n) => byLen('movie', n).length)).toEqual([18, 19, 28]);
		expect(ws.filter((w) => w.length >= 5).length).toBe(20);
		expect(byLen('movie', 7).sort()).toEqual(['태극기휘날리며', '보헤미안랩소디'].sort());
		expect(byLen('movie', 6).sort()).toEqual(['엽기적인그녀', '인사이드아웃', '이웃집토토로'].sort());
		expect(ws.filter((w) => chosungOf(w)[0] === 'ㅇ').length).toBe(16);
		expect(ws.filter((w) => chosungOf(w)[0] === 'ㄱ').length).toBe(12);
		expect(ws.filter((w) => w.includes('의')).sort()).toEqual(['왕의남자', '서울의봄', '살인의추억', '반지의제왕'].sort());
		expect(ending('movie', '량').sort()).toEqual(['명량', '노량'].sort());
	});

	it('속담: 51개 · 어절 셋 25 · 둘 7 · 넷 이상 19 · 여섯 글자 16 · 여덟 이상 23 · 「다」 23 · ㄱ 9 · ㅅ ㅂ 8 · 떡 4', () => {
		const ws = words('proverb');
		expect(ws.length).toBe(51);
		const eo = (w: string) => shownWord(w).split(' ').length;
		expect([2, 3].map((n) => ws.filter((w) => eo(w) === n).length)).toEqual([7, 25]);
		expect(ws.filter((w) => eo(w) >= 4).length).toBe(19);
		expect(byLen('proverb', 6).length).toBe(16);
		expect(ws.filter((w) => w.length >= 8).length).toBe(23);
		expect(ending('proverb', '다').length).toBe(23);
		expect(['ㄱ', 'ㅅ', 'ㅂ'].map((k) => ws.filter((w) => chosungOf(w)[0] === k).length)).toEqual([9, 8, 8]);
		expect(ws.filter((w) => w.includes('떡')).sort()).toEqual(['누워서떡먹기', '그림의떡', '미운놈떡하나더준다', '남의떡이더커보인다'].sort());
	});

	it('드라마: 60개 · 「의」로 이은 제목 11 · 글자 수 2:7 3:6 4:12 5:15 6:11 · 일곱 이상 9 · 아홉 1 · 여덟 3 · ㅅ 10 ㄱ 7 ㅇ 7', () => {
		const ws = words('drama');
		expect(ws.length).toBe(60);
		const ui = ['태양의후예', '사랑의불시착', '눈물의여왕', '나의아저씨', '비밀의숲', '파리의연인', '나의해방일지', '우리들의블루스', '천국의계단', '신사의품격', '아내의유혹'];
		expect(ui.every((w) => ws.includes(w))).toBe(true);
		expect(ws.filter((w) => w.includes('의') && !ui.includes(w))).toEqual(['슬기로운의사생활']);
		expect([2, 3, 4, 5, 6].map((n) => byLen('drama', n).length)).toEqual([7, 6, 12, 15, 11]);
		expect(byLen('drama', 2).sort()).toEqual(['미생', '킹덤', '무빙', '주몽', '허준', '환혼', '연인'].sort());
		expect(ws.filter((w) => w.length >= 7).length).toBe(9);
		expect(ws.filter((w) => w.length === 9)).toEqual(['이상한변호사우영우']);
		expect(ws.filter((w) => w.length === 8).sort()).toEqual(['슬기로운의사생활', '스물다섯스물하나', '김비서가왜그럴까'].sort());
		expect(['ㅅ', 'ㄱ', 'ㅇ'].map((k) => ws.filter((w) => chosungOf(w)[0] === k).length)).toEqual([10, 7, 7]);
	});

	it('곤충: 52개 · 벌레 7 · 나비 · 잠자리 · 벌 3씩 · 글자 수 2:12 3:18 4:19 5:3 · ㅂ 9 ㅁ 8 · ㄸ 6 · 초성 겹침은 나비 · 나방뿐', () => {
		const ws = words('insect');
		expect(ws.length).toBe(52);
		expect(['벌레', '나비', '잠자리', '벌'].map((k) => ws.filter((w) => w.endsWith(k)).length)).toEqual([7, 3, 3, 3]);
		expect([2, 3, 4, 5].map((n) => byLen('insect', n).length)).toEqual([12, 18, 19, 3]);
		expect(['ㅂ', 'ㅁ'].map((k) => ws.filter((w) => chosungOf(w)[0] === k).length)).toEqual([9, 8]);
		expect(ws.filter((w) => chosungOf(w).includes('ㄸ')).sort()).toEqual(['메뚜기', '쇠똥구리', '귀뚜라미', '딱정벌레', '땅강아지', '깔따구'].sort());
		const by = new Map<string, string[]>();
		for (const w of ws) by.set(chosungOf(w), [...(by.get(chosungOf(w)) ?? []), w]);
		expect([...by.values()].filter((g) => g.length > 1)).toEqual([['나비', '나방']]);
	});

	it('꽃: 60개 · 꽃 16 · 화 11 · 초 4 · 글자 수 2:19 3:28 4:11 5:2 · 외래어 11 · 초성 겹침 넷', () => {
		const ws = words('flower');
		expect(ws.length).toBe(60);
		expect(['꽃', '화', '초'].map((k) => ending('flower', k).length)).toEqual([16, 11, 4]);
		expect([2, 3, 4, 5].map((n) => byLen('flower', n).length)).toEqual([19, 28, 11, 2]);
		expect(byLen('flower', 5)).toEqual(['에델바이스', '포인세티아']);
		const foreign = ['튤립', '코스모스', '카네이션', '팬지', '라일락', '라벤더', '데이지', '프리지어', '히아신스', '에델바이스', '포인세티아'];
		expect(foreign.filter((w) => !ws.includes(w))).toEqual([]);
		expect(foreign.length).toBe(11);
		const by = new Map<string, string[]>();
		for (const w of ws) by.set(chosungOf(w), [...(by.get(chosungOf(w)) ?? []), w]);
		expect([...by.values()].filter((g) => g.length > 1)).toEqual([['벚꽃', '붓꽃', '분꽃'], ['목련', '모란'], ['매화', '목화'], ['수선화', '상사화']]);
	});
});

// 위 검사는 데이터만 센다. 글이 그 숫자를 실제로 말하고 있는지도 묶어 둔다 —
// 데이터가 바뀌어 위를 고칠 때 글을 같이 고치게 하려는 것이다
describe('글이 위 수치를 그대로 적고 있다', () => {
	const guide = (slug: string) => CHOSUNG_CATEGORIES.find((c) => c.slug === slug)!.guide.body;
	const extra = (slug: string) => [...MATCH_KINDS, ...MATCH_LEVELS].find((k) => k.slug === slug)!.extra.body;
	it.each([
		[guide('animal'), ['103개 중 19개', '두 글자가 46개, 세 글자가 47개']],
		[guide('food'), ['스물여섯 개', '세 글자가 47개', '두 글자가 30개']],
		[guide('fruit-vegetable'), ['83개 중 48개', '103개 중 46개', '과일이 37개, 채소가 44개', '「추」가 여덟']],
		[guide('country'), ['「아」로 끝나는 나라가 열둘', '「국」이 여섯', '「드」가 여섯']],
		[guide('idiom'), ['79개는', 'ㅇ인 것이 21개']],
		[guide('snack'), ['71개 가운데 세 글자가 38개', '7개(', '9개(', '든 과자가 15개']],
		[guide('movie'), ['85개', '두 글자가 18개', '네 글자가 28개', '다섯 글자 이상이 20개', 'ㅇ이 16개', 'ㄱ이 12개']],
		[guide('proverb'), ['속담 51개는 낱말이 셋인 것이 25개', '둘인 것이 7개', '넷 이상인 것이 19개', '여섯 글자가 16개', '여덟 글자 이상인 긴 속담이 23개', '51개 가운데 23개가 「다」로 끝나요', 'ㄱ이 9개', 'ㅅ과 ㅂ이 8개씩', '「떡」이 든 속담도 4개']],
		[guide('drama'), ['드라마 60개 가운데 11개가 「의」로 두 낱말을 이은 제목이에요', '다섯 글자가 15개로 가장 많고, 네 글자가 12개, 여섯 글자가 11개예요', '미생, 킹덤, 무빙, 주몽, 허준, 환혼, 연인 7개이고, 세 글자는 6개예요', '일곱 글자 이상인 긴 제목은 9개예요', '아홉 글자는 이상한 변호사 우영우 하나뿐이고', '슬기로운 의사생활, 스물다섯 스물하나, 김비서가 왜 그럴까 셋이에요', 'ㅅ이 10개로 가장 많고 ㄱ과 ㅇ이 7개씩']],
		[guide('insect'), ['곤충 52개', '것이 일곱(', '것이 셋씩', '16개, 세 개에 하나꼴', '네 글자가 19개로 가장 많고 세 글자가 18개, 두 글자가 12개, 다섯 글자가 3개', 'ㅂ이 9개, ㅁ이 8개']],
		[guide('flower'), ['꽃 60개', '「꽃」으로 끝나는 것이 16개, 「화」로 끝나는 것이 11개, 「초」로 끝나는 것이 4개', '31개로 절반이 넘어요', '세 글자가 28개로 가장 많고, 두 글자가 19개, 네 글자가 11개', '포인세티아 2개', '이름도 11개']],
		[extra('self'), ['293문제', '36번씩', '21번', '190개', '103개']],
		[extra('transfer'), ['237문제', '106번', '43번', '46번', '38번씩', '171문제', '98번', '73번', '66번']],
		[extra('operator'), ['211문제 중 152문제', '59문제', '71번', '23번', '22번', '13번', '10번']],
		[extra('hard'), ['160문제', '10부터 19', '18이 40번, 19가 30번, 17이 20번']]
	])('%#', (text, phrases) => {
		for (const ph of phrases) expect(text, ph).toContain(ph);
	});
});
