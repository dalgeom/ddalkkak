// scripts/stat-snapshot.mjs가 만든다 — 손으로 고치지 않는다.
// 오늘의 10문제에서 쌓인 풀이 기록(KV p:<id>)의 분야별 합. 문제 하나의 숫자는 담지 않는다.
import type { Snapshot } from '../stats';

export const STAT_SINCE = '2026-08-19';
export const STAT_AS_OF = '2026-12-11';
export const STAT_SNAPSHOT: Snapshot = {
	"total": {
		"n": 4369,
		"ok": 3277
	},
	"groups": {
		"d:언어·문자": {
			"problems": 52,
			"n": 253,
			"ok": 194
		},
		"cube": {
			"problems": 214,
			"n": 868,
			"ok": 661
		},
		"d:달력·시간": {
			"problems": 49,
			"n": 217,
			"ok": 167
		},
		"d:도형·전광판": {
			"problems": 56,
			"n": 218,
			"ok": 154
		},
		"d:규칙·분류": {
			"problems": 50,
			"n": 221,
			"ok": 156
		},
		"d:관찰·추리": {
			"problems": 56,
			"n": 250,
			"ok": 165
		},
		"d:수·연산": {
			"problems": 57,
			"n": 266,
			"ok": 186
		},
		"match": {
			"problems": 223,
			"n": 924,
			"ok": 763
		},
		"t:지리": {
			"problems": 14,
			"n": 56,
			"ok": 32
		},
		"t:상식": {
			"problems": 13,
			"n": 61,
			"ok": 53
		},
		"t:속담": {
			"problems": 12,
			"n": 74,
			"ok": 68
		},
		"t:문학": {
			"problems": 13,
			"n": 63,
			"ok": 32
		},
		"t:사자성어": {
			"problems": 14,
			"n": 61,
			"ok": 48
		},
		"t:위인": {
			"problems": 13,
			"n": 83,
			"ok": 63
		},
		"t:한국사": {
			"problems": 11,
			"n": 34,
			"ok": 24
		},
		"t:예술": {
			"problems": 15,
			"n": 85,
			"ok": 46
		},
		"t:세계사": {
			"problems": 14,
			"n": 74,
			"ok": 53
		},
		"t:과학": {
			"problems": 13,
			"n": 70,
			"ok": 60
		},
		"t:영화드라마": {
			"problems": 11,
			"n": 53,
			"ok": 26
		},
		"t:음악": {
			"problems": 10,
			"n": 65,
			"ok": 49
		},
		"t:스포츠": {
			"problems": 11,
			"n": 51,
			"ok": 23
		},
		"t:게임": {
			"problems": 14,
			"n": 40,
			"ok": 24
		},
		"t:맞춤법": {
			"problems": 7,
			"n": 28,
			"ok": 26
		},
		"t:동물": {
			"problems": 13,
			"n": 62,
			"ok": 56
		},
		"t:유래": {
			"problems": 13,
			"n": 61,
			"ok": 47
		},
		"t:음식": {
			"problems": 11,
			"n": 38,
			"ok": 26
		},
		"t:우주": {
			"problems": 13,
			"n": 49,
			"ok": 37
		},
		"t:국기": {
			"problems": 4,
			"n": 21,
			"ok": 17
		},
		"t:수도": {
			"problems": 4,
			"n": 13,
			"ok": 11
		},
		"t:순우리말": {
			"problems": 3,
			"n": 10,
			"ok": 10
		}
	}
};
