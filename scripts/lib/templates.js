// Page templates. Visual design mirrors So Pure Skin (teal brand, Jost + Cormorant Garamond, sand cards, dark teal footer).
import site from '../../site.config.js';
import { esc, abs, jsonld, amazonUrl, amazonSearchUrl, fullTitle, formatDate, truncate, money } from './util.js';
import { logoSvg } from './images.js';
import collections from '../../content/collections.js';

// Categories with their own collection page link there; the rest open the filtered books list
const COLLECTION_BY_CAT = Object.fromEntries(collections.map((c) => [c.category, c]));
export const collectionUrl = (c) => `/collections/${c.slug}/`;
const catHref = (cat) => (COLLECTION_BY_CAT[cat] ? collectionUrl(COLLECTION_BY_CAT[cat]) : `/books/#${encodeURIComponent(cat)}`);

const host = new URL(site.url).host;
const ORG_ID = abs('/#organization');
export const SLOGAN = { lead: 'Color a little,', punch: 'grow a lot', full: 'Color a little, grow a lot' };

// ---------- icons (lucide paths, 24x24 stroke) ----------
const ICON_PATHS = {
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  sparkles: '<path d="M9.94 14.06 4 20M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  badge: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
  palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  star: '<path d="M11.5 2.3a.6.6 0 0 1 1 0l2.7 5.6 6.1.9a.6.6 0 0 1 .3 1l-4.4 4.3 1 6.1a.6.6 0 0 1-.8.6L12 18l-5.4 2.9a.6.6 0 0 1-.9-.6l1-6.1-4.4-4.3a.6.6 0 0 1 .3-1l6.1-.9z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  pen: '<path d="M12 20h9"/><path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
};
export const icon = (name, cls = 'ic') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]}</svg>`;

const logo = (tone = 'dark', cls = '') => (cls ? logoSvg(tone).replace('class="logo-mark"', `class="logo-mark ${cls}"`) : logoSvg(tone));

// ---------- layout ----------

const NAV = [
  ['/', 'Home'],
  ['/books/', 'All books'],
  ['/authors/imad-coloring/', 'Coloring books'],
  ['/authors/imad-bouttan/', 'Guides & planners'],
  ['/blog/', 'Blog'],
  ['/about/', 'About'],
];

const ANNOUNCEMENTS = [
  ['truck', 'Printed & shipped by Amazon'],
  ['globe', 'Available on 8 Amazon stores worldwide'],
  ['palette', 'Coloring books for kids & grown-ups'],
  ['book', 'Guides & planners by Imad Bouttan'],
  ['gift', 'The perfect screen-free gift'],
];

function announcementBar() {
  const items = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];
  const track = (hidden) =>
    `<ul class="marquee-track"${hidden ? ' aria-hidden="true"' : ''}>${items
      .map(([ic, msg]) => `<li>${icon(ic, 'ic ic-sm')}<span>${esc(msg)}</span><span class="dot"></span></li>`)
      .join('')}</ul>`;
  return `<div class="announce" role="region" aria-label="Announcements"><div class="marquee">${track(false)}${track(true)}</div></div>`;
}

export function layout({ title, description, path, image, imageAlt, type = 'website', schema = [], body, assets, noindex = false, preload }) {
  const canonical = abs(path);
  const img = abs(image || '/og/default.png');
  const active = (href) => (href === '/' ? path === '/' : path.startsWith(href));
  const navLinks = NAV.map(([href, label]) => `<a href="${href}"${active(href) ? ' aria-current="page"' : ''}>${esc(label)}</a>`).join('');
  const ga = site.gaMeasurementId
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(site.gaMeasurementId)}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${esc(site.gaMeasurementId)}');</script>`
    : '';
  return `<!DOCTYPE html>
<html lang="${site.language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#269fb7">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(imageAlt || title)}">
<meta property="og:locale" content="${site.locale}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${img}">
${site.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(site.googleSiteVerification)}">` : ''}
${site.bingSiteVerification ? `<meta name="msvalidate.01" content="${esc(site.bingSiteVerification)}">` : ''}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="alternate" type="application/rss+xml" title="${esc(site.name)} blog" href="/blog/feed.xml">
<link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-friendly catalog">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300..600&display=swap">
${preload ? `<link rel="preload" as="image" href="${preload}" fetchpriority="high">` : ''}
<link rel="stylesheet" href="${assets.css}">
${schema.map(jsonld).join('\n')}
${ga}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${announcementBar()}
<header class="site-header">
  <div class="container header-inner">
    <div class="header-side">
      <button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">${icon('menu')}</button>
      <a class="logo-link" href="/" aria-label="${esc(site.name)} home">${logo('dark')}</a>
    </div>
    <nav id="site-nav" class="site-nav" aria-label="Main">${navLinks}</nav>
    <div class="header-side header-end">
      <a class="btn-primary btn-sm" href="/books/">${icon('bag', 'ic ic-sm')}<span>Shop books</span></a>
    </div>
  </div>
</header>
<main id="main">
${body}
</main>
${footer()}
<script src="${assets.js}" defer></script>
</body>
</html>`;
}

function footer() {
  const socials = Object.entries(site.social).filter(([, url]) => url);
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      ${logo('light', 'footer-logo')}
      <p class="footer-slogan">${esc(SLOGAN.full)}</p>
      <p class="footer-about">Cute coloring books by Imad Coloring and practical guides by Imad Bouttan, printed and shipped by Amazon worldwide.</p>
      ${socials.length ? `<div class="socials">${socials.map(([n, u]) => `<a href="${esc(u)}" rel="me noopener" target="_blank" aria-label="${n}">${n[0].toUpperCase()}</a>`).join('')}</div>` : ''}
    </div>
    <div class="footer-cols">
      <div>
        <p class="footer-head">Books</p>
        <ul>
          <li><a href="/books/">All books</a></li>
          <li><a href="/authors/imad-coloring/">Coloring books</a></li>
          <li><a href="/authors/imad-bouttan/">Guides &amp; planners</a></li>
        </ul>
      </div>
      <div>
        <p class="footer-head">Help</p>
        <ul>
          <li><a href="/about/">About</a></li>
          <li><a href="/blog/">Blog</a></li>
          <li><a href="/privacy/">Privacy</a></li>
        </ul>
      </div>
      <div>
        <p class="footer-head">Authors</p>
        <ul>
          <li><a href="/authors/imad-coloring/">Imad Coloring</a></li>
          <li><a href="/authors/imad-bouttan/">Imad Bouttan</a></li>
          ${site.contactEmail ? `<li><a href="mailto:${esc(site.contactEmail)}">${icon('mail', 'ic ic-sm')} Email us</a></li>` : ''}
        </ul>
      </div>
    </div>
    <div class="footer-cta">
      <p class="footer-cta-title font-display">Loved one of our books?</p>
      <p>An honest review on Amazon helps other families and readers find it. Thank you!</p>
      <a class="btn-primary" href="/books/">${icon('star', 'ic ic-sm')} Find your book</a>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="container footer-bottom-inner">
      <p>© ${new Date().getFullYear()} ${esc(site.name)}. All rights reserved.</p>
      <p>Printed &amp; shipped by Amazon · 8 marketplaces${site.amazonTag ? ' · As an Amazon Associate we earn from qualifying purchases' : ''}</p>
      <p>Developed by <a href="https://chabbaki.techermanos.org" target="_blank" rel="noopener">Ayman Chabbaki</a></p>
    </div>
  </div>
</footer>`;
}

// ---------- components ----------

export const coverImg = (book, { eager = false, cls = '' } = {}) =>
  `<img class="cover ${cls}" src="${book.coverPath}" width="${book.coverW}" height="${book.coverH}" alt="${esc(`${book.title} by ${book.authorName}, book cover`)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;

const isNew = (b) => b.published && Date.now() - new Date(b.published).getTime() < 1000 * 60 * 60 * 24 * 120;

export function bookCard(book, { eager = false } = {}) {
  const badges = [isNew(book) && '<span class="badge badge-light">New</span>', book.kindleAsin && '<span class="badge badge-brand">Kindle</span>', book.bestSeller && '<span class="badge badge-dark">Best seller</span>'].filter(Boolean).join('');
  return `<article class="book-card" data-category="${esc(book.category)}">
  <a class="book-card-media" href="${book.url}" aria-label="${esc(fullTitle(book))}">
    ${coverImg(book, { eager })}
    ${badges ? `<div class="badges">${badges}</div>` : ''}
    <span class="quick">${icon('bag', 'ic ic-sm')} View book</span>
  </a>
  <div class="book-card-body">
    <a class="card-eyebrow" href="/authors/${book.author}/">${esc(book.authorName)}</a>
    <a class="card-title" href="${book.url}">${esc(fullTitle(book))}</a>
    <p class="card-meta">${esc(book.format || 'Paperback')}${book.pages ? ` · ${book.pages} pages` : ''}</p>
    <div class="card-foot">
      <span class="card-price">${book.price ? money(book.price) : esc(book.category)}</span>
      <a class="card-amazon" href="${amazonUrl(book)}" rel="nofollow sponsored noopener" target="_blank" data-amazon>Amazon ${icon('arrow', 'ic ic-xs')}</a>
    </div>
  </div>
</article>`;
}

const breadcrumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items
  .map(([href, label], i) => (i === items.length - 1 ? `<li aria-current="page">${esc(label)}</li>` : `<li><a href="${href}">${esc(label)}</a></li>`))
  .join('')}</ol></nav>`;

const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([href, label], i) => ({ '@type': 'ListItem', position: i + 1, name: label, item: abs(href) })),
});

const faqBlock = (faqs) => `<div class="faq">${faqs
  .map(([q, a]) => `<details><summary>${esc(q)}<span class="faq-plus" aria-hidden="true"></span></summary><div class="faq-body"><p>${a}</p></div></details>`)
  .join('')}</div>`;

const sectionHead = ({ eyebrow, title, text, link }) => `<div class="section-head">
  <div>
    ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
    <h2 class="section-title">${esc(title)}</h2>
    ${text ? `<p class="section-text">${esc(text)}</p>` : ''}
  </div>
  ${link ? `<a class="link-arrow" href="${link[0]}">${esc(link[1])} ${icon('arrow', 'ic ic-sm')}</a>` : ''}
</div>`;

const authorPerson = (a) => ({ '@type': 'Person', '@id': abs(`/authors/${a.id}/#person`), name: a.name, url: abs(`/authors/${a.id}/`) });

const orgSchema = (authors) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: site.name,
  url: site.url + '/',
  logo: abs('/android-chrome-512.png'),
  description: site.description,
  slogan: SLOGAN.full,
  ...(site.contactEmail ? { email: site.contactEmail } : {}),
  sameAs: Object.values(site.social).filter(Boolean),
  brand: authors.map((a) => ({ '@type': 'Brand', name: a.name })),
});

const slogan = () => `<section class="slogan">
  <div class="slogan-glow" aria-hidden="true"></div>
  <p class="container slogan-text">${esc(SLOGAN.lead)}<br class="br-sm"> <span class="punch">${esc(SLOGAN.punch.split(' ').slice(0, -1).join(' '))} <em>${esc(SLOGAN.punch.split(' ').slice(-1)[0])}<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M2 14 Q 50 2 100 10 T 198 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></em></span></p>
</section>`;

// ---------- pages ----------

export function homePage({ books, authors, posts, assets }) {
  // Real Amazon covers first wherever the page shows a single cover
  const real = (list) => [...list.filter((b) => b.realCover), ...list.filter((b) => !b.realCover)];
  const featured = real(books.filter((b) => b.featured));
  const heroBooks = featured.slice(0, 3);
  const cats = [...new Set(books.map((b) => b.category))];
  const faqs = [
    ['What is Doodle Nook?', `Doodle Nook is the online home of two Amazon KDP book collections: <a href="/authors/imad-coloring/">Imad Coloring</a>, with ${authors.find((a) => a.id === 'imad-coloring')?.books.length || 'dozens of'} cute coloring books for kids, teens, adults and seniors, and <a href="/authors/imad-bouttan/">Imad Bouttan</a>, with practical guides and planners for personal growth, small business, working from home and fitness. Every book is printed on demand and sold on Amazon in 8 countries.`],
    ['Where can I buy Doodle Nook books?', `Every book is sold on Amazon and printed on demand, so it ships to most countries. Open any book page and choose your Amazon store (US, UK, Canada, Australia, Germany, France, Spain or Italy).`],
    ['Who are Imad Coloring and Imad Bouttan?', `They are the two book collections that live here. <a href="/authors/imad-coloring/">Imad Coloring</a> makes cute coloring books for kids and adults, and <a href="/authors/imad-bouttan/">Imad Bouttan</a> writes practical guides and planners for personal growth, business and fitness.`],
    ['Are the books available as Kindle eBooks?', `Most are paperbacks, because coloring books and planners are made to be written in. When a Kindle edition exists, you'll find a "Kindle edition" button on the book page.`],
    ['Do the books make good gifts?', `Yes. Coloring books are an easy, screen-free gift for kids and grown-ups, and the planners and guides are great for anyone starting something new. Amazon lets you add a gift receipt at checkout.`],
  ];
  const steps = [
    ['book', 'Pick a book', 'Browse coloring books, guides and planners and open the one you like.'],
    ['globe', 'Choose your Amazon', 'We send you to the right Amazon store for your country automatically.'],
    ['truck', 'Delivered by Amazon', 'Printed on demand and shipped by Amazon, often with Prime delivery.'],
    ['star', 'Share the love', 'Enjoyed it? A short Amazon review helps other readers find it.'],
  ];
  const body = `
<section class="hero">
  <div class="hero-stage">
    <div class="hero-art" aria-hidden="true">
      <div class="hero-blob"></div>
      ${heroBooks.map((b, i) => `<div class="hero-book hb${i}">${coverImg(b, { eager: i === 0 })}</div>`).join('')}
    </div>
    <div class="hero-wash" aria-hidden="true"></div>
    <div class="container hero-content">
      <div class="hero-text">
        <p class="eyebrow pill">${icon('sparkles', 'ic ic-sm')} Imad Coloring · Imad Bouttan</p>
        <h1 class="hero-title font-display">Cute coloring books &amp; cozy guides</h1>
        <p class="hero-sub">Happy coloring pages for kids and grown-ups, and friendly books that help you grow. Printed and shipped by Amazon, wherever you are.</p>
        <div class="btn-row">
          <a class="btn-primary btn-lg" href="/books/">Discover the books ${icon('arrow', 'ic ic-sm')}</a>
          <a class="btn-outline btn-lg" href="/authors/imad-coloring/">Coloring books</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="ribbon">
  <ul class="container ribbon-list">
    ${authors.map((a) => `<li><a href="/authors/${a.id}/">${esc(a.name)}</a></li>`).join('')}
    ${cats.map((c) => `<li><a href="${catHref(c)}">${esc(c)}</a></li>`).join('')}
  </ul>
</section>

${slogan()}

<section class="container section">
  ${sectionHead({ eyebrow: 'Shop by collection', title: 'Find your nook' })}
  <div class="tiles">
    ${authors
      .map(
        (a) => `<a class="tile" href="/authors/${a.id}/">
      <div class="tile-media">
        ${a.books[0] ? coverImg(real(a.books)[0], { cls: 'tile-cover' }) : `<span class="tile-emoji" aria-hidden="true">${a.emoji}</span>`}
        <div class="tile-label"><p class="tile-name">${esc(a.name)}</p><p class="tile-count">${a.books.length ? `${a.books.length} book${a.books.length > 1 ? 's' : ''}` : 'Coming soon'}</p></div>
      </div>
    </a>`
      )
      .join('')}
    ${cats
      .map((c) => {
        const first = real(books.filter((b) => b.category === c))[0];
        const n = books.filter((b) => b.category === c).length;
        return `<a class="tile" href="${catHref(c)}">
      <div class="tile-media">${coverImg(first, { cls: 'tile-cover' })}
        <div class="tile-label"><p class="tile-name">${esc(c)}</p><p class="tile-count">${n} book${n > 1 ? 's' : ''}</p></div>
      </div>
    </a>`;
      })
      .join('')}
  </div>
</section>

<section class="container section section-tight">
  ${sectionHead({ eyebrow: 'Reader favorites', title: 'Our books', text: 'Every title links straight to Amazon in your country.', link: ['/books/', `See all ${books.length} books`] })}
  <div class="book-grid">${featured.map((b, i) => bookCard(b, { eager: i < 2 })).join('')}</div>
</section>

<section class="container section-band">
  <div class="band">
    <div class="band-glow g1" aria-hidden="true"></div><div class="band-glow g2" aria-hidden="true"></div>
    <div class="band-grid">
      <div>
        <p class="eyebrow eyebrow-light">What are you looking for?</p>
        <h2 class="font-display band-title">Find the right book in one click</h2>
        <p class="band-text">Coloring fun for little artists, calm pages for grown-ups, or a practical guide for your next step.</p>
      </div>
      <div class="band-chips">
        <a class="chip-dark" href="/authors/imad-coloring/">${icon('palette', 'ic ic-sm')} Coloring for kids</a>
        <a class="chip-dark" href="/authors/imad-coloring/">${icon('sparkles', 'ic ic-sm')} Coloring for adults</a>
        ${cats.map((c) => `<a class="chip-dark" href="${catHref(c)}">${icon('book', 'ic ic-sm')} ${esc(c)}</a>`).join('')}
        <a class="btn-white" href="/books/">Browse all books ${icon('arrow', 'ic ic-sm')}</a>
      </div>
    </div>
  </div>
</section>

<section class="steps-section">
  <div class="container">
    ${sectionHead({ eyebrow: 'How it works', title: 'From our nook to your door' })}
    <ol class="steps">
      ${steps.map(([ic, t, d], i) => `<li class="card step"><span class="step-num font-display">0${i + 1}</span><span class="step-icon">${icon(ic)}</span><h3 class="font-display">${t}</h3><p>${d}</p></li>`).join('')}
    </ol>
  </div>
</section>

${posts.length ? `<section class="container section">
  ${sectionHead({ eyebrow: 'Journal', title: 'From the blog', link: ['/blog/', 'All articles'] })}
  <div class="post-grid">${posts.slice(0, 3).map(postCard).join('')}</div>
</section>` : ''}

<section class="container section section-tight">
  <div class="faq-wrap">
    <div>
      <p class="eyebrow">FAQ</p>
      <h2 class="section-title">Questions? We've got answers</h2>
      <p class="section-text">Everything about buying Doodle Nook books on Amazon.</p>
    </div>
    ${faqBlock(faqs)}
  </div>
</section>

<section class="container section-cta">
  <div class="cta">
    <h2 class="font-display">Your next favorite book is waiting</h2>
    <p>Coloring books, guides and planners, printed and shipped by Amazon.</p>
    <a class="btn-dark btn-lg" href="/books/">Browse all books ${icon('arrow', 'ic ic-sm')}</a>
  </div>
</section>`;

  const schema = [
    orgSchema(authors),
    { '@context': 'https://schema.org', '@type': 'WebSite', '@id': abs('/#website'), name: site.name, url: site.url + '/', description: site.description, inLanguage: site.language, publisher: { '@id': ORG_ID } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) },
  ];
  return layout({
    title: `${site.name}: Cute Coloring Books & Cozy Guides by Imad Coloring and Imad Bouttan`,
    description: truncate(site.description),
    path: '/',
    schema,
    body,
    assets,
    preload: heroBooks[0]?.coverPath,
  });
}

const pageHeader = ({ crumbs, eyebrow, title, text }) => `<section class="page-header">
  <div class="page-header-glow" aria-hidden="true"></div>
  <div class="container">
    ${breadcrumbs(crumbs)}
    ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
    <h1 class="page-title font-display">${esc(title)}</h1>
    ${text ? `<p class="page-text">${esc(text)}</p>` : ''}
  </div>
</section>`;


// ---------- plain-language facts (self-contained sentences search engines and AI answers can quote) ----------

const CAT_NOUN = { 'Adult Coloring': 'adult coloring book', 'Christmas & Winter': 'Christmas and winter coloring book', 'Kids Coloring': 'kids coloring book', Learning: 'learning book', Business: 'business book', Planners: 'planner', 'Personal Growth': 'personal growth book' };
const aOrAn = (w) => (/^(8|11|18|[aeiou])/i.test(String(w)) ? 'an' : 'a');
const lcFirst = (t) => t.charAt(0).toLowerCase() + t.slice(1);

function bookSummary(book, author) {
  const noun = CAT_NOUN[book.category] || 'book';
  const fmt = (book.format || 'Paperback').toLowerCase();
  const lead = book.pages ? `${book.pages}-page ${fmt}` : fmt;
  const parts = [`<strong>${esc(book.title)}</strong> is ${aOrAn(lead)} ${esc(lead)} ${esc(noun)} by <a href="/authors/${author.id}/">${esc(author.name)}</a>${book.published ? `, published ${formatDate(book.published)}` : ''}.`];
  if (book.audience) parts.push(`It is made for ${esc(lcFirst(book.audience))}.`);
  parts.push(`It is sold on Amazon in 8 countries${book.price ? `, with a list price of ${money(book.price)} on Amazon.com` : ''}${book.isbn13 ? ` (ISBN ${esc(book.isbn13)})` : ''}.`);
  return parts.join(' ');
}

const priceRange = (list) => {
  const p = list.map((b) => b.price).filter(Boolean);
  if (!p.length) return '';
  const lo = Math.min(...p), hi = Math.max(...p);
  return lo === hi ? money(lo) : `${money(lo)} to ${money(hi)}`;
};

export function collectionPage({ collection: c, books, assets }) {
  const url = collectionUrl(c);
  const crumbs = [['/', 'Home'], ['/books/', 'All books'], [url, c.title]];
  const newest = [...books].filter((b) => b.published).sort((a, b) => b.published.localeCompare(a.published))[0];
  const range = priceRange(books);
  const facts = [`${books.length} books`, range && `${range} on Amazon.com`, newest && `newest: ${esc(newest.title)} (${formatDate(newest.published)})`].filter(Boolean);
  const body = `
${pageHeader({ crumbs, eyebrow: 'Collection', title: c.title, text: c.lead })}
<section class="container section section-tight">
  <div class="narrow prose collection-intro">
    ${c.intro.map((p) => `<p>${esc(p)}</p>`).join('')}
    <p class="collection-facts">${facts.join(' · ')}</p>
  </div>
  <div class="book-grid">${books.map((b, i) => bookCard(b, { eager: i < 4 })).join('')}</div>
</section>
<section class="steps-section">
  <div class="container narrow prose">
    ${c.guide.map(([q, a]) => `<h2>${esc(q)}</h2><p>${esc(a)}</p>`).join('')}
  </div>
</section>
<section class="container section section-tight">
  <div class="faq-wrap">
    <div><p class="eyebrow">FAQ</p><h2 class="section-title">Questions about ${esc(c.title)}</h2></div>
    ${faqBlock(c.faqs)}
  </div>
</section>`;
  const schema = [
    breadcrumbSchema(crumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: c.title,
      description: c.lead,
      url: abs(url),
      isPartOf: { '@id': abs('/#website') },
      mainEntity: { '@type': 'ItemList', numberOfItems: books.length, itemListElement: books.map((b, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(b.url), name: fullTitle(b) })) },
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [...c.guide, ...c.faqs].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  return layout({ title: `${c.metaTitle} | ${site.name}`, description: truncate(`${c.lead} ${books.length} books, available on Amazon.`), path: url, schema, body, assets, image: books.find((b) => b.realCover)?.ogPath });
}

export function booksPage({ books, assets }) {
  const cats = [...new Set(books.map((b) => b.category))];
  const crumbs = [['/', 'Home'], ['/books/', 'All books']];
  const body = `
${pageHeader({ crumbs, eyebrow: 'The collection', title: 'All books', text: 'Coloring books for kids and adults, guides for personal growth and business, and planners, all available on Amazon.' })}
<section class="container section section-tight">
  ${cats.length > 1 ? `<div class="filter-chips" role="group" aria-label="Filter by category">
    <button type="button" class="fchip" aria-pressed="true" data-filter="all">All <span>${books.length}</span></button>
    ${cats.map((c) => `<button type="button" class="fchip" aria-pressed="false" data-filter="${esc(c)}">${esc(c)} <span>${books.filter((b) => b.category === c).length}</span></button>`).join('')}
  </div>` : ''}
  <nav class="collection-links" aria-label="Collections"><span>Collections:</span> ${collections.map((c) => `<a href="${collectionUrl(c)}">${esc(c.title)}</a>`).join('')}<a href="/authors/imad-bouttan/">Guides &amp; planners</a></nav>
  <div class="book-grid" data-filterable>${books.map((b, i) => bookCard(b, { eager: i < 4 })).join('')}</div>
</section>`;
  const schema = [
    breadcrumbSchema(crumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'All books',
      url: abs('/books/'),
      isPartOf: { '@id': abs('/#website') },
      mainEntity: { '@type': 'ItemList', itemListElement: books.map((b, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(b.url), name: fullTitle(b) })) },
    },
  ];
  return layout({
    title: `All Books: Coloring Books, Guides & Planners | ${site.name}`,
    description: `Browse every ${site.name} book: coloring books by Imad Coloring and guides and planners by Imad Bouttan. ${books.length} titles available on Amazon worldwide.`,
    path: '/books/',
    schema,
    body,
    assets,
  });
}

export function bookPage({ book, author, related, assets }) {
  const mk = site.marketplaces;
  const crumbs = [['/', 'Home'], ['/books/', 'All books'], [`/authors/${author.id}/`, author.name], [book.url, book.title]];
  const fmt = (book.format || 'Paperback').toLowerCase();
  const details = [
    ['Author', `<a href="/authors/${author.id}/">${esc(author.name)}</a>`],
    ['Format', esc(book.format || 'Paperback')],
    book.pages && ['Pages', book.pages],
    book.trim && ['Size', esc(book.trim)],
    book.ageRange && ['Ages', esc(book.ageRange)],
    ['Language', 'English'],
    book.published && ['Published', formatDate(book.published)],
    book.isbn13 && ['ISBN-13', esc(book.isbn13)],
    book.asin && ['ASIN', esc(book.asin)],
  ].filter(Boolean);

  const faqs = [
    [`Where can I buy ${book.title}?`, `${esc(book.title)} is sold on Amazon. Use the buttons on this page to open it in your country's Amazon store; it is printed on demand and shipped by Amazon.`],
    book.pages && [`How many pages does ${book.title} have?`, `The ${esc(fmt)} edition has ${book.pages} pages.`],
    [`Is ${book.title} available on Kindle?`, book.kindleAsin ? `Yes. Besides the paperback, there is a <a href="${amazonUrl(book, 'amazon.com', book.kindleAsin)}" rel="nofollow sponsored noopener" target="_blank">Kindle edition</a>.` : `It is currently available as a ${esc(fmt)}.`],
    book.audience && [`Who is ${book.title} for?`, esc(book.audience) + '.'],
  ].filter(Boolean);

  const links = Object.fromEntries(mk.map((m) => [m.code, { url: amazonUrl(book, m.domain), domain: m.domain }]));
  const tabs = [
    ['desc', 'Description', `${book.description.map((p) => `<p>${esc(p)}</p>`).join('')}${book.audience ? `<p><strong>Who it's for:</strong> ${esc(book.audience)}.</p>` : ''}`],
    book.highlights?.length && ['inside', "What's inside", `<ul class="ticks">${book.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>`],
    ['details', 'Details', `<dl class="details">${details.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`],
  ].filter(Boolean);

  const body = `
<section class="container product">
  ${breadcrumbs(crumbs)}
  <div class="product-grid">
    <div class="product-media">
      <div class="product-cover">${coverImg(book, { eager: true })}</div>
    </div>
    <div class="product-info">
      <a class="eyebrow" href="/authors/${author.id}/">${esc(author.name)}</a>
      <h1 class="product-title font-display">${esc(book.title)}${book.subtitle ? `<span class="product-sub">${esc(book.subtitle)}</span>` : ''}</h1>
      <div class="product-tags">
        <a class="badge badge-brand" href="${catHref(book.category)}">${esc(book.category)}</a>
        <span class="product-meta">${esc(book.format || 'Paperback')}${book.pages ? ` · ${book.pages} pages` : ''}${book.ageRange ? ` · Ages ${esc(book.ageRange)}` : ''}</span>
      </div>
      ${book.price ? `<p class="product-price">${money(book.price)} <span>list price on Amazon.com</span></p>` : ''}
      <p class="product-lead">${esc(book.short)}</p>
      <p class="product-summary">${bookSummary(book, author)}</p>

      <div class="buy">
        <a class="btn-primary btn-buy" href="${amazonUrl(book)}" rel="nofollow sponsored noopener" target="_blank" data-amazon data-primary data-links='${esc(JSON.stringify(links))}'>
          ${icon('bag', 'ic ic-sm')} Buy on <b data-domain>Amazon.com</b>
        </a>
        ${book.kindleAsin ? `<a class="btn-dark btn-buy" href="${amazonUrl(book, 'amazon.com', book.kindleAsin)}" rel="nofollow sponsored noopener" target="_blank" data-amazon>${icon('book', 'ic ic-sm')} Kindle edition</a>` : ''}
      </div>

      <div class="mk-wrap">
        <p class="mk-title">Also on</p>
        <div class="mk-list">${mk.map((m) => `<a class="mk" data-mk="${m.code}" href="${links[m.code].url}" rel="nofollow sponsored noopener" target="_blank" data-amazon>${esc(m.domain.replace('amazon.', 'Amazon.'))}<span>${esc(m.label)}</span></a>`).join('')}</div>
      </div>

      <div class="perks">
        <p class="perk">${icon('truck', 'ic')} Printed &amp; shipped by Amazon</p>
        <p class="perk">${icon('globe', 'ic')} Available in 8 countries</p>
        <p class="perk">${icon('gift', 'ic')} Gift receipt available</p>
        <p class="perk">${icon('badge', 'ic')} Original edition by ${esc(author.name)}</p>
      </div>
    </div>
  </div>

  <div class="tabs" data-tabs>
    <div class="tab-list" role="tablist">${tabs.map(([id, label], i) => `<button type="button" role="tab" id="tab-${id}" aria-controls="panel-${id}" aria-selected="${i === 0}">${label}</button>`).join('')}</div>
    ${tabs.map(([id, , html], i) => `<div class="tab-panel prose" role="tabpanel" id="panel-${id}" aria-labelledby="tab-${id}"${i === 0 ? '' : ' hidden'}>${html}</div>`).join('')}
  </div>
</section>

<section class="container section section-tight">
  <div class="faq-wrap">
    <div><p class="eyebrow">FAQ</p><h2 class="section-title">Questions about ${esc(book.title)}</h2></div>
    ${faqBlock(faqs)}
  </div>
</section>

${related.length ? `<section class="container section section-tight">
  ${sectionHead({ eyebrow: 'Keep reading', title: 'You might also like' })}
  <div class="book-grid">${related.map((b) => bookCard(b)).join('')}</div>
</section>` : ''}`;

  const editions = [
    { '@type': 'Book', bookFormat: `https://schema.org/${book.format === 'Hardcover' ? 'Hardcover' : 'Paperback'}`, ...(book.isbn13 ? { isbn: book.isbn13 } : {}), ...(book.pages ? { numberOfPages: book.pages } : {}), ...(book.published ? { datePublished: book.published } : {}), url: amazonUrl(book) },
    book.kindleAsin && { '@type': 'Book', bookFormat: 'https://schema.org/EBook', url: amazonUrl(book, 'amazon.com', book.kindleAsin) },
  ].filter(Boolean);

  const schema = [
    breadcrumbSchema(crumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'Book',
      '@id': abs(book.url + '#book'),
      name: book.title,
      ...(book.subtitle ? { alternativeHeadline: book.subtitle } : {}),
      url: abs(book.url),
      image: abs(book.coverPath),
      description: book.description.join(' '),
      author: authorPerson(author),
      publisher: { '@type': 'Organization', name: 'Independently published' },
      inLanguage: 'en',
      genre: book.category,
      ...(book.isbn13 ? { isbn: book.isbn13 } : {}),
      ...(book.pages ? { numberOfPages: book.pages } : {}),
      ...(book.published ? { datePublished: book.published } : {}),
      ...(book.ageRange ? { typicalAgeRange: book.ageRange } : {}),
      ...(book.audience ? { audience: { '@type': 'Audience', audienceType: book.audience } } : {}),
      mainEntityOfPage: abs(book.url),
      keywords: (book.keywords || []).join(', '),
      sameAs: [amazonUrl(book)],
      workExample: editions,
      ...(book.price ? { offers: { '@type': 'Offer', price: book.price.toFixed(2), priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: amazonUrl(book), seller: { '@type': 'Organization', name: 'Amazon.com' } } } : {}),
    },
  ];
  const t = `${fullTitle(book)} by ${author.name}`;
  return layout({
    title: t.length > 70 ? `${book.title} by ${author.name} | ${site.name}` : `${t} | ${site.name}`,
    description: truncate(`${book.short} ${book.pages ? book.pages + ' pages. ' : ''}Available on Amazon.`),
    path: book.url,
    image: book.ogPath,
    imageAlt: `${book.title} by ${author.name}`,
    type: 'book',
    schema,
    body,
    assets,
    preload: book.coverPath,
  });
}

function authorFacts(a) {
  const cats = [...new Set(a.books.map((b) => b.category))];
  const years = a.books.map((b) => b.published?.slice(0, 4)).filter(Boolean).sort();
  const span = years.length ? (years[0] === years.at(-1) ? ` since ${years[0]}` : ` between ${years[0]} and ${years.at(-1)}`) : '';
  const list = cats.length > 1 ? `${cats.slice(0, -1).join(', ')} and ${cats.at(-1)}` : cats[0];
  return `${esc(a.name)} has published ${a.books.length} book${a.books.length > 1 ? 's' : ''}${span}, in ${esc(list)}. All are available on Amazon.`;
}

export function authorPage({ author, assets }) {
  const crumbs = [['/', 'Home'], [`/authors/${author.id}/`, author.name]];
  const storeUrl = author.amazonAuthorUrl || amazonSearchUrl(author.amazonSearch || author.name);
  const body = `
${pageHeader({ crumbs, eyebrow: 'Author', title: `${author.name} books`, text: author.headline })}
<section class="container section section-tight">
  ${author.books.length ? `<p class="author-facts">${authorFacts(author)}</p>` : ''}
  ${
    author.books.length
      ? `<div class="book-grid">${author.books.map((b, i) => bookCard(b, { eager: i < 4 })).join('')}</div>`
      : `<div class="empty"><span class="empty-icon">${icon('palette')}</span><h2 class="font-display">New books are on their way</h2><p>The full ${esc(author.name)} collection is available on Amazon right now.</p></div>`
  }
  <p class="center"><a class="btn-dark btn-lg" href="${esc(storeUrl)}" rel="nofollow noopener" target="_blank" data-amazon>See every ${esc(author.name)} book on Amazon ${icon('arrow', 'ic ic-sm')}</a></p>
</section>
<section class="steps-section">
  <div class="container narrow prose">
    <p class="eyebrow">About the author</p>
    <h2 class="section-title">${esc(author.name)}</h2>
    ${author.bio.map((p) => `<p>${esc(p)}</p>`).join('')}
  </div>
</section>`;
  const schema = [
    breadcrumbSchema(crumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: abs(`/authors/${author.id}/`),
      mainEntity: {
        ...authorPerson(author),
        description: author.bio.join(' '),
        jobTitle: 'Author',
        ...(author.books.length ? { knowsAbout: [...new Set(author.books.map((b) => b.category))] } : {}),
        ...(author.amazonAuthorUrl ? { sameAs: [author.amazonAuthorUrl] } : {}),
        ...(author.books.length ? { workExample: author.books.map((b) => ({ '@id': abs(b.url + '#book') })) } : {}),
      },
    },
  ];
  return layout({
    title: `${author.name} Books: ${author.headline} | ${site.name}`.slice(0, 90),
    description: truncate(`${author.headline}. ${author.bio[0]}`),
    path: `/authors/${author.id}/`,
    image: author.ogPath,
    schema,
    body,
    assets,
  });
}

export function postCard(p) {
  return `<article class="post-card">
  <a href="/blog/${p.slug}/">
    <div class="post-media"><img src="${p.ogPath}" width="1200" height="630" alt="" loading="lazy" decoding="async"></div>
    <div class="post-body">
      <time class="eyebrow" datetime="${p.published}">${formatDate(p.published)}</time>
      <h3 class="font-display">${esc(p.title)}</h3>
      <p>${esc(p.description)}</p>
      <span class="link-arrow">Read article ${icon('arrow', 'ic ic-sm')}</span>
    </div>
  </a>
</article>`;
}

export function blogIndexPage({ posts, assets }) {
  const crumbs = [['/', 'Home'], ['/blog/', 'Blog']];
  const body = `
${pageHeader({ crumbs, eyebrow: 'Journal', title: 'The Doodle Nook blog', text: 'Coloring tips, gift ideas, and simple advice for growing a little every day.' })}
<section class="container section section-tight"><div class="post-grid">${posts.map(postCard).join('')}</div></section>`;
  return layout({
    title: `Blog: Coloring Tips & Personal Growth Ideas | ${site.name}`,
    description: 'Coloring book tips for parents, gift ideas, and simple, practical advice on personal growth and small business from the Doodle Nook authors.',
    path: '/blog/',
    schema: [breadcrumbSchema(crumbs), { '@context': 'https://schema.org', '@type': 'Blog', name: `${site.name} blog`, url: abs('/blog/'), publisher: { '@id': ORG_ID } }],
    body,
    assets,
  });
}

export function postPage({ post, relatedBooks, assets }) {
  const crumbs = [['/', 'Home'], ['/blog/', 'Blog'], [`/blog/${post.slug}/`, post.title]];
  const body = `
<article>
  <header class="page-header">
    <div class="page-header-glow" aria-hidden="true"></div>
    <div class="container narrow">
      ${breadcrumbs(crumbs)}
      <p class="eyebrow">Journal · <time datetime="${post.published}">${formatDate(post.published)}</time></p>
      <h1 class="page-title font-display">${esc(post.title)}</h1>
      <p class="page-text">${esc(post.description)}</p>
    </div>
  </header>
  <div class="container narrow section section-tight prose article">${post.body}</div>
</article>
${relatedBooks.length ? `<section class="container section section-tight">
  ${sectionHead({ eyebrow: 'Mentioned in this article', title: 'Books for you' })}
  <div class="book-grid">${relatedBooks.map((b) => bookCard(b)).join('')}</div>
</section>` : ''}`;
  const schema = [
    breadcrumbSchema(crumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      url: abs(`/blog/${post.slug}/`),
      mainEntityOfPage: abs(`/blog/${post.slug}/`),
      image: abs(post.ogPath),
      datePublished: post.published,
      dateModified: post.updated || post.published,
      author: { '@type': 'Organization', name: site.name, url: site.url + '/' },
      publisher: { '@id': ORG_ID },
      inLanguage: 'en',
    },
  ];
  return layout({ title: `${post.title} | ${site.name}`, description: truncate(post.description), path: `/blog/${post.slug}/`, image: post.ogPath, type: 'article', schema, body, assets });
}

export function simplePage({ path, title, h1, lead, html, assets, noindex, schema = [] }) {
  const crumbs = [['/', 'Home'], [path, h1]];
  const body = `
${pageHeader({ crumbs, title: h1, text: lead })}
<section class="container narrow section section-tight prose">${html}</section>`;
  return layout({ title: `${title} | ${site.name}`, description: truncate(lead || title), path, schema: [breadcrumbSchema(crumbs), ...schema], body, assets, noindex });
}

export function notFoundPage({ assets }) {
  const body = `<section class="container notfound">
  <span class="empty-icon">${icon('book')}</span>
  <h1 class="font-display">This page wandered off</h1>
  <p>It may have moved. Try one of these instead:</p>
  <div class="btn-row center-row"><a class="btn-primary" href="/">Home</a><a class="btn-outline" href="/books/">All books</a></div>
</section>`;
  return layout({ title: `Page not found | ${site.name}`, description: 'This page could not be found.', path: '/404', body, assets, noindex: true });
}

export { host };
