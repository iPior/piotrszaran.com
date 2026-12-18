/**
 * The site's colours, in one place. Page.astro turns each palette into CSS variables
 * (keyTop becomes --key-top), and the social cards, icons, manifest and theme-color
 * meta read the same values here.
 */
const light = {
  bg: '#f4f3ee', ink: '#21211f', inkSoft: '#403f3a', muted: '#595851', faint: '#686760',
  line: '#b4b2aa', lineSoft: '#cccac2', surface: '#f8f7f2', chip: '#ebe9e0', outline: '#21211f20',
  accent: '#ce3900', accentInk: '#a93810', dot: '#f35420', grid: '#27292322',
  printShadow: '0 1px 2px #35261540, 0 4px 8px #35261514, 0 18px 30px -10px #35261538',
  boardFrame: '#d5d3ca', boardWell: '#34332f',
  boardShadow: '0 1px 0 1px #aaa79e, 0 5px 0 1px #b6b3a9, 0 8px 2px #878378, 0 14px 12px -5px #34291955, 0 34px 50px -18px #40301a44',
  keyTop: '#fffefa', keyBase: '#ebe9e0', keyFront: '#c3c0b6', keySide: '#dad7cf', keyShade: '#a29f97', keyGlint: '#fff6',
};

const dark: typeof light = {
  bg: '#171715', ink: '#ecebe4', inkSoft: '#cfcdc5', muted: '#a9a79e', faint: '#94928a',
  line: '#4d4c47', lineSoft: '#3a3935', surface: '#23231f', chip: '#2c2b27', outline: '#ecebe41f',
  accent: '#ff7a45', accentInk: '#ff8f5e', dot: '#f35420', grid: '#ecebe41a',
  printShadow: '0 1px 2px #0008, 0 4px 8px #0006, 0 18px 30px -10px #000a',
  boardFrame: '#34332f', boardWell: '#0d0d0c',
  boardShadow: '0 1px 0 1px #45443f, 0 5px 0 1px #2b2a27, 0 8px 2px #090908, 0 14px 12px -5px #0008, 0 34px 50px -18px #0009',
  keyTop: '#4a4944', keyBase: '#3c3b37', keyFront: '#222220', keySide: '#302f2c', keyShade: '#191917', keyGlint: '#ffffff21',
};

/** The orange key, the same in both themes. */
const keyOrange = { top: '#ff7742', base: '#ff5719', front: '#c53707', side: '#eb450f', shade: '#933207', text: '#341807' };

export const palette = { light, dark, keyOrange };

/** The orange dot on the buddy logo. */
export const BUDDY_DOT = '#ff5a14';

export const PAPER = light.bg;
export const PAPER_DARK = dark.bg;
export const INK = light.ink;
export const INK_DARK = dark.ink;

const kebab = (name: string) => name.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`);
const vars = (colours: Record<string, string>, prefix = '') =>
  Object.entries(colours).map(([name, value]) => `--${prefix}${kebab(name)}: ${value};`).join(' ');

/** The palettes as :root CSS variables, for Page.astro. */
export const themeCss = [
  `:root { color-scheme: light; ${vars(light)} ${vars(keyOrange, 'key-orange-')} }`,
  `:root[data-theme=dark] { color-scheme: dark; ${vars(dark)} }`,
].join('\n');
