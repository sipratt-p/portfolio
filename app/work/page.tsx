import { pageMetadata, breadcrumbs } from '@/lib/seo';
import JsonLd from '@/components/portfolio/json-ld';
import SmartLink, { link, NewTab } from '@/components/portfolio/smart-link';
import WorkFilter from '@/components/portfolio/work-filter';
import PageHead from '@/components/portfolio/page-head';
import Making from '@/components/portfolio/making';
import { workItems, workTopics } from '@/lib/work';

export const metadata = pageMetadata('/work', 'Work: Products, AI Evals and Case Studies', 'Everdust and Decosa, then computer-use agents, benchmarks and case studies: approval checks, grader red teams, scribe-bench, coding-agent-bench and more.');

const month = (ym: string) => new Date(ym + '-01T00:00:00Z').toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function Work() {
  const counts = Object.fromEntries(workTopics.map(t => [t, workItems.filter(w => w.topics.includes(t)).length]));
  // Everdust and Decosa have the two large cards above the grid.
  const rest = workItems.filter(w => w.slug !== 'everdust' && w.slug !== 'decosa');
  return <main id="main">
    <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Work', path: '/work' }])}/>
    <PageHead kind="work" title="Work" sub="Two products first, then the computer-use work, benchmarks, case studies and smaller products. Everything here has a run behind it, and most cards carry a measured result."/>
    <section className="wrap" style={{ paddingBottom: 100, '--k': 'var(--c3)' } as React.CSSProperties}>
      <WorkFilter topics={workTopics} counts={counts} total={workItems.length}/>
      <Making projects Heading="h2"/>
      <div className="work-grid">
        {rest.map(w => <article key={w.slug} id={w.slug} className="card work-card" data-topics={w.topics.join('|')}>
          <div className="card-body">
            <div className="card-row"><span className="label-line">{w.topics.join(', ')}</span><span className="date">{month(w.date)}</span></div>
            <h2 className="h3 card-title"><a {...link(w.primary)}>{w.title}<NewTab href={w.primary}/></a></h2>
            <p>{w.summary}</p>
            <div className="chips">{w.chips.map(c => <span key={c} className="chip">{c}</span>)}</div>
            {w.note && <p className="quiet">{w.note}</p>}
          </div>
          <div className="card-foot">{w.links.map(l => <SmartLink key={l.href + l.label} href={l.href}>{l.label}</SmartLink>)}</div>
        </article>)}
      </div>
      <div className="archive-row" id="archive">
        <div>
          <h2 className="h3">Earlier product work at NVIDIA, Lyft and Intuit</h2>
          <p>Five short case studies: enterprise AI catalogs, universal search, autonomous-vehicle validation, and experimentation platforms.</p>
        </div>
        <SmartLink className="link stretch" href="/work/archive">Open the archive</SmartLink>
      </div>
    </section>
  </main>;
}
