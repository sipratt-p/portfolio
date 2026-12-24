import { pageMetadata, breadcrumbs } from '@/lib/seo';
import JsonLd from '@/components/portfolio/json-ld';
import PageHead from '@/components/portfolio/page-head';
import { projects } from '@/lib/portfolio';

export const metadata = pageMetadata('/work/archive', 'Archive: Earlier Product Work', 'Short case studies of Seth Pratt’s earlier product work: NVIDIA’s NGC and API catalogs, AV test management, Lyft universal search, and Intuit reconciliation and experimentation.');

export default function Archive() {
  return <main id="main">
    <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Work', path: '/work' }, { name: 'Archive', path: '/work/archive' }])}/>
    <PageHead kind="work" crumbs={[{ label: 'Work', href: '/work' }]} title="Earlier product work" sub="Five projects from my product career, kept short. Product imagery is from my original portfolio, and interfaces may have changed since. Unverified impact numbers are left out on purpose."/>
    <section className="wrap" style={{ paddingBottom: 60 }}>
      {projects.map(p => <article key={p.slug} id={p.slug} className="archive-item">
        <div>
          <p className="label-line">{p.company}, {p.category}</p>
          <h2 className="h2" style={{ marginTop: 6 }}>{p.title}</h2>
          <p style={{ marginTop: 8 }}>{p.name}</p>
          <dl>
            <div><dt>My role</dt><dd>{p.role}</dd></div>
            <div><dt>Context</dt><dd>{p.context}</dd></div>
            <div><dt>My contribution</dt><dd>{p.contribution}</dd></div>
            <div><dt>Areas of focus</dt><dd>{p.focus.join(', ')}</dd></div>
          </dl>
        </div>
        <figure><img src={'/images/' + p.image + '.webp'} alt={p.imageAlt} width="1200" height="800" loading="lazy" decoding="async"/></figure>
      </article>)}
    </section>
  </main>;
}
