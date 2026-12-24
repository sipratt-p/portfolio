import { pageMetadata } from '@/lib/seo';
import PageHead from '@/components/portfolio/page-head';
import StartList, { startMinutes } from '@/components/portfolio/start-list';

export const metadata = pageMetadata('/start', 'Start Here', 'Five things to read, in order, to see what Seth Pratt builds and measures: the scribe-bench case study, a public benchmark repository, one post, one Lab series and the résumé.');

export default function Start() {
  return <main id="main">
    <PageHead title="Five things, in reading order" sub={`If you have a few minutes and want to know what I measure and whether I build it myself, this is the shortest path. About ${startMinutes} minutes end to end; the first one is the one that matters.`}/>
    <section className="wrap" style={{ paddingBottom: 100 }}>
      <div className="start">
        <div>
          <h2 className="h3">The path</h2>
          <p className="quiet">Read the flagship, check the code, sample one post, look at one piece of visual work, then the résumé.</p>
        </div>
        <StartList/>
      </div>
    </section>
  </main>;
}
