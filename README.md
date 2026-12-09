# Doodle Nook

The home of **Imad Coloring** and **Imad Bouttan** KDP books, at **https://doodlenook.techermanos.org**.

It uses the same design as So Pure Skin: teal brand `#269fb7`, Jost + Cormorant Garamond, sand cards, a dark teal footer.
It is built as a **static, SEO-first site**. Every page is plain HTML generated ahead of time, with no database and no server code.
Buyers are sent to the right Amazon store for their country.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Once: installs `wrangler` (Cloudflare) and `sharp` (covers and social images) |
| `npm run dev` | Builds, then previews at http://localhost:8080 |
| `npm run build` | Builds the site into `dist/` |
| `npm run deploy` | Builds and publishes to Cloudflare |

## Real Amazon covers and links (1 minute)

1. In your browser, open `https://www.amazon.com/s?k=imad+coloring&i=stripbooks`.
2. Press F12, open the Console tab, paste the contents of `scripts/amazon-grab.js`, and press Enter. The books are copied to your clipboard.
3. Paste into a new file `content/amazon-import.json`. Repeat for page 2 into `amazon-import-2.json`, and for `imad bouttan`.
4. Run `npm run import:amazon`, then `npm run build`. Each book gets its ASIN (direct Amazon link) and its real cover in `public/images/books/`.

## Add or edit a book

Edit **`content/books.json`**. Copy the `EXAMPLE` entry (it has `"draft": true`), fill it in, then remove `"draft"`.

| Field | Required | Notes |
|---|---|---|
| `slug` | yes | URL: `/books/<slug>/`. Use lowercase words and dashes, with the main keyword (e.g. `unicorn-coloring-book-for-kids-4-8`) |
| `title`, `subtitle` | yes | Same as on Amazon |
| `author` | yes | `imad-coloring` or `imad-bouttan` (see `content/authors.json`) |
| `asin` | recommended | From the Amazon URL `/dp/B0XXXXXXXX`. Without it, the buttons search Amazon by ISBN |
| `kindleAsin` | optional | Adds a "Kindle edition" button |
| `isbn13`, `pages`, `published`, `trim`, `ageRange` | optional | Shown in Details and in Google's structured data |
| `category` | yes | Creates the filters and home tiles (e.g. `Kids Coloring`, `Adult Coloring`, `Business`) |
| `short` | yes | One sentence for cards and Google results |
| `description` | yes | List of paragraphs (paste your Amazon description) |
| `highlights`, `audience`, `keywords` | optional | "What's inside", "Who it's for", schema keywords |
| `cover` | optional | `/images/books/<file>.jpg`, with the file in `public/images/books/`. Without it, a placeholder cover is drawn |
| `color` | yes | Placeholder cover color: `pink`, `lilac`, `mint`, `butter`, `sky` |
| `featured` | optional | Shows the book on the home page |

Blog articles live in `content/posts.js`, and site settings (Amazon tag, socials, analytics, verification codes) in `site.config.js`.

## Hosting on Cloudflare (doodlenook.techermanos.org)

The site is a static-assets-only Worker (`wrangler.jsonc`). Requests are free and unlimited, and it costs no CPU.

1. `techermanos.org` must be a zone in your Cloudflare account.
2. `npx wrangler login`
3. `npm run deploy`: wrangler uploads `dist/` and creates the `doodlenook.techermanos.org` DNS record and certificate (`custom_domain: true`).

To deploy from GitHub instead, use Workers Builds. Set the build command to `npm run build`, the deploy command to `npx wrangler deploy`, and the root directory to `/`.

## SEO built in

- One page per book, with a keyword title, a 160-character description, a canonical URL and Open Graph/Twitter cards. Each book also gets a 1200×630 share image.
- JSON-LD: `Book` (ISBN, pages, format, editions, author), `BreadcrumbList`, `Organization`, `WebSite`, `FAQPage`, `ProfilePage` (authors), `BlogPosting`, `CollectionPage`/`ItemList`.
- Generated files: `sitemap.xml` (with cover images), `robots.txt`, `llms.txt` (for AI search: ChatGPT, Perplexity), an RSS feed, `site.webmanifest` and a real 404 page.
- Performance: no framework, about 3 KB of JS, fingerprinted CSS/JS cached for a year, WebP covers, and the main cover preloaded.
- Amazon links use `rel="nofollow sponsored"`, as Google asks for outbound store links.

### After going live

1. **Google Search Console**: add `doodlenook.techermanos.org`, put the code in `site.config.js` (`googleSiteVerification`), redeploy, and submit `/sitemap.xml`.
2. **Bing Webmaster Tools**: import from Search Console. This also feeds ChatGPT search and Copilot.
3. **Amazon Author Central**: link this site in each author bio, and paste each author page URL into `content/authors.json` (`amazonAuthorUrl`).
4. **Real covers**: export the front covers from KDP into `public/images/books/`. Real covers rank in Google Images, which matters a lot for coloring books.
5. **Pinterest**: pin each book page. Coloring books get a lot of Pinterest traffic, and every page has a share image ready.
6. **Optional**: an Amazon Associates tag (`amazonTag`) or Amazon Attribution links, to see which visits turn into sales.
