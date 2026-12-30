// 초성 분야 쪽의 「첫소리로 찾기 · 초성으로 내면 어려운 이름」(2026-12-30) — 원본 HTML · 눌러 열림 · 줄 높이 · 다른 분야에는 없음 · 폭.
import { launch, OUT } from './cdp.mjs';
const BASE = process.env.QA_BASE || 'https://ddalkkak.app';
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };
const text = async (p) => (await (await fetch(BASE + p)).text()).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');

for (const [slug, words] of [
	['animal', ['첫소리로 동물 찾기', 'ㄱ으로 시작하는 동물 18개', '리로 끝나는 동물 10개', '초성으로 내면 어려운 동물 이름 8개']],
	['country', ['첫소리로 나라 찾기', 'ㄹ로 시작하는 나라 3개', '국으로 끝나는 나라 6개', '초성으로 내면 어려운 나라 이름 10개']],
	['fruit-vegetable', ['첫소리로 과일·채소 찾기', 'ㅅ으로 시작하는 과일·채소 11개', '추로 끝나는 과일·채소 8개']]
]) {
	const t = await text('/chosung/' + slug);
	const no = words.filter((w) => !t.includes(w));
	ok(`${slug} 원본 HTML에 구역이 있음`, !no.length, no.join(' / '));
}
const food = await text('/chosung/food');
ok('음식 쪽에는 새 구역이 없음', food.includes('음식') && !food.includes('첫소리로') && !food.includes('초성으로 내면 어려운'));

const b = await launch('chofirst');
for (const slug of ['animal', 'country', 'fruit-vegetable']) {
	for (const [w, h] of [[390, 844], [320, 568], [1280, 900]]) {
		await b.viewport(w, h, w < 900);
		await b.go('/chosung/' + slug, 800);
		const c = await b.ev(`for (let i = 0; i < 80 && !document.querySelector('#first details'); i++) await new Promise((r) => setTimeout(r, 100)); const all = [...document.querySelectorAll('.rows2 summary, .rows2 .none')]; const d = [...document.querySelectorAll('#first details')]; const shut = d.filter((x) => !x.open).length; d[0].querySelector('summary').click(); await new Promise((r) => setTimeout(r, 100)); const p = d[0].querySelector('.names'); const names = p.getBoundingClientRect().height; d.forEach((x) => (x.open = true)); await new Promise((r) => setTimeout(r, 100)); const cut = [...document.querySelectorAll('.rows2 li, #hard li')].filter((e) => e.scrollWidth > e.clientWidth + 1).length; return { n: d.length, shut, names: Math.round(names), low: all.filter((e) => e.getBoundingClientRect().height < 44).length, cut, over: document.documentElement.scrollWidth - innerWidth, hard: document.querySelectorAll('#hard li').length };`);
		ok(`${slug} ${w}×${h} 접혀 있다가 눌러 열림 · 줄 높이 · 넘침`, c.n > 10 && c.shut === c.n && c.names > 20 && !c.low && !c.cut && c.over <= 0 && c.hard === ({ animal: 8, country: 10 }[slug] ?? 0), JSON.stringify(c));
		for (const id of ['first', 'hard']) {
			if (!(await b.ev(`const e = document.getElementById('${id}'); if (!e) return false; document.querySelectorAll('#first details').forEach((x, i) => (x.open = i < 2)); e.scrollIntoView({ block: 'start' }); await new Promise((r) => setTimeout(r, 300)); return true;`))) continue;
			await b.shot(OUT + `chofirst-${slug}-${id}-${w}.jpg`);
		}
	}
}
await b.close();
console.log(fail ? `실패 ${fail}` : '모두 통과');
process.exit(fail ? 1 : 0);
