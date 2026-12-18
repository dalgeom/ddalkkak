/**
 * 틀린그림찾기 장면(12/18 — docs/design-system.md 6-1). 320×240 한 장에 배경(bg)과 바뀔 수 있는 자리(spots).
 * 위 그림은 bg + 모든 spot의 a, 아래 그림은 이번 판에 뽑힌 spot만 b로 그린다.
 * 클래스: o 굵은 윤곽 · t 얇은 윤곽 · l 굵은 선(채움 없음) · lt 얇은 선 · sh 접지 그림자 · ck 볼 · e 눈(채움 #5a4632).
 * 판정은 (x, y) 중심과 hitR 반경 — 시각 반경 r + 8, 최소 22. 같은 장면의 spot끼리는 중심 18px 이상(scenes.test.ts).
 */
export type Kind = 'color' | 'gone' | 'shape' | 'move' | 'count';
export type Spot = { x: number; y: number; r: number; kind: Kind; a: string; b: string };
export type Scene = { name: string; bg: string; spots: Spot[] };

export const hitR = (s: Spot) => Math.max(22, s.r + 8);

/** 단계별 다른 곳 종류 — 쉬움 3 · 보통 5 · 어려움 7 */
export const RECIPES: Kind[][] = [
	['color', 'gone', 'shape'],
	['color', 'color', 'gone', 'shape', 'move'],
	['color', 'color', 'gone', 'shape', 'move', 'count', 'count']
];

/** 단계 lv의 다른 곳을 뽑는다(spot 번호). 그 종류가 모자라면 남은 자리에서 아무거나. */
export function pickDiffs(scene: Scene, lv: number, rnd: () => number = Math.random): number[] {
	const used: number[] = [];
	const all = scene.spots.map((_, i) => i);
	for (const k of RECIPES[lv]) {
		const free = all.filter((i) => !used.includes(i));
		const pool = free.filter((i) => scene.spots[i].kind === k);
		const from = pool.length ? pool : free;
		used.push(from[Math.floor(rnd() * from.length)]);
	}
	return used;
}

const move = (a: string, dx: number, dy: number) => `<g transform="translate(${dx} ${dy})">${a}</g>`;
const grow = (a: string, x: number, y: number, k = 1.3) =>
	`<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${a}</g>`;
const starPts = (cx: number, cy: number, r: number, n = 5, inner = 0.45) => {
	const p: string[] = [];
	for (let k = 0; k < n * 2; k++) {
		const ang = (Math.PI / n) * k - Math.PI / 2;
		const rr = k % 2 ? r * inner : r;
		p.push(`${(cx + Math.cos(ang) * rr).toFixed(1)},${(cy + Math.sin(ang) * rr).toFixed(1)}`);
	}
	return p.join(' ');
};
const star = (cx: number, cy: number, r: number, fill: string, n = 5, inner = 0.45) =>
	`<polygon class="t" points="${starPts(cx, cy, r, n, inner)}" fill="${fill}"/>`;

/* ── ① 부엌 ── */
const cup = (c: string) =>
	`<rect class="o" x="121" y="128" width="17" height="20" rx="4" fill="${c}"/><path class="l" d="M138 133q7 0 7 6t-7 6"/>`;
const pot = (c: string) =>
	`<path class="lt" d="M206 110q-3-5 0-9M218 110q-3-5 0-9" opacity=".6"/><path class="l" d="M196 134h-6M228 134h6"/><path class="o" d="M196 128h32v12a8 8 0 0 1-8 8h-16a8 8 0 0 1-8-8z" fill="${c}"/><path class="o" d="M193 128q19-14 38 0z" fill="${c}"/><circle class="o" cx="212" cy="119" r="3" fill="${c}"/>`;
const kHands = `<path class="lt" d="M162 31v3M162 54v3M149 44h3M172 44h3"/><path class="l" d="M162 44V35M162 44l7 4"/><circle class="e" cx="162" cy="44" r="2"/>`;
const cat = (tail: string) =>
	`<ellipse class="sh" cx="172" cy="224" rx="24" ry="4"/><path d="${tail}" fill="none" stroke="#5a4632" stroke-width="8" stroke-linecap="round"/><path d="${tail}" fill="none" stroke="#f2a65a" stroke-width="3.5" stroke-linecap="round"/><path class="o" d="M156 222q-4-28 16-29q20 1 16 29z" fill="#f2a65a"/><path class="o" d="M161 184l-3-13 10 6zM183 184l3-13-10 6z" fill="#f2a65a"/><circle class="o" cx="172" cy="187" r="13" fill="#f2a65a"/><path class="lt" d="M168 176l1 4M176 176l-1 4"/><circle class="e" cx="167" cy="187" r="1.8"/><circle class="e" cx="177" cy="187" r="1.8"/><circle class="ck" cx="163" cy="192" r="3"/><circle class="ck" cx="181" cy="192" r="3"/><path class="lt" d="M170 192q2 2 4 0"/><path class="lt" d="M166 222v-6M178 222v-6"/>`;
const yarn = `<ellipse class="sh" cx="252" cy="225" rx="11" ry="2.5"/><circle class="o" cx="252" cy="214" r="10" fill="#e86aa6"/><path class="lt" d="M244 209q8 5 16 0M243 216q9 5 18 0M248 205q-3 9 2 18"/>`;
const plate = (x: number, c: string) =>
	`<circle class="t" cx="${x}" cy="47" r="7" fill="${c}"/><circle class="lt" cx="${x}" cy="47" r="3.5"/>`;
const leaf = (r: number) =>
	`<path class="o" d="M0 0q-9-11 0-24q9 13 0 24z" fill="#7cc36b" transform="translate(292 202) rotate(${r})"/>`;
const plant = (rs: number[]) =>
	`<ellipse class="sh" cx="292" cy="227" rx="16" ry="3"/>${rs.map(leaf).join('')}<path class="o" d="M280 200h24l-3 25h-18z" fill="#e07a5f"/>`;

const kitchen: Scene = {
	name: '부엌',
	bg: `<rect width="320" height="172" fill="#f6e7cf"/><rect y="172" width="320" height="68" fill="#e2c9a3"/><path d="M60 172l-10 68M140 172l-4 68M200 172l4 68M270 172l10 68" stroke="#d3b68c" stroke-width="2"/><path class="l" d="M0 172H320"/>
<rect class="o" x="24" y="22" width="80" height="64" rx="8" fill="#cfe9f2"/><path d="M36 42q4-7 10-3q7-2 9 5h-19z" fill="#fff"/><path class="lt" d="M64 22v64M24 54h80"/><path class="l" d="M14 16h100"/><path class="o" d="M18 16q12 34 0 74h12q-5-40 0-74z" fill="#f4a6a0"/><path class="o" d="M110 16q-12 34 0 74h-12q5-40 0-74z" fill="#f4a6a0"/>
<rect class="o" x="216" y="18" width="88" height="70" rx="8" fill="#f2c48d"/><rect class="t" x="226" y="28" width="68" height="34" rx="5" fill="#fbecd6"/><path class="lt" d="M226 55h68M260 64v24"/><circle class="e" cx="254" cy="76" r="2"/><circle class="e" cx="266" cy="76" r="2"/>
<ellipse class="sh" cx="66" cy="226" rx="28" ry="4"/><path class="l" d="M50 180v44M84 180v44"/><rect class="o" x="44" y="124" width="10" height="56" rx="4" fill="#c98b5a"/><rect class="o" x="42" y="172" width="48" height="10" rx="4" fill="#c98b5a"/>
<ellipse class="sh" cx="172" cy="228" rx="86" ry="5"/><rect class="o" x="106" y="158" width="10" height="68" rx="3" fill="#b07548"/><rect class="o" x="228" y="158" width="10" height="68" rx="3" fill="#b07548"/><rect class="o" x="94" y="148" width="156" height="12" rx="5" fill="#c98b5a"/>`,
	spots: [
		{ x: 130, y: 138, r: 12, kind: 'color', a: cup('#e76f51'), b: cup('#2a9d8f') },
		{ x: 212, y: 133, r: 18, kind: 'color', a: pot('#8ecae6'), b: pot('#f4a261') },
		{
			x: 166,
			y: 139,
			r: 10,
			kind: 'gone',
			a: `<circle class="o" cx="166" cy="140" r="8" fill="#e63946"/><path class="l" d="M166 132q1-5 4-6"/><path class="t" d="M167 131q5-4 8 0q-5 3-8 0z" fill="#7cc36b"/>`,
			b: ''
		},
		{
			x: 162,
			y: 44,
			r: 16,
			kind: 'shape',
			a: `<circle class="o" cx="162" cy="44" r="16" fill="#fff"/>${kHands}`,
			b: `<rect class="o" x="146" y="28" width="32" height="32" rx="7" fill="#fff"/>${kHands}`
		},
		{ x: 172, y: 200, r: 22, kind: 'shape', a: cat('M186 219q18-2 14-20'), b: cat('M158 219q-18-2-14-20') },
		{ x: 252, y: 214, r: 10, kind: 'move', a: yarn, b: move(yarn, 12, 0) },
		{
			x: 261,
			y: 47,
			r: 24,
			kind: 'count',
			a: plate(240, '#fff') + plate(254, '#ffd6a5') + plate(268, '#fff'),
			b: plate(240, '#fff') + plate(254, '#ffd6a5') + plate(268, '#fff') + plate(282, '#ffd6a5')
		},
		{ x: 292, y: 192, r: 20, kind: 'count', a: plant([-38, 0, 38]), b: plant([-54, -18, 18, 54]) }
	]
};

/* ── ② 공원 ── */
const sunFace = (eyes: string) =>
	`<path class="l" d="M290 8v5M290 55v5M264 34h5M311 34h5M272 16l4 4M308 16l-4 4M272 52l4-4M308 52l-4-4"/><circle class="o" cx="290" cy="34" r="16" fill="#ffd166"/>${eyes}<path class="l" d="M284 39q6 6 12 0"/><circle class="ck" cx="280" cy="38" r="3"/><circle class="ck" cx="300" cy="38" r="3"/>`;
const cloud = `<path class="o" d="M128 42a10 10 0 0 1 4-19a13 13 0 0 1 24-5a11 11 0 0 1 18 10a8 8 0 0 1-3 14z" fill="#fff"/>`;
const kite = (c: string) =>
	`<path class="lt" d="M205 98q-8 12 2 22q8 10 0 22"/><path class="t" d="M199 108l7 4-7 4zM213 108l-7 4 7 4z" fill="${c}"/><path class="t" d="M201 126l7 4-7 4zM215 126l-7 4 7 4z" fill="${c}"/><path class="o" d="M205 58l16 20-16 20-16-20z" fill="#e76f51"/><path class="lt" d="M205 58v40M189 78h32"/>`;
const dog = (c: string) =>
	`<ellipse class="sh" cx="84" cy="218" rx="24" ry="4"/><path class="l" d="M64 194q-8-4-6-12"/><path class="l" d="M72 206v10M90 206v10"/><ellipse class="o" cx="80" cy="198" rx="18" ry="11" fill="#f3d7b0"/><circle class="o" cx="98" cy="186" r="11" fill="#f3d7b0"/><path class="o" d="M92 178q-7 4-5 14q6-2 7-10z" fill="#c98b5a"/><circle class="e" cx="101" cy="183" r="1.7"/><circle class="e" cx="108" cy="187" r="2.2"/><circle class="ck" cx="101" cy="190" r="2.6"/><path d="M89 193q5 5 13 3" fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>`;
const ball = `<ellipse class="sh" cx="226" cy="225" rx="10" ry="2.5"/><circle class="o" cx="226" cy="213" r="11" fill="#ff8fab"/><path class="lt" d="M215 212q11 5 22 0M226 202q-6 11 0 22"/>`;
const flower = (x: number, c: string) =>
	`<path class="lt" d="M${x} 232v-16"/><g class="t" fill="${c}"><circle cx="${x}" cy="210" r="4"/><circle cx="${x + 4}" cy="214" r="4"/><circle cx="${x}" cy="218" r="4"/><circle cx="${x - 4}" cy="214" r="4"/></g><circle class="t" cx="${x}" cy="214" r="2.6" fill="#ffd166"/>`;
const fly = (dots: string) =>
	`<path class="o" d="M160 128q-16-16-18 0q2 12 18 0zM160 128q16-16 18 0q-2 12-18 0z" fill="#f4a6c8"/><path class="l" d="M160 120v15M160 120l-4-6M160 120l4-6"/>${dots}`;
const flyDots = `<circle class="e" cx="150" cy="122" r="2"/><circle class="e" cx="170" cy="122" r="2"/>`;
const apples = (pts: number[][]) => pts.map(([x, y]) => `<circle class="t" cx="${x}" cy="${y}" r="5" fill="#e63946"/>`).join('');

const park: Scene = {
	name: '공원',
	bg: `<rect width="320" height="240" fill="#cfe9f2"/><path d="M0 152q80-16 160-2t160-4V240H0z" fill="#a9d38a"/><path class="l" d="M0 152q80-16 160-2t160-4"/><path d="M16 214l3-7 3 7M136 226l3-7 3 7M190 200l3-7 3 7M244 234l3-7 3 7" fill="none" stroke="#6fa85a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<ellipse class="sh" cx="44" cy="198" rx="28" ry="5"/><rect class="o" x="36" y="104" width="16" height="94" rx="5" fill="#b07548"/><circle class="o" cx="44" cy="78" r="38" fill="#7cc36b"/><circle cx="30" cy="62" r="10" fill="#9bd58a"/>
<ellipse class="sh" cx="162" cy="206" rx="54" ry="5"/><path class="l" d="M122 190v14M202 190v14M124 174v8M200 174v8"/><rect class="o" x="112" y="152" width="100" height="9" rx="4" fill="#d08c5a"/><rect class="o" x="112" y="165" width="100" height="9" rx="4" fill="#d08c5a"/><rect class="o" x="108" y="182" width="108" height="9" rx="4" fill="#d08c5a"/>
<ellipse class="sh" cx="262" cy="208" rx="14" ry="3"/><rect class="o" x="258" y="78" width="8" height="130" rx="3" fill="#6b7a8f"/><path class="o" d="M250 80h24l-4-18h-16z" fill="#ffe08a"/><path class="l" d="M253 62h18"/>`,
	spots: [
		{
			x: 290,
			y: 34,
			r: 20,
			kind: 'shape',
			a: sunFace(`<circle class="e" cx="284" cy="30" r="2"/><circle class="e" cx="296" cy="30" r="2"/>`),
			b: sunFace(`<circle class="e" cx="284" cy="30" r="2"/><path class="l" d="M293 30q3-3 6 0"/>`)
		},
		{ x: 151, y: 30, r: 22, kind: 'move', a: cloud, b: move(cloud, 12, 0) },
		{
			x: 94,
			y: 45,
			r: 12,
			kind: 'gone',
			a: `<path class="l" d="M83 46l-6-3"/><ellipse class="o" cx="94" cy="46" rx="11" ry="8" fill="#6fa8dc"/><path class="o" d="M86 44q8-10 13 1z" fill="#4f8ac0"/><path class="t" d="M104 43l7 3-7 3z" fill="#f2a33a"/><circle class="e" cx="99" cy="43" r="1.6"/>`,
			b: ''
		},
		{ x: 207, y: 121, r: 14, kind: 'color', a: kite('#ffd166'), b: kite('#8e5bd6') },
		{ x: 96, y: 192, r: 14, kind: 'color', a: dog('#e63946'), b: dog('#3a7bd5') },
		{ x: 226, y: 213, r: 11, kind: 'move', a: ball, b: grow(ball, 226, 213) },
		{
			x: 292,
			y: 216,
			r: 20,
			kind: 'count',
			a: flower(281, '#e86aa6') + flower(294, '#f2a33a') + flower(307, '#8e5bd6'),
			b: flower(272, '#e86aa6') + flower(285, '#f2a33a') + flower(298, '#8e5bd6') + flower(311, '#e86aa6')
		},
		{
			x: 160,
			y: 126,
			r: 18,
			kind: 'count',
			a: fly(flyDots),
			b: fly(flyDots + `<circle class="e" cx="152" cy="129" r="1.8"/><circle class="e" cx="168" cy="129" r="1.8"/>`)
		},
		{
			x: 46,
			y: 80,
			r: 30,
			kind: 'count',
			a: apples([[26, 70], [56, 62], [40, 98]]),
			b: apples([[26, 70], [56, 62], [40, 98], [64, 92]])
		}
	]
};

/* ── ③ 내 방 ── */
const frame = (pic: string) =>
	`<path class="lt" d="M84 33l12-11 12 11"/><circle class="e" cx="96" cy="22" r="2"/><rect class="o" x="74" y="32" width="44" height="38" rx="4" fill="#fff"/>${pic}`;
const sunDot = `<circle class="t" cx="107" cy="42" r="4" fill="#ffd166"/>`;
const book = (x: number, h: number, c: string) =>
	`<rect class="t" x="${x}" y="${100 - h}" width="8" height="${h}" rx="1.5" fill="${c}"/>`;
const books3 = book(160, 24, '#e76f51') + book(169, 20, '#3a7bd5') + book(178, 26, '#7cc36b');
const alarm = (h: string) =>
	`<circle class="t" cx="171" cy="112" r="4.5" fill="#e63946"/><circle class="t" cx="187" cy="112" r="4.5" fill="#e63946"/><path class="l" d="M172 131l-3 4M186 131l3 4"/><circle class="o" cx="179" cy="122" r="11" fill="#fff"/><path class="l" d="${h}"/><circle class="e" cx="179" cy="122" r="1.6"/>`;
const bear = (c: string) =>
	`<ellipse class="o" cx="112" cy="138" rx="12" ry="10" fill="#c98b5a"/><circle class="o" cx="104" cy="112" r="4.5" fill="#c98b5a"/><circle class="o" cx="120" cy="112" r="4.5" fill="#c98b5a"/><circle class="o" cx="112" cy="120" r="10" fill="#c98b5a"/><ellipse class="t" cx="112" cy="123" rx="4.5" ry="3.2" fill="#f3d7b0"/><circle class="e" cx="108" cy="118" r="1.6"/><circle class="e" cx="116" cy="118" r="1.6"/><circle class="e" cx="112" cy="122" r="1.4"/><circle class="ck" cx="105" cy="123" r="2.4"/><circle class="ck" cx="119" cy="123" r="2.4"/><path class="t" d="M112 130l-8-4v8zM112 130l8-4v8z" fill="${c}"/>`;
const shade = (c: string) => `<path class="o" d="M282 128h28l-6-22h-16z" fill="${c}"/>`;
const rug = (xs: number[]) =>
	`<ellipse class="o" cx="214" cy="214" rx="54" ry="16" fill="#f4a6a0"/>${xs.map((x) => `<path d="M${x} 206v16" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`).join('')}`;
const sock = (x: number) =>
	`<path class="o" d="M${x} 210v10q0 6 6 6h10q4 0 4-4t-4-4h-8v-8z" fill="#e86aa6"/><path d="M${x} 213h8" stroke="#fff" stroke-width="2"/>`;

const room: Scene = {
	name: '내 방',
	bg: `<rect width="320" height="162" fill="#f3dfe0"/><rect y="162" width="320" height="78" fill="#d9c2a5"/><path class="l" d="M0 162H320"/><g fill="#ebc9cc"><circle cx="20" cy="20" r="3"/><circle cx="40" cy="62" r="3"/><circle cx="60" cy="92" r="3"/><circle cx="140" cy="72" r="3"/><circle cx="216" cy="122" r="3"/><circle cx="128" cy="12" r="3"/></g>
<rect class="o" x="224" y="22" width="80" height="72" rx="8" fill="#3d5a8a"/><path class="t" d="M288 28a10 10 0 1 0 8 16a8 8 0 1 1-8-16z" fill="#ffe08a"/>${star(242, 38, 6, '#ffe08a')}${star(246, 78, 6, '#ffe08a')}<path class="lt" d="M264 22v72M224 58h80"/>
<ellipse class="sh" cx="179" cy="172" rx="36" ry="4"/><rect class="o" x="150" y="64" width="58" height="106" rx="6" fill="#c98b5a"/><rect class="t" x="156" y="70" width="46" height="30" rx="3" fill="#9c6640"/><rect class="t" x="156" y="106" width="46" height="30" rx="3" fill="#9c6640"/><rect class="t" x="156" y="142" width="46" height="22" rx="3" fill="#9c6640"/><rect class="t" x="162" y="148" width="16" height="16" rx="3" fill="#7cc36b"/>
<ellipse class="sh" cx="74" cy="206" rx="68" ry="5"/><path class="l" d="M20 184v18M132 184v18"/><rect class="o" x="10" y="104" width="14" height="98" rx="5" fill="#b07548"/><rect class="o" x="14" y="150" width="124" height="34" rx="8" fill="#fff"/><path class="o" d="M58 140h74a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6h-74z" fill="#a9c5ee"/><ellipse class="o" cx="40" cy="146" rx="18" ry="9" fill="#fff"/>
<ellipse class="sh" cx="296" cy="212" rx="16" ry="3"/><path class="l" d="M296 126v82"/><ellipse class="o" cx="296" cy="208" rx="12" ry="4" fill="#8a7d68"/>${sock(30)}`,
	spots: [
		{
			x: 96,
			y: 51,
			r: 22,
			kind: 'shape',
			a: frame(`<path class="t" d="M80 64l11-15 7 8 6-6 10 13z" fill="#7cc36b"/>${sunDot}`),
			b: frame(`<path class="t" d="M80 54q4.5-4 9 0t9 0t9 0t9 0V64H80z" fill="#8fc8dc"/>${sunDot}`)
		},
		{ x: 136, y: 32, r: 10, kind: 'move', a: star(136, 32, 10, '#ffd166'), b: move(star(136, 32, 10, '#ffd166'), 12, 0) },
		{ x: 176, y: 88, r: 16, kind: 'count', a: books3, b: books3 + book(187, 22, '#f2a33a') },
		{ x: 179, y: 122, r: 14, kind: 'shape', a: alarm('M179 122v-7M179 122h5'), b: alarm('M179 122v-7M179 122h-5') },
		{ x: 112, y: 126, r: 14, kind: 'color', a: bear('#e63946'), b: bear('#3a7bd5') },
		{ x: 66, y: 219, r: 12, kind: 'gone', a: sock(56), b: '' },
		{ x: 296, y: 117, r: 14, kind: 'color', a: shade('#ffd166'), b: shade('#8ecae6') },
		{ x: 214, y: 214, r: 26, kind: 'count', a: rug([194, 214, 234]), b: rug([187, 205, 223, 241]) },
		{ x: 284, y: 77, r: 8, kind: 'count', a: '', b: star(284, 78, 7, '#ffe08a') }
	]
};

/* ── ④ 바닷가 ── */
const umbrella = (ws: number[][]) =>
	`<path class="o" d="M188 120a44 30 0 0 1 88 0z" fill="#f26b5b"/>${ws.map(([l, r]) => `<path d="M232 90L${l} 120H${r}z" fill="#fff"/>`).join('')}<path class="l" d="M188 120a44 30 0 0 1 88 0z"/><circle class="o" cx="232" cy="88" r="3" fill="#fff"/>`;
const sunB = `<circle class="o" cx="276" cy="36" r="14" fill="#ffd166"/><circle class="e" cx="271" cy="34" r="1.6"/><circle class="e" cx="281" cy="34" r="1.6"/><path class="lt" d="M272 40q4 4 8 0"/><circle class="ck" cx="267" cy="39" r="2.4"/><circle class="ck" cx="285" cy="39" r="2.4"/>`;
const gull = `<path class="l" d="M138 42q6-9 12 0q6-9 12 0"/>`;
const boat = (c: string) =>
	`<path class="l" d="M64 116V74"/><path class="o" d="M67 76l22 34H67z" fill="${c}"/><path class="o" d="M61 82l-18 28h18z" fill="#fff"/><path class="o" d="M36 116h56l-9 14H45z" fill="#e07a5f"/>`;
const claw = (side: number) =>
	side < 0
		? `<path class="l" d="M52 204l-8-8"/><circle class="o" cx="42" cy="192" r="6.5" fill="#f26b5b"/><path class="l" d="M39 187l3 4"/>`
		: `<path class="l" d="M76 204l8-8"/><circle class="o" cx="86" cy="192" r="6.5" fill="#f26b5b"/><path class="l" d="M89 187l-3 4"/>`;
const crab = (claws: string) =>
	`<ellipse class="sh" cx="64" cy="222" rx="22" ry="3.5"/><path class="l" d="M50 212l-9 6M52 216l-7 8M78 212l9 6M76 216l7 8"/>${claws}<path class="l" d="M58 200v-7M70 200v-7"/><circle class="o" cx="58" cy="192" r="3" fill="#fff"/><circle class="o" cx="70" cy="192" r="3" fill="#fff"/><circle class="e" cx="58" cy="192" r="1.3"/><circle class="e" cx="70" cy="192" r="1.3"/><ellipse class="o" cx="64" cy="208" rx="16" ry="10" fill="#f26b5b"/><circle class="ck" cx="56" cy="210" r="2.6"/><circle class="ck" cx="72" cy="210" r="2.6"/><path class="lt" d="M61 211q3 3 6 0"/>`;
const tube = (c: string) =>
	`<ellipse class="sh" cx="288" cy="222" rx="18" ry="3.5"/><circle class="o" cx="288" cy="204" r="16" fill="${c}"/><path d="M277 193l5 5M299 193l-5 5M277 215l5-5M299 215l-5-5" stroke="#fff" stroke-width="5"/><circle class="o" cx="288" cy="204" r="6.5" fill="#f1dcae"/>`;
const bucket = (c: string) =>
	`<ellipse class="sh" cx="196" cy="224" rx="12" ry="3"/><path class="l" d="M186 205q10-14 20 0"/><path class="o" d="M185 204h22l-3 19h-16z" fill="${c}"/><path class="lt" d="M186 210h20"/>`;
const starfish = (n: number) =>
	`${star(110, 226, 11, '#f2a33a', n, n === 5 ? 0.45 : 0.38)}<circle class="e" cx="107" cy="225" r="1.3"/><circle class="e" cx="113" cy="225" r="1.3"/>`;

const beach: Scene = {
	name: '바닷가',
	bg: `<rect width="320" height="96" fill="#d6ecf3"/><rect y="92" width="320" height="64" fill="#8fc8dc"/><path d="M14 110q8-4 16 0M100 124q8-4 16 0M170 102q8-4 16 0M262 134q8-4 16 0M30 140q8-4 16 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/><path d="M0 150q40-10 80-2t80 0t80-4t80 2V240H0z" fill="#f1dcae"/><path class="l" d="M0 150q40-10 80-2t80 0t80-4t80 2"/><g fill="#dcc08a"><circle cx="30" cy="182" r="1.8"/><circle cx="100" cy="196" r="1.8"/><circle cx="240" cy="232" r="1.8"/><circle cx="20" cy="232" r="1.8"/><circle cx="262" cy="170" r="1.8"/></g>
<ellipse class="sh" cx="240" cy="210" rx="30" ry="5"/><path class="l" d="M232 110v98"/>
<ellipse class="sh" cx="150" cy="217" rx="34" ry="4"/><rect class="o" x="124" y="179" width="9" height="9" rx="1.5" fill="#e9c27a"/><rect class="o" x="167" y="179" width="9" height="9" rx="1.5" fill="#e9c27a"/><rect class="o" x="124" y="186" width="52" height="28" rx="3" fill="#e9c27a"/><rect class="o" x="138" y="166" width="24" height="22" rx="3" fill="#e9c27a"/><path class="o" d="M144 214v-10a6 6 0 0 1 12 0v10z" fill="#b8925a"/><circle class="e" cx="150" cy="176" r="2.5"/>`,
	spots: [
		{ x: 276, y: 36, r: 16, kind: 'move', a: sunB, b: grow(sunB, 276, 36) },
		{ x: 150, y: 38, r: 12, kind: 'move', a: gull, b: move(gull, 12, 0) },
		{ x: 76, y: 98, r: 18, kind: 'color', a: boat('#ffd166'), b: boat('#6fa8dc') },
		{ x: 232, y: 108, r: 26, kind: 'count', a: umbrella([[204, 214], [250, 260]]), b: umbrella([[196, 206], [227, 237], [258, 268]]) },
		{
			x: 155,
			y: 156,
			r: 10,
			kind: 'gone',
			a: `<path class="l" d="M150 166v-20"/><path class="t" d="M150 147l14 5-14 5z" fill="#e63946"/>`,
			b: ''
		},
		{ x: 64, y: 204, r: 22, kind: 'shape', a: crab(claw(-1) + claw(1)), b: crab(claw(-1)) },
		{ x: 288, y: 204, r: 16, kind: 'color', a: tube('#ff8fab'), b: tube('#2a9d8f') },
		{ x: 196, y: 213, r: 12, kind: 'color', a: bucket('#3a7bd5'), b: bucket('#ffd166') },
		{ x: 110, y: 226, r: 11, kind: 'count', a: starfish(5), b: starfish(4) }
	]
};

/* ── ⑤ 교실 ── */
const chalkMark = (d: string) =>
	`<path d="${d}" fill="none" stroke="#f6f1e6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const wclock = (h: string) =>
	`<circle class="o" cx="218" cy="32" r="12" fill="#fff"/><path class="l" d="${h}"/><circle class="e" cx="218" cy="32" r="1.6"/>`;
const sillPlant = (c: string) =>
	`<path class="o" d="M254 86q-12-4-10-16q10 4 10 16z" fill="#7cc36b"/><path class="o" d="M254 86q12-4 10-16q-10 4-10 16z" fill="#7cc36b"/><path class="o" d="M254 84q-4-12 0-22q4 10 0 22z" fill="#8fd17a"/><path class="o" d="M245 84h18l-2 14h-14z" fill="${c}"/>`;
const globe = (c: string) =>
	`<path class="l" d="M101 144a17 17 0 0 0 28 12M118 156v5"/><path class="o" d="M106 166h24l-3-6h-18z" fill="${c}"/><circle class="o" cx="116" cy="140" r="14" fill="#8fc8dc"/><path class="t" d="M108 132q6-5 11 1t5 9q-6 4-11-2z" fill="#7cc36b"/><path class="t" d="M110 146q4 0 5 4q-4 1-6-2z" fill="#7cc36b"/>`;
const deskBook = (y: number, c: string, x: number, w: number) =>
	`<rect class="t" x="${x}" y="${y}" width="${w}" height="6" rx="1.5" fill="${c}"/>`;
const books2 = deskBook(160, '#3a7bd5', 144, 26) + deskBook(154, '#e76f51', 146, 24);
const pencil = (L: number) =>
	`<rect class="t" x="176" y="159" width="5" height="6" rx="1" fill="#f4a6a0"/><rect class="t" x="181" y="159" width="${L}" height="6" rx="0.5" fill="#ffd166"/><path class="t" d="M${181 + L} 159l7 3-7 3z" fill="#f3d7b0"/>`;
const apple = (c: string) =>
	`<circle class="o" cx="234" cy="157" r="8.5" fill="${c}"/><path class="l" d="M234 149q1-4 4-5"/><path class="t" d="M235 148q5-4 8 0q-5 3-8 0z" fill="#7cc36b"/>`;
const chalk = (x: number, c: string) => `<rect class="t" x="${x}" y="92" width="13" height="6" rx="2.5" fill="${c}"/>`;
const chalk2 = chalk(140, '#fff') + chalk(158, '#ffd6e0');

const classroom: Scene = {
	name: '교실',
	bg: `<rect width="320" height="172" fill="#e8efd9"/><rect y="172" width="320" height="68" fill="#cdb59a"/><path d="M0 198H320M0 222H320" stroke="#bfa585" stroke-width="1.5"/><path class="l" d="M0 172H320"/>
<rect class="o" x="20" y="16" width="180" height="84" rx="6" fill="#3f6b55"/><g fill="none" stroke="#f6f1e6" stroke-width="2.2" stroke-linecap="round"><circle cx="156" cy="54" r="15"/><path d="M150 50v1M162 50v1M149 59q7 6 14 0"/></g><rect class="o" x="16" y="98" width="188" height="8" rx="3" fill="#b07548"/><rect class="t" x="34" y="91" width="16" height="7" rx="2" fill="#8ecae6"/>
<rect class="o" x="236" y="24" width="68" height="74" rx="6" fill="#cfe9f2"/><path class="lt" d="M270 24v74M236 61h68"/><rect class="o" x="230" y="98" width="80" height="8" rx="3" fill="#fff"/>
<ellipse class="sh" cx="40" cy="226" rx="16" ry="3"/><path class="o" d="M27 190h26l-3 35h-20z" fill="#8ecae6"/><path class="lt" d="M35 198v20M45 198v20"/>
<ellipse class="sh" cx="164" cy="230" rx="86" ry="5"/><rect class="o" x="96" y="176" width="10" height="52" rx="3" fill="#b07548"/><rect class="o" x="222" y="176" width="10" height="52" rx="3" fill="#b07548"/><rect class="o" x="84" y="166" width="160" height="12" rx="4" fill="#d9a066"/>
<ellipse class="sh" cx="284" cy="227" rx="22" ry="3.5"/><path class="l" d="M274 184q10-14 20 0"/><rect class="o" x="264" y="182" width="40" height="44" rx="10" fill="#e9b949"/><path class="o" d="M264 198q20 10 40 0v-6a10 10 0 0 0-10-10h-20a10 10 0 0 0-10 10z" fill="#d89a2b"/><path class="lt" d="M270 212h28"/>`,
	spots: [
		{ x: 72, y: 57, r: 18, kind: 'shape', a: chalkMark('M56 42h30v32'), b: chalkMark('M58 40v32h30') },
		{ x: 218, y: 32, r: 12, kind: 'shape', a: wclock('M218 32v-8M218 32h6'), b: wclock('M218 32v-8M218 32h-6') },
		{ x: 254, y: 86, r: 14, kind: 'color', a: sillPlant('#e07a5f'), b: sillPlant('#8e5bd6') },
		{ x: 118, y: 152, r: 18, kind: 'color', a: globe('#e76f51'), b: globe('#3a7bd5') },
		{ x: 157, y: 156, r: 14, kind: 'count', a: books2, b: books2 + deskBook(148, '#7cc36b', 143, 24) },
		{ x: 194, y: 162, r: 16, kind: 'move', a: pencil(22), b: pencil(34) },
		{ x: 234, y: 157, r: 10, kind: 'color', a: apple('#e63946'), b: apple('#8bc34a') },
		{ x: 160, y: 95, r: 18, kind: 'count', a: chalk2, b: chalk2 + chalk(176, '#fff3b0') },
		{
			x: 292,
			y: 217,
			r: 9,
			kind: 'gone',
			a: `<path class="l" d="M292 212v5"/><rect class="t" x="288" y="216" width="8" height="10" rx="2" fill="#e63946"/>`,
			b: ''
		}
	]
};

export const SCENES: Scene[] = [kitchen, park, room, beach, classroom];
