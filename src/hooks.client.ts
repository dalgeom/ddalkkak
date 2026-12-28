import type { ClientInit } from '@sveltejs/kit';

/* 이 쪽의 JS 조각을 하나라도 못 받으면 SvelteKit이 이미 그려진 본문을 지우고 「Internal Error」나 noindex 오류 화면으로 바꾼다.
   검색 로봇이 그 화면을 읽어 간 일이 있다(12/24 네이버 /bee). 시작하기 전에 먼저 받아 보고, 실패하면 여기서 멈춰 본문을 남긴다.
   요청 때 그리는 쪽(/, /trivia 등)은 modulepreload 태그가 없어 해당하지 않는다. */
export const init: ClientInit = async () => {
	const nodes = document.querySelectorAll<HTMLLinkElement>('link[rel="modulepreload"][href*="/nodes/"]');
	await Promise.all([...nodes].map((l) => import(/* @vite-ignore */ l.href)));
};
