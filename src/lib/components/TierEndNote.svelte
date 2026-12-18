<script lang="ts">
	import { tierName, type Tier } from '$lib/tiers';

	/**
	 * 단계 마지막 판을 깬 결과 화면의 한 줄(2026-10-22). 10/21 첫날 상식 고수 판을 다 깬 사람이 「이 판 다시 하기」 ·
	 * 「단계 지도 보기」만 보고 떠났다. 판은 매일 더해지고 지도에 「새」로 보인다는 걸 그 자리에서 알린다.
	 */
	let { tier }: { tier: Tier } = $props();
</script>

<p class="tend rise" style="--i:2">
	<b>{tierName(tier)} 판을 다 깼어요.</b> 새 판은 매일 조금씩 더해져요. 새로 생긴 판은 단계 지도에 「새」로 보여 드려요.
</p>

<style>
	/* 금빛 안내 면 — 테두리 대신 왼쪽 띠 + 옅은 그림자 */
	.tend {
		margin: 16px 0 0;
		padding: 14px 16px;
		border-radius: var(--radius-md);
		background: var(--gold-bg);
		box-shadow:
			inset 4px 0 0 var(--gold),
			var(--shadow-1);
		color: var(--text);
		font-size: 14px;
		line-height: 1.65;
		word-break: keep-all;
		text-align: left;
	}
	.tend b {
		color: var(--gold-text);
		font-weight: 800;
	}
</style>
