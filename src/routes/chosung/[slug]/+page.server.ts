import { error } from '@sveltejs/kit';
import { CHOSUNG_CATEGORIES } from '$lib/data/chosung';
import { CHOSUNG_WORDS, categoryBySlug, chosungOf, collisionsOf, shownCho } from '$lib/chosung';
import { COUNTRY_REGION, REGION_ORDER } from '$lib/data/countryRegions';
import { ANIMAL_GROUP, ANIMAL_GROUP_ORDER } from '$lib/data/animalGroups';
import { FOOD_GROUP, FOOD_GROUP_ORDER } from '$lib/data/foodGroups';
import { fruitKind } from '$lib/data/fruitGroups';
import { CHOSUNG_HARD } from '$lib/data/chosungHard';
import type { EntryGenerator } from './$types';

// 낱말은 빌드에 박혀 있으니 요청마다 다시 만들 이유가 없다.
export const prerender = true;

const NOUN: Record<string, string> = {
	animal: '동물 이름',
	food: '음식 이름',
	'fruit-vegetable': '과일·채소 이름',
	country: '나라 이름',
	snack: '과자 이름',
	movie: '영화 제목',
	proverb: '속담',
	drama: '드라마 제목',
	insect: '곤충 이름',
	flower: '꽃 이름'
};

export const entries: EntryGenerator = () => CHOSUNG_CATEGORIES.map((c) => ({ slug: c.slug }));

export function load({ params }) {
	const c = categoryBySlug(params.slug);
	if (!c) error(404, '없는 분야입니다');

	// 전부 늘어놓은 목록은 애드센스가 「가치가 별로 없는 콘텐츠」로 반려했다(matchstickKinds.ts 참조).
	// 그래서 대표 10개 + 아래 글자 수 목록(글자 수당 최대 8, 정답은 접어 둠)만 싣고 나머지는 게임 화면이 맡는다.
	const items = c.featured.map((w) => {
		const x = CHOSUNG_WORDS.find((y) => y.category === c.slug && y.word === w);
		if (!x) throw new Error(`${c.slug}의 featured에 없는 낱말: ${w}`);
		return { cho: shownCho(x.word), word: x.word, hint: x.hint, why: c.featuredWhy[w] ?? '' };
	});

	// 글자 수 구성 — 분야마다 다르다(사자성어는 전부 넷)
	const byLen = new Map<number, number>();
	for (const [w] of c.words) byLen.set(w.length, (byLen.get(w.length) ?? 0) + 1);
	const lengths = [...byLen].sort((a, b) => a[0] - b[0]).map(([len, count]) => ({ len, count }));

	// 글자 수로 풀어 보기 — 「두글자 과일」 꼴 검색어가 클릭이 잘 났다(11/18 서치어드바이저).
	// 대표를 뺀 표본이 3개 이상인 글자 수만, 앞에서 8개. 보일 글자 수가 둘 미만이면(사자성어) 절을 뺀다.
	// 상한 8을 올리지 말 것 — 나라 · 과자 · 영화는 이미 쪽에 실리는 낱말이 절반을 넘는다.
	// 나라: 쪽에 실리는 낱말 54/68(대표 10 · 글자 수 32 · 대륙 12), 게임에만 14 — 대륙 상한 3도 올리지 말 것.
	// 속담은 상한 4: 쪽에 실리는 낱말 30/51(대표 10 · 글자 수 20), 게임에만 21 (12/16).
	// 곤충은 상한 5: 이름이 52개뿐이라 8이면 쪽에 절반을 훌쩍 넘게 실린다 — 실리는 수는 chosung.test.ts가 묶는다 (12/23).
	const rest = CHOSUNG_WORDS.filter((x) => x.category === c.slug && !c.featured.includes(x.word));
	// 꽃도 상한 5: 60개 가운데 25개만 쪽에 실린다 (12/28).
	const cap = c.slug === 'proverb' ? 4 : c.slug === 'insect' || c.slug === 'flower' ? 5 : 8;
	const nums = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열'];
	const pack = (list: typeof rest) => list.map((x) => ({ cho: shownCho(x.word), word: x.word, hint: x.hint }));
	const lens = [...new Set(rest.map((x) => x.word.length))]
		.sort((a, b) => a - b)
		.map((len) => ({ len, all: rest.filter((x) => x.word.length === len) }))
		.filter((g) => g.all.length >= 3)
		.map((g) => ({
			len: g.len,
			label: `${nums[g.len] ?? g.len} 글자 ${NOUN[c.slug] ?? `${c.name} 이름`}`,
			words: pack(g.all.slice(0, cap))
		}));
	// 과일·채소는 둘을 갈라 싣는다(12/28) — 이 쪽 1위 검색어가 「두글자 과일」인데 섞여 있어 골라 읽어야 했다.
	// 실리는 수는 예전(글자 수 16개)과 같다. 제목의 수는 대표까지 센 전체 수다.
	const FRUIT_CAPS = [['과일', 2, 6], ['과일', 3, 3], ['채소', 2, 4], ['채소', 3, 3]] as const;
	const byLength =
		c.slug === 'fruit-vegetable'
			? FRUIT_CAPS.map(([kind, len, n]) => ({
					len,
					label: `${nums[len]} 글자 ${kind} 이름 ${c.words.filter(([w]) => w.length === len && fruitKind(w) === kind).length}개`,
					words: pack(rest.filter((x) => x.word.length === len && fruitKind(x.word) === kind).slice(0, n))
				}))
			: lens.length >= 2
				? lens
				: [];

	// 다섯 글자 나라는 접지 않고 이름을 바로 보여 준다(12/29) — 이름을 찾으러 온 검색이라 초성만 보이면 답이 아니다.
	// 이 쪽에 이미 실린 이름만 쓴다. 세계 나라를 다 늘어놓지 말 것(위 반려 주석).
	// 네 글자 동물도 같은 까닭으로 연다(12/30) — 「네글자 동물」 검색 순위가 두 · 세 글자보다 낮았다. 열 개 모두 이미 쪽에 있다.
	// 두 글자 음식(12/30 오후)도 같은 방식. 두 글자 과일만은 23개를 모두 적는다 — 「두글자 과일」 순위가 1위 → 4.5위로 밀렸고,
	// 첫 화면의 다른 글은 이름을 다 적어 둔다. 쪽에 실리는 낱말이 절반(41/83)을 넘지 않게 채소는 열지 않는다(fruitGroups.test.ts).
	const OPEN_LEN: Record<string, number> = { country: 5, animal: 4, food: 2, 'fruit-vegetable': 2 };
	const isFruit = c.slug === 'fruit-vegetable';
	const openWords = c.words.map(([w]) => w).filter((w) => w.length === OPEN_LEN[c.slug] && (!isFruit || fruitKind(w) === '과일'));
	const openNames = isFruit
		? openWords
		: openWords.filter((w) => c.featured.includes(w) || byLength.some((g) => g.words.some((x) => x.word === w)));
	const openRest = openWords.length - openNames.length;
	const bugs = openNames.filter((w) => ANIMAL_GROUP[w] === '곤충과 작은 벌레');
	// 과일 이름을 첫 초성별로 묶은 줄. 다른 분야는 문장에 이름이 다 들어가 비워 둔다.
	const openRows = isFruit
		? [...new Set(openNames.map((w) => chosungOf(w)[0]))].sort().map((k) => ({ cho: k, names: openNames.filter((w) => chosungOf(w)[0] === k) }))
		: [];
	const openLen = openWords.length
		? {
				len: OPEN_LEN[c.slug],
				label: byLength.find((g) => g.len === OPEN_LEN[c.slug])!.label,
				total: openWords.length,
				names: openNames,
				rows: openRows,
				text: isFruit
					? `두 글자 과일 이름은 이 퀴즈에 ${openWords.length}개 있습니다. 첫 초성이 같은 것끼리 묶었어요. ㅅㄱ 과일이면 「ㅅ」 줄에서 찾으면 됩니다. 이 구역만 이름을 바로 보여 줍니다.`
					: c.slug === 'food'
						? `두 글자 음식 이름은 이 퀴즈에 ${openWords.length}개 있습니다. ${openNames.join(', ')} ${openNames.length}개를 먼저 보여 드리고, ${openRest}개는 퀴즈에서 찾아보세요. 이 구역만 이름을 바로 보여 줍니다.`
						: c.slug === 'country'
							? `다섯 글자 나라 이름은 이 퀴즈에 ${openWords.length}개 있습니다. ${openNames.join(', ')}가 있고, ${openRest}개는 퀴즈에서 찾아보세요. ${openWords.length}개 가운데 ${openWords.filter((w) => w.endsWith('아')).length}개가 「아」로 끝납니다. 이 구역만 이름을 바로 보여 줍니다.`
							: `네 글자 동물 이름은 이 퀴즈에 ${openWords.length}개 있습니다. ${openNames.join(', ')}입니다. 이 가운데 ${bugs.join(' · ')} ${nums[bugs.length]} 가지는 곤충입니다. 이 구역만 이름을 바로 보여 줍니다.`
			}
		: null;

	// 검색 설명에 넣는 글자 수 한 구절(12/29). 글자 수 구역이 없는 분야(사자성어)는 빈 문자열.
	const shownLens = [...new Set(byLength.map((g) => g.len))].sort((a, b) => a - b).map((n) => `${nums[n]} 글자`);
	const lenRange = shownLens.length > 2 ? `${shownLens[0]}부터 ${shownLens.at(-1)}까지` : shownLens.join(' · ');
	const lenPhrase = lenRange ? `${lenRange} ${NOUN[c.slug]}을 글자 수로도 골라 풀어요.` : '';

	// 대륙으로 풀어 보기 — 나라 분야만. 대륙별 수 · 가장 많은 첫 초성은 나라 전체로 세고,
	// 문제는 위 대표 · 글자 수 목록에 안 나온 것만 대륙당 앞에서 3개(음식 갈래는 2개).
	const shown = new Set([...c.featured, ...byLength.flatMap((g) => g.words.map((x) => x.word))]);
	const groupBy = (order: string[], of: Record<string, string>, cap = 3) =>
		order.map((name) => {
			const all = CHOSUNG_WORDS.filter((x) => x.category === c.slug && of[x.word] === name);
			const first = new Map<string, number>();
			for (const x of all) {
				const k = chosungOf(x.word)[0];
				first.set(k, (first.get(k) ?? 0) + 1);
			}
			const topCount = Math.max(0, ...first.values());
			const top = [...first].filter(([, n]) => n === topCount).map(([k]) => k);
			const picks = all
				.filter((x) => !shown.has(x.word))
				.slice(0, cap)
				.map((x) => ({ cho: chosungOf(x.word), word: x.word, hint: x.hint }));
			return { name, count: all.length, top, topCount, picks, words: all.map((x) => x.word) };
		});
	const regions = c.slug === 'country' ? groupBy(REGION_ORDER, COUNTRY_REGION) : [];
	// 무리로 풀어 보기(12/23) — 동물 분야만, 대륙 구역과 같은 틀. 쪽에 실리는 수는 animalGroups.test.ts가 묶는다.
	// 음식은 갈래로 풀어 보기(12/24) — 쪽에 실리는 낱말이 절반을 넘지 않게 갈래마다 2개(foodGroups.test.ts).
	const groups =
		c.slug === 'animal'
			? groupBy(ANIMAL_GROUP_ORDER, ANIMAL_GROUP)
			: c.slug === 'food'
				? groupBy(FOOD_GROUP_ORDER, FOOD_GROUP, 2)
				: [];

	// 첫소리로 찾기 · 초성으로 내면 어려운 이름(12/30) — 「ㄱ으로 시작하는 동물」 · 「어려운 나라 이름」을 찾는 사람이 이 쪽에 오는데 맞는 구역이 없었다.
	// 수는 분야 전체로 세고, 이름은 위에서 이미 쪽에 실린 것만 쓴다. 나라는 줄마다 세 개까지(전부 늘어놓은 목록은 반려됐다).
	const onPage = new Set([...shown, ...openNames, ...[...regions, ...groups].flatMap((g) => g.picks.map((x) => x.word))]);
	const nameCap = c.slug === 'country' ? 3 : Infinity;
	const all = c.words.map(([w]) => w);
	const row = (key: string, ws: string[]) => {
		const names = ws.filter((w) => onPage.has(w)).slice(0, nameCap);
		return { key, count: ws.length, names, rest: ws.length - names.length };
	};
	const bySound = ['animal', 'country', 'fruit-vegetable'].includes(c.slug);
	const firsts = bySound ? [...new Set(all.map((w) => chosungOf(w)[0]))].sort().map((k) => row(k, all.filter((w) => chosungOf(w)[0] === k))) : [];
	const lasts = bySound
		? [...new Set(all.map((w) => w.at(-1)!))]
				.map((k) => row(k, all.filter((w) => w.endsWith(k))))
				.filter((r) => r.count >= 3 && r.names.length)
				.sort((a, b) => b.count - a.count)
		: [];
	const collisions = collisionsOf(c.slug);
	const hard = Object.entries(CHOSUNG_HARD[c.slug] ?? {}).map(([word, why]) => ({
		cho: chosungOf(word),
		word,
		why,
		hint: CHOSUNG_WORDS.find((x) => x.category === c.slug && x.word === word)!.hint,
		same: collisions.find((g) => g.words.includes(word))?.words.filter((w) => w !== word) ?? []
	}));

	// 링크에 쓰는 값만 보낸다 — 분야 객체를 통째로 실으면 남의 분야 낱말·본문이 모든 페이지에
	// 직렬화된다(trivia/[slug] 주석, 2026-09-28).
	const others = CHOSUNG_CATEGORIES.filter((x) => x.slug !== c.slug).map((x) => ({
		slug: x.slug,
		title: x.title,
		count: x.words.length
	}));

	return {
		category: { slug: c.slug, name: c.name, title: c.title, intro: c.intro, deepDive: c.deepDive, guide: c.guide },
		count: c.words.length,
		items,
		lengths,
		byLength,
		openLen,
		lenPhrase,
		regions,
		groups,
		firsts,
		lasts,
		hard,
		collisions,
		others
	};
}
