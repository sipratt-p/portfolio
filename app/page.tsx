import { pageMetadata, canonical, PERSON_ID } from '@/lib/seo';
import JsonLd from '@/components/portfolio/json-ld';
import Painting from '@/components/portfolio/painting';
import SmartLink from '@/components/portfolio/smart-link';
import Making from '@/components/portfolio/making';
import { longDate, PaperFeature, PaperRows } from '@/components/portfolio/paper-list';
import { finding, notes, workDate } from '@/lib/editorial';
import { paper } from '@/lib/papers';
import { img } from '@/lib/lab';
import { pageDates } from '@/lib/dates';
import { DECOSA, EMAIL, EVERDUST } from '@/lib/site';

export const metadata = pageMetadata('/', 'Seth Pratt: AI agent research, Decosa and Everdust', 'Seth Pratt, applied AI product leader at NVIDIA, publishes research on how AI agents are graded and stopped, runs Decosa and makes Everdust, a universe simulator.');

const note = (slug: string) => {
  const n = notes.find(x => x.slug === slug);
  if (!n) throw new Error('missing note ' + slug);
  return n;
};
const top = note('ai-testers-with-fresh-eyes');
const posts = ['agents-with-their-own-browsers', 'tiny-model-beats-hand-written-rules', 'watching-a-language-model-think', 'running-a-team-of-ai-agents'].map(note);

const sections = [
  { label: 'Papers', line: '4, each with a DOI', href: '/papers', color: '--c1' },
  { label: 'Blog', line: `${notes.length} posts`, href: '/writing', color: '--c2' },
  { label: 'Work', line: 'Everdust, Decosa and more', href: '#making', color: '--c3' },
  { label: 'Lab', line: 'physics you can watch', href: '#lab', color: '--c4' },
];

const tiles = [
  { big: true, href: '/lab/strange-attractors#discoveries-ii', image: 'attr-discoveries-ii', alt: 'A strange attractor drawn as violet and blue ribbons', label: 'Strange attractors, found by search' },
  { href: '/lab/cosmos#nebulae', image: 'nebula-ring', alt: 'A simulated ring nebula, blue inside and red outside', label: 'A ring nebula' },
  { href: '/lab/life#power-plant', image: 'molecular-power-plant', alt: 'Protein machines on a cell membrane', label: 'A cell’s power plant' },
  { href: '/lab/strange-attractors#magnetic-basins', image: 'attr-magnetic-basins', alt: 'Three interleaved colour regions around three magnets', label: 'Which magnet wins' },
  { href: '/lab/cosmos#cosmos-iv', image: 'cosmos-iv-planets', alt: 'Jupiter with swirling cloud bands', label: 'Jupiter’s weather' },
];

export default function Home() {
  return <main id="main">
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ProfilePage', '@id': canonical('/#profile'), url: canonical('/'), dateModified: pageDates['/'], mainEntity: { '@id': PERSON_ID } }}/>
    <section className="hero">
      <Painting/>
      <div className="wrap"><h1>I build AI systems and measure what they actually do.</h1></div>
    </section>

    <section className="wrap intro" aria-label="About Seth Pratt">
      <img src="/images/seth-336.webp" width="336" height="400" alt="Seth Pratt on a city street, in glasses and a light blue shirt" fetchPriority="high"/>
      <p className="say">I’m Seth Pratt, an applied AI product leader at NVIDIA, in San Francisco. I publish papers on how AI agents get graded and stopped. I run <SmartLink className="" href={DECOSA}>Decosa</SmartLink>, an AI company, and make <SmartLink className="" href={EVERDUST}>Everdust</SmartLink>, a universe you can touch.</p>
      <ul>{sections.map(s => <li key={s.label} style={{ '--k': `var(${s.color})` } as React.CSSProperties}><a href={s.href}>{s.label} <span>{s.line}</span></a></li>)}</ul>
    </section>

    <section className="wrap sec" id="papers">
      <div className="sec-h"><h2>Papers</h2><p>Each has a DOI, a dated version, and a line saying what it doesn’t show. None is peer reviewed yet.</p><a href="/papers">All papers</a></div>
      <PaperFeature p={paper('approval-gates')}/>
      <PaperRows items={['grader-red-team', 'navier-stokes-finite-peak', 'navier-stokes-swirl'].map(paper)}/>
    </section>

    <section className="blog" id="blog">
      <div className="wrap">
        <div className="sec-h"><h2>Blog</h2><p>What I built, what I measured, and what I’d check next.</p><a href="/writing">All {notes.length} posts</a></div>
        <div className="blog-g">
          <article className="top-post">
            <img src="/media/writing/ai-testers-with-fresh-eyes/planets.webp" width="1200" height="675" loading="lazy" decoding="async" alt="Two phone screens side by side, one filled by a striped Jupiter, the other showing Saturn and its rings"/>
            <h3><a className="whole" href={`/writing/${top.slug}`}>{top.title}</a></h3>
            <p>{finding(top)}</p>
          </article>
          <ul className="posts">{posts.map(n => <li key={n.slug}>
            <div className="meta"><time dateTime={workDate(n)}>{longDate(workDate(n))}</time></div>
            <h3><a className="whole" href={`/writing/${n.slug}`}>{n.title}</a></h3>
            <p>{finding(n)}</p>
          </li>)}</ul>
        </div>
      </div>
    </section>

    <section className="wrap sec" id="making">
      <div className="sec-h"><h2>What I’m making</h2><p>One company, two very different products, and a few smaller ones.</p><a href="/work">All work</a></div>
      <Making/>
    </section>

    <section className="lab lab-sec" id="lab">
      <div className="wrap">
        <div className="sec-h"><h2>Lab</h2><p>Physics, chaos and molecules, computed at home.</p><a href="/lab">Enter the Lab</a></div>
        <div className="tiles">{tiles.map(t => <a key={t.image} className={t.big ? 'big' : undefined} href={t.href}>
          <img src={img(t.image, 800)} srcSet={t.big ? `${img(t.image, 800)} 800w, ${img(t.image)} 1600w` : undefined} sizes={t.big ? '(max-width: 920px) 100vw, 600px' : undefined} width={800} height={450} loading="lazy" decoding="async" alt={t.alt}/>
          <span>{t.label}</span>
        </a>)}</div>
      </div>
    </section>

    <section className="end">
      <div className="wrap"><h2>Questions about a paper or a product?</h2><a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
    </section>
  </main>;
}
