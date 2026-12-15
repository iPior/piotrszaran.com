import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { publishedPosts } from '../lib/blog'

export async function GET({ site }: APIContext) {
  const posts = await publishedPosts()
  return rss({
    title: 'Piotr Szaran - Blog',
    description: 'Development blog by Piotr Szaran.',
    site: site!,
    items: posts.map(({ id, data }) => ({
      title: data.title,
      pubDate: data.date,
      description: data.description,
      link: `/blog/${id}/`,
    })),
  })
}
