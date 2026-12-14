<script>
  import { LANGS, localizedPath } from '$lib/i18n/index.js';
  import Icon from './Icon.svelte';

  /** @type {HTMLDetailsElement} */
  let menu;
  /** @type {HTMLElement} */
  let trigger;

  let { lang, page = '', t } = $props();
  const current = $derived(LANGS.find((l) => l.slug === lang) ?? LANGS[0]);
  /** @param {PointerEvent} event */
  function closeOutside(event) {
    if (menu.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
  }

  /** @param {KeyboardEvent} event */
  function closeOnEscape(event) {
    if (menu.open && event.key === 'Escape') {
      menu.open = false;
      trigger.focus();
    }
  }
</script>

<svelte:window onpointerdown={closeOutside} onkeydown={closeOnEscape} />

<details bind:this={menu} class="lang">
  <summary bind:this={trigger} aria-label={t.misc.changeLanguage + ': ' + current.name} title={t.misc.changeLanguage}>
    <Icon name="globe" size={17} />
    <span class="cur">{lang.toUpperCase()}</span>
    <svg class="caret" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"
      ><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg
    >
  </summary>
  <div class="menu">
    {#each LANGS as l (l.slug)}
      <a
        href={localizedPath(l.slug, page)}
        hreflang={l.hreflang}
        lang={l.htmlLang ?? l.hreflang}
        data-sveltekit-reload
        aria-current={l.slug === lang ? 'true' : undefined}
        class:active={l.slug === lang}>{l.name}</a
      >
    {/each}
  </div>
</details>

<style>
  .lang {
    position: relative;
    min-width: 0;
  }
  summary {
    list-style: none;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 8px 11px;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--muted);
    font-size: 0.9rem;
    font-weight: 500;
    cursor: pointer;
    user-select: none;
    min-width: 0;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary :global(svg) {
    flex: none;
  }
  summary:hover {
    color: var(--text);
    background: rgba(255, 255, 255, 0.11);
  }
  .cur { font-size: .76rem; letter-spacing: .03em; }
  @media (max-width: 1100px) { .cur { display: none; } }
  .caret {
    transition: transform 150ms ease;
  }
  details[open] .caret {
    transform: rotate(180deg);
  }
  .menu {
    position: absolute;
    right: 0;
    top: calc(100% + 8px);
    z-index: 90;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px;
    width: min(94vw, 420px);
    max-height: 62vh;
    overflow: auto;
    padding: 8px;
    border-radius: var(--radius);
    border: 1px solid var(--line-strong);
    background: var(--panel-2);
    box-shadow: 0 24px 60px -20px rgba(0, 0, 0, 0.8);
  }
  .menu a {
    display: block;
    padding: 8px 10px;
    border-radius: 8px;
    color: var(--muted);
    font-size: 0.9rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .menu a:hover {
    background: rgba(255, 255, 255, 0.05);
    color: var(--text);
  }
  .menu a.active {
    color: var(--text);
    background: rgba(76, 134, 240, 0.15);
  }
  @media (max-width: 520px) {
    .menu {
      grid-template-columns: 1fr;
      position: fixed;
      top: 57px;
      left: 12px;
      right: 12px;
      width: auto;
    }
  }
</style>
