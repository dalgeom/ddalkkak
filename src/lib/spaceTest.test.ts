import { describe, it, expect } from 'vitest';
import { netShape } from './cubeStages';
import { SPACE_QS, spaceGrade, type SpaceQ } from './spaceTest';

function problems(qs: SpaceQ[]): string[] {
	const out: string[] = [];
	if (qs.length !== 10) out.push(`문제 수 ${qs.length}`);
	qs.forEach((q, i) => {
		if (q.kind !== (i % 2 === 0 ? 'stack' : 'cube')) out.push(`${i + 1}번 순서`);
		if (q.kind === 'stack' && (q.p.ask !== 'count' || q.p.ans < 3)) out.push(`${i + 1}번 쌓기나무 개수 문제 아님`);
	});
	const cubes = qs.filter((q) => q.kind === 'cube').map((q) => q.p);
	if (cubes.filter((p) => netShape(p) === '1-4-1').length !== 3) out.push('전개도 십자 셋 아님');
	if (new Set(cubes.map((p) => p.net.rows.join('/') + p.answer + JSON.stringify(p.options))).size !== cubes.length) out.push('전개도 중복');
	return out;
}

describe('공간지각 테스트', () => {
	it('쌓기나무 5 · 전개도 5 번갈아, 전개도는 십자 셋', () => {
		expect(problems(SPACE_QS)).toEqual([]);
	});

	it('검사기가 실제로 깨진 줄을 잡는다(양성 대조)', () => {
		expect(problems([SPACE_QS[1], ...SPACE_QS.slice(1)]).some((p) => p.includes('순서'))).toBe(true);
		expect(problems(SPACE_QS.slice(0, 9)).some((p) => p.includes('문제 수'))).toBe(true);
	});

	it('쌓기나무는 뒤로 갈수록 나무가 많아지거나 세 방향 그림이 된다', () => {
		const s = SPACE_QS.filter((q) => q.kind === 'stack').map((q) => q.p);
		expect(s[4].kind).toBe('views');
		expect(s[0].kind).toBe('iso');
	});

	it('등급은 0~10점 모두 문구가 있다', () => {
		for (let s = 0; s <= 10; s++) expect(spaceGrade(s).title.length).toBeGreaterThan(0);
	});
});
