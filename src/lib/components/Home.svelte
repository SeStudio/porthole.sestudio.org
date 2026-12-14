<script>
  import Seo from './Seo.svelte';
  import Header from './Header.svelte';
  import Footer from './Footer.svelte';
  import Hero from './Hero.svelte';
  import Downloads from './Downloads.svelte';
  import Demo from './Demo.svelte';
  import HowItWorks from './HowItWorks.svelte';
  import Features from './Features.svelte';
  import Faq from './Faq.svelte';
  import Support from './Support.svelte';

  let { lang, t } = $props();
</script>

<Seo {t} {lang} />
<Header {t} {lang} />
<main>
  <Hero {t} {lang} />
  <Downloads {t} />
  <Demo {t} />
  <HowItWorks {t} {lang} />
  <Features {t} />
  <Faq {t} />
  <Support {t} />
</main>
<Footer {t} {lang} />
