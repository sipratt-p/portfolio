import { pageMetadata, breadcrumbs } from '@/lib/seo';
import JsonLd from '@/components/portfolio/json-ld';
import PageHead from '@/components/portfolio/page-head';
import WorkFilter from '@/components/portfolio/work-filter';
import { byWork, finding, notes, workDate } from '@/lib/editorial';

export const metadata = pageMetadata('/writing', 'Blog: AI evals, agents and simulations', 'Seth Pratt’s blog on testing AI agents, local models, games and simulations: what was measured, what broke, and what to check next.');

const fmt = (iso: string) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default function Blog() {
  const list = [...notes].sort(byWork);
  const topics = ['Computer use', 'Evals', 'Agents', 'Products', 'Lab', 'Creative', 'Inference'];
  const counts = Object.fromEntries(topics.map(t => [t, notes.filter(n => n.topics?.includes(t as never)).length]));
  return <main id="main">
    <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/writing' }])}/>
    <PageHead kind="blog" title="Blog" sub={<>What I built, what I measured, and what I’d check next. Longer work with a DOI is under <a href="/papers">Papers</a>. Here is <a href="/how-i-write">how I write these</a>.</>}/>
    <section className="wrap" aria-label="Posts">
      <WorkFilter topics={topics} counts={counts} total={notes.length} label="Filter by topic"/>
      <ol className="all">{list.map(n => <li key={n.slug} data-topics={(n.topics ?? []).join('|')}>
        <time dateTime={workDate(n)}>{fmt(workDate(n))}</time>
        <div><h2><a className="whole" href={`/writing/${n.slug}`}>{n.title}</a></h2><p>{finding(n)}</p></div>
        <span className="tg">{(n.topics ?? []).join(', ')}</span>
      </li>)}</ol>
    </section>
  </main>;
}
