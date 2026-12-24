import { doiUrl, pdfUrl, type Paper } from '@/lib/papers';
import PaperFigure, { GateBars } from './paper-figures';
import SmartLink from './smart-link';

export const longDate = (iso: string) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

const PaperLinks = ({ p, summary = false }: { p: Paper; summary?: boolean }) => <div className="links">
  {summary && <a href={`/papers/${p.slug}`}>Read the summary</a>}
  {p.pdf && <a href={pdfUrl(p.pdf.file)} aria-label={`PDF of “${p.plain}”`}>PDF</a>}
  <SmartLink className="" href={doiUrl(p)}>DOI</SmartLink>
</div>;

/** The newest paper, large: words on the left, its result on the right. */
export function PaperFeature({ p }: { p: Paper }) {
  return <article className="feature">
    <div className="txt">
      <div className="meta"><span>New</span><span>{p.topic}</span><time dateTime={p.date}>{longDate(p.date)}</time></div>
      <h3><a className="whole" href={`/papers/${p.slug}`}>{p.plain}</a></h3>
      <p>{p.summary}</p>
      <p className="formal">{p.formal}</p>
      <PaperLinks p={p} summary/>
    </div>
    <div className="fig"><h4>Planned saves that went through</h4><GateBars/>
      <small>Neither version let an unapproved save through. The two were tested on different cases, in mock apps, and the final one had met these screen layouts before.</small></div>
  </article>;
}

/** Papers as rows: a small chart, the finding, and what it doesn’t show. The whole row opens the paper’s page. */
export function PaperRows({ items }: { items: Paper[] }) {
  return <ul className="recs">{items.map(p => <li key={p.slug}>
    <div>{p.figure && <PaperFigure id={p.figure}/>}</div>
    <div>
      <div className="meta"><span>{p.topic}</span><time dateTime={p.date}>{longDate(p.date)}</time></div>
      <h3><a className="whole" href={`/papers/${p.slug}`}>{p.plain}</a></h3>
      <p>{p.summary}</p>
      {p.notShown && <p className="no">{p.notShown}</p>}
    </div>
    <PaperLinks p={p}/>
  </li>)}</ul>;
}
