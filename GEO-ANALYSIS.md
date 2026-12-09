# GEO / AI Search Analysis: doodlenook.techermanos.org

Date: 2026-12-09 · Recheck: 2027-01-08

As Google's AI optimization guide puts it, optimizing for AI search is still SEO. Everything below is about making the site easy to crawl, understand and quote.

## GEO Readiness Score: 78/100 (after fixes; about 62 before)

This is a heuristic checklist score, not a predicted citation rate.

| Area (weight) | Before | After | Notes |
|---|---|---|---|
| Citability (25) | 13 | 20 | Each book, author, collection and the About page now has a factual sentence that makes sense on its own |
| Structure (20) | 14 | 18 | Visible H1 on the home page, question headings, footer no longer adds stray H3s |
| Multi-modal (15) | 10 | 10 | Real cover images and image sitemap; no video yet |
| Authority & brand (20) | 8 | 10 | Person schema improved; **no off-site profiles linked (sameAs empty)**: this is the biggest gap |
| Technical (20) | 17 | 20 | Static HTML (no JS needed), all crawlers allowed, sitemap `lastmod` now accurate |

## Platform readiness (not measured with a tracking tool)

- **Google AI Overviews / AI Mode:** ready once indexed. The site is new and not in the index yet.
- **ChatGPT Search / Claude / Perplexity:** the search crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot) are allowed, and all content is in raw HTML.
- **Bing Copilot:** submit the sitemap in Bing Webmaster Tools.

## Search & Entity Grounding Check (WebSearch Proxy, 2026-12-09)

| Query | Appeared? | Domain cited? | What showed instead |
|---|---|---|---|
| Doodle Nook coloring books Imad Coloring | No | No | Unrelated "Doodle Boy" and "ColoringNook" results |
| Imad Bouttan books Journey to Your Best Self | Book yes, site no | No | Blackwell's, ThriftBooks, BetterRead (124 pp, 19 Jan 2023, ISBN 9798374252132, which matches our data) |
| bold and easy christmas coloring book for seniors nostalgic 1950s | No | No | Hue Coloring, Clara Belle, Pretty Pine Press |
| funny coloring book cats with tiny jobs | No | No | "Cats with Jobs" by Sylvia Robins and by Pandania |
| dot marker activity book toddlers squishy animals ages 2-5 | No | No | Cottage Door Press, Polymath Panda |

Factual errors found: none. ThriftBooks lists a second ISBN for Journey to Your Best Self (9798373895064), which might be an earlier edition: worth checking.

This is a point-in-time result. A brand-new domain is expected to be absent. Recheck on 2027-01-08, after the site is deployed and indexed.

## AI crawler access (robots.txt: `User-agent: *` / `Allow: /`)

Search and citation crawlers, all allowed:
- Googlebot: Google Search, AI Overviews and AI Mode
- OAI-SearchBot: ChatGPT Search
- Claude-SearchBot: Claude search
- PerplexityBot: Perplexity
- Applebot: Siri, Spotlight and Safari

Training crawlers, all allowed:
- GPTBot
- ClaudeBot
- Google-Extended
- CCBot
- Applebot-Extended

Block these only if you don't want the books used for AI training. Blocking them does not affect search.

**Watch:** Cloudflare's "Block AI bots" and "Managed robots.txt" settings can override this file. Leave them off in the Cloudflare dashboard (they are currently off; the live robots.txt matches the build).

## llms.txt

Present and generated on every build. It now includes the collections. It carries no weight in Google, and its value elsewhere is unproven.

## Off-site entity consistency: action needed

- `authors.json` → `amazonAuthorUrl` is empty for both authors, so the Person schema has no `sameAs`.
  - **Add the Amazon Author Central page URLs.** This is the strongest single entity link for a KDP author.
- `site.config.js` → `social` is empty.
  - Add any Pinterest, Instagram, YouTube or TikTok profiles. Pinterest and YouTube flip-throughs of coloring books are strong brand-mention sources.
- Optional: claim the authors on Goodreads, which already lists the books, and link back to the site.

## Server-side rendering

All content is static HTML generated at build time. JavaScript only adds:
- filters
- tabs
- the menu
- choosing the visitor's Amazon store

Nothing that needs indexing depends on JavaScript.

## Changes implemented

1. **Collection pages**, new and indexable, now in the sitemap and llms.txt:
   - `/collections/adult-coloring-books/`
   - `/collections/christmas-winter-coloring-books/`
   - `/collections/kids-coloring-books/`

   Each page has:
   - a self-contained intro
   - a facts line (number of books, price range, newest title)
   - "Which book is best for…?" question sections
   - an FAQ
   - CollectionPage + ItemList + FAQPage schema

   Home tiles, the ribbon, chips, the books list and book category badges now link to them. Copy lives in `content/collections.js`.
2. **Book pages:** a factual summary sentence near the top (format, pages, category, author, date, audience, price, ISBN), a question-style FAQ heading, and `audience` + `mainEntityOfPage` in the Book schema.
3. **Author pages:** a facts line (book count, years active, categories), plus `jobTitle` and `knowsAbout` in the Person schema.
4. **Home and About:**
   - The home page has a visible H1 (it was screen-reader only).
   - A "What is Doodle Nook?" definition is now the first FAQ.
   - The About page has a definition paragraph and AboutPage schema.
5. **Technical:**
   - Sitemap `lastmod` now changes only when a page's content changes. The dates are stored in `content/lastmod.json`.
   - Footer column labels are no longer H3 headings.

## Next highest-impact steps (yours)

1. Deploy, verify in Google Search Console and Bing Webmaster Tools, and submit `sitemap.xml` to both.
2. Send the Amazon Author Central URLs for both authors so they can go into `sameAs`.
3. Add the site URL to Amazon Author Central, Goodreads, and any Pinterest or YouTube profile.
4. Post short flip-through videos (YouTube Shorts / Pinterest Idea Pins) that link to the collection pages.
5. Write more guides like the existing blog posts, aimed at buyer questions, for example "best coloring books for seniors" or "dot marker books for toddlers". Link them to the collection pages.
