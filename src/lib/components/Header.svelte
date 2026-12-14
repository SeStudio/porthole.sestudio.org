<script>
  import { localizedPath } from '$lib/i18n/index.js';
  import { DISCORD_URL } from '$lib/data/site.js';
  import Logo from './Logo.svelte';
  import Icon from './Icon.svelte';
  import LangSwitcher from './LangSwitcher.svelte';

  let { t, lang, page = '' } = $props();
  const home = $derived(localizedPath(lang));
</script>

<header class="site-header">
  <div class="container bar">
    <a href={home} class="brand"><Logo size={32} wordmark /></a>
    <nav>
      <a href={home + '#how'}>{t.nav.how}</a>
      <a href={home + '#faq'}>{t.nav.faq}</a>
      <a href={localizedPath(lang, 'security')} aria-current={page === 'security' ? 'page' : undefined}>{t.nav.security}</a>
    </nav>
    <div class="actions">
      <a class="community" href={DISCORD_URL} aria-label="Discord"><Icon name="discord" size={19} /></a>
      <LangSwitcher {lang} {page} {t} />
      <a class="btn btn-support support" href={home + '#support'} aria-label={t.footer.links.support}>
        <Icon name="heart" size={17} /><span>{t.footer.links.support}</span>
      </a>
      <a class="btn btn-primary download" href={home + '#download'} aria-label={t.footer.links.download}>
        <Icon name="download" size={18} /><span>{t.footer.links.download}</span>
      </a>
    </div>
  </div>
</header>

<style>
  .site-header { position: sticky; top: 0; z-index: 4; background: rgba(15,18,23,.94); border-bottom: 1px solid var(--line); }
  .bar, nav, .actions, .support, .brand { display: flex; align-items: center; }
  .bar { max-width: var(--maxw-header); min-height: 64px; gap: clamp(16px, 3.4vw, 54px); }
  nav { margin-inline-start: auto; gap: clamp(12px, 2vw, 28px); }
  nav a, .support { color: var(--muted); line-height: 1.3; font-size: .91rem; }
  nav a:hover, nav a[aria-current], .support:hover { color: var(--text); }
  .actions { gap: clamp(10px, 1.45vw, 21px); }
  .support { gap: 8px; padding: .55rem .85rem; color: white; }
  .community { display: grid; place-items: center; width: 36px; height: 36px; border-radius: var(--radius-sm); background: var(--panel); }
  .support :global(svg) { color: inherit; flex: none; }
  .download { padding: .55rem .85rem; font-size: .9rem; }

  @media (max-width: 1000px) {
    .actions { margin-inline-start: auto; }
    .bar { flex-wrap: wrap; gap: 0 16px; padding-top: 8px; }
    nav { justify-content: center; order: 1; width: 100%; padding: 4px 0 8px; gap: 18px; flex-wrap: wrap; }
  }
  @media (max-width: 700px) {
    .site-header { position: relative; }
    .community { display: none; }
    .bar { min-height: 58px; gap: 9px; }
    nav { gap: 5px 13px; }
    nav a { font-size: .85rem; }
    .actions { gap: 8px; }
    .download span, .support span { display: none; }
    .download, .support { width: 40px; height: 40px; justify-content: center; padding: 0; }
  }
</style>
