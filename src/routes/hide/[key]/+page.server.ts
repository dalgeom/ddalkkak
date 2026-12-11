import { error } from '@sveltejs/kit';
import { HIDE_STAGES } from '$lib/hideStages';
import { hideStage } from '$lib/hide';
import type { EntryGenerator } from './$types';

// 판 주소는 「단계-번째」(2-3 = 쉬움 3판). 풀숲은 씨앗에서 만들어 판마다 늘 같다(hide.ts hideStage)
export const prerender = true;
export const entries: EntryGenerator = () => HIDE_STAGES.map((s) => ({ key: s.key }));

export function load({ params }) {
	const st = HIDE_STAGES.find((s) => s.key === params.key);
	if (!st) error(404, 'Not found');
	return { key: st.key, tier: st.tier, inTier: st.inTier, stages: HIDE_STAGES, problems: hideStage(st.tier, st.inTier) };
}
