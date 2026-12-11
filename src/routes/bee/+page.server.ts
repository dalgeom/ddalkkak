import { BEE_STAGES } from '$lib/beeStages';

export const prerender = true;
export function load() {
	return { stages: BEE_STAGES };
}
