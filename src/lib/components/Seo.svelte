<script>
  import { SITE, bySlug, localizedUrl, alternates } from '$lib/i18n/index.js';
  import { DIRECT_DOWNLOAD_URL, SOURCE_URL } from '$lib/data/site.js';
  import JsonLd from './JsonLd.svelte';

  let { t, lang, page = '' } = $props();

  const isHome = $derived(page === '');
  const title = $derived(isHome ? t.meta.homeTitle : t.meta.securityTitle);
  const description = $derived(isHome ? t.meta.homeDescription : t.meta.securityDescription);
  const canonical = $derived(localizedUrl(lang, page));
  const alts = $derived(alternates(page));
  const ogImage = `${SITE}/og-card.jpg`;

  const websiteId = SITE + '/#website';
  const appId = SITE + '/#software';
  const schema = $derived({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: 'Porthole',
        url: SITE + '/'
      },
      {
        '@type': 'WebPage',
        '@id': canonical + '#page',
        url: canonical,
        name: title,
        description,
        inLanguage: bySlug[lang].htmlLang ?? bySlug[lang].hreflang,
        isPartOf: { '@id': websiteId },
        about: { '@id': appId }
      },
      ...(isHome ? [{
        '@type': 'SoftwareApplication',
        '@id': appId,
        name: 'Porthole',
        alternateName: 'Porthole - Local Port Sharing',
        url: SITE + '/',
        sameAs: SOURCE_URL,
        downloadUrl: DIRECT_DOWNLOAD_URL,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: ['Windows', 'macOS', 'Linux', 'SteamOS'],
        description,
        softwareHelp: localizedUrl(lang, 'security'),
        offers: { '@type': 'Offer', price: 0, url: DIRECT_DOWNLOAD_URL },
        publisher: { '@type': 'Organization', name: 'SeStudio Publishing' }
      }] : [])
    ]
  });
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonical} />

  {#each alts as a (a.hreflang)}
    <link rel="alternate" hreflang={a.hreflang} href={a.href} />
  {/each}

  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content={ogImage} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={t.meta.ogAlt} />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImage} />
  <meta name="twitter:image:alt" content={t.meta.ogAlt} />
</svelte:head>

<JsonLd data={schema} />
