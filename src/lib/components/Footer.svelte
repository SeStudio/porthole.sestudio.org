<script>
  import { localizedPath } from '$lib/i18n/index.js';
  import { STEAM_APP_URL, SOURCE_URL, STUDIO_URL, DISCORD_URL } from '$lib/data/site.js';
  import Logo from './Logo.svelte';
  let { t, lang } = $props();
</script>

<footer>
  <div class="container foot">
    <div class="identity">
      <a href={localizedPath(lang)}><Logo size={26} wordmark /></a>
      <span>{t.footer.copyright}</span>
    </div>
    <nav aria-label="Porthole">
      <a href={localizedPath(lang, 'security')}>{t.footer.links.security}</a>
      <a href={STEAM_APP_URL}>{t.footer.links.steam}</a>
      <a href={localizedPath(lang) + '#support'}>{t.footer.links.support}</a>
      <a href={DISCORD_URL}>{t.footer.links.discord}</a>
      <a href={STUDIO_URL}>{t.footer.links.studio}</a>
      {#if SOURCE_URL}<a href={SOURCE_URL}>{t.footer.links.github}</a>{/if}
      <a href={localizedPath(lang) + '#download'}>{t.footer.links.download}</a>
    </nav>
  </div>
</footer>

<style>
  footer { border-top: 1px solid var(--line); }
  .foot { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 24px; padding-block: 32px; }
  .identity { display: flex; align-items: center; gap: 14px; }
  .identity > span { color: var(--faint); font-size: .8rem; }
  nav { display: flex; gap: 8px 18px; flex-wrap: wrap; }
  nav a { color: var(--muted); font-size: .88rem; }
</style>
