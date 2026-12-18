import type { APIRoute } from 'astro';
import { SITE_URL } from '@/lib/seo';

// Crawling stays open: pages opt out with a robots meta tag, which crawlers must be able to read.
export const GET: APIRoute = () => new Response(
  [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${new URL('/sitemap-index.xml', SITE_URL).href}`,
    '',
  ].join('\n'),
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
