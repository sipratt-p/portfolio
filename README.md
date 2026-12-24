# sethpratt.com

Source for [sethpratt.com](https://www.sethpratt.com): Seth Pratt, applied AI product leader. Papers, a blog, products and a Lab of physics and AI-internals work.

The design is called **Spin** (December 2026): near-black, electric blue and red, as in a plot of a turning flow. Dark is the default; the switch in the header keeps a light version. Each kind of work has one colour everywhere: Papers blue, Blog ink, Work red, Lab violet. Headings are set in Familjen Grotesk, text in Literata, both self-hosted. All colours and sizes are tokens at the top of `app/globals.css`.

## Structure

| Route | What it is | Content |
|---|---|---|
| `/` | Home: the living painting, who I am, papers, blog, products, Lab | `app/page.tsx`, `components/portfolio/painting.tsx` |
| `/papers`, `/papers/<slug>` | One page per Zenodo record: answer first, what it doesn't show, table, PDF, citation | `lib/papers.ts`, `public/papers/` |
| `/writing`, `/writing/<slug>` | The blog (the address stays `/writing`) | `lib/editorial.ts` |
| `/work`, `/work/<slug>` | Everdust and Decosa first, then case studies and project pages | `lib/work.ts`, `lib/cases.ts`, `lib/editorial.ts` |
| `/work/archive` | Earlier product case studies | `lib/portfolio.ts` |
| `/lab`, `/lab/<series>` | Five series, every piece labelled with its title, what it is and one measured fact | `lib/lab.ts` |
| `/about`, `/resume`, `/start`, `/how-i-write`, `/privacy` | Bio, career and contact; résumé; five things to read; how pages are written; what is counted | |

Legacy URLs (`/notes/*`, `/local-ai`, `/studio/*`, `/projects/*`, the old `/work/*` case studies, `/art/*`, `/simulations*`) 308 to their new homes in `vercel.json`.

## Develop

```bash
npm install
npm run dev                         # vinext dev server
npm run build                       # static export to dist/client (prebuild writes sitemap, robots, llms.txt, rss.xml)
node --test tests/*.test.mjs        # content, link, media, copy-rule, papers and SEO checks
python3 scripts/check-static-seo.py # checks the exported HTML (add --public for a production build)
python3 scripts/og.py               # re-render the 1200×630 share images in public/og/ (needs Pillow)
```

`tests/clickable.test.mjs` also drives a browser when `SITE_BASE` (a served build) and `PLAYWRIGHT_MODULE` are set. It takes about three minutes.

Rules the tests enforce: every internal link resolves; whole cards are clickable; no arrows after links and no uppercase labels; text contrast of at least 4.5 to 1 in light, dark and Lab; every paper says what it doesn't show and that it isn't peer reviewed; dates are the day a page was written; Lab loops are silent, at most 6 seconds, and passed the photosensitivity gate.

When a page's text or facts change, change its date in `lib/dates.ts` in the same commit: the sitemap uses it.

## Links to our own products

Links to everdust.ai and decosa.ai go through `link()` in `components/portfolio/smart-link.tsx`: they keep the referrer (`rel="noopener"`) and carry `utm_source=sethpratt.com&utm_medium=portfolio`. Other outside links use `rel="noreferrer"`.

## Visitor counting

PostHog, only when `NEXT_PUBLIC_POSTHOG_KEY` is set at build time; without it nothing is loaded. No cookies or storage, no session replay, no automatic click capture; Do Not Track and Global Privacy Control are respected. Events go through `/ingest` (a rewrite in `vercel.json`) and every one carries `site: 'sethpratt.com'`: `$pageview`, `paper_open`, `pdf_click`, `doi_click`, `cite_copy`, `product_click`, `email_click`. Open any page once with `?team=1` to leave a browser out for good (`?team=0` undoes it). The code is in `lib/analytics/` and `components/analytics/`; `/privacy` says the same in plain words, so change them together. To test on localhost, build with a made-up key and `NEXT_PUBLIC_POSTHOG_DEBUG=1`.

## Media

Lab stills and loops live in `public/media/lab/` for now. Production media is meant to move to Cloudinary; swap the paths in `lib/lab.ts` (`img()` and `loopSrc()`) when that happens. Loops play only on hover or tap, never with sound.

## Hosting

Vercel serves the static export only (`dist/client`). Indexing is enabled only when `PORTFOLIO_PUBLIC_INDEXING=true` and `VERCEL_ENV=production`; every other build is noindex.
