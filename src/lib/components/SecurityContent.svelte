<script>
  import { localizedPath } from '$lib/i18n/index.js';
  import Seo from './Seo.svelte';
  import Header from './Header.svelte';
  import Footer from './Footer.svelte';

  let { lang, t } = $props();
  const s = $derived(t.security);
</script>

<Seo {t} {lang} page="security" />
<Header {t} {lang} page="security" />
<main class="security">
  <article class="container">
    <a class="back" href={localizedPath(lang)}>{s.backHome}</a>
    <h1>{s.title}</h1>
    <p class="lead">{s.intro}</p>
    {#each s.sections as section}
      <section>
        <h2>{section.heading}</h2>
        <p>{section.body}</p>
      </section>
    {/each}
  </article>
</main>
<Footer {t} {lang} />

<style>
  .security { padding-block: clamp(32px, 7vw, 84px); }
  article { max-width: 780px; }
  .back { display: inline-block; margin-bottom: 28px; color: var(--accent-soft); }
  h1 { margin-bottom: 16px; hyphens: auto; overflow-wrap: anywhere; }
  .lead { margin: 0 0 32px; }
  section { border-top: 1px solid var(--line); padding-block: 22px; }
  h2 { font-size: 1.28rem; margin-bottom: 7px; }
  section p { color: var(--muted); margin: 0; max-width: 72ch; }
</style>
