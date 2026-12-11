import { error } from '@sveltejs/kit';
import { STACK_STAGES } from '$lib/stackStages';
import { stackStage } from '$lib/stack';
import type { EntryGenerator } from './$types';

// 판 주소는 「단계-번째」(2-3 = 쉬움 3판). 문제는 씨앗에서 만들어 판마다 늘 같다(stack.ts stackStage)
export const prerender = true;
export const entries: EntryGenerator = () => STACK_STAGES.map((s) => ({ key: s.key }));

export function load({ params }) {
	const st = STACK_STAGES.find((s) => s.key === params.key);
	if (!st) error(404, 'Not found');
	return { key: st.key, tier: st.tier, inTier: st.inTier, stages: STACK_STAGES, problems: stackStage(st.tier, st.inTier) };
}
