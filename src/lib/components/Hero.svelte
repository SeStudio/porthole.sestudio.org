<script>
  import Icon from './Icon.svelte';

  let { t, lang } = $props();
</script>

<section class="hero">
  <div class="container hero-inner">
    <h1>
      {t.hero.title.replace(/(\p{L})-(?=\p{L})/gu, '$1‑')}{['ja','zh-hans','zh-hant','th'].includes(lang) ? '' : ' '}<span class="accent">{t.hero.titleAccent}</span>
    </h1>

    <p class="lead sub">{t.hero.sub}</p>

    <ul class="points">
      {#each t.hero.points as p (p)}
        <li><Icon name="check" size={15} /> {p}</li>
      {/each}
    </ul>

    <div class="cta">
      <a class="btn btn-primary" href="#download">
        <Icon name="download" size={19} />
        {t.footer.links.download}
      </a>
      <a class="btn btn-ghost" href="#demo">
        {t.hero.ctaSecondary}
        <Icon name="arrow" size={18} />
      </a>
    </div>

    <p class="note">{t.hero.note.replaceAll('Steam Deck', 'Steam Deck').replaceAll('Steam Frame', 'Steam Frame')}</p>
  </div>
</section>

<style>
  .hero {
    position: relative;
    overflow: hidden;
    padding: clamp(44px, 6vw, 88px) 0 clamp(40px, 6vw, 80px);
    border-bottom: 1px solid var(--line);
  }
  .hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: url('/media/stars-main.webp') center / 100% 100% no-repeat;
    background-color: var(--bg-deep);
    background-blend-mode: screen;
    opacity: .52;
    mask-image: radial-gradient(ellipse at center, #0003 12%, #000 68%);
    pointer-events: none;
  }
  @media (max-width: 700px) {
    .hero::before { background-image: url('/media/stars-vertical.webp'); }
  }
  .hero-inner {
    position: relative;
    z-index: 1;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  h1 {
    max-width: 22ch;
    margin-bottom: var(--space-3);
  }
  .accent {
    color: var(--accent-soft);
  }
  .sub {
    margin: 0 auto var(--space-3);
    text-align: center;
  }
  .points {
    list-style: none;
    padding: 0;
    margin: 0 0 var(--space-4);
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px 20px;
  }
  .points li {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 0.92rem;
    font-weight: 500;
    color: var(--text);
  }
  .points :global(svg) {
    color: var(--success);
  }
  .cta :global(a) { white-space: normal; line-height: 1.25; }
  .cta {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: center;
  }
  .note {
    margin: var(--space-3) 0 0;
    color: var(--faint);
    font-size: 0.86rem;
  }
</style>
