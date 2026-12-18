import { email, github, linkedin } from '@/data';

/** Production origin. Canonical URLs, the sitemap and JSON-LD use it, as set in astro.config.mjs. */
export const SITE_URL = 'https://www.piotrszaran.com';

/**
 * Search engines may index the site. Keep it false while this site is a preview
 * at v3.piotrszaran.com; set it to true when it replaces www.piotrszaran.com.
 */
export const INDEXABLE = false;

export const SITE_NAME = 'Piotr Szaran';
export const JOB_TITLE = 'Software Developer';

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

export interface StaticPage {
  title: string;
  description: string;
  /** The page's own heading, used as the social card title. */
  heading: string;
  /** The key shown on the social card. */
  key?: SectionKey;
}

/** Titles and descriptions for pages that are not collection entries, by path. */
export const STATIC_PAGES: Record<string, StaticPage> = {
  '/': {
    title: `${SITE_NAME} | Software Developer in Toronto`,
    heading: SITE_NAME,
    description: 'Piotr Szaran is a software developer in Toronto. He builds internal tools for Ontario\'s judiciary, websites for small businesses and nonprofits, and a self-hosted home platform.',
  },
  '/about': {
    title: `About | ${SITE_NAME}`,
    heading: 'About',
    description: 'About Piotr Szaran, a software developer in Toronto who builds internal tools for Ontario\'s judiciary and websites for small businesses and nonprofits.',
    key: 'A',
  },
  '/projects': {
    title: `Projects | ${SITE_NAME}`,
    heading: 'Projects',
    description: 'Software by Piotr Szaran: internal tools for Ontario\'s judiciary, client websites, and Pior Labs, a self-hosted household platform.',
    key: 'P',
  },
  '/projects/archive': {
    title: `Project archive | ${SITE_NAME}`,
    heading: 'Project archive',
    description: 'Earlier builds, weekend experiments and the first versions of this site.',
    key: 'P',
  },
  '/blog': {
    title: `Blog | ${SITE_NAME}`,
    heading: 'Blog',
    description: 'Writing by Piotr Szaran on building software, self-hosting and client work.',
    key: 'B',
  },
  '/blog/archive': {
    title: `Blog archive | ${SITE_NAME}`,
    heading: 'Blog archive',
    description: 'Posts about earlier builds, weekend experiments and the first versions of this site.',
    key: 'B',
  },
  '/recruiter-overview': {
    title: `Recruiter Overview | ${SITE_NAME}`,
    heading: 'Recruiter Overview',
    description: 'A quick overview of Piotr Szaran\'s software development experience, skills and education.',
    key: 'O',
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

/** The generated social card for a page: "/" is /og/index.png, "/blog/x" is /og/blog/x.png. */
export function ogImagePath(pathname: string): string {
  const path = normalizePath(pathname);
  return `/og${path === '/' ? '/index' : path}.png`;
}

export const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  jobTitle: JOB_TITLE,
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
