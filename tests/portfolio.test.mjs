import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,statSync,existsSync} from 'node:fs';
import path from 'node:path';
import { PRIV } from './private-terms.mjs';
const read=p=>readFileSync(p,'utf8');
const sources=(dir)=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?sources(path.join(dir,e.name)):[path.join(dir,e.name)]).filter(p=>p.endsWith('.tsx'));
test('All portfolio navigation uses native anchors, not the broken client router',()=>{
 for(const p of [...sources('app'),...sources('components/portfolio')]){const s=read(p);assert(!s.includes("from 'next/link'"),p);assert(!s.includes('<Link'),p);}
 const site=read('lib/site.ts');for(const href of ["'/papers'","'/writing'","'/work'","'/lab'","'/about'"])assert(site.includes('href: '+href),href);
 const header=read('components/portfolio/header.tsx');assert(header.includes('nav.map('));assert(!header.includes('/#'),'no anchor-only nav items');
 const labels=[...site.slice(site.indexOf('export const nav'),site.indexOf('export const contacts')).matchAll(/label: '([^']+)', color: '(--[a-z0-9]+)'/g)].map(m=>m[1]+m[2]);
 assert.deepEqual(labels,['Papers--c1','Blog--c2','Work--c3','Lab--c4','About--ink']);
 const footer=read('components/portfolio/footer.tsx');for(const t of ['href="/resume"','href="/rss.xml"','href="/privacy"','mailto:','ORCID'])assert(footer.includes(t),t);
});
test('Homepage has the decided positioning, papers before the blog before the products, and no video elements',()=>{
 const home=read('app/page.tsx');
 assert(!home.includes('<video'));
 assert(home.includes('I build AI systems and measure what they actually do.'));
 // Seth, 23 December 2026: his employer stays a headline while he looks for a job. Nothing about its products or tests.
 assert(home.includes('I’m Seth Pratt, an applied AI product leader at NVIDIA, in San Francisco.'));
 assert.equal((home.slice(home.indexOf('export default')).match(/NVIDIA/g)||[]).length,1);
 const order=['id="papers"','id="blog"','id="making"','id="lab"','className="end"'].map(t=>home.indexOf(t));assert(order.every((n,i)=>n>0&&(!i||n>order[i-1])),String(order));
 assert(read('app/about/page.tsx').includes('Start here'));assert(!/10 minutes/.test(home));
 const work=read('lib/work.ts');for(const domain of ['everdust.ai','elmoseo.com','cue-engine'])assert(work.includes(domain),domain);
 for (const d of PRIV ? PRIV.domains : []) assert(!work.includes(d));
});
test('The painting can be paused, stands still for reduced motion, and takes no room of its own',()=>{
 const s=read('components/portfolio/painting.tsx');
 assert(s.includes("matchMedia('(prefers-reduced-motion: reduce)')"));assert(s.includes('Pause the painting'));assert(s.includes('Let it move'));
 assert(s.includes('aria-hidden="true"'));assert(s.includes('IntersectionObserver'));
 assert(/\.painting\{position:absolute/.test(read('app/globals.css')));
});
test('Playback is opt-in, with native controls and no autoplay or looping',()=>{
 const s=read('components/portfolio/film-player.tsx');assert(s.includes('!started?'));assert(s.includes('onClick={()=>setStarted(true)}'));assert(s.includes('preload="none"'));assert(s.includes('controls playsInline'));assert(!/autoPlay|\bloop\b/.test(s));
});
test('The Fable series films stay in its note; the retired Studio films are gone',()=>{
 for(const slug of ['bridge-fight','matrix-bullet-time','h3-ugc','george-dwight-ai','ego','selfie','marin'])assert(!existsSync(`public/media/${slug}.mp4`),slug);
 for(const slug of ['fable','the-keeper','second-winter']){
  const size=statSync(`public/media/${slug}.mp4`).size;assert(size>1000000);assert(size<25000000);assert(statSync(`public/studio/${slug}.jpg`).size>1000);
 }
});

test('Films keep their proportions, and all five links stay in the header on a phone',()=>{
 const css=read('app/globals.css');
 assert(/\.film-start img,\.film-player video\{[^}]*height:auto;min-height:0;max-height:min\(74vh,740px\)/.test(css));
 assert(!/\.nav[^{]*\{[^}]*display:none/.test(css.replace(/@media print\{[\s\S]*?\n\}/,'')));
});

test('Tab icons use the lowercase brand mark with cache-fresh SVG and raster fallbacks',()=>{
 const layout=read('app/layout.tsx');
 for(const name of ['favicon-sp.svg','favicon-sp-32.png','favicon-sp-192.png','favicon.ico','apple-touch-icon.png']){
  assert(layout.includes(name));assert(statSync('public/'+name).size>100);
 }
 const svg=read('public/favicon-sp.svg');assert(svg.includes('Seth Pratt — sp.'));
 assert(svg.includes('#1f47ff'));assert(svg.includes('<path'));assert(!svg.includes('<text'));
 const ico=readFileSync('public/favicon.ico');assert.equal(ico.readUInt16LE(2),1);assert.equal(ico.readUInt16LE(4),3);
});

// Google recommends a square raster icon larger than 48 px at a stable URL.
test('Search gets a stable high-resolution PNG of the same sp. brand mark',()=>{
 const png=readFileSync('public/favicon-sp-192.png');
 assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 assert.equal(png.readUInt32BE(16),192);assert.equal(png.readUInt32BE(20),192);
 assert(read('app/layout.tsx').includes("{url:'/favicon-sp-192.png',type:'image/png',sizes:'192x192'}"));
});
