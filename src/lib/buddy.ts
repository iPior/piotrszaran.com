/**
 * The monitor buddy from the site header (Desk.astro), as standalone SVG for icons
 * and social cards. The eyes and smile are cut out with a mask, so they show
 * whatever sits behind the icon.
 */
import { BUDDY_DOT, INK } from './theme';

/** The drawing, in a 42 x 38 box. Desk.astro draws the header logo from these too. */
export const BUDDY_BODY = `<rect x="2" y="1" width="38" height="30" rx="5" /><path d="M16 30h10v5h7v3H9v-3h7z" />`;
export const BUDDY_EYES = 'M13 10v6m16-6v6';
export const BUDDY_SMILE = 'M16 21q5 5 10 0';
export const BUDDY_DOT_MARK = `<circle cx="35" cy="26" r="1.8" fill="${BUDDY_DOT}" />`;

interface BuddyOptions {
  /** Body colour. */
  ink?: string;
  /** Fills the square behind the buddy; omit for a transparent icon. */
  background?: string;
  /** Space around the buddy, as a share of the icon size. */
  padding?: number;
  /** Swaps to a light body when the browser uses a dark theme (favicon.svg only). */
  darkInk?: string;
}

export function buddySvg({ ink = INK, background, padding = 0, darkInk }: BuddyOptions = {}): string {
  // The drawing is 42 x 38; centre it in a square box.
  const box = 42 / (1 - 2 * padding);
  const x = (box - 42) / 2;
  const y = (box - 38) / 2;
  const style = darkInk
    ? `<style>.ink{fill:${ink}}@media (prefers-color-scheme:dark){.ink{fill:${darkInk}}}</style>`
    : '';
  const bg = background
    ? `<rect width="${box}" height="${box}" fill="${background}" />`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box.toFixed(3)} ${box.toFixed(3)}">${style}
  <defs><mask id="face" maskUnits="userSpaceOnUse" x="-10" y="-10" width="70" height="70">
    <rect x="-10" y="-10" width="70" height="70" fill="#fff" />
    <g fill="none" stroke="#000" stroke-width="3"><path d="${BUDDY_EYES}" /><path d="${BUDDY_SMILE}" /></g>
  </mask></defs>
  ${bg}
  <g transform="translate(${x.toFixed(3)} ${y.toFixed(3)})">
    <g class="ink" fill="${ink}" mask="url(#face)">${BUDDY_BODY}</g>
    ${BUDDY_DOT_MARK}
  </g>
</svg>`;
}
