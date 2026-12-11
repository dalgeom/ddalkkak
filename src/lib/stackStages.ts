import { stageKey, type StageMeta } from '$lib/stages';
import type { Tier } from '$lib/tiers';

/**
 * 쌓기나무 단계 도전(2026-12-10) — 새싹 · 쉬움은 입체 그림, 보통부터 세 방향 그림. 판마다 문제는
 * `stack-단계-번째` 씨앗에서 만든다(stack.ts stackStage). 판을 늘리려면 PER_TIER만 키운다 — 기존 판은 그대로다.
 */
export const STACK_PER_TIER = 20;
export const STACK_STAGES: StageMeta[] = ([1, 2, 3, 4, 5] as Tier[]).flatMap((tier) =>
	Array.from({ length: STACK_PER_TIER }, (_, i) => ({ key: stageKey(tier, i + 1), tier, inTier: i + 1 }))
);
export const STACK_STAGE_KEY = 'ddal.stack.stages';
