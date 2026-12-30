import { describe, it, expect } from 'vitest';
import { articleBySlug } from './articles';
import { anglesAt, timesFor, timeText, degText, CLOCK_PICKS } from './clockAngle';

const at = (h: number, m: number) => anglesAt((h % 12) * 60 + m).gap;

describe('시계 각도 계산기', () => {
	it('글에 적힌 값과 같다', () => {
		expect(at(6, 0)).toBe(180);
		expect(at(6, 30)).toBe(15);
		expect(at(3, 30)).toBe(75);
		expect(at(3, 15)).toBe(7.5);
		expect(at(9, 30)).toBe(105);
		expect(at(12, 30)).toBe(165);
		expect(at(11, 11)).toBe(90.5); // 269.5 → 360에서 뺀 값
	});
	it('겹치는 때와 반대쪽을 볼 때는 12시간에 11번, 나머지 각도는 22번', () => {
		expect(timesFor(0)).toHaveLength(11);
		expect(timesFor(180)).toHaveLength(11);
		for (const d of [0.5, 13, 15, 75, 90, 179.5]) expect(timesFor(d), `${d}`).toHaveLength(22);
	});
	it('찾은 시각을 다시 재면 그 각도가 나온다', () => {
		for (const d of [0, 13, 15, 90, 180]) for (const s of timesFor(d)) expect(anglesAt(s / 60).gap).toBeCloseTo(d, 1);
		expect(timesFor(15)).toContain(6.5 * 3600);
		expect(timesFor(90)).toContain(3 * 3600);
	});
	it('글자 모양', () => {
		expect(timeText(0)).toBe('12시');
		expect(timeText(6.5 * 3600)).toBe('6시 30분');
		expect(timeText(3927)).toBe('1시 5분 27초');
		expect(degText(7.5)).toBe('7.5도');
		expect(degText(90)).toBe('90도');
		expect(CLOCK_PICKS.map((t) => `${timeText(t * 60)} ${degText(anglesAt(t).gap)}`)).toEqual([
			'3시 90도', '3시 15분 7.5도', '3시 30분 75도', '3시 40분 130도', '6시 15분 97.5도', '6시 30분 15도', '9시 30분 105도', '12시 30분 165도'
		]);
	});
	it('글에 적은 겹치는 시각 열한 개가 계산과 같다', () => {
		const body = articleBySlug('clock-angle')!.body;
		for (const s of timesFor(0)) expect(body).toContain(timeText(s));
	});
});
