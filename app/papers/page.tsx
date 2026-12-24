import { breadcrumbs, canonical, pageMetadata, PERSON_ID } from '@/lib/seo';
import JsonLd from '@/components/portfolio/json-ld';
import PageHead from '@/components/portfolio/page-head';
import { PaperFeature, PaperRows } from '@/components/portfolio/paper-list';
import { paper, papers, shortAnswers } from '@/lib/papers';

export const metadata = pageMetadata('/papers', 'Papers by Seth Pratt: AI agents, graders, Navier–Stokes', 'Papers by Seth Pratt with DOIs: approval checks and graders for computer-use AI agents, two Navier–Stokes preprints, and their data and code.');

export default function Papers() {
  const list = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': canonical('/papers#page'), url: canonical('/papers'), name: 'Papers by Seth Pratt', about: { '@id': PERSON_ID },
    mainEntity: { '@type': 'ItemList', itemListElement: papers.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: canonical(`/papers/${p.slug}`), name: p.formal })) },
  };
  return <main id="main">
    <JsonLd data={list}/><JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Papers', path: '/papers' }])}/>
    <PageHead kind="papers" title="Papers" sub="Two questions run through them. Can you trust the code that grades and stops an AI agent? And does a famous fluid flow really blow up? None is peer reviewed yet."/>
    <div className="wrap" style={{ paddingBottom: 100 }}>
      <h2 className="group">AI agents</h2>
      <p>What happens when software acts for you, and who checks it.</p>
      <div style={{ marginTop: 26 }}><PaperFeature p={paper('approval-gates')}/></div>
      <PaperRows items={[paper('grader-red-team')]}/>
      <h2 className="group">Fluid flow</h2>
      <p>The Navier–Stokes equations describe moving fluid. Whether a smooth start can lead to infinite speed is a long-standing question. Thomas Hou found a flow that looked as if it might.</p>
      <PaperRows items={['navier-stokes-finite-peak', 'navier-stokes-swirl', 'navier-stokes-data'].map(paper)}/>
      <h2 className="group">Short answers</h2>
      <div className="qa">{shortAnswers.map(s => <div key={s.q}><h3>{s.q}</h3><p>{s.a}</p></div>)}</div>
    </div>
  </main>;
}
