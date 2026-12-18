// 누르는 순간 화면이 바뀌는 곳(반응속도 · 미로 결과)에서, 손가락을 뗄 때 생기는 click이
// 그 자리에 새로 그려진 버튼 · 링크에 떨어지지 않게 한 번 삼킨다(12/18 — 결과 화면에서 /hide로 넘어가던 것).
// pointerdown의 preventDefault로는 터치의 click이 막히지 않는다.
let stop: (() => void) | null = null;

export function swallowTapClick() {
	stop?.();
	let timer = 0;
	const swallow = (e: MouseEvent) => { e.preventDefault(); e.stopPropagation(); done(); };
	const onUp = () => {
		window.removeEventListener('pointerup', onUp, true);
		window.addEventListener('click', swallow, true);
		clearTimeout(timer);
		timer = window.setTimeout(done, 400);
	};
	// 뗌이 안 오고 다음 누름이 오면 거둔다 — 남은 가드가 다음 진짜 click을 삼키지 않게
	const done = () => {
		clearTimeout(timer);
		window.removeEventListener('pointerup', onUp, true);
		window.removeEventListener('pointercancel', done, true);
		window.removeEventListener('pointerdown', done, true);
		window.removeEventListener('click', swallow, true);
		if (stop === done) stop = null;
	};
	window.addEventListener('pointerup', onUp, true);
	window.addEventListener('pointercancel', done, true);
	window.addEventListener('pointerdown', done, true);
	stop = done;
}
