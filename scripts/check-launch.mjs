/**
 * Pre-launch checklist. Not part of `npm run build` — run it deliberately.
 *
 *   npm run check:launch
 *
 * It fails on the things that would make the site actively untrustworthy if it
 * went live as-is: placeholder identity, placeholder photographs, a dead
 * WhatsApp number.
 */
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const notes = [];

const config = await fs.readFile(path.join(root, 'site.config.mjs'), 'utf8');
const { site } = await import('../site.config.mjs');

const todos = config.split('\n').filter((line) => line.includes('TODO')).length;
if (todos) problems.push(`${todos} TODO marker${todos === 1 ? '' : 's'} left in site.config.mjs.`);

if (site.url.includes('example')) problems.push('site.url is still a placeholder domain.');
if (site.email.includes('example')) problems.push('site.email is still a placeholder address.');
if (site.whatsappNumber === '94771234567') problems.push('whatsappNumber is still the sample number.');
if (!/^\d{8,15}$/.test(site.whatsappNumber)) {
  problems.push('whatsappNumber must be digits only, country code first — wa.me links break otherwise.');
}

const exists = async (file) => !!(await fs.stat(path.join(root, file)).catch(() => null));

if (await exists('images-src/PLACEHOLDERS.md')) {
  problems.push(
    'images-src/ still holds generated placeholder photographs. Replace them with real ones and delete PLACEHOLDERS.md.',
  );
}

if (!(await exists('public/og-default.jpg'))) problems.push('public/og-default.jpg is missing.');

const stones = JSON.parse(await fs.readFile(path.join(root, 'src', 'data', 'stones.json'), 'utf8'));

const certified = stones.filter((s) => /in hand/i.test(s.certification));
if (certified.length < 5) {
  notes.push(
    `only ${certified.length} stone${certified.length === 1 ? ' has' : 's have'} a lab report in hand. The spec's risk register recommends certifying the top five by value before launch — overseas buyers increasingly read "on request" as a warning.`,
  );
}

const noVideo = stones.filter((s) => !s.video).length;
if (noVideo === stones.length) {
  notes.push(
    'no stone has a video. A five-second clip per stone, same phone, same light, is the highest-return improvement available and costs nothing but time.',
  );
}

const unspecified = stones.filter((s) => s.treatment === 'Unspecified').length;
if (unspecified) {
  notes.push(
    `${unspecified} stone${unspecified === 1 ? '' : 's'} listed as treatment "Unspecified". That is the honest answer when the history is unknown — but each one is a stone a careful buyer will hesitate over.`,
  );
}

for (const note of notes) console.log(`  note   ${note}`);

if (problems.length) {
  console.error(`\n  not ready to launch — ${problems.length} blocker${problems.length === 1 ? '' : 's'}:\n`);
  for (const problem of problems) console.error(`  block  ${problem}`);
  console.error('');
  process.exit(1);
}

console.log('\n  launch checklist passed.\n');
