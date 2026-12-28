import { normalize } from './game';
import type { Problem } from './problems';

/**
 * 흔한 오답의 까닭 한 줄(2026-12-28). 틀리면 「아직이에요」만 떠서 왜 틀렸는지 알 수 없었다.
 * 까닭이 하나로 잡히는 오답만 적고, 정답은 말하지 않는다. 숫자를 안 써도 답이 되는 말이 있다
 * (20에 「하나가 빠졌어요」면 21이다) — 시험이 못 잡으니 더할 때마다 읽어 본다.
 * 글자 답은 숫자만, 보기형은 보기 글 그대로 적는다.
 */
export const WRONG_NOTES: Record<string, Record<string, string>> = {
	'nm-4100-trap': { '5000': '함정에 걸린 답이에요 — 마지막 10을 더하기 바로 앞의 수를 다시 떠올려 보세요' },
	'sh-corner-cut': {
		'3': '자른 선의 양 끝도 꼭짓점이에요 — 다시 세어 볼까요?',
		'4': '자른 선의 양 끝도 꼭짓점이에요 — 다시 세어 볼까요?'
	},
	'sh-rotate-180': {
		'89': '숫자는 잘 뒤집었어요 — 돌리면 앞뒤 순서도 바뀌어요',
		'68': '순서는 잘 바꿨어요 — 6을 거꾸로 들면 무엇이 될까요?'
	},
	'rank-share-tie': {
		'2': '셋째 줄을 보세요 — 8 둘은 1도 2도 아닌 1.5를 받았어요',
		'3': '셋째 줄을 보세요 — 8 둘은 1도 2도 아닌 1.5를 받았어요'
	},
	'cal-swapped-hands': { '7:25': '짧은바늘은 5에 딱 서 있지 않아요 — 36분 동안 조금 더 갔어요' },
	'ob-count-ones': { '20': '11처럼 1이 두 번 든 수와 100을 다시 세어 보세요' },
	'sh-polygon-diag': {
		'8': '늘어나는 폭이 늘 같지는 않아요 — 앞의 두 번을 견줘 보세요',
		'7': '앞의 두 수를 더한 값이라면 0 + 2가 5여야 해요'
	},
	'nm-percent-updown': {
		'원래 가격 그대로': '내릴 때의 10%는 오른 뒤의 가격으로 셈해요',
		'올리고 내린 순서에 따라 다르다': '순서를 바꿔 직접 셈해 보세요 — 100원으로 해 보면 쉬워요'
	},
	'rc-ring-neighbors': { '2': '오른쪽 이웃만 본다면 첫 묶음의 맨 앞은 8이어야 해요 — 그런데 15예요' },
	'cal-decimal-clock': { '3:45': '한 시간이 60분이라면 둘째 줄은 2:30이어야 해요 — 그런데 2:50이에요' },
	'kr-silent-ieung': {
		'3': '「아기」에도 ㅇ이 있는데 0이에요 — 어떤 ㅇ만 셌을까요?',
		'4': '「아기」에도 ㅇ이 있는데 0이에요 — 어떤 ㅇ만 셌을까요?'
	},
	'nm-power-op': {
		'12': '그냥 곱하면 첫 줄은 6이어야 해요',
		'81': '앞뒤를 바꿔 셈하면 첫 줄은 9여야 해요'
	},
	'sh-fold-punch': { '2': '한 번만 접었을 때의 답이에요 — 한 번 더 접었어요' }
};

/** 적어 둔 오답이면 까닭 한 줄, 아니면 null. 「7시 25분」 「3개」처럼 단위를 붙여 써도 찾는다 */
export function wrongNote(p: Problem, value: string | undefined): string | null {
	const notes = WRONG_NOTES[p.id];
	if (!notes || !value) return null;
	const key = (s: string) => (p.type === 'choice' ? normalize(s) : normalize(s).replace(/[시분개번]/g, ''));
	const v = key(value);
	return Object.entries(notes).find(([w]) => key(w) === v)?.[1] ?? null;
}
