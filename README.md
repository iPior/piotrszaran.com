# Piotr Szaran portfolio v3

This site uses Astro 7. Run `bun install` and `bun run dev` here. The Keycaps homepage is at `/`. It links to `/projects/`, `/blog/`, and `/about/`.

Keycaps uses local Markdown snapshots in `src/content/projects/` and `src/content/blog/`. Cover images live in `src/assets/images/blog/`. Filenames become URL slugs. Use `projectSlug` and `blogSlug` to connect entries. The RSS feed at `/rss.xml` includes published posts. Freelance projects have their own pages under the Freelance filter, with a link to Pior Studio.

The résumé PDF in `public/` is a snapshot of `/resume/`. To refresh it, print that route to a Letter PDF with browser headers and footers off.

Run `bunx astro check` and `bun run build` before previewing the static output with `bun run preview`.

## Search and sharing

Page titles, descriptions and the indexing switch live in `src/lib/seo.ts`. Search engines may index every page while `INDEXABLE` is true; set it to false to hide the site. Canonical URLs, the sitemap and JSON-LD always use the production origin, `https://www.piotrszaran.com`. The previous site lives at v2.piotrszaran.com, and `vercel.json` redirects its old `/blogs/` links to `/blog/`.

Each page gets a 1200x630 social card at `/og/<path>.png`. The build renders the cards from `src/lib/og-card.ts`, using each page's title and description. Social cards load from the Vercel production domain.

The favicon and app icons in `public/` are drawn from the header buddy in `src/lib/buddy.ts`. Run `bun scripts/icons.ts` after changing it.

## Curating projects

The Selected view lists `featured: true` entries, sorted by `featuredOrder`. A project can also appear in Building with `status: "in-progress"` and a dated progress block. All projects includes the current selection and other visible work.

Use `archived: true` for older projects. Remove featured and progress settings first. The project keeps its slug and links from blog posts, and moves to `/projects/archive`. Use `hidden: true` to exclude a page entirely. Keep private career notes outside the build.

## Technical writing backlog

- Why I deploy the image that passed CI, starting with Cookbook.
- How I tested a second copy of my development environment.
- What duplicate pages did to search quality, using a public example.
- How to test a booking integration without a sandbox.
- Adding a waitlist to an existing scheduler and reconciling cancellations.

For client and workplace articles, use synthetic examples and review the draft for private details before publishing.
