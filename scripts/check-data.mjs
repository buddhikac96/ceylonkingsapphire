/**
 * Validates src/data/stones.json before every build.
 *
 * There is no CMS and no database — the schema is enforced here or nowhere.
 * A wrong `treatment` value or a missing photograph is a trust failure, not a
 * typo, so this exits non-zero and stops the build.
 *
 *   npm run check:data
 */
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
import { COLOURS } from '../src/lib/colours.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = path.join(root, 'images-src');

const TREATMENTS = ['Unheated', 'Heated', 'Unspecified'];
const STATUSES = ['available', 'reserved', 'sold'];

const errors = [];
const warnings = [];

const stones = JSON.parse(await fs.readFile(path.join(root, 'src', 'data', 'stones.json'), 'utf8'));

let originals = new Set();
try {
  originals = new Set(await fs.readdir(SRC_DIR));
} catch {
  warnings.push('images-src/ does not exist — photograph paths could not be verified.');
}

if (!Array.isArray(stones) || stones.length === 0) {
  errors.push('stones.json must be a non-empty array.');
}

const seen = new Map();
const isString = (v) => typeof v === 'string' && v.trim().length > 0;
const today = new Date().toISOString().slice(0, 10);

for (const [i, stone] of stones.entries()) {
  const where = stone?.sku ?? `index ${i}`;
  const fail = (message) => errors.push(`${where}: ${message}`);
  const warn = (message) => warnings.push(`${where}: ${message}`);

  if (!isString(stone.sku) || !/^[A-Z]{2,3}-\d{4}$/.test(stone.sku)) {
    fail('sku must look like CS-0142 (two or three capitals, dash, four digits).');
  } else if (seen.has(stone.sku)) {
    fail(`duplicate sku — already used at index ${seen.get(stone.sku)}.`);
  } else {
    seen.set(stone.sku, i);
  }

  for (const field of ['title', 'variety', 'colourDescription', 'shape', 'origin', 'certification', 'description']) {
    if (!isString(stone[field])) fail(`${field} is required and must be a non-empty string.`);
  }

  if (!COLOURS.includes(stone.colour)) {
    fail(`colour "${stone.colour}" is not a canonical colour. Use one of: ${COLOURS.join(', ')}.`);
  }

  if (typeof stone.carat !== 'number' || !(stone.carat > 0)) fail('carat must be a positive number.');

  if (!TREATMENTS.includes(stone.treatment)) {
    fail(`treatment must be one of ${TREATMENTS.join(', ')} — never guessed.`);
  }

  if (!STATUSES.includes(stone.status)) fail(`status must be one of ${STATUSES.join(', ')}.`);

  if (typeof stone.featured !== 'boolean') fail('featured must be true or false.');

  if (stone.video !== null && !isString(stone.video)) fail('video must be a path or null.');

  if ('priceUSD' in stone && (typeof stone.priceUSD !== 'number' || stone.priceUSD <= 0)) {
    fail('priceUSD, when present, must be a positive number.');
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(stone.dateAdded ?? '')) {
    fail('dateAdded must be an ISO date, e.g. 2026-08-22.');
  } else if (stone.dateAdded > today) {
    warn('dateAdded is in the future.');
  }

  if (!Array.isArray(stone.images) || stone.images.length < 2) {
    fail('at least two photographs are required.');
  } else {
    if (stone.images.length < 3) {
      warn('only two photographs — every stone should have one showing it held in a hand, for scale.');
    }
    for (const image of stone.images) {
      if (!/^\/img\/[a-z0-9-]+\.(jpe?g|png)$/.test(image)) {
        fail(`image path "${image}" must look like /img/cs-0142-1.jpg (lowercase).`);
        continue;
      }
      const original = path.basename(image);
      if (originals.size && !originals.has(original)) {
        fail(`no original photograph at images-src/${original}.`);
      }
    }
  }

  if (isString(stone.description) && stone.description.length < 60) {
    warn('description is very short — this is the paragraph that sells the stone.');
  }

  if (stone.featured && stone.status === 'sold') {
    warn('featured but sold — it will not appear on the home page.');
  }
}

const available = stones.filter((s) => s.status === 'available').length;
if (available === 0) errors.push('no stones are available — every WhatsApp button on the site would be hidden.');

for (const warning of warnings) console.warn(`  warn  ${warning}`);

if (errors.length) {
  console.error(`\n  ${errors.length} problem${errors.length === 1 ? '' : 's'} in stones.json:\n`);
  for (const error of errors) console.error(`  error  ${error}`);
  console.error('');
  process.exit(1);
}

console.log(
  `  data: ${stones.length} stones · ${available} available · ${warnings.length} warning${
    warnings.length === 1 ? '' : 's'
  }`,
);
