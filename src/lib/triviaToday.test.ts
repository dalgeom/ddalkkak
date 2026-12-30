import { describe, it, expect } from 'vitest';
import { GRADES, PER_GRADE, bannedOn, pickTrivia, triviaToday } from './triviaToday';
import { kstDayNumber } from './game';

const FROM = kstDayNumber(Date.parse('2026-12-30T12:00:00+09:00'));
const DAYS = Array.from({ length: 180 }, (_, i) => FROM + i);
const ids = (day: number) => triviaToday(day).map((t) => t.id);

describe('/trivia 날마다 바뀌는 20문제(12/30)', () => {
	it('180일 동안 하루 20개, 난이도마다 5개, 같은 난이도 안에서 분야가 안 겹친다', () => {
		for (const d of DAYS) {
			const p = triviaToday(d);
			expect(new Set(p.map((t) => t.id)).size).toBe(20);
			for (const g of GRADES) {
				const five = p.filter((t) => t.grade === g);
				expect(five.length).toBe(PER_GRADE);
				expect(new Set(five.map((t) => t.category)).size).toBe(PER_GRADE);
			}
			expect(p.every((t) => t.type === 'choice')).toBe(true);
		}
	});

	it('180일 동안 그날 · 다음 날 「오늘의 10문제」와 겹치지 않는다', () => {
		let banned = 0;
		for (const d of DAYS) {
			const b = bannedOn(d);
			banned += b.size;
			expect(ids(d).filter((x) => b.has(x))).toEqual([]);
		}
		expect(banned).toBeGreaterThan(180); // 뺄 것이 실제로 있었다(빈 목록이면 위 확인이 헛돈다)
	});

	it('그날 낼 문제를 일부러 막으면 다른 문제로 갈아 끼운다', () => {
		const plain = pickTrivia(FROM, new Set());
		const ban = new Set([plain[0].id, plain[7].id]);
		const swapped = pickTrivia(FROM, ban);
		expect(swapped.length).toBe(20);
		expect(swapped.filter((t) => ban.has(t.id))).toEqual([]);
		expect(swapped.filter((t) => plain.includes(t)).length).toBe(18);
	});

	it('같은 날은 같은 20문제, 다음 날은 다른 20문제', () => {
		expect(ids(FROM)).toEqual(pickTrivia(FROM, bannedOn(FROM)).map((t) => t.id));
		expect(ids(FROM + 1).filter((x) => ids(FROM).includes(x))).toEqual([]);
	});

	it('같은 문제는 적어도 14일 뒤에야 다시 나온다', () => {
		const last = new Map<string, number>();
		let min = Infinity;
		for (const d of DAYS) for (const x of ids(d)) {
			if (last.has(x)) min = Math.min(min, d - last.get(x)!);
			last.set(x, d);
		}
		console.log(`다시 나오는 가장 짧은 간격 ${min}일, 180일에 쓴 문제 ${last.size}개`);
		expect(min).toBeGreaterThanOrEqual(14);
	});
});
