import { describe, it, expect } from 'vitest';
import { VOCAB_PAIRS, VOCAB_QS, vocabGrade, type VocabQ } from './vocabTest';

function problems(qs: VocabQ[]): string[] {
	const out: string[] = [];
	const pos = [0, 0, 0, 0];
	for (const q of qs) {
		if (q.choices.length !== 4) out.push(`${q.word}: 보기 4개 아님`);
		if (new Set(q.choices).size !== q.choices.length) out.push(`${q.word}: 보기 중복`);
		if (q.answer < 0 || q.answer > 3) out.push(`${q.word}: 정답 번호`);
		else pos[q.answer]++;
		if (!q.example.includes(`**${q.word.replace(/하?다$/, '')}`)) out.push(`${q.word}: 예문에 굵은 낱말 없음`);
		const plain = q.example.replace(/\*\*/g, '');
		if (plain.includes(q.choices[q.answer])) out.push(`${q.word}: 예문에 정답이 그대로 있음`);
		if (!q.src) out.push(`${q.word}: 출처 없음`);
		if (q.note.length < 30) out.push(`${q.word}: 해설이 짧음`);
	}
	if (qs.length !== 20) out.push(`문제 수 ${qs.length}`);
	if (pos.some((n) => n !== qs.length / 4)) out.push(`정답 자리 고르지 않음 ${pos.join(',')}`);
	if (new Set(qs.map((q) => q.word)).size !== qs.length) out.push('낱말 중복');
	return out;
}

describe('어휘력 테스트', () => {
	it('20문제 · 정답 자리 넷에 다섯씩 · 보기 · 예문 · 출처가 바르다', () => {
		expect(problems(VOCAB_QS)).toEqual([]);
	});

	it('검사기가 실제로 깨진 문제를 잡는다(양성 대조)', () => {
		const broken = VOCAB_QS.map((q, i) => (i === 0 ? { ...q, answer: 1 } : q));
		expect(problems(broken).some((p) => p.includes('정답 자리'))).toBe(true);
		const leak = VOCAB_QS.map((q, i) => (i === 0 ? { ...q, example: '**금일**은 오늘이다.' } : q));
		expect(problems(leak).some((p) => p.includes('정답이 그대로'))).toBe(true);
	});

	it('헷갈리는 짝에 테스트 낱말이 섞이지 않는다(12/30)', () => {
		const leak = (text: string) => VOCAB_QS.filter((q) => text.includes(q.word.replace(/하?다$/, ''))).map((q) => q.word);
		for (const p of VOCAB_PAIRS) {
			expect(leak(p.a + ' ' + p.b + ' ' + p.body)).toEqual([]);
			expect(p.body).toContain(`${p.a}(`);
			expect(p.body).toContain(`${p.b}(`);
		}
		// 양성 대조 — 테스트 낱말이 들어가면 잡는다
		expect(leak('금일 마감')).toEqual(['금일']);
	});

	it('등급은 0~20점 모두 문구가 있다', () => {
		for (let s = 0; s <= 20; s++) expect(vocabGrade(s).title.length).toBeGreaterThan(0);
	});
});
