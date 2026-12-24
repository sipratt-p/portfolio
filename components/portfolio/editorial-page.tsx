import { modified, written, type Editorial, type ReadingLink, type Section } from '@/lib/editorial';
import { breadcrumbs, canonical, DECOSA_ID, PERSON_ID, SITE_URL, ogImage } from '@/lib/seo';
import { EMAIL } from '@/lib/site';
import JsonLd from './json-ld';
import FilmPlayer from './film-player';
import ChunkedFilmPlayer from './chunked-film-player';
import InteractiveStory from './interactive-story';
import LlmtFigure from './llmt/figure';
import SectionLoop from './llmt/loop';
import PageHead from './page-head';
import SmartLink from './smart-link';
import Toc from './toc';

const longDate = (iso: string) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const words = (e: Editorial) => e.sections.flatMap(s => [...s.paragraphs, ...(s.after ?? []), ...(s.bullets ?? []), ...(s.takeaway ? [s.takeaway] : [])]).join(' ').split(/\s+/).length;
export const readMinutes = (e: Editorial) => Math.max(2, Math.round(words(e) / 230));
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "September 20 – October 10, 2026", "October 6 – 9, 2026" or "October 9, 2026"; a label overrides. */
export const workRange = (e: Editorial) => {
  if (!e.work) return null;
  if (e.work.label) return e.work.label;
  const [ys, ms, ds] = e.work.start.split('-').map(Number), [ye, me, de] = e.work.end.split('-').map(Number);
  const a = `${MONTHS[ms - 1]} ${ds}`, b = `${MONTHS[me - 1]} ${de}`;
  if (e.work.start === e.work.end) return `${b}, ${ye}`;
  if (ys !== ye) return `${a}, ${ys} – ${b}, ${ye}`;
  return ms === me ? `${a} – ${de}, ${ye}` : `${a} – ${b}, ${ye}`;
};

function ReadingLinks({ links }: { links: ReadingLink[] }) {
  return <ul className="rel">{links.map(link => <li key={link.href}><SmartLink className="" href={link.href}>{link.label}</SmartLink></li>)}</ul>;
}

function DataTable({ table }: { table: NonNullable<Section['table']> }) {
  const textual = table.rows.some(r => r.slice(1).some(c => c.length > 26 && !/^[\d.,%+−\-–→ /]+$/.test(c)));
  return <div className="table-wrap" role="region" aria-label={table.caption} tabIndex={0}>
    <table className={'data' + (textual ? ' textual' : '')}>
      <caption>{table.caption}</caption>
      <thead><tr>{table.headers.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
      <tbody>{table.rows.map((row, ri) => <tr key={ri + row[0]}>{row.map((cell, i) => i === 0
        ? <th scope="row" key={i}>{cell}</th>
        : <td key={i} data-label={table.headers[i]} className={cell.length > 40 ? 'wide' : undefined}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

export default function EditorialPage({ entry }: { entry: Editorial }) {
  const isNote = entry.type === 'note';
  const parent = isNote ? { name: 'Blog', path: '/writing' } : { name: 'Work', path: '/work' };
  const path = `${parent.path}/${entry.slug}`;
  const date = written(entry);
  const schema = {
    '@context': 'https://schema.org', '@type': isNote ? 'Article' : 'CreativeWork',
    '@id': canonical(path) + '#article', url: canonical(path), name: entry.title, headline: entry.title,
    description: entry.description, inLanguage: 'en-US', author: { '@id': PERSON_ID },
    datePublished: date, ...(modified(entry) > date ? { dateModified: modified(entry) } : {}),
    image: SITE_URL + ogImage(path), mainEntityOfPage: canonical(path),
    ...(entry.product ? { about: {
      '@type': 'SoftwareApplication', '@id': entry.product.url + (entry.product.id ?? '/#application'), name: entry.product.name,
      url: entry.product.url, description: entry.product.description, creator: { '@id': PERSON_ID },
      applicationCategory: entry.product.category ?? 'WebApplication', operatingSystem: entry.product.os ?? 'Web browser',
      ...(entry.product.free ? { offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': DECOSA_ID } } : {}),
      ...(entry.product.sameAs ? { sameAs: entry.product.sameAs } : {}),
    } } : {})
  };
  const toc = [
    ...(entry.findings?.length ? [{ id: 'found', title: 'What I found' }] : []),
    ...entry.sections.map(s => ({ id: s.id, title: s.title })),
    { id: 'source-note', title: entry.sourceTitle ?? 'Sources & scope' },
  ];
  const figN = new Map<string, number>(); entry.sections.forEach(s => { if (s.figure) figN.set(s.id, figN.size + 1); });
  return <main id="main" className="editorial-page">
    <article>
      <JsonLd data={schema}/><JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, parent, { name: entry.product?.name ?? entry.title, path }])}/>
      <PageHead kind={isNote ? 'blog' : 'work'} long crumbs={[{ label: parent.name, href: parent.path }]} title={entry.title} sub={entry.lede}>
        <p className="meta byline"><a href="/about">Seth Pratt</a>
          {entry.work && <span>Work: <time dateTime={entry.work.end}>{workRange(entry)}</time></span>}
          <span>Written <time dateTime={date}>{longDate(date)}</time></span>
          {entry.updated && entry.updated > date && <span>Updated <time dateTime={entry.updated}>{longDate(entry.updated)}</time></span>}
          <span>{readMinutes(entry)} min read</span></p>
      </PageHead>

      <div className="wrap art">
        {entry.heroLoop && <div className="note-loop top"><SectionLoop loop={entry.heroLoop} hero/></div>}
        {entry.findings && entry.findings.length > 0 && <section className="found" id="found" aria-labelledby="found-h">
          <h2 id="found-h">What I found</h2>
          <ol>{entry.findings.map(f => <li key={f}><p>{f}</p></li>)}</ol>
        </section>}
        <dl className="facts">{entry.facts.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
        <div className="takeaway"><p className="label-line">The central idea</p><p>{entry.takeaway}</p></div>
        {entry.featureImage && <figure className="note-feature"><img src={entry.featureImage.src} alt={entry.featureImage.alt} width={entry.featureImage.width} height={entry.featureImage.height} loading="lazy" decoding="async"/><figcaption>{entry.featureImage.caption}</figcaption></figure>}
        {entry.workflow.length > 0 && <figure className="workflow"><ol className="steps" aria-label={entry.workflowLabel}>{entry.workflow.map((step, i) => <li key={step}><span className="n">{i + 1}</span>{step}</li>)}</ol><figcaption>{entry.workflowLabel}</figcaption></figure>}
      </div>

      <div className="wrap art-grid">
        <div className="prose">
          <details className="contents-mobile"><summary>Contents</summary><ol>{toc.map(t => <li key={t.id}><a href={'#' + t.id}>{t.title}</a></li>)}</ol></details>
          {entry.sections.map(s => <section key={s.id} id={s.id}>
            <h2>{s.title}</h2>
            {s.loop && <SectionLoop loop={s.loop}/>}
            {s.paragraphs.map(p => <p key={p}>{p}</p>)}
            {s.figure && <LlmtFigure id={s.figure} n={figN.get(s.id)!}/>}
            {s.bullets && <ul className="bullets">{s.bullets.map(b => <li key={b}>{b}</li>)}</ul>}
            {s.equations && <pre className="equations" aria-label="Equations">{s.equations.join('\n')}</pre>}
            {s.image && <figure><img src={s.image.src} alt={s.image.alt} width={s.image.width} height={s.image.height} loading="lazy" decoding="async"/><figcaption>{s.image.caption}</figcaption></figure>}
            {s.table && <DataTable table={s.table}/>}
            {s.after?.map(p => <p key={p}>{p}</p>)}
            {s.interactive && <InteractiveStory/>}
            {s.film && <div className="essay-media">{s.film.chunks && s.film.bytes && s.film.filename
              ? <ChunkedFilmPlayer film={{ ...s.film, chunks: s.film.chunks, bytes: s.film.bytes, filename: s.film.filename }}/>
              : s.film.src ? <><FilmPlayer title={s.film.title} poster={s.film.poster} src={s.film.src} width={s.film.width} height={s.film.height} audio/><a className="link" href={s.film.src} download>Download {s.film.title}</a></> : null}</div>}
            {s.audio && <div className="essay-audio"><p>{s.audio.title}</p><audio controls preload="none" src={s.audio.src} aria-label={s.audio.title}/><a href={s.audio.src} download>Download the song</a></div>}
            {s.loopEnd && <SectionLoop loop={s.loopEnd}/>}
            {s.takeaway && <p className="sec-takeaway"><span className="label-line">{s.takeawayLabel ?? 'Takeaway'}</span>{s.takeaway}</p>}
            {s.links && s.links.length > 0 && <div className="side-card" style={{ marginTop: 14 }}><ReadingLinks links={s.links}/></div>}
          </section>)}
          <aside id="source-note" className="source-note" aria-labelledby="source-title">
            <h2 id="source-title">{entry.sourceTitle ?? 'Sources & scope'}</h2>
            <p>{entry.basis}</p><p>{entry.limitations}</p>
            <p><a className="link" href="/how-i-write">How I write these</a></p>
          </aside>
          {entry.product && <SmartLink className="cta-strip" href={entry.product.url}><p>{entry.product.description}</p><span className="go">Visit {entry.product.name}</span></SmartLink>}
          <a className="cta-strip" href={`mailto:${EMAIL}`}><p>Questions about this {isNote ? 'post' : 'project'}?</p><span className="go">{EMAIL}</span></a>
        </div>
        <aside className="side" aria-label="More">
          <div className="side-sticky">
            <Toc items={toc}/>
            <div className="side-card soft"><p className="say">New here? Five things, in reading order</p><a className="link stretch" href="/start">Start here, about 18 minutes</a></div>
            <div className="side-card"><p className="label-line">Continue reading</p><ReadingLinks links={entry.related}/></div>
          </div>
        </aside>
      </div>
    </article>
  </main>;
}
