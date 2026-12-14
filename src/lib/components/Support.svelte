<script>
  import { PACKS } from '$lib/data/site.js';
  let { t } = $props();
</script>

<section id="support" class="section support">
  <div class="container">
    <h2>{t.footer.links.support}</h2>
    <p class="lead">{t.support.body}</p>
    <div class="packs">
      {#each PACKS.filter(pack => pack.listed) as pack (pack.key)}
        <article>
          <a href={`https://store.steampowered.com/app/${pack.appId}/`}>
            <img src={`/media/packs/${pack.key}.webp`} width="690" height="322" alt="" loading="lazy" decoding="async" />
            <h3>{pack.name}<span class="arrow" aria-hidden="true">↗</span></h3>
          </a>
          <p>{t.support.packs[pack.key]}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  .support { border-top: 1px solid var(--line); background: var(--bg); }
  h2, .lead { text-align: center; margin-inline: auto; }
  .packs { margin-top: var(--space-4); display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: clamp(16px,2vw,28px); }
  article img { width: 100%; aspect-ratio: 690 / 322; border-radius: var(--radius); border: 1px solid var(--line-strong); }
  h3 { font-size: 1.07rem; margin: 15px 0 6px; color: var(--text); }
  article a:hover h3 { text-decoration: underline; text-underline-offset: .2em; }
  .arrow { color: var(--accent-soft); padding-inline-start: .4em; font-weight: normal; }
  p:not(.lead) { margin: 0; color: var(--muted); font-size: .92rem; }
  article a { display: block; border-radius: var(--radius); }
  @media (max-width: 1050px) { .packs { grid-template-columns: repeat(2, minmax(0,1fr)); row-gap: 26px; } }
  @media (max-width: 540px) { .packs { grid-template-columns: 1fr; } }
</style>
