import { STACK_STAGES } from '$lib/stackStages';

export const prerender = true;
export function load() {
	return { stages: STACK_STAGES };
}
