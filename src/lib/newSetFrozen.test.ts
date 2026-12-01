/**
 * 새 구성 첫 판 박제(12/1) — 12/2(20789)부터 5번 칸 미니 스도쿠를 상식으로 바꾼다.
 * 그 앞날(20781 ~ 20788)은 이미 공개된 날이라 아카이브 · 지난 기록이 그대로여야 한다. 바꾸기 전 코드로 뽑은 줄을 박제해 대조한다.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { assembleDayQueue } from './dayview';
import { NEW_SET_DAY } from './game';

const FIXTURE = join(__dirname, 'daily-newset-frozen.json');
const LAST_DAY = 20788;
type Row = [string, number, number];

function computeDay(day: number): Row[] {
	return assembleDayQueue(day).map((q) => [q.kind, q.bonus ? 1 : 0, q.index]);
}

describe('새 구성 첫 판 박제 — 20781~20788은 한 칸도 바뀌지 않는다', () => {
	it('픽스처의 모든 날이 현재 코드와 같다', () => {
		if (!existsSync(FIXTURE)) {
			const out: Record<string, Row[]> = {};
			for (let d = NEW_SET_DAY; d <= LAST_DAY; d++) out[d] = computeDay(d);
			writeFileSync(FIXTURE, JSON.stringify(out));
		}
		const frozen: Record<string, Row[]> = JSON.parse(readFileSync(FIXTURE, 'utf-8'));
		expect(Object.keys(frozen).length).toBe(LAST_DAY - NEW_SET_DAY + 1);
		for (const [day, rows] of Object.entries(frozen)) expect(computeDay(Number(day)), `day ${day}`).toEqual(rows);
	});
});
