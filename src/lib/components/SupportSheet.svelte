<script lang="ts">
	import { page } from '$app/state';
	import { track } from '$lib/analytics';
	import BottomSheet from './BottomSheet.svelte';

	/**
	 * 서버비 보태기(2026-12-02) — 헤더 로고 아래 작은 버튼. 누르면 계좌를 보여 주고 복사만 한다.
	 * 스스로 뜨지 않는다. 토스 · 카카오페이는 사용자 결정 뒤에(12/2).
	 */
	const BANK = '카카오뱅크';
	const ACCOUNT = '3333-01-6238718';

	let open = $state(false);
	let copied = $state<'idle' | 'ok' | 'fail'>('idle');

	function show() {
		open = true;
		copied = 'idle';
		track('support_open', { from: page.url.pathname });
	}

	async function copyText(text: string): Promise<boolean> {
		try {
			await navigator.clipboard.writeText(text);
			return true;
		} catch {
			// clipboard API가 없는 구형·인앱 브라우저
			try {
				const ta = document.createElement('textarea');
				ta.value = text;
				ta.style.position = 'fixed';
				ta.style.opacity = '0';
				document.body.appendChild(ta);
				ta.select();
				const ok = document.execCommand('copy');
				ta.remove();
				return ok;
			} catch {
				return false;
			}
		}
	}

	async function copy() {
		const ok = await copyText(ACCOUNT);
		copied = ok ? 'ok' : 'fail';
		track('support_copy', { ok: ok ? 1 : 0 });
	}
</script>

<button class="sbtn" onclick={show}>☕ 서버비 보태기</button>

<BottomSheet bind:open id="support" title="서버비 보태기">
	<p class="sub">딸깍은 혼자 만들고 있어요. 매일 문제를 내고 사이트를 돌리는 데 서버비가 들어요. 커피 한 잔 값이면 큰 힘이 돼요. 안 보태도 딸깍은 전부 무료예요.</p>

	<div class="acct">
		<span class="bank">{BANK}</span>
		<span class="num">{ACCOUNT}</span>
	</div>

	<button class="send" onclick={copy}>{copied === 'ok' ? '복사했어요' : '계좌번호 복사'}</button>
	{#if copied === 'fail'}
		<p class="err" role="alert">복사하지 못했어요. 번호를 길게 눌러 직접 복사해 주세요.</p>
	{/if}
</BottomSheet>

<style>
	.sbtn {
		min-height: 28px;
		padding: 2px 4px;
		margin-left: -4px;
		border: none;
		background: none;
		font-size: 11.5px;
		font-weight: 700;
		font-family: inherit;
		color: var(--muted);
		cursor: pointer;
		white-space: nowrap;
		transition: transform 250ms var(--ease-out-soft);
	}
	.sbtn:active {
		transform: scale(0.94);
		transition-duration: 80ms;
	}
	.sbtn:hover {
		color: var(--text);
	}
	.sub {
		margin-top: 2px;
		font-size: 13.5px;
		line-height: 1.65;
		color: var(--muted);
		word-break: keep-all;
	}
	.acct {
		margin-top: 14px;
		padding: 14px;
		border-radius: var(--radius-md);
		border: 1px solid hsl(var(--shadow-color) / 0.06);
		background: var(--panel);
		box-shadow: var(--shadow-1);
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 4px 10px;
	}
	.bank {
		font-size: 14px;
		font-weight: 700;
		color: var(--muted);
	}
	.num {
		font-size: 18px;
		font-weight: 900;
		color: var(--text);
		user-select: all;
		font-variant-numeric: tabular-nums;
	}
	.err {
		margin-top: 10px;
		font-size: 13.5px;
		font-weight: 700;
		color: var(--danger);
		word-break: keep-all;
	}
	.send {
		width: 100%;
		margin-top: 12px;
		padding: 14px;
		border: none;
		border-radius: var(--radius-md);
		background: var(--btn-face);
		color: #fff;
		font-size: 16px;
		font-weight: 800;
		font-family: inherit;
		cursor: pointer;
		box-shadow: 0 5px 0 var(--btn-edge);
		transition:
			transform 250ms var(--ease-out-soft),
			box-shadow 250ms var(--ease-out-soft);
	}
	.send:active {
		transform: translateY(5px);
		box-shadow: 0 0 0 var(--btn-edge);
		transition-duration: 80ms;
	}
	.send:focus-visible {
		outline: 3px solid var(--accent);
		outline-offset: 3px;
	}
</style>
