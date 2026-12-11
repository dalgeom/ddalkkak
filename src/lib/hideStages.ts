import { stageKey, type StageMeta } from '$lib/stages';
import type { Tier } from '$lib/tiers';

/**
 * 동물 숨바꼭질 단계 도전(2026-12-11) — 판마다 풀숲 다섯 개를 `hide-단계-번째` 씨앗에서 만든다(hide.ts hideStage).
 * 판을 늘리려면 PER_TIER만 키운다 — 기존 판은 그대로다.
 */
export const HIDE_PER_TIER = 20;
export const HIDE_STAGES: StageMeta[] = ([1, 2, 3, 4, 5] as Tier[]).flatMap((tier) =>
	Array.from({ length: HIDE_PER_TIER }, (_, i) => ({ key: stageKey(tier, i + 1), tier, inTier: i + 1 }))
);
export const HIDE_STAGE_KEY = 'ddal.hide.stages';
