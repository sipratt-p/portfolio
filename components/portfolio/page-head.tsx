import type { ReactNode } from 'react';

/** The coloured band at the top of a page. Each kind of work has one colour: papers blue, blog ink, work red, lab violet.
 *  Without `kind` the head sits on the plain ground (About, résumé, privacy). */
export default function PageHead({ kind, title, sub, crumbs, long = false, formal = false, children }:
  { kind?: 'papers' | 'blog' | 'work' | 'lab'; title: ReactNode; sub?: ReactNode; crumbs?: { label: string; href: string }[]; long?: boolean; formal?: boolean; children?: ReactNode }) {
  const head = <header className="wrap ph">
    {crumbs && <nav className="crumb" aria-label="Breadcrumb">{crumbs.map(c => <a key={c.href} href={c.href}>{c.label}</a>)}</nav>}
    <h1 className={long ? 'title' : undefined}>{title}</h1>
    {sub && <p className={'sub' + (formal ? ' formal' : '')}>{sub}</p>}
    {children}
  </header>;
  return kind ? <div className={'band' + (kind === 'papers' ? '' : ' is-' + kind)}>{head}</div> : head;
}
