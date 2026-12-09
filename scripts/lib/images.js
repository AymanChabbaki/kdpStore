// Generated artwork: placeholder book covers, social cards (Open Graph) and favicons.
// Rendered to WebP/PNG with sharp when it is installed, otherwise written as SVG.
import fs from 'node:fs/promises';
import path from 'node:path';
import { esc } from './util.js';

export const PALETTE = {
  pink: { bg: '#f4dcd6', deep: '#c9806f', ink: '#4a2219' },
  lilac: { bg: '#e6e1f3', deep: '#8a7bb8', ink: '#2c2547' },
  mint: { bg: '#d6f1f6', deep: '#269fb7', ink: '#0f2e38' },
  butter: { bg: '#f6f2ec', deep: '#c2a26e', ink: '#3d2f16' },
  sky: { bg: '#b1e3ed', deep: '#1f7f95', ink: '#0f2e38' },
};
const FONT = "'Jost', 'Segoe UI', 'DejaVu Sans', Arial, sans-serif";
const SERIF = "'Cormorant Garamond', Georgia, 'Times New Roman', 'DejaVu Serif', serif";
const SANS = "'Jost', 'Segoe UI', 'DejaVu Sans', Arial, sans-serif";

let sharp = null;
try {
  sharp = (await import('sharp')).default;
} catch {
  console.warn('! sharp is not installed: images are written as SVG (social cards need PNG, run `npm install`).');
}

function wrap(text, max) {
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if ((line + ' ' + word).trim().length > max && line) {
      lines.push(line);
      line = word;
    } else line = (line + ' ' + word).trim();
  }
  if (line) lines.push(line);
  return lines;
}

// Cute doodles scattered on covers and cards
const doodles = (c, w, h) => `
  <g opacity="0.9">
    <path d="M${w * 0.12} ${h * 0.1} l8 18 20 2 -15 13 5 20 -18 -10 -18 10 5 -20 -15 -13 20 -2z" fill="${c.deep}" opacity=".55"/>
    <circle cx="${w * 0.86}" cy="${h * 0.14}" r="${w * 0.05}" fill="#fff" opacity=".8"/>
    <circle cx="${w * 0.9}" cy="${h * 0.86}" r="${w * 0.08}" fill="${c.deep}" opacity=".25"/>
    <path d="M${w * 0.08} ${h * 0.82} q20 -30 40 0 t40 0 t40 0" stroke="${c.deep}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/>
    <circle cx="${w * 0.78}" cy="${h * 0.3}" r="6" fill="${c.deep}" opacity=".6"/>
    <circle cx="${w * 0.2}" cy="${h * 0.62}" r="5" fill="${c.deep}" opacity=".5"/>
  </g>`;

export function coverSvg(book, authorName) {
  const c = PALETTE[book.color] || PALETTE.pink;
  const W = 600, H = 900;
  const titleLines = wrap(book.title, 12);
  const size = titleLines.length > 3 ? 62 : 76;
  const sub = wrap(book.subtitle || '', 26).slice(0, 4);
  const top = 300 - (titleLines.length - 1) * size * 0.55;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${c.bg}"/>
  <rect x="0" y="0" width="34" height="${H}" fill="${c.deep}" opacity=".35"/>
  ${doodles(c, W, H)}
  <rect x="70" y="${top - size - 30}" width="${W - 120}" height="${titleLines.length * size + sub.length * 38 + 90}" rx="36" fill="#fff" opacity=".75"/>
  ${titleLines.map((l, i) => `<text x="${W / 2 + 10}" y="${top + i * size}" text-anchor="middle" font-family="${SERIF}" font-weight="500" font-size="${size}" fill="${c.ink}">${esc(l)}</text>`).join('')}
  ${sub.map((l, i) => `<text x="${W / 2 + 10}" y="${top + titleLines.length * size + 10 + i * 38}" text-anchor="middle" font-family="${FONT}" font-size="28" fill="${c.ink}" opacity=".85">${esc(l)}</text>`).join('')}
  <text x="${W / 2 + 10}" y="${H - 70}" text-anchor="middle" font-family="${SANS}" font-weight="500" font-size="26" letter-spacing="6" fill="${c.ink}">${esc(authorName.toUpperCase())}</text>
</svg>`;
}

export function ogSvg({ title, kicker = 'Doodle Nook', siteName, host }) {
  // Brand social card: sand/teal like So Pure Skin, serif title
  const W = 1200, H = 630;
  const lines = wrap(title, 24).slice(0, 4);
  const size = lines.length > 2 ? 66 : 80;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#effafc"/><stop offset="1" stop-color="#f6f2ec"/></linearGradient>
    <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d6f1f6"/><stop offset="1" stop-color="#d6f1f6" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <circle cx="1050" cy="90" r="320" fill="url(#glow)"/>
  <rect x="0" y="0" width="${W}" height="14" fill="#269fb7"/>
  <text x="90" y="150" font-family="${SANS}" font-weight="500" font-size="24" letter-spacing="6" fill="#1f7f95">${esc(kicker.toUpperCase())}</text>
  ${lines.map((l, i) => `<text x="86" y="${250 + i * (size + 8)}" font-family="${SERIF}" font-size="${size}" fill="#10262d">${esc(l)}</text>`).join('')}
  <line x1="90" y1="${H - 120}" x2="190" y2="${H - 120}" stroke="#7bcfdf" stroke-width="3"/>
  <text x="90" y="${H - 75}" font-family="${SANS}" font-size="26" fill="#5b6f75">${esc(siteName)} · ${esc(host)}</text>
</svg>`;
}

/** Book-with-heart icon: an open book, a crayon doodle on the left page, a heart floating above. */
export const iconSvg = (uid = 'i', tone = 'dark') => `
  <defs>
    <linearGradient id="${uid}L" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3eb2c9"/><stop offset="1" stop-color="#1f7f95"/></linearGradient>
    <linearGradient id="${uid}R" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7bcfdf"/><stop offset="1" stop-color="#269fb7"/></linearGradient>
    <linearGradient id="${uid}H" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb3c1"/><stop offset="1" stop-color="#f27a93"/></linearGradient>
  </defs>
  <ellipse cx="32" cy="55" rx="20" ry="3" fill="${tone === 'dark' ? '#10262d' : '#000'}" opacity=".08"/>
  <path d="M32 51 C25 46.5 15.5 45.5 7 47.5 V21 C15.5 19 25 20 32 25.5 Z" fill="url(#${uid}L)"/>
  <path d="M32 51 C39 46.5 48.5 45.5 57 47.5 V21 C48.5 19 39 20 32 25.5 Z" fill="url(#${uid}R)"/>
  <path d="M32 25.5 V51" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
  <path d="M12 36 q3.5 -5 7 0 t7 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".95"/>
  <path d="M12 42 h10" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>
  <path d="M38 33 h13 M38 38.5 h10 M38 44 h12" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>
  <path d="M32 17.5 C28.5 14.6 24.6 12.2 24.6 8.6 C24.6 6.2 26.5 4.5 28.7 4.5 C30.1 4.5 31.3 5.2 32 6.4 C32.7 5.2 33.9 4.5 35.3 4.5 C37.5 4.5 39.4 6.2 39.4 8.6 C39.4 12.2 35.5 14.6 32 17.5 Z" fill="url(#${uid}H)"/>
  <path d="M48 9 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2 z" fill="#f5c76b"/>
  <circle cx="15" cy="12" r="1.8" fill="#f5c76b" opacity=".9"/>`;

/** Horizontal logo: icon + "Doodle Nook" wordmark (Cormorant, inline so it uses the page fonts). */
export const logoSvg = (tone = 'dark') => {
  const ink = tone === 'dark' ? '#10262d' : '#ffffff';
  const accent = tone === 'dark' ? '#1f7f95' : '#7bcfdf';
  const sub = tone === 'dark' ? '#5b6f75' : 'rgba(255,255,255,.65)';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 206 60" class="logo-mark" overflow="visible" role="img" aria-label="Doodle Nook">
  <g transform="translate(0 1) scale(.92)">${iconSvg('lg' + tone, tone)}</g>
  <text x="66" y="34" font-family="${SERIF}" font-size="31" font-weight="500" fill="${ink}" letter-spacing="-.3">Doodle <tspan font-style="italic" fill="${accent}">Nook</tspan></text>
  <text x="67.5" y="50" font-family="${SANS}" font-size="8.2" letter-spacing="3.1" fill="${sub}">COLORING · BOOKS · JOY</text>
</svg>`;
};

export const faviconSvg = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="#effafc"/>
  <g transform="translate(3.2 4) scale(.9)">${iconSvg('fv')}</g>
</svg>`;

/** Writes an SVG as a raster file. Returns the public path actually written. */
export async function writeImage(svg, outDir, publicPath, { width, height, format }) {
  if (!sharp) {
    const svgPath = publicPath.replace(/\.(png|webp|jpg)$/, '.svg');
    await fs.mkdir(path.dirname(path.join(outDir, svgPath)), { recursive: true });
    await fs.writeFile(path.join(outDir, svgPath), svg);
    return svgPath;
  }
  const file = path.join(outDir, publicPath);
  await fs.mkdir(path.dirname(file), { recursive: true });
  let img = sharp(Buffer.from(svg), { density: 144 }).resize(width, height);
  img = format === 'png' ? img.png({ compressionLevel: 9 }) : img.webp({ quality: 82 });
  await img.toFile(file);
  return publicPath;
}

/** Converts a user-supplied cover (jpg/png/webp in public/) to a lightweight WebP. */
export async function optimizeCover(srcFile, outDir, publicPath) {
  if (!sharp) return null;
  const file = path.join(outDir, publicPath);
  await fs.mkdir(path.dirname(file), { recursive: true });
  const meta = await sharp(srcFile).metadata();
  await sharp(srcFile).resize({ width: 600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(file);
  return { path: publicPath, width: Math.min(600, meta.width), height: Math.round((Math.min(600, meta.width) / meta.width) * meta.height) };
}

export async function ogFromCover(srcFile, bg, outDir, publicPath) {
  if (!sharp) return null;
  const cover = await sharp(srcFile).resize({ height: 540 }).toBuffer();
  const file = path.join(outDir, publicPath);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: bg } })
    .composite([{ input: cover, gravity: 'center' }])
    .png()
    .toFile(file);
  return publicPath;
}

export const hasSharp = () => !!sharp;
