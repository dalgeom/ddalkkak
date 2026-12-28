import { describe, it, expect } from 'vitest';
import { CHOSUNG_TOTAL, isRepeat, chosungOf, isCorrect, collisionsOf, CHOSUNG_WORDS, CHOSUNG_BATCHES, SPACED } from './chosung';
import { CHOSUNG_CATEGORIES } from './data/chosung';
import { load } from '../routes/chosung/[slug]/+page.server';

const byWord = (w: string) => CHOSUNG_WORDS.find((x) => x.word === w)!;

describe('초성 뽑기', () => {
	it('음절마다 초성, 된소리도 그대로', () => {
		expect(chosungOf('떡볶이')).toBe('ㄸㅂㅇ');
		expect(chosungOf('짜장면')).toBe('ㅉㅈㅁ');
		expect(chosungOf('고슴도치')).toBe('ㄱㅅㄷㅊ');
	});
});

describe('낱말 데이터', () => {
	it('낱말은 한글 음절만, 분야 안에서 중복 없음', () => {
		for (const c of CHOSUNG_CATEGORIES) {
			const ws = c.words.map((w) => w[0]);
			expect(new Set(ws).size, c.slug).toBe(ws.length);
			for (const w of ws) expect(w, `${c.slug}/${w}`).toMatch(/^[가-힣]{2,}$/);
		}
	});

	it('힌트가 정답 낱말을 그대로 품지 않는다', () => {
		for (const w of CHOSUNG_WORDS) expect(w.hint.includes(w.word), w.word).toBe(false);
	});

	it('분야 페이지의 대표 낱말은 그 분야에 실제로 있고, 「어디서 막히나」가 하나씩 붙어 있다', () => {
		for (const c of CHOSUNG_CATEGORIES) {
			expect(c.featured.length, c.slug).toBe(10);
			expect(Object.keys(c.featuredWhy).sort(), c.slug).toEqual([...c.featured].sort());
			for (const f of c.featured) expect(c.words.some((w) => w[0] === f), `${c.slug}/${f}`).toBe(true);
		}
	});

	it('슬러그가 겹치지 않는다', () => {
		const s = CHOSUNG_CATEGORIES.map((c) => c.slug);
		expect(new Set(s).size).toBe(s.length);
	});

	// 사자성어는 전부 네 글자다 — 분야 소개가 그렇게 말한다
	it('사자성어는 네 글자', () => {
		for (const w of CHOSUNG_WORDS.filter((x) => x.category === 'idiom')) expect(w.word.length, w.word).toBe(4);
	});

	it('분야 소개가 예로 든 겹침이 실제로 겹친다', () => {
		const has = (slug: string, a: string, b: string) =>
			collisionsOf(slug).some((g) => g.words.includes(a) && g.words.includes(b));
		expect(has('animal', '고래', '기린')).toBe(true);
		expect(has('animal', '여우', '악어')).toBe(true);
		expect(has('food', '김치', '곱창')).toBe(true);
		expect(has('fruit-vegetable', '감자', '가지')).toBe(true);
		expect(has('fruit-vegetable', '사과', '생강')).toBe(true);
		expect(has('fruit-vegetable', '오이', '우엉')).toBe(true);
		expect(has('country', '미국', '몽골')).toBe(true);
	});
});

describe('채점', () => {
	it('정답·띄어쓰기·다른 표기', () => {
		expect(isCorrect(byWord('떡볶이'), '떡볶이')).toBe(true);
		expect(isCorrect(byWord('떡볶이'), ' 떡 볶이 ')).toBe(true);
		expect(isCorrect(byWord('돈가스'), '돈까스')).toBe(true);
		expect(isCorrect(byWord('튀르키예'), '터키')).toBe(true);
		expect(isCorrect(byWord('떡볶이'), '떡국')).toBe(false);
		expect(isCorrect(byWord('떡볶이'), '')).toBe(false);
	});

	it('같은 분야에서 초성이 같은 낱말도 정답, 다른 분야 낱말은 아니다', () => {
		expect(isCorrect(byWord('고래'), '기린')).toBe(true);
		expect(isCorrect(byWord('감자'), '가지')).toBe(true);
		// 사과(과일·채소)와 초성이 같아도 다른 분야의 낱말이면 받지 않는다 — 양성 대조로 같은 분야 생강은 받는다
		expect(isCorrect(byWord('사과'), '생강')).toBe(true);
		expect(isCorrect(byWord('사자'), '사과')).toBe(false);
	});
});

describe('초성 묶음', () => {
	it('마지막 묶음의 수가 분야 낱말 수와 같다(새 낱말을 묶음에 안 넣고 빠뜨리지 않게)', () => {
		const last = CHOSUNG_BATCHES[CHOSUNG_BATCHES.length - 1].counts;
		for (const c of CHOSUNG_CATEGORIES) expect(last[c.slug], c.slug).toBe(c.words.length);
		expect(new Set(CHOSUNG_WORDS.map((w) => w.category + w.word)).size).toBe(CHOSUNG_WORDS.length);
	});
});

describe('곤충 분야(12/23)', () => {
	it('동물과 겹치는 열 낱말은 되풀이로 표시되고, 총수는 한 번만 센다', () => {
		const rep = CHOSUNG_WORDS.filter(isRepeat);
		expect(rep.map((w) => w.category)).toEqual(Array(10).fill('insect'));
		expect(CHOSUNG_WORDS.length).toBe(811);
		expect(CHOSUNG_TOTAL).toBe(801);
	});
	it('쪽에 실리는 낱말은 30개 이하', () => {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const d = load({ params: { slug: 'insect' } } as any)!;
		expect(new Set([...d.items.map((x) => x.word), ...d.byLength.flatMap((g) => g.words.map((x) => x.word))]).size).toBeLessThanOrEqual(30);
	});
	it('나방 문제에 나비를 쳐도, 쇠똥구리에 소똥구리를 쳐도 맞다', () => {
		const w = (x: string) => CHOSUNG_WORDS.find((y) => y.category === 'insect' && y.word === x)!;
		expect(isCorrect(w('나방'), '나비')).toBe(true);
		expect(isCorrect(w('쇠똥구리'), '소똥구리')).toBe(true);
	});
});

describe('꽃 분야(12/28)', () => {
	it('쪽에 실리는 낱말은 25개로 절반을 넘지 않는다', () => {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const d = load({ params: { slug: 'flower' } } as any)!;
		expect(d.byLength.map((g) => g.label)).toEqual(['두 글자 꽃 이름', '세 글자 꽃 이름', '네 글자 꽃 이름']);
		expect(new Set([...d.items.map((x) => x.word), ...d.byLength.flatMap((g) => g.words.map((x) => x.word))]).size).toBe(25);
	});
	it('봉숭아 · 프리지아로 써도 맞고, 벚꽃 문제에 붓꽃을 쳐도 맞다', () => {
		const w = (x: string) => CHOSUNG_WORDS.find((y) => y.category === 'flower' && y.word === x)!;
		expect(isCorrect(w('봉선화'), '봉숭아')).toBe(true);
		expect(isCorrect(w('프리지어'), '프리지아')).toBe(true);
		expect(isCorrect(w('벚꽃'), '붓꽃')).toBe(true);
		expect(isCorrect(w('벚꽃'), '장미')).toBe(false);
	});
});

describe('띄어 보이는 낱말', () => {
	it('띄어 쓴 글자를 빼면 원래 낱말이고, 그 낱말은 은행에 있다', () => {
		const all = new Set(CHOSUNG_WORDS.flatMap((w) => [w.word, ...w.alts]));
		for (const [k, v] of Object.entries(SPACED)) {
			expect(v.replace(/[\s,]/g, '')).toBe(k);
			expect(all.has(k)).toBe(true);
		}
	});
});
