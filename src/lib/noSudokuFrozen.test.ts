/**
 * 상식 칸 판 박제(12/10) — 12/15(20802)부터 5번 칸 상식을 쌓기나무로 바꾼다.
 * 그 앞날(20789 ~ 20801)은 이미 공개됐거나 미리 풀어 본 날이라 그대로여야 한다. 바꾸기 전 코드로 뽑은 줄을 박제해 대조한다.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { assembleDayQueue } from './dayview';
import { NO_SUDOKU_DAY } from './game';

const FIXTURE = join(__dirname, 'daily-nosudoku-frozen.json');
const LAST_DAY = 20801;
type Row = [string, number, number];

function computeDay(day: number): Row[] {
	return assembleDayQueue(day).map((q) => [q.kind, q.bonus ? 1 : 0, q.index]);
}

describe('상식 칸 판 박제 — 20789~20801은 한 칸도 바뀌지 않는다', () => {
	it('픽스처의 모든 날이 현재 코드와 같다', () => {
		if (!existsSync(FIXTURE)) {
			const out: Record<string, Row[]> = {};
			for (let d = NO_SUDOKU_DAY; d <= LAST_DAY; d++) out[d] = computeDay(d);
			writeFileSync(FIXTURE, JSON.stringify(out));
		}
		const frozen: Record<string, Row[]> = JSON.parse(readFileSync(FIXTURE, 'utf-8'));
		expect(Object.keys(frozen).length).toBe(LAST_DAY - NO_SUDOKU_DAY + 1);
		for (const [day, rows] of Object.entries(frozen)) expect(computeDay(Number(day)), `day ${day}`).toEqual(rows);
	});
});
