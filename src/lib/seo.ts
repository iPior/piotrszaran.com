import { email, github, linkedin } from '@/data';

/** Production origin, from `site` in astro.config.mjs. Canonical URLs, the sitemap and JSON-LD use it. */
export const SITE_URL = import.meta.env.SITE.replace(/\/$/, '');

/**
 * Search engines may index the site. Keep it false while this site is a preview
 * at v3.piotrszaran.com; set it to true when it replaces www.piotrszaran.com.
 */
export const INDEXABLE = false;

export const SITE_NAME = 'Piotr Szaran';

/**
 * Social cards must be fetched from a domain that serves them. On Vercel this is the
 * project's production domain (v3.piotrszaran.com today), so previews work before the
 * switch. Elsewhere it falls back to the canonical origin.
 */
export const ASSET_ORIGIN = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : SITE_URL;

/** Social card size, the 1.91:1 shape that LinkedIn, Slack and iMessage expect. */
export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export type SectionKey = 'P' | 'B' | 'A' | 'O';

/** The home page title. Other pages are titled "<heading> | Piotr Szaran". */
export const HOME_TITLE = `${SITE_NAME} | Software Developer in Toronto`;

export interface StaticPage {
  /** The page's own heading: the start of its title and its social card title. */
  heading: string;
  description: string;
  /** The keys shown on the social card. */
  keys: SectionKey[];
}

/** Titles and descriptions for pages that are not collection entries, by path. */
export const STATIC_PAGES: Record<string, StaticPage> = {
  '/': {
    heading: SITE_NAME,
    description: 'Software developer in Toronto. I build internal tools for Ontario\'s judiciary and websites for small businesses and nonprofits.',
    keys: ['P', 'B', 'A'],
  },
  '/about': {
    heading: 'About',
    description: 'About Piotr Szaran, a software developer in Toronto who builds internal tools for Ontario\'s judiciary and websites for small businesses and nonprofits.',
    keys: ['A'],
  },
  '/projects': {
    heading: 'Projects',
    description: 'Software by Piotr Szaran: internal tools for Ontario\'s judiciary, client websites, and Pior Labs, a self-hosted household platform.',
    keys: ['P'],
  },
  '/projects/archive': {
    heading: 'Project archive',
    description: 'Earlier builds, weekend experiments and the first versions of this site.',
    keys: ['P'],
  },
  '/blog': {
    heading: 'Blog',
    description: 'Writing by Piotr Szaran on building software, self-hosting and client work.',
    keys: ['B'],
  },
  '/blog/archive': {
    heading: 'Blog archive',
    description: 'Posts about earlier builds, weekend experiments and the first versions of this site.',
    keys: ['B'],
  },
  '/recruiter-overview': {
    heading: 'Recruiter Overview',
    description: 'A quick overview of Piotr Szaran\'s software development experience, skills and education.',
    keys: ['O'],
  },
};

/** "/about/" and "/about" both become "/about". The root stays "/". */
export function normalizePath(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
}

/** Canonical URL with the trailing slash that the static build serves. */
export function canonicalUrl(pathname: string): string {
  const path = normalizePath(pathname);
  return new URL(path === '/' ? '/' : `${path}/`, SITE_URL).href;
}

/** The social card's route slug: "/" is "index", "/blog/x" is "blog/x". */
export function ogSlug(pathname: string): string {
  const path = normalizePath(pathname);
  return path === '/' ? 'index' : path.slice(1);
}

/** Absolute URL of a page's generated social card, served from ASSET_ORIGIN. */
export function ogImageUrl(pathname: string): string {
  return new URL(`/og/${ogSlug(pathname)}.png`, ASSET_ORIGIN).href;
}

export const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  jobTitle: 'Software Developer',
  email: `mailto:${email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Toronto', addressRegion: 'ON', addressCountry: 'CA' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Toronto' },
  sameAs: [github, linkedin],
};

export const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  inLanguage: 'en-CA',
  publisher: { '@id': person['@id'] },
};
