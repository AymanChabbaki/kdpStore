// Builds the whole site into dist/: `npm run build`
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import site from '../site.config.js';
import posts from '../content/posts.js';
import collections from '../content/collections.js';
import { abs, esc, fullTitle, amazonUrl, stripTags } from './lib/util.js';
import { PALETTE, coverSvg, ogSvg, faviconSvg, writeImage, optimizeCover, ogFromCover } from './lib/images.js';
import * as T from './lib/templates.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'dist');
const PUBLIC = path.join(ROOT, 'public');
const readJson = async (f) => JSON.parse(await fs.readFile(path.join(ROOT, f), 'utf8'));

const started = Date.now();
const written = [];

async function write(rel, content) {
  const file = path.join(OUT, rel);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, content);
  written.push(rel);
}
// Each page's content fingerprint, so the sitemap's <lastmod> only moves when a page really changes
// (CSS/JS fingerprints and the copyright year are ignored). Stored in content/lastmod.json: commit it.
const pageHashes = {};
const writePage = (urlPath, html) => {
  pageHashes[urlPath] = crypto.createHash('md5').update(html.replace(/\/assets\/(styles|app)\.[0-9a-f]+\./g, '').replace(/© \d{4}/g, '')).digest('hex');
  return write(urlPath === '/' ? 'index.html' : urlPath.replace(/^\//, '') + 'index.html', html);
};

// ---------- data ----------

const authors = await readJson('content/authors.json');
const authorById = Object.fromEntries(authors.map((a) => [a.id, a]));
const allBooks = await readJson('content/books.json');
const books = allBooks.filter((b) => !b.draft);

const errors = [];
const slugs = new Set();
for (const b of books) {
  for (const f of ['slug', 'title', 'author', 'category', 'short', 'description', 'color']) if (!b[f]) errors.push(`${b.slug || b.title}: missing "${f}"`);
  if (!authorById[b.author]) errors.push(`${b.slug}: unknown author "${b.author}" (see content/authors.json)`);
  if (slugs.has(b.slug)) errors.push(`duplicate slug "${b.slug}"`);
  if (!PALETTE[b.color]) errors.push(`${b.slug}: color must be one of ${Object.keys(PALETTE).join(', ')}`);
  if (b.slug && !/^[a-z0-9-]+$/.test(b.slug)) errors.push(`${b.slug}: slug may only use a-z, 0-9 and -`);
  if (!Array.isArray(b.description)) errors.push(`${b.slug}: "description" must be a list of paragraphs`);
  slugs.add(b.slug);
}
if (errors.length) {
  console.error('✖ content/books.json has problems:\n  ' + errors.join('\n  '));
  process.exit(1);
}

// newest first
books.sort((a, b) => (b.published || '').localeCompare(a.published || ''));
posts.sort((a, b) => b.published.localeCompare(a.published));

// ---------- clean + static files ----------

await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(OUT, { recursive: true });
if (existsSync(PUBLIC)) await fs.cp(PUBLIC, OUT, { recursive: true, filter: (src) => !src.endsWith('README.md') });

// fingerprinted CSS/JS: cached forever, a new build gets a new name
async function asset(src, ext) {
  const content = await fs.readFile(path.join(ROOT, src));
  const hash = crypto.createHash('sha256').update(content).digest('hex').slice(0, 10);
  const name = `/assets/${path.basename(src, ext)}.${hash}${ext}`;
  await write(name, content);
  return name;
}
const assets = { css: await asset('src/styles.css', '.css'), js: await asset('src/app.js', '.js') };

// ---------- images ----------

const logo = faviconSvg();
await write('favicon.svg', logo);
for (const [file, size] of [['favicon-48.png', 48], ['apple-touch-icon.png', 180], ['android-chrome-192.png', 192], ['android-chrome-512.png', 512]])
  await writeImage(logo, OUT, '/' + file, { width: size, height: size, format: 'png' });

const ogBase = { siteName: site.name, host: T.host };
await writeImage(ogSvg({ ...ogBase, title: 'Cute coloring books & cozy guides', kicker: 'Imad Coloring · Imad Bouttan' }), OUT, '/og/default.png', { width: 1200, height: 630, format: 'png' });

for (const b of books) {
  const author = authorById[b.author];
  b.authorName = author.name;
  b.url = `/books/${b.slug}/`;
  const custom = b.cover && path.join(PUBLIC, b.cover);
  if (custom && existsSync(custom)) {
    // your real cover: optimized to WebP, plus a social card built from it
    const opt = await optimizeCover(custom, OUT, `/covers/${b.slug}.webp`);
    if (opt) Object.assign(b, { coverPath: opt.path, coverW: opt.width, coverH: opt.height });
    else Object.assign(b, { coverPath: b.cover, coverW: 600, coverH: 900 });
    b.ogPath = (await ogFromCover(custom, PALETTE[b.color].bg, OUT, `/og/books/${b.slug}.png`)) || b.cover;
    b.realCover = true;
  } else {
    if (b.cover) console.warn(`! ${b.slug}: cover "${b.cover}" not found in public/, using a generated cover`);
    b.coverPath = await writeImage(coverSvg(b, author.name), OUT, `/covers/${b.slug}.webp`, { width: 600, height: 900, format: 'webp' });
    Object.assign(b, { coverW: 600, coverH: 900 });
    b.ogPath = await writeImage(ogSvg({ ...ogBase, title: b.title, kicker: `${b.category} · by ${author.name}` }), OUT, `/og/books/${b.slug}.png`, { width: 1200, height: 630, format: 'png' });
  }
  // fingerprint image URLs so browsers and Cloudflare fetch a new copy whenever a cover changes
  for (const key of ['coverPath', 'ogPath']) {
    const file = b[key] && path.join(OUT, b[key]);
    if (file && existsSync(file)) b[key] += '?v=' + crypto.createHash('md5').update(await fs.readFile(file)).digest('hex').slice(0, 8);
  }
}
for (const a of authors) {
  a.books = books.filter((b) => b.author === a.id);
  a.ogPath = await writeImage(ogSvg({ ...ogBase, title: `${a.name}: ${a.headline}`, kicker: 'Author' }), OUT, `/og/authors/${a.id}.png`, { width: 1200, height: 630, format: 'png' });
}
for (const p of posts) {
  p.ogPath = await writeImage(ogSvg({ ...ogBase, title: p.title, kicker: 'Journal' }), OUT, `/og/blog/${p.slug}.png`, { width: 1200, height: 630, format: 'png' });
}

// ---------- pages ----------

await writePage('/', T.homePage({ books, authors, posts, assets }));
await writePage('/books/', T.booksPage({ books, assets }));

for (const b of books) {
  const author = authorById[b.author];
  const sameAuthor = books.filter((o) => o !== b && o.author === b.author);
  const others = books.filter((o) => o !== b && o.author !== b.author);
  const related = [...sameAuthor.filter((o) => o.category === b.category), ...sameAuthor.filter((o) => o.category !== b.category), ...others].slice(0, 4);
  await writePage(b.url, T.bookPage({ book: b, author, related, assets }));
}
const liveCollections = collections.map((c) => ({ c, books: books.filter((b) => b.category === c.category) })).filter(({ books: list }) => list.length);
for (const { c, books: list } of liveCollections) await writePage(T.collectionUrl(c), T.collectionPage({ collection: c, books: list, assets }));
for (const a of authors) await writePage(`/authors/${a.id}/`, T.authorPage({ author: a, assets }));

await writePage('/blog/', T.blogIndexPage({ posts, assets }));
for (const p of posts) {
  const relatedBooks = p.related.flatMap((r) => books.filter((b) => b.slug === r || b.author === r)).slice(0, 4);
  await writePage(`/blog/${p.slug}/`, T.postPage({ post: p, relatedBooks, assets }));
}

await writePage(
  '/about/',
  T.simplePage({
    path: '/about/',
    title: 'About Doodle Nook',
    h1: 'About Doodle Nook',
    lead: 'A cozy little corner of the internet for Imad Coloring and Imad Bouttan books.',
    assets,
    schema: [{ '@context': 'https://schema.org', '@type': 'AboutPage', url: abs('/about/'), name: 'About Doodle Nook', isPartOf: { '@id': abs('/#website') }, about: { '@id': abs('/#organization') } }],
    html: `
<p><strong>Doodle Nook is the online home of two Amazon KDP book collections:</strong> ${books.filter((b) => b.author === 'imad-coloring').length} coloring books by Imad Coloring and ${books.filter((b) => b.author === 'imad-bouttan').length} guides and planners by Imad Bouttan. Every book is printed on demand and sold on Amazon in 8 countries: the US, UK, Canada, Australia, Germany, France, Spain and Italy.</p>
<p>The two collections:</p>
<ul>
  <li><a href="/authors/imad-coloring/"><strong>Imad Coloring</strong></a>: cute, cheerful coloring books for kids and grown-ups.</li>
  <li><a href="/authors/imad-bouttan/"><strong>Imad Bouttan</strong></a>: practical guides and planners for personal growth, small business, working from home and fitness.</li>
</ul>
<h2>How buying works</h2>
<p>All our books are published through Amazon KDP. That means they are printed on demand and shipped by Amazon, often with Prime delivery. Every book page links straight to the right listing in your country's Amazon store.</p>
<h2>Say hello</h2>
<p>${site.contactEmail ? `Questions, bulk orders for schools, or ideas for a new coloring theme? Email us at <a href="mailto:${esc(site.contactEmail)}">${esc(site.contactEmail)}</a>.` : 'Questions or ideas for a new coloring theme? Leave a review on Amazon: we read every one.'}</p>
<p>If you enjoyed one of our books, an honest Amazon review is the best way to help other families and readers find it. Thank you! 💛</p>`,
  })
);

await writePage(
  '/privacy/',
  T.simplePage({
    path: '/privacy/',
    title: 'Privacy',
    h1: 'Privacy',
    lead: 'Short version: we do not collect personal data on this site.',
    assets,
    html: `
<p>This website is a catalog. It has no accounts, no checkout and no forms, so we do not ask for or store your personal information.</p>
<p>When you click a "Buy on Amazon" button, you leave this site and Amazon's own privacy notice applies.</p>
${site.gaMeasurementId ? '<p>We use Google Analytics to count visits and see which pages are popular. It uses cookies; you can block them in your browser settings.</p>' : '<p>We do not use analytics or advertising cookies.</p>'}
${site.amazonTag ? '<p>As an Amazon Associate we earn from qualifying purchases.</p>' : ''}`,
  })
);

await write('404.html', T.notFoundPage({ assets }));

// ---------- SEO files ----------

const today = new Date().toISOString().slice(0, 10);
const LASTMOD_FILE = path.join(ROOT, 'content/lastmod.json');
const prevLastmod = existsSync(LASTMOD_FILE) ? JSON.parse(await fs.readFile(LASTMOD_FILE, 'utf8')) : {};
const lastmodStore = {};
for (const [u, hash] of Object.entries(pageHashes)) lastmodStore[u] = prevLastmod[u]?.hash === hash ? prevLastmod[u] : { hash, date: today };
await fs.writeFile(LASTMOD_FILE, JSON.stringify(lastmodStore, null, 1) + '\n');
const changed = (u) => lastmodStore[u]?.date || today;
const urls = [
  { loc: '/', lastmod: changed('/'), images: books.filter((b) => b.featured).slice(0, 3).map((b) => ({ loc: b.coverPath, title: fullTitle(b) })) },
  { loc: '/books/', lastmod: changed('/books/') },
  ...books.map((b) => ({ loc: b.url, lastmod: changed(b.url), images: [{ loc: b.coverPath, title: `${fullTitle(b)} by ${b.authorName}` }] })),
  ...liveCollections.map(({ c }) => ({ loc: T.collectionUrl(c), lastmod: changed(T.collectionUrl(c)) })),
  ...authors.map((a) => ({ loc: `/authors/${a.id}/`, lastmod: changed(`/authors/${a.id}/`) })),
  { loc: '/blog/', lastmod: posts[0]?.published || today },
  ...posts.map((p) => ({ loc: `/blog/${p.slug}/`, lastmod: p.updated || p.published })),
  { loc: '/about/', lastmod: changed('/about/') },
  { loc: '/privacy/' },
];
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map(
    (u) => `  <url><loc>${abs(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}${(u.images || [])
      .map((i) => `<image:image><image:loc>${abs(i.loc)}</image:loc></image:image>`)
      .join('')}</url>`
  )
  .join('\n')}
</urlset>
`
);

await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`);

await write(
  'llms.txt',
  `# ${site.name}

> ${site.description}

All books are published with Amazon KDP and sold on Amazon (printed on demand, shipped worldwide).

## Collections
${liveCollections.map(({ c, books: list }) => `- [${c.title}](${abs(T.collectionUrl(c))}): ${c.lead} (${list.length} books)`).join('\n')}

## Authors
${authors.map((a) => `- [${a.name}](${abs(`/authors/${a.id}/`)}): ${a.headline}`).join('\n')}

## Books
${books
  .map(
    (b) =>
      `- [${fullTitle(b)}](${abs(b.url)}) by ${b.authorName}. ${b.category}${b.pages ? `, ${b.pages} pages` : ''}${b.isbn13 ? `, ISBN ${b.isbn13}` : ''}. ${b.short} Buy: ${amazonUrl(b)}`
  )
  .join('\n')}

## Articles
${posts.map((p) => `- [${p.title}](${abs(`/blog/${p.slug}/`)}): ${p.description}`).join('\n')}
`
);

await write(
  'blog/feed.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${esc(site.name)} blog</title>
  <link>${abs('/blog/')}</link>
  <atom:link href="${abs('/blog/feed.xml')}" rel="self" type="application/rss+xml"/>
  <description>${esc(site.tagline)}</description>
  <language>en</language>
${posts
  .map(
    (p) => `  <item><title>${esc(p.title)}</title><link>${abs(`/blog/${p.slug}/`)}</link><guid>${abs(`/blog/${p.slug}/`)}</guid><pubDate>${new Date(p.published + 'T09:00:00Z').toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`
  )
  .join('\n')}
</channel>
</rss>
`
);

await write(
  'site.webmanifest',
  JSON.stringify(
    {
      name: site.name,
      short_name: site.name,
      description: site.tagline,
      start_url: '/',
      display: 'standalone',
      background_color: '#ffffff',
      theme_color: '#269fb7',
      icons: [
        { src: '/android-chrome-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/android-chrome-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2
  )
);

// Cloudflare static assets: caching + security headers
await write(
  '_headers',
  `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/assets/*
  Cache-Control: public, max-age=31536000, immutable
/covers/*
  Cache-Control: public, max-age=604800
/og/*
  Cache-Control: public, max-age=604800
/images/*
  Cache-Control: public, max-age=604800
`
);

// ---------- search engine verification files ----------
// Cloudflare's pretty URLs redirect /google123.html to /google123, and Google refuses redirects.
// A tiny Worker (only for these exact paths) serves them as-is. Only YOUR tokens, found in public/, are served.
const verifyFiles = {};
if (existsSync(PUBLIC))
  for (const f of await fs.readdir(PUBLIC))
    if (/^(google[0-9a-f]+\.html|BingSiteAuth\.xml|yandex_[0-9a-f]+\.html)$/.test(f)) verifyFiles['/' + f] = await fs.readFile(path.join(PUBLIC, f), 'utf8');
await fs.mkdir(path.join(ROOT, '.build'), { recursive: true });
await fs.writeFile(
  path.join(ROOT, '.build/worker.js'),
  `// Generated by scripts/build.js: do not edit.
const FILES = ${JSON.stringify(verifyFiles)};
export default {
  async fetch(request, env) {
    const body = FILES[new URL(request.url).pathname];
    if (body !== undefined)
      return new Response(body, { headers: { 'content-type': request.url.endsWith('.xml') ? 'application/xml' : 'text/html; charset=utf-8' } });
    return env.ASSETS.fetch(request);
  },
};
`
);

// ---------- report ----------

const pages = written.filter((f) => f.endsWith('.html')).length;
const words = posts.reduce((n, p) => n + stripTags(p.body).split(' ').length, 0);
const drafts = allBooks.length - books.length;
console.log(
  `✔ Built ${pages} pages (${books.length} books, ${authors.length} authors, ${posts.length} articles · ${words} words) into dist/ in ${Date.now() - started} ms` +
    (drafts ? `\n  (${drafts} draft book${drafts > 1 ? 's' : ''} skipped: remove "draft": true to publish)` : '')
);
