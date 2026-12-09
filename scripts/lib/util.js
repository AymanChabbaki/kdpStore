import site from '../../site.config.js';

export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const abs = (path) => site.url + path;

export const stripTags = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

export const truncate = (s, n = 158) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)) + '…');

export const fullTitle = (book) => (book.subtitle ? `${book.title}: ${book.subtitle}` : book.title);

export const formatDate = (iso) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

/** Amazon link for one marketplace: the product page when the ASIN is known, else a books search by ISBN/title. */
export function amazonUrl(book, domain = 'amazon.com', asin = book.asin) {
  const tag = site.amazonTag && domain === 'amazon.com' ? `?tag=${encodeURIComponent(site.amazonTag)}` : '';
  if (asin) return `https://www.${domain}/dp/${asin}${tag}`;
  const q = encodeURIComponent(book.isbn13 || book.amazonSearch || `${book.title} ${book.authorName || ''}`);
  return `https://www.${domain}/s?k=${q}&i=stripbooks${tag ? '&' + tag.slice(1) : ''}`;
}

export const amazonSearchUrl = (query, domain = 'amazon.com') =>
  `https://www.${domain}/s?k=${encodeURIComponent(query)}&i=stripbooks`;

export const jsonld = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

export const money = (n) => (n ? `$${Number(n).toFixed(2)}` : '');
