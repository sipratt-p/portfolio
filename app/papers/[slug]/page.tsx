import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PaperPage from '@/components/portfolio/paper-page';
import { pageMetadata, ORCID, SITE_URL } from '@/lib/seo';
import { papers, pdfUrl } from '@/lib/papers';

export const dynamicParams = false;
export function generateStaticParams() { return papers.map(p => ({ slug: p.slug })); }

/** The tags Google Scholar reads. Its rule: the PDF sits in the same folder as the page. */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const p = papers.find(p => p.slug === slug);
  if (!p) return { title: 'Not found', robots: { index: false, follow: false } };
  return {
    ...pageMetadata(`/papers/${p.slug}`, p.metaTitle, p.description, { type: 'article' }),
    other: {
      citation_title: p.formal,
      citation_author: 'Pratt, Seth',
      citation_author_orcid: ORCID,
      citation_publication_date: p.date.replaceAll('-', '/'),
      citation_doi: p.doi,
      citation_language: 'en',
      ...(p.kind === 'Technical report' ? { citation_technical_report_institution: 'Decosa' } : {}),
      ...(p.pdf ? { citation_pdf_url: SITE_URL + pdfUrl(p.pdf.file) } : {}),
    },
  };
}

export default async function Paper({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = papers.find(p => p.slug === slug); if (!p) notFound();
  return <PaperPage p={p}/>;
}
