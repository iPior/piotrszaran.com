import type { APIRoute } from 'astro';
import { SITE_NAME, STATIC_PAGES } from '@/lib/seo';

export const GET: APIRoute = () => Response.json({
  name: SITE_NAME,
  short_name: 'Piotr',
  description: STATIC_PAGES['/'].description,
  start_url: '/',
  display: 'standalone',
  background_color: '#f4f3ee',
  theme_color: '#f4f3ee',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}, { headers: { 'Content-Type': 'application/manifest+json' } });
