import { rngOf } from './stack';

/**
 * 동물 숨바꼭질(2026-12-11, 단계 놀이만) — 숲속 친구들이 풀숲에서 잠깐 고개를 내밀었다 숨는다. 어디 있었는지 기억해 누른다.
 * 새싹~보통은 자리(3×3 → 5×5), 어려움은 「누가 어디」, 고수는 나온 순서. 판 안 번째가 오를수록 조금씩 빨라진다(최대 30%).
 * 날마다 나오는 판은 만들지 않는다(사용자 12/11).
 */
type Rng = () => number;
export type HideMode = 'pos' | 'kind' | 'order';
export type HideRound = { mode: HideMode; g: number; cells: number[]; animals: number[]; ask: number[] | null; ms: number };

export const ANIMALS: { k: string; n: string; svg: string }[] = [
	{ k: 'rabbit', n: '토끼', svg: `<ellipse cx="38" cy="27" rx="8" ry="22" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/><ellipse cx="62" cy="27" rx="8" ry="22" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/><ellipse cx="38" cy="29" rx="3.5" ry="15" fill="#f9a8d4"/><ellipse cx="62" cy="29" rx="3.5" ry="15" fill="#f9a8d4"/><circle cx="50" cy="64" r="26" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/><circle cx="41" cy="60" r="3.6" fill="#111"/><circle cx="59" cy="60" r="3.6" fill="#111"/><ellipse cx="50" cy="69" rx="3.6" ry="2.6" fill="#f472b6"/><circle cx="35" cy="70" r="4.5" fill="#fecdd3"/><circle cx="65" cy="70" r="4.5" fill="#fecdd3"/>` },
	{ k: 'squirrel', n: '다람쥐', svg: `<path d="M70 92 C98 80 100 40 82 26 C72 18 62 28 72 36 C84 46 80 70 64 82Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2"/><path d="M33 42 L30 24 L43 36Z" fill="#b45309" stroke="#78350f" stroke-width="2"/><path d="M67 42 L70 24 L57 36Z" fill="#b45309" stroke="#78350f" stroke-width="2"/><circle cx="50" cy="60" r="24" fill="#d97706" stroke="#78350f" stroke-width="2"/><ellipse cx="50" cy="69" rx="14" ry="11" fill="#fde68a"/><circle cx="42" cy="56" r="3.4" fill="#111"/><circle cx="58" cy="56" r="3.4" fill="#111"/><ellipse cx="50" cy="64" rx="3" ry="2.2" fill="#451a03"/><circle cx="34" cy="66" r="4" fill="#fdba74"/><circle cx="66" cy="66" r="4" fill="#fdba74"/>` },
	{ k: 'hedgehog', n: '고슴도치', svg: `<path d="M14 72 L16 52 L8 46 L22 40 L20 26 L34 32 L38 16 L48 28 L58 14 L64 30 L78 22 L78 38 L92 40 L84 52 L90 64 L86 76Z" fill="#78350f" stroke="#451a03" stroke-width="2" stroke-linejoin="round"/><ellipse cx="50" cy="66" rx="24" ry="20" fill="#fde7c7" stroke="#92400e" stroke-width="2"/><circle cx="42" cy="62" r="3.4" fill="#111"/><circle cx="58" cy="62" r="3.4" fill="#111"/><circle cx="50" cy="72" r="3.8" fill="#111"/><circle cx="36" cy="72" r="3.6" fill="#fecaca"/><circle cx="64" cy="72" r="3.6" fill="#fecaca"/>` },
	{ k: 'fox', n: '아기여우', svg: `<path d="M24 50 L28 18 L46 40Z" fill="#f97316" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/><path d="M76 50 L72 18 L54 40Z" fill="#f97316" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/><path d="M30 26 L32 42 L41 38Z" fill="#fff7ed"/><path d="M70 26 L68 42 L59 38Z" fill="#fff7ed"/><path d="M22 52 Q24 34 50 34 Q76 34 78 52 Q76 76 50 88 Q24 76 22 52Z" fill="#fb923c" stroke="#9a3412" stroke-width="2"/><path d="M24 58 Q36 62 50 86 Q64 62 76 58 Q74 76 50 88 Q26 76 24 58Z" fill="#fff7ed"/><circle cx="40" cy="56" r="3.4" fill="#111"/><circle cx="60" cy="56" r="3.4" fill="#111"/><ellipse cx="50" cy="74" rx="4" ry="3" fill="#111"/>` },
	{ k: 'duck', n: '오리', svg: `<path d="M50 20 Q46 10 54 8 Q52 14 56 18" fill="none" stroke="#ca8a04" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="56" r="30" fill="#fde047" stroke="#a16207" stroke-width="2"/><circle cx="40" cy="50" r="3.6" fill="#111"/><circle cx="60" cy="50" r="3.6" fill="#111"/><ellipse cx="50" cy="66" rx="13" ry="6.5" fill="#fb923c" stroke="#c2410c" stroke-width="1.5"/><path d="M38 66 H62" stroke="#c2410c" stroke-width="1.2"/><circle cx="32" cy="62" r="4" fill="#fdba74"/><circle cx="68" cy="62" r="4" fill="#fdba74"/>` }
];
export const BUSH = `<path d="M0 40 V22 Q8 6 18 18 Q24 4 36 14 Q44 0 54 12 Q62 2 72 14 Q80 4 88 16 Q96 8 100 20 V40Z" fill="#4d7c0f"/><path d="M0 40 V30 Q10 18 22 28 Q32 16 44 27 Q56 16 66 27 Q78 18 90 28 Q96 24 100 28 V40Z" fill="#65a30d"/>`;

const HIDE_CFG: { mode: HideMode; g: number; cnt: number[]; ms: number }[] = [
	{ mode: 'pos', g: 3, cnt: [2, 2, 3, 3, 3], ms: 2000 },
	{ mode: 'pos', g: 4, cnt: [3, 4, 4, 5, 5], ms: 1800 },
	{ mode: 'pos', g: 5, cnt: [5, 6, 6, 7, 7], ms: 1600 },
	{ mode: 'kind', g: 4, cnt: [3, 3, 4, 4, 4], ms: 2200 },
	{ mode: 'order', g: 4, cnt: [3, 4, 4, 5, 5], ms: 750 }
];
/** 단계 설명(새싹~고수) */
export const HIDE_TIER_DESC = ['3×3 풀숲, 두세 마리', '4×4 풀숲, 다섯 마리까지', '5×5 풀숲, 일곱 마리까지 · 빨리', '누가 어디 있었나 — 동물 이름으로 물어요', '한 마리씩 나와요 — 나온 순서대로'];

const ri = (R: Rng, a: number, b: number) => a + Math.floor(R() * (b - a + 1));
function shuffle<T>(R: Rng, a: T[]): T[] {
	a = a.slice();
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(R() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

/** 한 판(풀숲 5개). tier 1~5, inTier 1~ — 번째가 오를수록 보여 주는 시간이 3%씩 줄어든다(11판부터 30%로 고정) */
export function hideStage(tier: number, inTier: number): HideRound[] {
	const R = rngOf(`hide-${tier}-${inTier}`);
	const cfg = HIDE_CFG[tier - 1];
	const ms = Math.round(cfg.ms * (1 - Math.min(inTier - 1, 10) * 0.03));
	return cfg.cnt.map((cnt) => {
		const cells = shuffle(R, [...Array(cfg.g * cfg.g).keys()]).slice(0, cnt);
		const animals = cfg.mode === 'pos' ? cells.map(() => ri(R, 0, ANIMALS.length - 1)) : shuffle(R, [0, 1, 2, 3, 4]).slice(0, cnt);
		return { mode: cfg.mode, g: cfg.g, cells, animals, ask: cfg.mode === 'kind' ? shuffle(R, [...Array(cnt).keys()]) : null, ms };
	});
}
