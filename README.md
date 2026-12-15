# Piotr Szaran portfolio v3

This site uses Astro 7. Run `bun install` and `bun run dev` here. The Keycaps homepage is at `/`. It links to `/projects/`, `/blog/`, and `/about/`. The site keeps the preview noindex setting.

Keycaps uses local Markdown snapshots in `src/content/projects/` and `src/content/blog/`. Cover images live in `src/assets/images/blog/`. Filenames become URL slugs. Use `projectSlug` and `blogSlug` to connect entries. The RSS feed at `/rss.xml` includes published posts. Freelance projects link out to Pior Studio.

## Earlier concepts

Open `/lakeside/` to use the design switcher. All fifteen previous designs are still available.

| Route | Approach |
| --- | --- |
| /lakeside/ | Lakeside separates project specs from writing and filters by discipline. |
| /profile/ | Profile puts experience first and pairs stories with expandable projects. |
| /showcase/ | Showcase leads with one featured project at a time. |
| /notebook/ | Notebook combines posts and projects in a chronological feed. |
| /systems/ | Systems uses the home lab as an interactive project map. |
| /orbit/ | Orbit pairs a space illustration with an expandable project index. |
| /desktop/ | Desktop places projects, writing, and experience in folders on a Toronto desktop. |
| /library/ | Library gives each project a book on a shelf. |
| /transit/ | Transit groups projects along full-stack, infrastructure, and AI routes. |
| /desk/ | After hours switches between software at work and at home. |
| /loft/ | Loft maps personal projects to objects in an illustrated apartment. |
| /stereo/ | Stereo pairs a project tracklist with optional browser-generated music. |
| /portage/ | Portage traces the home lab from a spare computer to a distributed systems project. |
| /rack/ | Rack puts project specs and engineering notes in a hardware console. |
| /hours/ | Hours explores work and personal projects through five Toronto skyline scenes. |

The earlier concepts use the project and employment details in `src/data.ts`. Each project has a Markdown file in `src/specs/`. If it has a story, use the same slug in `src/writing/`. These are independent snapshots of selected content from the existing site.

The résumé PDF in `public/` is a snapshot of `/resume/`. To refresh it, print that route to a Letter PDF with browser headers and footers off.

Run `bunx astro check` and `bun run build` before previewing the static output with `bun run preview`.
