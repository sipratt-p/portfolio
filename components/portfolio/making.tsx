import { DECOSA, EVERDUST, EVERDUST_INSTAGRAM, EVERDUST_TIKTOK } from '@/lib/site';
import SmartLink, { link, NewTab } from './smart-link';

const apps = [
  { name: 'What would you do?', line: 'Animated stories where you choose', image: 'pompeii' },
  { name: 'Glowbow', line: 'Arcade archery after dark', image: 'glowbow' },
  { name: 'Painting Worlds HD', line: 'Walk into famous paintings', image: 'wheat' },
];

/** Everdust and Decosa, large, with the smaller apps under them. On the home page the cards open the products;
 *  on the Work page (`projects`) they open the project pages, and carry topics for the filter. */
export default function Making({ projects = false, Heading = 'h3' }: { projects?: boolean; Heading?: 'h2' | 'h3' }) {
  const everdust = projects ? '/work/everdust' : EVERDUST, decosa = projects ? '/work/decosa' : DECOSA;
  return <>
    <div className={'make' + (projects ? ' make-top' : '')}>
      <article className="ever" id={projects ? 'everdust' : undefined} data-topics={projects ? 'Products' : undefined}>
        <img src="/images/home/kerr.webp" width="1200" height="675" loading="lazy" decoding="async" alt="A black hole with a glowing ring of gas, simulated live in Everdust"/>
        <div className="txt">
          <Heading className="mk"><a className="whole" {...link(everdust)}>Everdust: a universe you can touch<NewTab href={everdust}/></a></Heading>
          <p>Galaxies, black holes and nebulae that run as live simulations and answer your hands and your music. Free to download on iPhone, iPad, Mac, Apple TV, Vision Pro, Android and Meta Quest. More than 2,000 people use it each month, and it has 4.6 stars on the US App Store (15 ratings).</p>
          <div className="links">{projects && <a href="/work/everdust">How it was made</a>}<SmartLink className="" href={EVERDUST}>Get the app</SmartLink><SmartLink className="" href={EVERDUST + '/play'}>Try it in your browser</SmartLink><SmartLink className="" href={EVERDUST_INSTAGRAM}>Instagram</SmartLink><SmartLink className="" href={EVERDUST_TIKTOK}>TikTok</SmartLink></div>
        </div>
      </article>
      <article className="deco" id={projects ? 'decosa' : undefined} data-topics={projects ? 'Products|Evals' : undefined}>
        <Heading className="mk"><a className="whole" {...link(decosa)}>Decosa: finished work, checked by code<NewTab href={decosa}/></a></Heading>
        <p>Professional paperwork on open AI models, on a machine you control.</p>
        <ol>
          <li><b>An open model reads</b>every value keeps the line it came from</li>
          <li><b>Code decides</b>dates, sums, deadlines</li>
          <li><b>A named person signs</b>before anything goes out</li>
        </ol>
        <div className="links">{projects && <a href="/work/decosa">About the project</a>}<SmartLink className="" href={DECOSA}>Visit decosa.ai</SmartLink></div>
      </article>
    </div>
    <ul className="apps" data-topics={projects ? 'Products' : undefined}>{apps.map(a => <li key={a.name}>
      <img src={`/images/home/${a.image}.webp`} alt="" loading="lazy" decoding="async" width="224" height="184"/>
      <div><SmartLink className="whole" href={EVERDUST + '/apps'}>{a.name}</SmartLink><span>{a.line}</span></div>
    </li>)}</ul>
  </>;
}
