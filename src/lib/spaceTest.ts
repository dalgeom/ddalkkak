/**
 * 공간지각 테스트(12/11) — 「공간지각 테스트」 · 「공간지각능력 테스트」를 검색해 오는 사람용 입구.
 * 쌓기나무 개수 세기 5문제와 전개도 접기 5문제를 번갈아 낸다. 문제는 고정 씨앗이라 누구에게나 같다.
 * 쌓기나무는 단계 1 · 1 · 2 · 2 · 3(입체 그림 → 세 방향 그림), 전개도는 십자 모양 셋 + 다른 모양 둘.
 */
import { problemAt, type CubeNetProblem } from './cubenet';
import { netShape } from './cubeStages';
import { rngOf, stackRound, type StackProblem } from './stack';

export type SpaceQ = { kind: 'stack'; p: StackProblem } | { kind: 'cube'; p: CubeNetProblem };

function cubePicks(): CubeNetProblem[] {
	const cross: CubeNetProblem[] = [];
	const other: CubeNetProblem[] = [];
	for (let i = 0; cross.length < 3 || other.length < 2; i++) {
		const p = problemAt(i);
		if (netShape(p) === '1-4-1') {
			if (cross.length < 3) cross.push(p);
		} else if (other.length < 2) other.push(p);
	}
	return [...cross, ...other];
}

function build(): SpaceQ[] {
	const R = rngOf('space-test');
	const stacks = [1, 1, 2, 2, 3].map((t) => stackRound(R, t, 0));
	const cubes = cubePicks();
	return stacks.flatMap((p, i) => [
		{ kind: 'stack' as const, p },
		{ kind: 'cube' as const, p: cubes[i] }
	]);
}

export const SPACE_QS: SpaceQ[] = build();

export function spaceGrade(score: number): { title: string; body: string } {
	if (score >= 9) return { title: '머릿속에서 척척 돌리는 단계', body: '보이지 않는 뒤쪽과 접힌 면을 거의 다 맞혔어요. 쌓기나무 고수 단계(최소 · 최대 개수)에 도전해 보세요.' };
	if (score >= 7) return { title: '공간 감각이 좋은 단계', body: '대부분 맞혔어요. 틀린 문제가 전개도라면 「마주 보는 면 세 쌍」부터 찾는 습관을 들이면 금방 늘어요.' };
	if (score >= 4) return { title: '감을 잡아 가는 단계', body: '쉬운 그림은 잘 보지만 그림이 커지면 헷갈려요. 쌓기나무는 층마다, 전개도는 마주 보는 면부터 나눠 보면 쉬워져요.' };
	return { title: '이제 익혀 가는 단계', body: '공간 문제는 요령을 알면 점수가 바로 달라져요. 아래 해설을 한 번 읽고 다시 풀어 보세요.' };
}
