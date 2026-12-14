<script>
  import { onMount } from 'svelte';
  let { lang, labels, alt, motionLabel } = $props();
  /** @type {HTMLElement} */
  let figure;
  let ready = $state(false);
  let enabled = $state(false);
  let visible = $state(false);
  let tabVisible = $state(false);
  const playing = $derived(enabled && visible && tabVisible);
  const source = $derived(`/media/orbit/${lang}.${playing ? 'gif' : 'webp'}`);

  onMount(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => enabled = !preference.matches;
    const syncTab = () => tabVisible = !document.hidden;
    const observer = new IntersectionObserver(([entry]) => visible = entry.isIntersecting);
    syncMotion();
    syncTab();
    observer.observe(figure);
    preference.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncTab);
    ready = true;
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncTab);
    };
  });
</script>

<figure bind:this={figure} class="cosmos">
  <svg width="0" height="0" aria-hidden="true" class="filters">
    <defs>
      <filter id="orbit-sky" color-interpolation-filters="sRGB">
        <feComponentTransfer>
          <feFuncR type="linear" slope="1.18" intercept="-0.165" />
          <feFuncG type="linear" slope="1.22" intercept="-0.211" />
          <feFuncB type="linear" slope="1.33" intercept="-0.313" />
        </feComponentTransfer>
      </filter>
    </defs>
  </svg>
  <a class="detail" href={source}>
    <img class="scene" src={source} {alt} width="1170" height="433" loading="lazy" />
  </a>
  {#if ready}
    <button class="motion" onclick={() => enabled = !enabled} aria-pressed={enabled} aria-label={motionLabel} title={motionLabel}>
      <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
        {#if enabled}<path fill="currentColor" d="M4 3h3v10H4zm5 0h3v10H9z"/>{:else}<path fill="currentColor" d="m4 2 10 6-10 6z"/>{/if}
      </svg>
    </button>
  {/if}
  <figcaption>
    <span>{labels.hostTitle}<code>TCP 25565</code></span>
    <span>{labels.guestTitle}<code>127.0.0.1:25565</code></span>
  </figcaption>
</figure>

<style>
  .cosmos { position: relative; margin: 0; }
  .filters { position: absolute; }
  .detail { display: block; cursor: zoom-in; mix-blend-mode: screen; }
  .scene {
    display: block;
    width: 100%;
    height: auto;
    filter: url(#orbit-sky);
    /* Keep the packet route clear at the sides and the labels clear below. */
    mask-image:
      linear-gradient(to bottom, transparent 1%, black 12%, black 91%, transparent 99%),
      linear-gradient(to right, transparent .3%, black 2%, black 98%, transparent 99.7%);
    mask-composite: intersect;
  }
  .motion { position: absolute; inset-block-start: 6px; inset-inline-end: 6px; display: grid; place-items: center; width: 30px; height: 30px; padding: 0; border-radius: 5px; background: transparent; color: var(--muted); border: 0; cursor: pointer; }
  figcaption { display: none; }
  @media (max-width: 520px) {
    figcaption { display: flex; justify-content: space-between; gap: .75rem; margin-top: .55rem; color: var(--muted); font-size: .83rem; }
    figcaption span:last-child { text-align: end; }
    code { display: block; color: var(--text); font: .85rem/1.6 var(--font-mono); }
  }
  .motion:hover { color: var(--text); background: var(--panel); }

</style>
