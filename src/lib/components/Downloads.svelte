<script>
  import { onMount } from 'svelte';
  import { DIRECT_DOWNLOAD_URL as releases } from '$lib/data/site.js';
  import Icon from './Icon.svelte';

  let { t } = $props();
  const platforms = [
    { name: 'Windows', os: 'windows', format: 'zip', arches: ['x86_64'] },
    { name: 'macOS', os: 'macos', format: 'dmg', arches: ['universal', 'aarch64', 'x86_64'] },
    { name: 'Linux / SteamOS', os: 'linux', format: 'zip', arches: ['universal', 'aarch64', 'x86_64'] }
  ];
  const packages = platforms.flatMap(platform => platform.arches.map(arch => ({
    ...platform, arch, suffix: platform.os + '-' + arch + '.' + platform.format,
    label: arch === 'universal' ? 'Universal' : arch === 'aarch64'
      ? (platform.os === 'macos' ? 'Apple Silicon' : 'ARM64')
      : (platform.os === 'macos' ? 'Intel' : 'x86_64')
  })));

  const fallback = {
    tag: 'v4.0.0',
    files: [...packages.map(p => p.suffix), 'source.tar.gz'].map(s => 'porthole-4.0.0-' + s)
  };
  let versions = $state([fallback]);
  let selected = $state('');
  let release = $derived(versions.find(v => v.tag === selected) ?? versions[0]);
  let available = $derived(packages.filter(p => asset(p.suffix)));
  let preferred = $state('');
  let recommended = $derived(available.find(p => p.suffix === preferred));

  /** @param {string} suffix */
  function asset(suffix) {
    const file = 'porthole-' + release.tag.slice(1) + '-' + suffix;
    return release.files.includes(file) ? releases + '/download/' + release.tag + '/' + file : '';
  }

  /** @param {AbortSignal} signal */
  async function loadVersions(signal) {
    const results = [];
    for (let page = 1; ; page++) {
      const response = await fetch('https://api.github.com/repos/SeStudio/porthole/releases?per_page=100&page=' + page, { signal });
      if (!response.ok) return;
      const batch = await response.json();
      for (const item of batch) {
        if (item.draft || item.prerelease || !/^v\d+\.\d+\.\d+$/.test(item.tag_name)) continue;
        const files = item.assets.map(/** @param {{name:string}} a */ a => a.name);
        if (packages.some(p => files.includes('porthole-' + item.tag_name.slice(1) + '-' + p.suffix))) {
          results.push({ tag: item.tag_name, files });
        }
      }
      if (batch.length < 100) break;
    }
    if (results.length) versions = results.sort((a,b) => b.tag.localeCompare(a.tag, 'en', { numeric: true }));
  }

  onMount(() => {
    const ua = navigator.userAgent;
    if (!/Android|iPhone|iPad|iPod|CrOS/.test(ua)) {
      if (/Windows/.test(ua)) preferred = 'windows-x86_64.zip';
      else if (/Macintosh/.test(ua) && navigator.maxTouchPoints < 2) preferred = 'macos-universal.dmg';
      else if (/Linux/.test(ua)) {
        const arch = /aarch64|arm64/i.test(ua) ? 'aarch64' : /x86_64|amd64/i.test(ua) ? 'x86_64' : 'universal';
        preferred = 'linux-' + arch + '.zip';
      }
    }
    const controller = new AbortController();
    loadVersions(controller.signal).catch(() => { /* Keep the prerendered downloads offline. */ });
    return () => controller.abort();
  });
</script>

{#snippet macHelp()}
  <details>
    <summary>{t.downloads.macHelp}</summary>
    <p>{t.downloads.macSteps}</p>
  </details>
{/snippet}

<section id="download" aria-labelledby="download-title">
  <div class="container">
    <div class="intro">
      <h2 id="download-title">{t.footer.links.download} Porthole</h2>
      <p>{t.downloads.compatibility}</p>
      {#if recommended}
        <a class="btn btn-primary direct" href={asset(recommended.suffix)}>
          <Icon name="download" size={25} />
          <span>Porthole {release.tag.slice(1)} · {recommended.name}
            <small>{recommended.label} · {recommended.format.toUpperCase()}</small>
          </span>
        </a>
        {#if recommended.os === 'macos'}{@render macHelp()}{/if}
      {/if}
    </div>
    <div class="options">
      <div class="row">
        <label>{t.downloads.version}
          <select value={release.tag} onchange={event => selected = event.currentTarget.value}>
            {#each versions as version}
              <option value={version.tag}>{version.tag}</option>
            {/each}
          </select>
        </label>
        <a href={releases + '/tag/' + release.tag}>{t.downloads.notes} <Icon name="external" size={14} /></a>
      </div>
      {#each platforms as platform}
        {@const builds = available.filter(p => p.os === platform.os)}
        {#if builds.length}
          <div class="row">
            <strong>{platform.name}</strong>
            <div class="links">
              {#each builds as build}
                <a href={asset(build.suffix)} aria-label={platform.name + ' ' + build.label}>{build.label}</a>
              {/each}
            </div>
            {#if platform.os === 'macos' && recommended?.os !== 'macos'}{@render macHelp()}{/if}
          </div>
        {/if}
      {/each}
      <div class="row">
        <a href={asset('source.tar.gz') || 'https://github.com/SeStudio/porthole/archive/refs/tags/' + release.tag + '.tar.gz'}>
          <Icon name="code" size={18} /> {t.downloads.source}
        </a>
        <a href={releases}><Icon name="github" size={16} /> GitHub</a>
      </div>
    </div>
  </div>
</section>

<style>
  section { background: var(--bg); border-bottom: 1px solid var(--line); }
  .container { display: grid; grid-template-columns: 1fr 1.16fr; align-items: center; gap: 6%; padding-block: clamp(36px,5vw,68px); }
  p { color: var(--muted); margin: 0; max-width: 46ch; }
  .direct { margin-top: 24px; padding: 14px 24px; gap: 16px; white-space: normal; line-height: 1.3; text-align: start; }
  small { display: block; margin-top: 4px; font-size: .85rem; font-weight: 400; }
  details { width: 100%; font-size: .94rem; }
  .intro details { margin-top: 12px; }
  summary { cursor: pointer; color: var(--accent-soft); }
  summary:hover { text-decoration: underline; }
  details p { margin: 8px 0 0; max-width: none; text-align: start; }
  .options { background: var(--panel); border: 1px solid var(--line-strong); border-radius: var(--radius); }
  label { display: flex; align-items: center; gap: 10px; color: var(--muted); font-size: .94rem; }
  .row, .links, .options a { display: flex; align-items: center; flex-wrap: wrap; }
  .row { justify-content: space-between; gap: 6px 12px; padding: 9px clamp(14px, 2vw, 22px); }
  .row + .row { border-top: 1px solid var(--line); }
  .links { gap: 2px 6px; margin-inline: -6px; }
  .links a { padding-inline: 6px; border-radius: 6px; }
  .links a:hover { background: var(--panel-2); }
  .options a { color: var(--accent-soft); gap: 7px; font-size: .94rem; min-height: 40px; }
  .options a:hover { text-decoration: underline; }
  select { cursor: pointer; background: var(--panel-2); color: var(--text); font: inherit; border: 1px solid var(--line-strong); border-radius: 7px; padding: 7px 12px; }
  @media (max-width: 920px) {
    .container { grid-template-columns: 1fr; max-width: 600px; gap: 20px; }
    .intro { text-align: center; }
    p { margin: auto; }
  }
  @media (max-width: 440px) { .links:has(a + a) { width: 100%; } }
</style>
