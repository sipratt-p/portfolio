import type { ReactNode } from 'react';
/** Every link that leaves the site goes through `link()`: it opens in a new tab, and says so to screen readers.
 *  Links to our own products keep the referrer and carry a source tag, so Everdust and Decosa can see that a visitor
 *  came from here. No arrows after links, on any page. */
export const isOffsite = (href: string) => /^https?:\/\//.test(href);
const OURS = /^https:\/\/(www\.)?(everdust|decosa)\.ai(?=\/|$|\?|#)/;
export const isProduct = (href: string) => OURS.test(href);
export function link(href: string): { href: string; target?: '_blank'; rel?: string } {
  if (!isOffsite(href)) return { href };
  if (!isProduct(href)) return { href, target: '_blank', rel: 'noreferrer' };
  const [rest, hash] = href.split('#');
  const tagged = rest + (rest.includes('?') ? '&' : '?') + 'utm_source=sethpratt.com&utm_medium=portfolio' + (hash ? '#' + hash : '');
  return { href: tagged, target: '_blank', rel: 'noopener' };
}
export const NewTab = ({ href }: { href: string }) => (isOffsite(href) ? <span className="sr-only"> (opens in a new tab)</span> : null);
export default function SmartLink({ href, children, className = 'link' }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className || undefined} {...link(href)}>{children}<NewTab href={href}/></a>;
}
