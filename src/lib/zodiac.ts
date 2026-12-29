/**
 * 띠 계산(/read/zodiac-year, 2026-12-29).
 * 설날(음력 1월 1일) 양력 날짜 1920~2050 — Intl의 dangi 달력(Asia/Seoul)으로 셈한 값을
 * 한국천문연구원 음양력 변환(astro.kasi.re.kr/life)과 131해 모두 대조했다(날짜 · 간지 다름 0).
 */
export const FIRST_YEAR = 1920;
export const LAST_YEAR = 2050;
const SEOLLAL =
	'0220 0208 0128 0216 0205 0124 0213 0202 0123 0210 0130 0217 0206 0126 0214 0204 0124 0211 0131 0219 0208 0127 0215 0205 0126 0213 0202 0122 0210 0129 0217 0206 0127 0214 0204 0124 0212 0131 0219 0208 0128 0215 0205 0125 0213 0202 0122 0209 0130 0217 0206 0127 0215 0203 0123 0211 0131 0218 0207 0128 0216 0205 0125 0213 0202 0220 0209 0129 0218 0206 0127 0215 0204 0123 0210 0131 0219 0208 0128 0216 0205 0124 0212 0201 0122 0209 0129 0218 0207 0126 0214 0203 0123 0210 0131 0219 0208 0128 0216 0205 0125 0212 0201 0122 0210 0129 0217 0207 0127 0213 0203 0123 0211 0131 0219 0208 0128 0215 0204 0124 0212 0201 0122 0210 0130 0217 0206 0126 0214 0202 0123'.split(' ');

const mod = (n: number, m: number) => ((n % m) + m) % m;

export const STEMS = [...'갑을병정무기경신임계'];
const STEMS_HANJA = [...'甲乙丙丁戊己庚辛壬癸'];
export const BRANCHES = [...'자축인묘진사오미신유술해'];
const BRANCHES_HANJA = [...'子丑寅卯辰巳午未申酉戌亥'];
/** 자 · 축 · 인 … 차례 */
export const ANIMALS = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
export const FACES = ['🐭', '🐮', '🐯', '🐰', '🐲', '🐍', '🐴', '🐑', '🐵', '🐔', '🐶', '🐷'];
/** 천간 둘씩 한 색 */
const COLORS = ['푸른', '붉은', '누런', '흰', '검은'];

/** 띠의 해(설날부터 이듬해 설날 앞까지)로 본 간지 · 띠 */
export function ganjiOf(year: number) {
	const s = mod(year - 4, 10);
	const b = mod(year - 4, 12);
	return { name: STEMS[s] + BRANCHES[b], hanja: STEMS_HANJA[s] + BRANCHES_HANJA[b], animal: ANIMALS[b], face: FACES[b], color: COLORS[s >> 1], branch: b };
}

export const inRange = (year: number) => Number.isInteger(year) && year >= FIRST_YEAR && year <= LAST_YEAR;

/** 그해 설날의 월 · 일 */
export function seollal(year: number): { m: number; d: number } | null {
	if (!inRange(year)) return null;
	const v = SEOLLAL[year - FIRST_YEAR];
	return { m: Number(v.slice(0, 2)), d: Number(v.slice(2)) };
}

/** 그해 설날 바로 앞날 — 이날까지는 앞 해의 띠 */
export function eveOf(year: number): { m: number; d: number } | null {
	const s = seollal(year);
	if (!s) return null;
	return s.d > 1 ? { m: s.m, d: s.d - 1 } : { m: 1, d: 31 };
}

/** 태어난 해와 설날 앞뒤로 본 띠의 해 */
export const zodiacYear = (year: number, beforeSeollal: boolean) => (beforeSeollal ? year - 1 : year);

/** 같은 띠의 해. 표 안에서만, 앞뒤로 */
export const sameAnimal = (year: number) => Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i).filter((y) => mod(y - year, 12) === 0);
