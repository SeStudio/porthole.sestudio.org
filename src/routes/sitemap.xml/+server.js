import { LANGS, localizedUrl } from '$lib/i18n/index.js';

export const prerender = true;

export function GET() {
  const entries = ['', 'security'].flatMap((page) =>
    LANGS.map(({ slug }) => `  <url><loc>${localizedUrl(slug, page)}</loc></url>`)
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
