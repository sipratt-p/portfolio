'use client';

import { usePathname } from 'next/navigation';
import { EMAIL, GITHUB, LINKEDIN, ORCID, X_URL } from '@/lib/site';
import SmartLink from './smart-link';

export default function Footer() {
  const pathname = usePathname() || '/';
  const lab = pathname === '/lab' || pathname.startsWith('/lab/');
  return <footer className={'foot' + (lab ? ' lab' : '')} id="contact">
    <div className="wrap">
      <span>© 2026 Seth Pratt, San Francisco</span>
      <nav className="r" aria-label="Footer">
        <a href={`mailto:${EMAIL}`}>Email</a>
        <SmartLink className="" href={ORCID}>ORCID</SmartLink>
        <SmartLink className="" href={GITHUB}>GitHub</SmartLink>
        <SmartLink className="" href={LINKEDIN}>LinkedIn</SmartLink>
        <SmartLink className="" href={X_URL}>X</SmartLink>
        <a href="/resume">Résumé</a>
        <a href="/rss.xml">RSS</a>
        <a href="/privacy">Privacy</a>
      </nav>
    </div>
  </footer>;
}
