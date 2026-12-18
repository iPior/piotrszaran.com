import type { APIRoute, GetStaticPaths } from 'astro';
import { publishedPosts, readingMinutes } from '@/lib/blog';
import { renderCard, type Card } from '@/lib/og-card';
import { PROJECT_CATEGORY_LABELS, visibleProjects } from '@/lib/projects';
import { STATIC_PAGES, ogSlug } from '@/lib/seo';

const monthYear = new Intl.DateTimeFormat('en-CA', { month: 'long', year: 'numeric', timeZone: 'UTC' });

/** The card for every page with a social image. */
async function cards(): Promise<Card[]> {
  const [projects, posts] = await Promise.all([visibleProjects(), publishedPosts()]);
  return [
    ...Object.entries(STATIC_PAGES).map(([path, { heading, description, keys }]) => ({
      path, title: heading, description, keys,
    })),
    ...projects.map(({ id, data }): Card => ({
      path: `/projects/${id}`,
      title: data.title,
      description: data.description,
      eyebrow: `${PROJECT_CATEGORY_LABELS[data.category]} project${data.status === 'in-progress' ? ', in progress' : ''}`,
      footer: data.stack?.slice(0, 5).join(', '),
      keys: ['P'],
    })),
    ...posts.map((post): Card => ({
      path: `/blog/${post.id}`,
      title: post.data.title,
      description: post.data.description,
      eyebrow: `${monthYear.format(post.data.date)} - ${readingMinutes(post)} min read`,
      footer: post.data.tags?.slice(0, 4).map(tag => `#${tag}`).join(' '),
      keys: ['B'],
    })),
  ];
}

export const getStaticPaths = (async () => {
  return (await cards()).map(card => ({ params: { slug: ogSlug(card.path) }, props: { card } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  return new Response(new Uint8Array(await renderCard(props.card as Card)), {
    headers: { 'Content-Type': 'image/png' },
  });
};
