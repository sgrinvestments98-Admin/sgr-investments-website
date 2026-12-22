import { servicePages } from '../data/servicePages';
import { articles } from '../lib/articles';
import { notes } from '../lib/notes';

const base = 'https://sgrinvestments.in';
export function GET() {
  const paths = [
    '/', '/about', '/services', '/reels', '/insights', '/contact',
    ...servicePages.map(p => `/${p.slug}`),
    ...articles.map(a => `/insights/${a.slug}`),
    ...notes.map(n => `/insights/market-note/${n.slug}`),
    '/disclosures', '/grievance-redressal', '/privacy-policy', '/terms-of-use',
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(p => `  <url><loc>${base}${p}</loc></url>`).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
