/**
 * Renders 1200 x 630 social cards in the keycap style at build time.
 * Satori lays out the card from plain element objects; resvg turns the SVG into PNG.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { buddySvg } from './buddy';
import { OG_HEIGHT, OG_WIDTH, SITE_URL, type SectionKey } from './seo';
import { INK, PAPER } from './theme';

const require = createRequire(import.meta.url);
const font = (file: string) => readFileSync(require.resolve(file));
// Satori reads WOFF but not WOFF2, so these come from the static Fontsource packages.
const fonts = [
  { name: 'DM Sans', weight: 500, style: 'normal', data: font('@fontsource/dm-sans/files/dm-sans-latin-500-normal.woff') },
  { name: 'DM Sans', weight: 700, style: 'normal', data: font('@fontsource/dm-sans/files/dm-sans-latin-700-normal.woff') },
  { name: 'IBM Plex Mono', weight: 400, style: 'normal', data: font('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff') },
  { name: 'IBM Plex Mono', weight: 600, style: 'normal', data: font('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff') },
] as const;

const C = {
  bg: PAPER, ink: INK, muted: '#595851', faint: '#686760', line: '#b4b2aa', dot: '#f35420',
  frame: '#d5d3ca', well: '#34332f',
};
const KEY_COLOURS = {
  plain: { top: '#fffefa', base: '#ebe9e0', front: '#c3c0b6', text: C.ink },
  orange: { top: '#ff7742', base: '#ff5719', front: '#c53707', text: '#341807' },
};
const KEY_LABELS: Record<SectionKey, string> = { P: 'Projects', B: 'Blog', A: 'About', O: 'Overview' };

export interface Card {
  title: string;
  description: string;
  /** Mono line above the title, such as the project category or a post's date. */
  eyebrow?: string;
  /** Mono line in the footer, such as a stack or tags. */
  footer?: string;
  /** Section keys on the board, in order. */
  keys: SectionKey[];
  /** The URL path printed in the footer. */
  path: string;
}

type Node = { type: string; props: Record<string, unknown> };
const el = (type: string, style: Record<string, unknown>, ...children: unknown[]): Node =>
  ({ type, props: { style, children: children.length === 1 ? children[0] : children } });

function key(k: SectionKey, size: number): Node {
  const c = k === 'O' ? KEY_COLOURS.orange : KEY_COLOURS.plain;
  return el('div', {
    display: 'flex', position: 'relative', width: size, height: Math.round(size / 1.17), borderRadius: 13,
    backgroundImage: `linear-gradient(180deg, ${c.base}, ${c.front})`,
    boxShadow: '0 3px 3px rgba(0,0,0,.55)',
  },
    el('div', {
      position: 'absolute', left: size * 0.065, right: size * 0.065, top: size * 0.035, bottom: size * 0.13,
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      padding: `${size * 0.07}px ${size * 0.08}px`, borderRadius: 10, color: c.text,
      backgroundImage: `linear-gradient(150deg, ${c.top}, ${c.base} 78%, ${c.top})`,
      boxShadow: '0 2px 2px rgba(0,0,0,.13)',
    },
      el('div', { fontFamily: 'IBM Plex Mono', fontWeight: 600, fontSize: size * 0.22, lineHeight: 1 }, k),
      el('div', { fontFamily: 'DM Sans', fontWeight: 700, fontSize: size * 0.13, letterSpacing: '-0.025em', lineHeight: 1 }, KEY_LABELS[k]),
    ),
  );
}

function board(keys: SectionKey[], size: number): Node {
  return el('div', {
    display: 'flex', gap: 5, padding: 9, borderRadius: 26, border: `8px solid ${C.frame}`, backgroundColor: C.well,
    boxShadow: '0 5px 0 1px #b6b3a9, 0 8px 2px #878378, 0 24px 30px -10px rgba(52,41,25,.4)',
  }, ...keys.map(k => key(k, size)));
}

/** The title as words, so the orange cursor can sit after the last one. */
function title(text: string, size: number): Node {
  const words = text.split(/\s+/);
  return el('div', {
    display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', columnGap: size * 0.24,
    fontFamily: 'DM Sans', fontWeight: 700, fontSize: size, lineHeight: 1.04, letterSpacing: '-0.055em', color: C.ink,
  },
    ...words.slice(0, -1).map(w => el('div', {}, w)),
    el('div', { display: 'flex', alignItems: 'center' },
      words.at(-1),
      el('div', { width: size * 0.068, height: size * 0.8, marginLeft: size * 0.09, backgroundColor: C.dot }),
    ),
  );
}

function titleSize(text: string, home: boolean): number {
  if (home) return 140;
  const n = text.length;
  return n <= 16 ? 104 : n <= 28 ? 88 : n <= 44 ? 72 : 60;
}

function clamp(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(' ', max)).replace(/[,.;:]$/, '') + '...';
}

/** The address printed on cards, without the www. */
const HOST = new URL(SITE_URL).host.replace(/^www\./, '');

const logo = `data:image/svg+xml;base64,${Buffer.from(buddySvg({ padding: 0 })).toString('base64')}`;

export async function renderCard(card: Card): Promise<Buffer> {
  // The home card has a bigger name and no name in the header.
  const home = card.path === '/';
  const mono = { fontFamily: 'IBM Plex Mono', fontSize: 22, color: C.faint, letterSpacing: '-0.01em' };
  // Satori adds padding to a fixed size, so the frame is padded by an inner box instead.
  const tree = el('div', {
    width: OG_WIDTH, height: OG_HEIGHT, display: 'flex', backgroundColor: C.bg, color: C.ink, fontFamily: 'DM Sans',
  }, el('div', {
    position: 'absolute', left: 72, right: 72, top: 56, bottom: 56,
    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
  },
    // Header: the site's logo and name.
    el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
      el('div', { display: 'flex', alignItems: 'center', gap: 16, fontWeight: 700, fontSize: 30, letterSpacing: '-0.045em' },
        { type: 'img', props: { src: logo, width: 50, height: 46 } },
        home ? '' : 'Piotr Szaran',
      ),
      card.eyebrow ? el('div', mono, card.eyebrow) : '',
    ),
    // Body.
    el('div', { display: 'flex', flexDirection: 'column', gap: home ? 26 : 22, maxWidth: home ? 1056 : 1000 },
      title(card.title, titleSize(card.title, home)),
      el('div', {
        display: 'flex', fontWeight: 500, fontSize: home ? 34 : 30, lineHeight: 1.4, color: C.muted,
        letterSpacing: '-0.015em', maxWidth: home ? 900 : 780,
      }, clamp(card.description, 150)),
    ),
    // Footer: the address and the section keys.
    el('div', { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' },
      el('div', { display: 'flex', flexDirection: 'column', gap: 8, ...mono },
        card.footer ? el('div', { display: 'flex', color: C.muted }, clamp(card.footer, 52)) : '',
        el('div', { display: 'flex' }, `${HOST}${home ? '' : card.path}`),
      ),
      board(card.keys, home ? 124 : 132),
    ),
  ));

  const svg = await satori(tree as never, { width: OG_WIDTH, height: OG_HEIGHT, fonts: fonts as never });
  return new Resvg(svg).render().asPng();
}
