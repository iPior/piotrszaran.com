/**
 * Writes the favicon and app icons in public/ from the buddy logo.
 * Run after changing src/lib/buddy.ts: bun scripts/icons.ts
 */
import { writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import { buddySvg } from '../src/lib/buddy';

const BG = '#f4f3ee';
const INK = '#21211f';
const out = (name: string) => new URL(`../public/${name}`, import.meta.url);

function png(svg: string, size: number): Buffer {
  return new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();
}

/** An .ico file that stores each size as PNG, which every current browser reads. */
function ico(images: { size: number; data: Buffer }[]): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map(({ data }) => data)]);
}

// Browser tab: transparent, and light on dark browser themes.
writeFileSync(out('favicon.svg'), buddySvg({ padding: 0.02, darkInk: '#ecebe4' }));

// Legacy browsers and feed readers: transparent dark buddy.
const tab = buddySvg({ padding: 0.02 });
writeFileSync(out('favicon.ico'), ico([16, 32, 48].map(size => ({ size, data: png(tab, size) }))));

// Home screens: the buddy on the site's paper colour. iOS rounds the corners itself.
const tile = buddySvg({ background: BG, ink: INK, padding: 0.2 });
writeFileSync(out('apple-touch-icon.png'), png(tile, 180));
writeFileSync(out('icon-192.png'), png(tile, 192));
writeFileSync(out('icon-512.png'), png(tile, 512));

// Android adaptive icons crop to a circle, so keep the buddy inside the middle 60%.
writeFileSync(out('icon-maskable-512.png'), png(buddySvg({ background: BG, ink: INK, padding: 0.27 }), 512));

console.log('Icons written to public/');
