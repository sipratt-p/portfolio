'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import ThemeToggle from '@/components/portfolio/theme-toggle';
import { nav } from '@/lib/site';

/** Name, five coloured links, light/dark switch. All five links stay visible on a phone, so there is no menu to open. */
export default function Header() {
  const pathname = usePathname() || '/';
  const lab = pathname === '/lab' || pathname.startsWith('/lab/');
  const current = (match: readonly string[]) => match.some(m => pathname === m || pathname.startsWith(m + '/'));

  useEffect(() => {
    // The Lab is dark in both modes; keep overscroll and the browser chrome dark there too.
    document.documentElement.dataset.room = lab ? 'lab' : 'main';
  }, [lab]);

  return <header className={'head' + (lab ? ' lab' : '')}>
    <div className="wrap">
      <a className="name" href="/">Seth Pratt</a>
      <nav className="nav" aria-label="Main">
        {nav.map(item => <a key={item.href} href={item.href} style={{ '--k': `var(${item.color})` } as React.CSSProperties} aria-current={current(item.match) ? 'page' : undefined}>{item.label}</a>)}
      </nav>
      <ThemeToggle/>
    </div>
  </header>;
}
