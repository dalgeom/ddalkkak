import { describe, it, expect } from 'vitest';
import { makeLayout, checkLayout, parseInput, hideAnswer, type Layout } from './crosswordMake';

const WORDS = ['사과나무', '나비', '무지개', '비행기', '개나리', '과자', '기차', '자동차'];

describe('makeLayout', () => {
	const l = makeLayout(WORDS, 1);

	it('규칙 위반이 없다(다시 읽으면 놓은 낱말만 나온다 · 붙은 칸 없음)', () => {
		expect(checkLayout(l)).toEqual([]);
	});

	it('넣은 낱말이 모두 판에 들어간다', () => {
		expect(l.words.map((w) => w.word).sort()).toEqual([...WORDS].sort());
		expect(l.crosses).toBeGreaterThanOrEqual(4);
	});

	it('엇갈린 칸은 두 낱말이 같은 글자를 쓴다', () => {
		const seen = new Map<number, string>();
		for (const w of l.words)
			w.cells.forEach((i, k) => {
				const ch = w.word[k];
				if (seen.has(i)) expect(seen.get(i)).toBe(ch);
				seen.set(i, ch);
				expect(l.cells[i]).toBe(ch);
			});
		expect(l.words.some((a) => l.words.some((b) => a !== b && a.cells.some((i) => b.cells.includes(i))))).toBe(true);
	});

	it('같은 시드면 같은 판', () => {
		expect(makeLayout(WORDS, 1)).toEqual(l);
	});

	it('번호는 위→아래 · 왼→오른 순서로 1부터', () => {
		const starts = [...new Set(l.words.map((w) => w.cells[0]))].sort((a, b) => a - b);
		starts.forEach((i, k) => expect(l.numbers[i]).toBe(k + 1));
	});

	it('같은 글자가 없는 낱말은 한 칸 띄워 따로 놓는다(대각선으로도 닿지 않음)', () => {
		const m = makeLayout(['사과나무', '나비', '토끼풀'], 1);
		expect(m.words.map((w) => w.word).sort()).toEqual(['나비', '사과나무', '토끼풀']);
		expect(checkLayout(m)).toEqual([]);
		const t = m.words.find((w) => w.word === '토끼풀')!;
		const others = new Set(m.words.filter((w) => w !== t).flatMap((w) => w.cells));
		for (const i of t.cells) {
			const r = Math.floor(i / m.cols), c = i % m.cols;
			for (let dr = -1; dr <= 1; dr++)
				for (let dc = -1; dc <= 1; dc++) {
					const rr = r + dr, cc = c + dc;
					if (rr >= 0 && cc >= 0 && rr < m.rows && cc < m.cols) expect(others.has(rr * m.cols + cc)).toBe(false);
				}
		}
	});

	it('같은 음절이 거의 없는 15개(과일)도 모두 놓는다', () => {
		const F = ['사과', '바나나', '포도', '딸기', '수박', '참외', '복숭아', '키위', '레몬', '파인애플', '망고', '자두', '블루베리', '오렌지', '석류'];
		const m = makeLayout(F, 1);
		expect(m.words.length).toBe(15);
		expect(checkLayout(m)).toEqual([]);
	});

	it('양성 대조 — 낱말 옆에 글자를 붙이면 검사기가 잡는다', () => {
		const bad: Layout = structuredClone(l);
		const w = bad.words.find((x) => x.dir === 'across')!;
		const below = w.cells[0] + bad.cols;
		// 판이 한 줄이면 이 대조가 성립하지 않으니 먼저 확인
		expect(bad.rows).toBeGreaterThan(1);
		const free = w.cells.map((i) => i + bad.cols).find((i) => i < bad.cells.length && bad.cells[i] === null) ?? below;
		bad.cells[free] = '가';
		expect(checkLayout(bad).length).toBeGreaterThan(0);
	});
});

describe('parseInput', () => {
	it('한 줄에 하나 · 「낱말: 열쇠」 · 잘못된 줄 · 겹침', () => {
		const r = parseInput('사과: 빨간 과일\n나비\n\nabc\n사과\n가나다라마바사아자\n 기차 :  칙칙폭폭 ');
		expect(r.items).toEqual([
			{ word: '사과', clue: '빨간 과일' },
			{ word: '나비', clue: '' },
			{ word: '기차', clue: '칙칙폭폭' }
		]);
		expect(r.bad).toEqual(['abc', '가나다라마바사아자']);
	});

	it('15개까지만 받는다', () => {
		const many = Array.from({ length: 20 }, (_, i) => String.fromCharCode(0xac00 + i * 28) + '나').join('\n');
		const r = parseInput(many);
		expect(r.items.length).toBe(15);
		expect(r.over).toBe(5);
	});
});

describe('hideAnswer', () => {
	it('뜻풀이 속 답 낱말을 ○로 가린다', () => {
		expect(hideAnswer('사과나무의 열매. 사과는 빨갛다.', '사과')).toBe('○○나무의 열매. ○○는 빨갛다.');
	});
});
