import { breadcrumbs, canonical, DECOSA_ID, ogImage, PERSON_ID, SITE_URL } from '@/lib/seo';
import { bibtex, doiUrl, paper, pdfUrl, recordUrl, type Paper } from '@/lib/papers';
import CopyButton from './copy-button';
import JsonLd from './json-ld';
import PageHead from './page-head';
import PaperFigure from './paper-figures';
import { longDate } from './paper-list';
import SmartLink from './smart-link';

function schema(p: Paper) {
  const path = `/papers/${p.slug}`, dataset = p.kind === 'Dataset';
  const common = {
    name: p.formal, url: canonical(path), mainEntityOfPage: canonical(path),
    identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: p.doi, url: doiUrl(p) },
    sameAs: [doiUrl(p), recordUrl(p)], datePublished: p.date, version: p.version, inLanguage: 'en', isAccessibleForFree: true, keywords: p.keywords,
    publisher: { '@type': 'Organization', name: 'Zenodo', url: 'https://zenodo.org' },
  };
  if (dataset) return { '@context': 'https://schema.org', '@type': 'Dataset', '@id': canonical(path + '#dataset'), ...common, description: p.abstract,
    creator: { '@id': PERSON_ID }, license: ['https://creativecommons.org/licenses/by/4.0/', 'https://opensource.org/license/mit'],
    distribution: { '@type': 'DataDownload', contentUrl: recordUrl(p), encodingFormat: 'application/x-tar' } };
  return { '@context': 'https://schema.org', '@type': p.kind === 'Technical report' ? ['ScholarlyArticle', 'Report'] : 'ScholarlyArticle', '@id': canonical(path + '#paper'), ...common,
    headline: p.metaTitle, alternativeHeadline: p.plain, abstract: p.abstract, author: { '@type': 'Person', '@id': PERSON_ID, name: 'Seth Pratt' }, sourceOrganization: { '@id': DECOSA_ID },
    creativeWorkStatus: `${p.kind}, not peer reviewed`, image: SITE_URL + ogImage(path), ...(p.licenceUrl ? { license: p.licenceUrl } : {}),
    ...(p.pdf ? { pagination: `1-${p.pdf.pages}`, encoding: { '@type': 'MediaObject', encodingFormat: 'application/pdf', contentUrl: SITE_URL + pdfUrl(p.pdf.file) } } : {}),
    ...(p.topic === 'Fluid flow' ? { isBasedOn: { '@id': canonical('/papers/navier-stokes-data#dataset') }, citation: 'https://doi.org/10.1007/s10208-022-09578-4' } : {}) };
}

/** One record: the answer first, then what was measured, what it doesn't show, and how to cite it. */
export default function PaperPage({ p }: { p: Paper }) {
  const next = paper(p.next), dataset = p.kind === 'Dataset';
  return <main id="main">
    <JsonLd data={schema(p)}/><JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Papers', path: '/papers' }, { name: p.plain, path: `/papers/${p.slug}` }])}/>
    <PageHead kind="papers" long formal crumbs={[{ label: 'Papers', href: '/papers' }]} title={p.plain} sub={p.formal}/>
    <div className="wrap paper">
      <article className="prose">
        <p className="short">{p.answer}</p>
        {p.figure === 'gates' ? <div className="chart fig"><h4>Planned saves that went through</h4><PaperFigure id="gates"/><small>{p.figureNote}</small></div>
          : p.figure && <figure className="plot"><PaperFigure id={p.figure}/><figcaption>{p.figureNote}</figcaption></figure>}
        {p.sections.map(s => <section key={s.title}>
          <h2>{s.title}</h2>
          {s.paragraphs?.map(t => <p key={t}>{t}</p>)}
          {s.table && <div className="tw" role="region" aria-label={s.table.caption} tabIndex={0}>
            <table><caption className="sr-only">{s.table.caption}</caption>
              <thead><tr>{s.table.head.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
              <tbody>{s.table.rows.map(r => <tr key={r[0]}>{r.map((c, i) => i === 0 ? <th scope="row" key={i}>{c}</th> : <td key={i}>{c}</td>)}</tr>)}</tbody>
            </table></div>}
          {s.table?.note && <p style={{ marginTop: 14 }}>{s.table.note}</p>}
          {s.bullets && <ul className="bullets">{s.bullets.map(b => <li key={b.text}>{b.lead && <b>{b.lead} </b>}{b.text}</li>)}</ul>}
        </section>)}
        <section><h2>{dataset ? 'What it doesn’t promise' : 'What it doesn’t show'}</h2><ul className="bullets">{p.limits.map(l => <li key={l}>{l}</li>)}</ul></section>
        {p.method && <section><h2>How it was done</h2><p>{p.method}</p></section>}
        <section id="cite"><h2>Cite this</h2>
          <p>Pratt, S. ({p.date.slice(0, 4)}). <i>{p.formal}</i> ({p.version}). Zenodo. <SmartLink className="" href={doiUrl(p)}>{doiUrl(p)}</SmartLink></p>
          <pre className="bib" id="bib" tabIndex={0} aria-label="BibTeX entry">{bibtex(p)}</pre>
          <CopyButton text={bibtex(p)} label="Copy BibTeX"/>
        </section>
      </article>
      <aside className="pside" aria-label="About this record">
        {p.pdf ? <a className="btn" href={pdfUrl(p.pdf.file)}>Read the PDF, {p.pdf.pages} pages</a> : <SmartLink className="btn" href={recordUrl(p)}>Open the files on Zenodo</SmartLink>}
        <dl>
          <dt>Author</dt><dd>Seth Pratt, Decosa</dd>
          <dt>Published</dt><dd><time dateTime={p.date}>{longDate(p.date)}</time>, version {p.version.replace(/^v/, '')}</dd>
          <dt>DOI</dt><dd><SmartLink className="" href={doiUrl(p)}>{p.doi}</SmartLink></dd>
          {p.supplement && <><dt>Supplement</dt><dd><a href={pdfUrl(p.supplement.file)}>PDF, {p.supplement.pages} pages</a></dd></>}
          {p.topic === 'Fluid flow' && <><dt>Data and code</dt><dd><a href="/papers/navier-stokes-data">Everything needed to check it</a></dd></>}
          <dt>Review</dt><dd>Not peer reviewed</dd>
          <dt>Licence</dt><dd>{p.licence}</dd>
        </dl>
        <p className="next">Read next</p><p><a href={`/papers/${next.slug}`}>{next.plain}</a></p>
      </aside>
    </div>
  </main>;
}
