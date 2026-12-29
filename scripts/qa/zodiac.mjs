// 띠 계산기(/read/zodiac-year, 2026-12-29) — 설날 앞뒤로 띠가 갈리는지 · 직접 적기 · 범위 밖 · 카드 안에 들어가는지.
import { launch, sleep, OUT } from './cdp.mjs';
const b = await launch('zodiac');
let fail = 0;
const ok = (name, pass, info = '') => { console.log(`${pass ? '통과' : '실패'}  ${name}${info ? '  — ' + info : ''}`); if (!pass) fail++; };
const until = async (cond) => { for (let i = 0; i < 40; i++) { if (await b.ev(`return !!(${cond});`)) return true; await sleep(250); } return false; };
const ANS = `(document.querySelector('.zplay .ans')?.innerText ?? '').trim()`;
const type = (v) => b.ev(`const x = document.querySelector('.zplay input'); x.focus(); x.select(); document.execCommand('insertText', false, '${v}'); return x.value;`);
const click = (t) => b.ev(`const x = [...document.querySelectorAll('.zplay button')].find((n) => (n.getAttribute('aria-label') ?? n.innerText).includes('${t}')); x?.click(); return !!x;`);

for (const [w, h] of [[390, 844], [320, 568]]) {
	await b.viewport(w, h, true);
	await b.go('/read/zodiac-year', 800);
	ok(`${w} 처음엔 2027년 양띠`, await until(`${ANS} === '양띠'`));
	ok(`${w} 계산기가 첫 화면에 보임`, await b.ev(`return document.querySelector('.zplay .year').getBoundingClientRect().bottom < innerHeight;`));
	await until(`document.querySelector('.zplay input')`);
	await type('1985');
	ok(`${w} 1985년 설날부터는 소띠`, await until(`${ANS} === '소띠'`), await b.ev(`return document.querySelector('.zplay .when').innerText.replace(/\\s+/g, ' ');`));
	await click('설날 앞');
	ok(`${w} 1985년 설날 앞은 쥐띠`, await until(`${ANS} === '쥐띠'`), await b.ev(`return document.querySelector('.zplay .sub').innerText;`));
	await click('한 해 뒤');
	ok(`${w} 다음 해로 넘기면 1986년 호랑이띠`, await until(`${ANS} === '호랑이띠'`));
	await type('1800');
	ok(`${w} 범위 밖이면 안내하고 답은 그대로`, (await until(`document.querySelector('.zplay .warn')`)) && (await b.ev(`return ${ANS};`)) === '호랑이띠');
	await type('1986');
	const out = await b.ev(`const c = document.querySelector('.zplay').getBoundingClientRect(); const t = document.querySelector('.gj').closest('.article').getBoundingClientRect();
		const past = (sel, box) => [...document.querySelectorAll(sel)].filter((n) => { const r = n.getBoundingClientRect(); return r.right > box.right + 0.5 || r.left < box.left - 0.5; }).length;
		return [past('.zplay *', c), past('.gj *', t)];`);
	ok(`${w} 계산기 · 육십갑자표가 카드 안에 들어감`, out[0] === 0 && out[1] === 0, out.join(' · '));
	ok(`${w} 표에 간지 60개`, (await b.ev(`return document.querySelectorAll('.gj td').length;`)) === 60);
	await b.go('/read/leap-year', 600);
	ok(`${w} 다른 글엔 계산기 없음(양성 대조)`, !(await b.ev(`return !!document.querySelector('.zplay');`)));
}
await b.close?.();
console.log(fail ? `실패 ${fail}` : '모두 통과');
process.exit(fail ? 1 : 0);
