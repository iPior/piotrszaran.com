import { getCollection } from 'astro:content';

export async function publishedPosts() {
  return (await getCollection('blog', ({ data }) => !data.draft && !data.hidden))
    .sort((a, b) => +b.data.date - +a.data.date);
}

export function calculateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / 200);
}
