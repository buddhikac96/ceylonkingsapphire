/**
 * Image pipeline. Non-negotiable per the spec, §8.
 *
 *   images-src/cs-0142-1.jpg   (originals, committed, any size)
 *        ->  public/img/cs-0142-1-400.webp   + -800 + -1600
 *        ->  public/img/cs-0142-1-400.jpg    + -800 + -1600   (fallback)
 *        ->  src/data/image-manifest.json    (real dimensions, so no layout shift)
 *
 * Incremental: an original is skipped when every output is newer than it.
 * Run with --force to rebuild everything.
 *
 *   npm run images
 */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
import { WIDTHS, WEBP_QUALITY, JPEG_QUALITY } from '../src/lib/images.mjs';

const require = createRequire(import.meta.url);
const sharp = require('sharp');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = path.join(root, 'images-src');
const OUT_DIR = path.join(root, 'public', 'img');
const MANIFEST = path.join(root, 'src', 'data', 'image-manifest.json');

const FORCE = process.argv.includes('--force');
const CONCURRENCY = 6;

const isImage = (name) => /\.(jpe?g|png)$/i.test(name);

async function mtime(file) {
  try {
    return (await fs.stat(file)).mtimeMs;
  } catch {
    return 0;
  }
}

async function processOne(file) {
  const name = path.basename(file).replace(/\.(jpe?g|png)$/i, '');
  const input = path.join(SRC_DIR, file);
  const image = sharp(input, { failOn: 'none' });
  const meta = await image.metadata();
  const width = meta.width ?? 0;
  const height = meta.height ?? 0;

  const targets = WIDTHS.filter((w) => w <= width);
  if (targets.length === 0) targets.push(width || WIDTHS[0]);

  const sourceTime = await mtime(input);
  let wrote = 0;

  for (const w of targets) {
    for (const format of ['webp', 'jpg']) {
      const out = path.join(OUT_DIR, `${name}-${w}.${format}`);
      if (!FORCE && (await mtime(out)) > sourceTime) continue;

      const pipeline = sharp(input, { failOn: 'none' })
        .rotate() // honour EXIF orientation — phone photos need this
        .resize({ width: w, withoutEnlargement: true });

      await (format === 'webp'
        ? pipeline.webp({ quality: WEBP_QUALITY })
        : pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true, progressive: true })
      ).toFile(out);
      wrote += 1;
    }
  }

  return { key: `/img/${name}`, width, height, wrote };
}

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  let files;
  try {
    files = (await fs.readdir(SRC_DIR)).filter(isImage).sort();
  } catch {
    console.error(
      `\n  images-src/ not found.\n  Put the original photographs there, or run \`npm run images:placeholders\` to generate stand-ins.\n`,
    );
    process.exit(1);
  }

  if (files.length === 0) {
    console.error('\n  images-src/ is empty. Nothing to process.\n');
    process.exit(1);
  }

  const manifest = {};
  let written = 0;
  const queue = [...files];

  const workers = Array.from({ length: CONCURRENCY }, async () => {
    for (let file = queue.shift(); file; file = queue.shift()) {
      const result = await processOne(file);
      manifest[result.key] = { width: result.width, height: result.height };
      written += result.wrote;
    }
  });
  await Promise.all(workers);

  // Stable key order keeps the committed manifest diff-friendly.
  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  await fs.writeFile(MANIFEST, `${JSON.stringify(sorted, null, 2)}\n`);

  console.log(
    `  images: ${files.length} originals · ${written} file${written === 1 ? '' : 's'} written · manifest updated`,
  );
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
