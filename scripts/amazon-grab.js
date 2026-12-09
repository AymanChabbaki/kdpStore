// HOW TO USE (in your own browser, takes 1 minute):
// 1. Open https://www.amazon.com/s?k=imad+coloring&i=stripbooks  (and/or "imad bouttan")
// 2. Press F12 → Console tab, paste everything below, press Enter.
//    It copies your books (title, ASIN, cover) to the clipboard.
// 3. Paste into a new file: content/amazon-import.json  (page 2 → content/amazon-import-2.json, etc.)
// 4. Run:  npm run import:amazon   then   npm run build
copy(JSON.stringify(
  [...document.querySelectorAll('[data-component-type="s-search-result"][data-asin]')]
    .filter((el) => !el.querySelector('.puis-sponsored-label-text, [aria-label*="Sponsored"]'))
    .map((el) => ({
      title: (el.querySelector('h2')?.getAttribute('aria-label') || el.querySelector('h2')?.innerText || '').trim(),
      asin: el.dataset.asin,
      author: (el.innerText.match(/by\s+([^|\n]+)/) || [])[1]?.trim() || '',
      img: el.querySelector('img.s-image')?.src || '',
      price: el.querySelector('.a-price .a-offscreen')?.textContent.trim() || '',
    }))
    .filter((b) => b.asin && /imad/i.test(b.author)),
  null, 1));
console.log('Copied! Paste it into content/amazon-import.json');
