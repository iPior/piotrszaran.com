import { getCollection } from 'astro:content';

/** Every post with a page, archived posts included. */
export async function publishedPosts() {
  return (await getCollection('blog', ({ data }) => !data.draft && !data.hidden))
    .sort((a, b) => +b.data.date - +a.data.date);
}

/** Minutes to read a post: its own readingTime, or an estimate from its body. */
export function readingMinutes({ data, body }: { data: { readingTime?: number }; body?: string }): number {
  return data.readingTime ?? calculateReadingTime(body ?? '');
}

export function calculateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / 200);
}
