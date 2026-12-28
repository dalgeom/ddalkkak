import { describe, expect, it } from 'vitest';
import { displayChoices, isCorrectText } from './game';
import { PROBLEMS as problems } from './problems';
import { WRONG_NOTES, wrongNote } from './wrongNotes';

const rows = Object.entries(WRONG_NOTES).flatMap(([id, m]) => Object.entries(m).map(([wrong, note]) => ({ id, wrong, note })));

describe('흔한 오답 까닭', () => {
	it.each(rows)('$id 「$wrong」는 정답이 아니고 문구에 정답이 없다', ({ id, wrong, note }) => {
		const p = problems.find((x) => x.id === id)!;
		expect(p, id).toBeTruthy();
		expect(wrongNote(p, wrong)).toBe(note);
		if (p.type === 'choice') {
			// 화면은 보기를 섞어 보여 준다 — 섞인 문제로 본다
			const d = displayChoices(p);
			const at = d.choices!.indexOf(wrong);
			expect(at).toBeGreaterThanOrEqual(0);
			expect(at).not.toBe(d.answerIndex);
			expect(note).not.toContain(p.choices![p.answerIndex!]);
		} else {
			expect(isCorrectText(p, wrong)).toBe(false);
			// 앞뒤가 숫자 · 점 · 쌍점이 아닌 자리에 정답이 통째로 있으면 실패
			const words = note.split(/[^0-9.:가-힣]+/).flatMap((w) => [w, w.replace(/[가-힣]+/g, '')]);
			for (const a of p.answers!) expect(words).not.toContain(a);
		}
	});

	it('단위를 붙여 써도 찾고, 적지 않은 오답 · 문제에는 말하지 않는다', () => {
		const get = (id: string) => problems.find((x) => x.id === id)!;
		expect(wrongNote(get('cal-swapped-hands'), '7시 25분')).toMatch(/짧은바늘/);
		expect(wrongNote(get('sh-corner-cut'), '3개')).toMatch(/꼭짓점/);
		expect(wrongNote(get('nm-4100-trap'), '1234')).toBeNull();
		expect(wrongNote(problems.find((x) => !WRONG_NOTES[x.id])!, '3')).toBeNull();
	});
});
