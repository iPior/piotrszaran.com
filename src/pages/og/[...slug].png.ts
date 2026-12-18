import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { role } from '@/data';
import { publishedPosts, calculateReadingTime } from '@/lib/blog';
import { renderCard, type Card } from '@/lib/og-card';
import { PROJECT_CATEGORY_LABELS } from '@/lib/projects';
import { STATIC_PAGES, ogImagePath, normalizePath } from '@/lib/seo';

const monthYear = new Intl.DateTimeFormat('en-CA', { month: 'long', year: 'numeric', timeZone: 'UTC' });

/** The card for every page with a social image. Each path matches ogImagePath(). */
async function cards(): Promise<Card[]> {
  const pages: Card[] = Object.entries(STATIC_PAGES).map(([path, page]) => path === '/'
    ? { home: true, path, title: page.heading, description: `${role[0].toUpperCase()}${role.slice(1)} in Toronto. I build internal tools for Ontario's judiciary and websites for small businesses.`, keys: ['P', 'B', 'A'] }
    : { path, title: page.heading, description: page.description, keys: [page.key!] });

  const projects: Card[] = (await getCollection('projects', ({ data }) => !data.hidden)).map(({ id, data }) => ({
    path: `/projects/${id}`,
    title: data.title,
    description: data.description,
    eyebrow: `${PROJECT_CATEGORY_LABELS[data.category]} project${data.status === 'in-progress' ? ', in progress' : ''}`,
    footer: data.stack?.slice(0, 5).join(', '),
    keys: ['P'],
  }));

  const posts: Card[] = (await publishedPosts()).map(({ id, data, body }) => ({
    path: `/blog/${id}`,
    title: data.title,
    description: data.description,
    eyebrow: `${monthYear.format(data.date)} - ${data.readingTime ?? calculateReadingTime(body ?? '')} min read`,
    footer: data.tags?.slice(0, 4).map(tag => `#${tag}`).join(' '),
    keys: ['B'],
  }));

  return [...pages, ...projects, ...posts];
}

export const getStaticPaths = (async () => {
  return (await cards()).map(card => ({
    params: { slug: ogImagePath(card.path).slice('/og/'.length, -'.png'.length) },
    props: { card },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const card = props.card as Card;
  return new Response(new Uint8Array(await renderCard({ ...card, path: normalizePath(card.path) })), {
    headers: { 'Content-Type': 'image/png' },
  });
};
