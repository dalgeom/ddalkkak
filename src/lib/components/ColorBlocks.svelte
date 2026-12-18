<script lang="ts">
	let { rows }: { rows: string[] } = $props();

	const COL: Record<string, string> = {
		R: '#ff3b30',
		O: '#ff9500',
		Y: '#ffcc00',
		G: '#28a745',
		B: '#1e88ff',
		N: '#232a7c',
		P: '#8e24aa'
	};
	// 색 블록은 배경색으로만 표현되므로 스크린리더용 한글 색이름을 붙인다.
	const NAME: Record<string, string> = {
		R: '빨강',
		O: '주황',
		Y: '노랑',
		G: '초록',
		B: '파랑',
		N: '남색',
		P: '보라'
	};

	/** 색약 사용자도 구분할 수 있게 블록 안에 색 코드 글자를 띄운다(WCAG 1.4.1: 색만으로 정보 전달 금지).
	 *  배경 밝기에 따라 글자색을 검정/흰색으로 골라 대비를 확보한다. */
	function txtColor(hex: string): string {
		const r = parseInt(hex.slice(1, 3), 16);
		const g = parseInt(hex.slice(3, 5), 16);
		const b = parseInt(hex.slice(5, 7), 16);
		return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? '#2c2822' : '#fff';
	}

	/** 폭 가중치 합: 색 블록=1, 연산자/물음표=0.55 */
	function rowUnits(row: string): number {
		let n = 0;
		for (const it of row.split(' ')) {
			if (it === '+' || it === '-' || it === '=' || it === '?') n += 0.55;
			else n += 1;
		}
		return Math.max(1, n);
	}
</script>

<!-- 키를 row 문자열로 두면 같은 줄이 두 번 나오는 문제에서 중복 키 런타임 에러가 난다 -->
{#each rows as row, ri (ri)}
	<div class="crow" style="--n:{rowUnits(row)}">
		{#each row.split(' ') as it, i (i)}
			{#if it === '+' || it === '-' || it === '='}
				<div class="cop">{it === '-' ? '−' : it}</div>
			{:else if it === '?'}
				<div class="cunk">?</div>
			{:else}
				<div
						class="csq"
						style="background:{COL[it]}; color:{txtColor(COL[it])}"
						role="img"
						aria-label={NAME[it] ?? it}
					>
						{it}
					</div>
			{/if}
		{/each}
	</div>
{/each}

<style>
	.crow {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 5px;
		row-gap: 8px;
		margin: 10px 0;
	}
	/* Layer 0 — flex-shrink 기반 절대 안전망 */
	.csq {
		flex: 1 1 0;
		min-width: 0;
		max-width: 34px;
		aspect-ratio: 1;
		height: auto;
		border-radius: 7px;
		box-shadow: inset 0 -3px 5px hsl(var(--shadow-color) / 0.22);
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: clamp(11px, 4.5cqi, 15px);
		font-weight: 800;
		line-height: 1;
		user-select: none;
	}
	.cop {
		font-size: clamp(14px, 5cqi, 21px);
		font-weight: 900;
		text-align: center;
		flex: none;
		color: var(--text);
	}
	.cunk {
		flex: 1 1 0;
		min-width: 0;
		max-width: 34px;
		aspect-ratio: 1;
		height: auto;
		border-radius: 7px;
		border: 2px dashed #b7a98f;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: clamp(13px, 4cqi, 18px);
		font-weight: 900;
		color: #c0392b;
	}
	/* Layer 1 — 컨테이너 폭 기준 정밀 축소 */
	@supports (container-type: inline-size) {
		.csq,
		.cunk {
			flex: none;
			width: clamp(14px, calc(100cqi / var(--n, 1) * 0.9), 34px);
		}
		.cop {
			font-size: clamp(14px, calc(100cqi / var(--n, 1) * 0.55), 21px);
			width: auto;
		}
	}
</style>
