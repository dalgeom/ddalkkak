import { error } from '@sveltejs/kit';
import { BEE_STAGES } from '$lib/beeStages';
import { beeStage } from '$lib/bee';
import type { EntryGenerator } from './$types';

// 판 주소는 「단계-번째」(2-3 = 쉬움 3판). 숲은 씨앗에서 만들어 판마다 늘 같다(bee.ts beeStage)
export const prerender = true;
export const entries: EntryGenerator = () => BEE_STAGES.map((s) => ({ key: s.key }));

export function load({ params }) {
	const st = BEE_STAGES.find((s) => s.key === params.key);
	if (!st) error(404, 'Not found');
	return { key: st.key, tier: st.tier, inTier: st.inTier, stages: BEE_STAGES, problems: beeStage(st.tier, st.inTier) };
}
