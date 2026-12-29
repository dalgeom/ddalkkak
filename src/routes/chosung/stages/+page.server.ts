import { CHOSUNG_STAGES, chosungStageWords } from '$lib/chosungStages';
import { chosungOf } from '$lib/chosung';

export const prerender = true;

/** 단계마다 두 글자 낱말 · 초성이 겹치는 낱말이 얼마나 되는지(12/29) — 글의 숫자가 은행과 어긋나지 않게 여기서 센다 */
function tierStats() {
	const words = CHOSUNG_STAGES.flatMap((s) => (chosungStageWords(s.key) ?? []).map((w) => ({ tier: s.tier, word: w.word })));
	const twins = new Map<string, Set<string>>();
	for (const { word } of words) {
		const k = chosungOf(word);
		twins.set(k, (twins.get(k) ?? new Set()).add(word));
	}
	return [1, 2, 3, 4].map((tier) => {
		const ws = words.filter((w) => w.tier === tier);
		const pct = (n: number) => Math.round((n / ws.length) * 100);
		return { tier, n: ws.length, short: pct(ws.filter((w) => w.word.length <= 2).length), twin: pct(ws.filter((w) => twins.get(chosungOf(w.word))!.size > 1).length) };
	});
}

export function load() {
	return { stages: CHOSUNG_STAGES.map(({ key, tier, inTier }) => ({ key, tier, inTier })), stats: tierStats() };
}
