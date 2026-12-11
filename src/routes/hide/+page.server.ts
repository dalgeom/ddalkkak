import { HIDE_STAGES } from '$lib/hideStages';

export const prerender = true;
export function load() {
	return { stages: HIDE_STAGES };
}
