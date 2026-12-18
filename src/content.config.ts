import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    // === REQUIRED ===
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['freelance', 'work', 'personal']),
    description: z.string(),

    // === OPTIONAL ===
    stack: z.array(z.string()).optional(),
    // Facts shown the same way on every project page, whatever shape the write-up takes.
    glance: z.object({
      role: z.string(),
      users: z.string().optional(),
      timeline: z.string().optional(),
      outcome: z.string().optional(),
    }).optional(),
    thumbnail: z.string().optional(),
    liveUrl: z.url().optional(),
    githubUrl: z.url().optional(),
    blogSlug: z.string().optional(),
    archived: z.boolean().default(false),
    featured: z.boolean().default(false),
    // Position in the Featured work section (1 = first). Unordered entries follow, newest first.
    featuredOrder: z.number().int().positive().optional(),
    // Card size in the Featured work section. If no entry is large, the first one is.
    featuredSize: z.enum(['large', 'small']).optional(),
    depth: z.enum(['short', 'full']).default('full'),
    hidden: z.boolean().default(false),

    // === IN PROGRESS ===
    // For in-progress projects, `date` is the start date.
    status: z.enum(['shipped', 'in-progress']).default('shipped'),
    // Required while in progress. Left in place after shipping, it is ignored.
    progress: z.object({
      // One sentence on what is being worked on right now.
      focus: z.string(),
      updated: z.coerce.date(),
      // In order. The first milestone not marked done is the current one.
      milestones: z.array(z.object({
        label: z.string(),
        done: z.boolean().default(false),
      })).min(1),
    }).optional(),
  }).refine(
    (data) => data.featured || (data.featuredOrder === undefined && data.featuredSize === undefined),
    { message: 'featuredOrder and featuredSize only apply when featured: true', path: ['featured'] },
  ).refine(
    (data) => data.status !== 'in-progress' || data.progress !== undefined,
    { message: 'status: in-progress needs a progress block', path: ['progress'] },
  ).refine(
    (data) => data.status !== 'in-progress' || !data.featured,
    { message: 'in-progress projects show in Building, not Selected', path: ['featured'] },
  ).refine(
    (data) => !data.archived || (!data.featured && data.status !== 'in-progress'),
    { message: 'Archived projects cannot be featured or in progress', path: ['featured'] },
  ),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    // === REQUIRED ===
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),

    // === OPTIONAL ===
    readingTime: z.number().optional(),
    projectSlug: z.string().optional(),
    tags: z.array(z.string()).optional(),
    coverImage: image().optional(),
    draft: z.boolean().default(false),
    // Keeps the page but moves it from the blog index to /blog/archive.
    archived: z.boolean().default(false),
    hidden: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
