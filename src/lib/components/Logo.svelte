<script>
  let { size = 34, wordmark = false } = $props();
</script>

<span class="logo" style="--s:{size}px">
  <img src="/logos/mark-white.svg" width={size} height={size} alt="" />
  {#if wordmark}<span>Porthole</span>{/if}
</span>

<style>
  .logo { display: inline-flex; align-items: center; gap: .42em; color: var(--text); font-weight: 700; font-size: calc(var(--s) * .75); line-height: 1; letter-spacing: -.025em; }
  img { width: var(--s); height: var(--s); flex: none; }
</style>
