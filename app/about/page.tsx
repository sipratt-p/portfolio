import { pageMetadata, breadcrumbs } from '@/lib/seo';
import JsonLd from '@/components/portfolio/json-ld';
import SmartLink from '@/components/portfolio/smart-link';
import StartList, { startMinutes } from '@/components/portfolio/start-list';
import { career } from '@/lib/portfolio';
import { contacts, DECOSA, EVERDUST } from '@/lib/site';

export const metadata = pageMetadata('/about', 'About Seth Pratt, San Francisco', 'Seth Pratt is an applied AI product leader at NVIDIA. He runs Decosa, makes the Everdust app and publishes papers on AI agents and fluid flow.');

const good = [
  { h: 'Evals and measurement', b: 'Golden sets, claim-level scorers, injected-error tests and paired-bootstrap intervals, synthetic data with exact labels and held-out splits, with the failures written down.', proof: 'See scribe-bench', href: '/work/scribe-bench' },
  { h: 'Agentic building', b: 'A fleet of AI coding agents across five machines, run on written specs and measured gates.', proof: 'See coding-agent-bench', href: '/writing/local-agent-evaluations' },
  { h: 'Product judgment', b: 'Platforms and products shipped at NVIDIA, Lyft, Intuit, Meta and Visa.', proof: 'See the résumé', href: '/resume' },
];

export default function About() {
  return <main id="main">
    <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])}/>
    <section className="wrap about-top">
      <img src="/images/profile.webp" alt="Seth Pratt on a city street, in glasses and a light blue shirt" width="830" height="820" fetchPriority="high"/>
      <div>
        <h1>About</h1>
        <div className="bio">
          <p>I’m an applied AI product leader at NVIDIA, on its GenAI platform, and live in San Francisco. Before that I built products at Lyft, Intuit, Meta and Visa.</p>
          <p>Outside work I run <SmartLink className="inline-link" href={DECOSA}>Decosa</SmartLink>, which makes finished professional work on open AI models, and <SmartLink className="inline-link" href={EVERDUST}>Everdust</SmartLink>, a free universe simulator app. I publish <a href="/papers">papers</a> on how AI agents get graded and stopped, and on the Navier–Stokes equations.</p>
          <p>I also benchmark clinical scribes and coding agents, train small verifier models on planted-error synthetic data, serve large open models on workstation GPUs, and run a small studio of AI agents that makes the physics work in <a href="/lab">the Lab</a>.</p>
        </div>
      </div>
    </section>

    <section className="section" aria-labelledby="good-h">
      <div className="wrap">
        <div className="sec-head"><h2 className="h2" id="good-h">What I’m good at</h2></div>
        <div className="good-list">{good.map(g => <article className="card" key={g.h}>
          <div className="card-body"><h3 className="h3 card-title"><a href={g.href}>{g.h}</a></h3><p>{g.b}</p></div>
          <div className="card-foot" aria-hidden="true">{g.proof}</div>
        </article>)}</div>
      </div>
    </section>

    <section className="section" aria-labelledby="career-h">
      <div className="wrap timeline-wrap">
        <div>
          <div className="sec-head"><h2 className="h2" id="career-h">Career</h2><SmartLink href="/resume">Full résumé</SmartLink></div>
          <ol className="tl">{career.map(c => <li key={c.company}>
            <span className="y">{'earlier' in c && c.earlier ? 'Earlier' : c.years}</span><span className="c">{c.company}</span><span className="r">{c.role}</span>
          </li>)}</ol>
          <p className="small" style={{ marginTop: 16 }}>Earlier product case studies are in the <a href="/work/archive">archive</a>.</p>
        </div>
        <div className="contact-list" id="about-contact">
          <div className="sec-head"><h2 className="h2">Contact</h2></div>
          <dl>{contacts.map(c => <div key={c.label}><dt>{c.label}</dt><dd><SmartLink href={c.href}>{c.value}</SmartLink></dd></div>)}</dl>
        </div>
      </div>
    </section>

    <section className="wrap section" id="start" aria-labelledby="start-h">
      <div className="start">
        <div>
          <h2 className="h2" id="start-h">Start here</h2>
          <p className="quiet">Five things, in reading order. About {startMinutes} minutes.</p>
        </div>
        <StartList/>
      </div>
    </section>
  </main>;
}
