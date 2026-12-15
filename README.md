# Piotr Szaran portfolio v3

This site uses Astro 7. Run `bun install` and `bun run dev` here. The Keycaps homepage is at `/`. It links to `/projects/`, `/blog/`, and `/about/`. The site keeps the preview noindex setting.

Keycaps uses local Markdown snapshots in `src/content/projects/` and `src/content/blog/`. Cover images live in `src/assets/images/blog/`. Filenames become URL slugs. Use `projectSlug` and `blogSlug` to connect entries. The RSS feed at `/rss.xml` includes published posts. Freelance projects link out to Pior Studio.

The résumé PDF in `public/` is a snapshot of `/resume/`. To refresh it, print that route to a Letter PDF with browser headers and footers off.

Run `bunx astro check` and `bun run build` before previewing the static output with `bun run preview`.
