/**
 * Generates stand-in photographs into images-src/ so the site can be built and
 * judged before the real ones exist.
 *
 * These are obviously synthetic and are meant to be deleted. Replace every file
 * in images-src/ with a real photograph before launch — the whole product rests
 * on the photography.
 *
 *   npm run images:placeholders          # only files that do not exist yet
 *   npm run images:placeholders -- --force
 */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
import { flatColour } from '../src/lib/colours.mjs';

const require = createRequire(import.meta.url);
const sharp = require('sharp');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = path.join(root, 'images-src');
const FORCE = process.argv.includes('--force');
const SIZE = 1600;

const stones = JSON.parse(await fs.readFile(path.join(root, 'src', 'data', 'stones.json'), 'utf8'));

const exists = async (file) => !!(await fs.stat(file).catch(() => null));

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** A faceted lozenge, roughly gem-shaped, on a studio background. */
function gemSvg({ colour, label, sub, background, seed }) {
  const c = flatColour(colour);
  const cx = SIZE / 2;
  const cy = SIZE / 2 - 40;
  const r = SIZE * 0.28;
  const facets = 8;
  const points = Array.from({ length: facets }, (_, i) => {
    const angle = (Math.PI * 2 * i) / facets - Math.PI / 2;
    const wobble = 1 + ((seed + i) % 3) * 0.015;
    return `${(cx + Math.cos(angle) * r * wobble).toFixed(1)},${(cy + Math.sin(angle) * r * wobble).toFixed(1)}`;
  }).join(' ');

  const spokes = Array.from({ length: facets }, (_, i) => {
    const angle = (Math.PI * 2 * i) / facets - Math.PI / 2;
    return `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(angle) * r).toFixed(1)}" y2="${(
      cy +
      Math.sin(angle) * r
    ).toFixed(1)}" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2"/>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">
    <defs>
      <radialGradient id="bg" cx="50%" cy="40%" r="75%">
        <stop offset="0%" stop-color="${background.inner}"/>
        <stop offset="100%" stop-color="${background.outer}"/>
      </radialGradient>
      <radialGradient id="gem" cx="38%" cy="32%" r="72%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.85"/>
        <stop offset="35%" stop-color="${c}" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="${c}"/>
      </radialGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="26"/>
      </filter>
    </defs>
    <rect width="${SIZE}" height="${SIZE}" fill="url(#bg)"/>
    <ellipse cx="${cx}" cy="${cy + r * 0.95}" rx="${r * 0.9}" ry="${r * 0.22}" fill="#000000" opacity="0.16" filter="url(#soft)"/>
    <polygon points="${points}" fill="url(#gem)"/>
    <polygon points="${points}" fill="none" stroke="#ffffff" stroke-opacity="0.5" stroke-width="4"/>
    ${spokes}
    <circle cx="${cx - r * 0.32}" cy="${cy - r * 0.34}" r="${r * 0.14}" fill="#ffffff" opacity="0.5"/>
    <text x="${cx}" y="${SIZE - 150}" font-family="Georgia, serif" font-size="52" fill="#2b2622" text-anchor="middle">${escape(
      label,
    )}</text>
    <text x="${cx}" y="${SIZE - 92}" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#7a726b" letter-spacing="4" text-anchor="middle">${escape(
      sub,
    )}</text>
  </svg>`;
}

const BACKGROUNDS = [
  { inner: '#ffffff', outer: '#ece7e0' }, // studio white
  { inner: '#f0d9c4', outer: '#d9b294' }, // in hand
  { inner: '#f5f2ed', outer: '#ddd6cc' }, // side view
];

const VIEWS = ['FACE UP · DAYLIGHT', 'IN HAND · FOR SCALE', 'SIDE · SHOWING DEPTH'];

async function write(file, svg) {
  if (!FORCE && (await exists(file))) return false;
  await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile(file);
  return true;
}

async function run() {
  await fs.mkdir(SRC_DIR, { recursive: true });
  let made = 0;

  for (const stone of stones) {
    for (const [i, image] of stone.images.entries()) {
      const name = path.basename(image);
      const file = path.join(SRC_DIR, name);
      const svg = gemSvg({
        colour: stone.colour,
        label: `${stone.sku} · PLACEHOLDER`,
        sub: VIEWS[i] ?? 'ADDITIONAL VIEW',
        background: BACKGROUNDS[i] ?? BACKGROUNDS[0],
        seed: i + stone.sku.length,
      });
      if (await write(file, svg)) made += 1;
    }
  }

  // Portrait for /about — the one image the trust section cannot do without.
  const portrait = path.join(SRC_DIR, 'owner.jpg');
  if (FORCE || !(await exists(portrait))) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1500" viewBox="0 0 1200 1500">
      <rect width="1200" height="1500" fill="#e6e0d8"/>
      <circle cx="600" cy="560" r="200" fill="#cbc2b7"/>
      <path d="M280 1180c0-190 143-330 320-330s320 140 320 330v320H280z" fill="#cbc2b7"/>
      <text x="600" y="1330" font-family="Helvetica, Arial, sans-serif" font-size="44" fill="#6b625c" letter-spacing="6" text-anchor="middle">PORTRAIT PLACEHOLDER</text>
      <text x="600" y="1392" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#8b8179" text-anchor="middle">A real face belongs here before launch</text>
    </svg>`;
    await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile(portrait);
    made += 1;
  }

  // Default Open Graph card.
  const og = path.join(root, 'public', 'og-default.jpg');
  if (FORCE || !(await exists(og))) {
    await fs.mkdir(path.join(root, 'public'), { recursive: true });
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
      <rect width="1200" height="630" fill="#fcfbf9"/>
      <circle cx="920" cy="315" r="180" fill="#2c5aa0" opacity="0.9"/>
      <circle cx="860" cy="255" r="34" fill="#ffffff" opacity="0.5"/>
      <text x="90" y="290" font-family="Georgia, serif" font-size="62" fill="#1a1614">Ceylon Gem Catalog</text>
      <text x="90" y="360" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#6b625c">Loose Ceylon gemstones, direct from Ratnapura</text>
      <text x="90" y="418" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#a8823f" letter-spacing="4">PLACEHOLDER — REPLACE BEFORE LAUNCH</text>
    </svg>`;
    await sharp(Buffer.from(svg)).jpeg({ quality: 90 }).toFile(og);
    made += 1;
  }

  // The marker `npm run check:launch` looks for. Deleting it is how the owner
  // declares the real photographs are in.
  await fs.writeFile(
    path.join(SRC_DIR, 'PLACEHOLDERS.md'),
    [
      '# These photographs are not real',
      '',
      'Every image in this folder was generated by `npm run images:placeholders`.',
      'They exist so the layout can be judged before the real photographs are shot.',
      '',
      'Replace them one for one, keeping the same file names, then delete this file.',
      '`npm run check:launch` fails while it is here.',
      '',
      'Convention, per stone:',
      '',
      '- `<sku>-1.jpg` — face up, in daylight, plain background',
      '- `<sku>-2.jpg` — held in a hand, for scale (required by the spec, §7)',
      '- `<sku>-3.jpg` — from the side, showing depth',
      '',
      'Shoot square, at least 1600px, in daylight, without retouching.',
      '',
    ].join('\n'),
  );

  console.log(`  placeholders: ${made} file${made === 1 ? '' : 's'} written into images-src/`);
  if (made > 0) console.log('  these are stand-ins — replace them with real photographs before launch');
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
