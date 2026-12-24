// What the site counts, and how addresses are cleaned first. Pure functions, no imports: tests/analytics.test.mjs
// loads this file on its own. The site shares Everdust's PostHog project, so every event carries `site`.
export const SITE = 'sethpratt.com';
export type EventName = 'paper_open' | 'pdf_click' | 'doi_click' | 'cite_copy' | 'product_click' | 'email_click';
export type Tracked = { name: EventName; props: Record<string, string> };

const PRODUCTS: Record<string, string> = {
  'everdust.ai': 'everdust', 'decosa.ai': 'decosa', 'autotalent.ai': 'autotalent', 'winnowleaf.com': 'winnowleaf', 'elmoseo.com': 'elmoseo',
};
const KEEP = ['utm_source', 'utm_medium', 'utm_campaign'];

/** A page address without its query (apart from campaign tags) or #part. */
export function cleanUrl(u: string): string {
  try {
    const url = new URL(u), keep = new URLSearchParams();
    for (const k of KEEP) { const v = url.searchParams.get(k); if (v) keep.set(k, v.slice(0, 80)); }
    const q = keep.toString();
    return url.origin + url.pathname + (q ? '?' + q : '');
  } catch { return ''; }
}
/** Where a visitor came from: the site's name only, never the page or the search words. */
export const cleanReferrer = (u: string) => { try { return new URL(u).origin; } catch { return u.startsWith('$') ? u : ''; } };

/** Every event passes through this just before it is sent: it gets the site's name, loses search words and advertising
 *  click numbers, and its addresses are shortened. */
export function cleanProps(p: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = { site: SITE };
  for (const [k, v] of Object.entries(p)) {
    if (v === null || /ph_keyword|clid$|clsrc$|braid$|_cid$|^(epik|igshid|_kx|gad_source|oppref)$/.test(k)) continue;
    out[k] = typeof v !== 'string' ? v : /referrer$/.test(k) ? cleanReferrer(v) : /url$/i.test(k) ? cleanUrl(v) : v;
  }
  return out;
}

/** /papers/<slug> is a paper; its PDFs live in the same folder and end in .pdf. */
export const paperOf = (path: string) => /^\/papers\/([a-z0-9-]+)\/?$/.exec(path)?.[1] ?? null;

/** What a click on `href` counts as, or null. `page` is the path the link is on. */
export function clickEvent(href: string, page: string): Tracked | null {
  if (href.startsWith('mailto:')) return { name: 'email_click', props: { page } };
  let url: URL; try { url = new URL(href, 'https://www.' + SITE); } catch { return null; }
  if (/\/papers\/[^/]+\.pdf$/.test(url.pathname)) return { name: 'pdf_click', props: { file: url.pathname.split('/').pop()!, page } };
  if (url.hostname === 'doi.org') return { name: 'doi_click', props: { doi: url.pathname.slice(1), page } };
  const product = PRODUCTS[url.hostname.replace(/^www\./, '')];
  return product ? { name: 'product_click', props: { product, to: url.pathname, page } } : null;
}
