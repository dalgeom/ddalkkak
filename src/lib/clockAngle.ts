/**
 * 시계 각도 계산기(/read/clock-angle, 12/30) — 시각 → 두 바늘 사이 각도, 각도 → 그 각도가 되는 시각.
 * 시각은 12시부터 센 분(0 이상 720 미만)이다. 시침은 1분에 0.5도, 분침은 6도 돈다.
 */
export const HALF_DAY = 720;

export function anglesAt(t: number) {
	const h = Math.floor(t / 60);
	const m = t % 60;
	const hour = 30 * h + 0.5 * m;
	const minute = 6 * m;
	const diff = Math.abs(hour - minute);
	return { h, m, hour, minute, diff, gap: diff > 180 ? 360 - diff : diff };
}

/** 사이 각이 deg(0~180)인 시각을 12시간 안에서 모두. 초 단위로 반올림한 값(12시부터 센 초), 이른 순서 */
export function timesFor(deg: number): number[] {
	const out = new Set<number>();
	for (let k = 0; k <= 11; k++)
		for (const d of [deg, -deg]) {
			const t = (360 * k + d) / 5.5;
			if (t >= 0 && t < HALF_DAY) out.add(Math.round(t * 60) % (HALF_DAY * 60));
		}
	return [...out].sort((a, b) => a - b);
}

export const degText = (d: number) => `${Number(d.toFixed(1))}도`;

/** 12시부터 센 초 → 「6시 30분」 「8시 10분 55초」 */
export function timeText(sec: number) {
	const h = Math.floor(sec / 3600) || 12;
	const m = Math.floor((sec % 3600) / 60);
	const s = sec % 60;
	return `${h}시` + (m || s ? ` ${m}분` : '') + (s ? ` ${s}초` : '');
}

/** 자주 묻는 시각(네이버 검색어 12/30) — 12시부터 센 분 */
export const CLOCK_PICKS = [180, 195, 210, 220, 375, 390, 570, 750 - HALF_DAY];
