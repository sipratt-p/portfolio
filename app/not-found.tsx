import PageHead from '@/components/portfolio/page-head';

export default function NotFound() {
  return <main id="main" style={{ minHeight: '60vh' }}>
    <PageHead title="This page isn’t here" sub="Some older pages moved when the site was reorganised. These are the places to start from.">
      <div className="actions" style={{ marginTop: 32 }}><a href="/" className="btn">Home</a><a href="/papers" className="btn btn-secondary">Papers</a><a href="/writing" className="btn btn-secondary">Blog</a><a href="/work" className="btn btn-secondary">Work</a></div>
    </PageHead>
  </main>;
}
