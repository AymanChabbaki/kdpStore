// Fills ASINs and downloads the real Amazon covers for the books in content/books.json.
// Input: content/amazon-import*.json, made with scripts/amazon-grab.js on your Amazon search page.
// Usage: npm run import:amazon
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BOOKS = path.join(ROOT, 'content/books.json');
const COVERS = path.join(ROOT, 'public/images/books');

const files = (await fs.readdir(path.join(ROOT, 'content'))).filter((f) => /^amazon-import.*\.json$/.test(f));
if (!files.length) {
  console.error('✖ No content/amazon-import.json found. See scripts/amazon-grab.js for the 1-minute how-to.');
  process.exit(1);
}
const items = [];
for (const f of files) items.push(...JSON.parse(await fs.readFile(path.join(ROOT, 'content', f), 'utf8')));
console.log(`Read ${items.length} Amazon listings from ${files.join(', ')}`);

const STOP = new Set(['a', 'an', 'the', 'and', 'of', 'for', 'to', 'with', 'in', 'by', 'book']);
const tokens = (s) => new Set((s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' and ').split(/[^a-z0-9]+/).filter((w) => w && !STOP.has(w)));
const score = (book, item) => {
  const want = tokens(`${book.title} ${book.subtitle || ''}`);
  const have = tokens(item.title);
  let hit = 0;
  for (const w of want) if (have.has(w)) hit++;
  return hit / want.size;
};

// Amazon thumbnails look like .../I/81abc._AC_UL320_.jpg: ask for the large version
const bigCover = (url) => url.replace(/\._[^/]*_\.(jpg|png|webp)$/i, '._SL1500_.$1');

const books = JSON.parse(await fs.readFile(BOOKS, 'utf8'));
const used = new Set();
let matched = 0, covers = 0;
await fs.mkdir(COVERS, { recursive: true });

for (const book of books.filter((b) => !b.draft)) {
  let best = null, bestScore = 0;
  for (const item of items) {
    if (used.has(item.asin)) continue;
    const s = score(book, item);
    if (s > bestScore) [best, bestScore] = [item, s];
  }
  if (!best || bestScore < 0.75) {
    console.log(`  · no match: ${book.title}`);
    continue;
  }
  used.add(best.asin);
  matched++;
  if (best.asin !== book.kindleAsin) book.asin = best.asin;
  const price = parseFloat(String(best.price || '').replace(/[^0-9.]/g, ''));
  if (price) book.price = price;
  if (best.img) {
    const file = `${book.slug}.jpg`;
    try {
      const res = await fetch(bigCover(best.img));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await fs.writeFile(path.join(COVERS, file), Buffer.from(await res.arrayBuffer()));
      book.cover = `/images/books/${file}`;
      covers++;
    } catch (e) {
      console.log(`  ! cover download failed for ${book.title}: ${e.message}`);
    }
  }
  console.log(`  ✓ ${book.title} → ${best.asin}${book.cover ? ' + cover' : ''}`);
}

const leftover = items.filter((i) => !used.has(i.asin));
await fs.writeFile(BOOKS, JSON.stringify(books, null, 2) + '\n');
console.log(`\n✔ ${matched} books matched, ${covers} covers saved to public/images/books/`);
if (leftover.length) console.log(`  ${leftover.length} Amazon listings not on the site yet (duplicates or new books):\n  - ${leftover.map((i) => `${i.title} (${i.asin})`).join('\n  - ')}`);
console.log('Now run: npm run build');
