// Metadata routes work in dev, but this Vinext export does not emit their files.
// Generate ordinary static assets from the same content records before each build:
// sitemap.xml (with lastmod), robots.txt, llms.txt and rss.xml.
import {readFile,writeFile} from 'node:fs/promises';
import {transpileModule,ModuleKind,ScriptTarget} from 'typescript';
async function source(path) {
 const code=transpileModule(await readFile(path,'utf8'),{compilerOptions:{module:ModuleKind.ESNext,target:ScriptTarget.ES2022}}).outputText;
 return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
}
const [{byWork,finding,independentProjects,notes,workDate,written},{SITE_URL,ORCID},{caseStudies},{labSeries},{workItems},{papers,doiUrl},{pageDates}]=await Promise.all(['editorial','seo','cases','lab','work','papers','dates'].map(f=>source(`lib/${f}.ts`)));
const paths=['/','/papers',...papers.map(p=>`/papers/${p.slug}`),'/writing',...[...notes].sort(byWork).map(n=>`/writing/${n.slug}`),
 '/work',...caseStudies.map(c=>`/work/${c.slug}`),...independentProjects.map(p=>`/work/${p.slug}`),'/work/archive',
 '/lab',...labSeries.map(s=>`/lab/${s.slug}`),'/about','/resume','/start','/how-i-write','/privacy'];
if(new Set(paths).size!==paths.length)throw new Error('Duplicate sitemap route');
// lastmod is the day the page itself changed (lib/dates.ts), never the day of the build.
const routes=paths.map(p=>{if(!pageDates[p])throw new Error('No date in lib/dates.ts for '+p);return [p,pageDates[p]];});
const escape=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
await writeFile('public/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(([p,d])=>`  <url><loc>${escape(SITE_URL+p)}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);
await writeFile('public/robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

// llms.txt: a plain summary for AI assistants (llmstxt.org format), papers first.
const byDate=[...notes].sort(byWork);
const day=d=>new Date(d+'T00:00:00Z').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'});
const llms=`# Seth Pratt

> Seth Pratt is an applied AI product leader at NVIDIA, in San Francisco. He publishes research on how AI agents are graded and stopped, runs Decosa, Inc., and makes Everdust, a free universe simulator app. ORCID: ${ORCID}

He is not the baseball player, basketball player, costume designer or agriculture marketer of the same name. Contact: sipratt@gmail.com

## Papers (none is peer reviewed)
${papers.map(p=>`- [${p.plain}](${SITE_URL}/papers/${p.slug}): ${p.kind.toLowerCase()}, ${day(p.date)}. ${p.answer}${p.notShown?` ${p.notShown}`:''} Formal title: ${p.formal}. DOI: ${doiUrl(p)}`).join('\n')}

## Products
- [Decosa](https://decosa.ai): finished professional work on open AI models. Code checks the numbers, and a named person signs. Self-hosting on request; the hosted service is paused before launch. [About the project](${SITE_URL}/work/decosa)
- [Everdust](https://everdust.ai): free app of live simulated galaxies, black holes and nebulae, on iPhone, iPad, Mac, Apple TV, Apple Vision Pro, Android and Meta Quest. [About the project](${SITE_URL}/work/everdust)

## Blog
${byDate.map(n=>`- [${n.title}](${SITE_URL}/writing/${n.slug}) (work done ${workDate(n)}): ${finding(n)}`).join('\n')}

## Work
${caseStudies.map(c=>`- [${c.h1.join('')}](${SITE_URL}/work/${c.slug}): ${c.description}`).join('\n')}
${workItems.filter(w=>!['decosa','everdust'].includes(w.slug)&&!caseStudies.some(c=>c.slug===w.slug)).map(w=>`- [${w.title}](${/^https?:/.test(w.primary)?w.primary:SITE_URL+w.primary}): ${w.summary} (${w.chips.join('; ')})`).join('\n')}
- [Archive](${SITE_URL}/work/archive): earlier product case studies

## Lab
- [The Lab](${SITE_URL}/lab): physics simulations, discovered lifeforms and live worlds; the app they live in is Everdust
${labSeries.map(s=>`- [${s.name}](${SITE_URL}/lab/${s.slug}): ${s.intro}`).join('\n')}

## About
- [About](${SITE_URL}/about) and [résumé](${SITE_URL}/resume): applied AI product leader at NVIDIA; before that Lyft, Intuit, Meta and Visa. Outside work: benchmarks for clinical scribes and coding agents, small verifier models trained on planted-error synthetic data, and large open models served on workstation GPUs
- [How these pages are written](${SITE_URL}/how-i-write)
- GitHub: https://github.com/sipratt-p
- LinkedIn: https://www.linkedin.com/in/sethpratt/
- X: https://x.com/sethprattsf
`;
await writeFile('public/llms.txt',llms);

// RSS for the blog. pubDate is the day the post was written, not the day the work ended.
const rfc=d=>new Date(d+'T16:00:00Z').toUTCString();
const rss=`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Seth Pratt: Blog</title>
  <link>${SITE_URL}/writing</link>
  <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
  <description>What was measured, what broke, and what to check next: AI evals, agents, local models and simulations.</description>
  <language>en-us</language>
${byDate.map(n=>`  <item><title>${escape(n.title)}</title><link>${SITE_URL}/writing/${n.slug}</link><guid>${SITE_URL}/writing/${n.slug}</guid><pubDate>${rfc(written(n))}</pubDate><description>${escape(finding(n))}</description></item>`).join('\n')}
</channel>
</rss>
`;
await writeFile('public/rss.xml',rss);

// Route manifest for the static OG cards (scripts/og.py renders public/og/*.png from it).
const ogKey=p=>p==='/'?'home':p.slice(1).replace(/\//g,'-');
const chip=slug=>(workItems.find(w=>w.slug===slug)?.chips??[]).join(', ');
// `kind` picks the card's colour, the same as on the page: papers blue, blog ink, work red, lab violet, none for the rest.
const og=[
 {path:'/',title:'I build AI systems and measure what they actually do.',line:'Applied AI product leader at NVIDIA, in San Francisco',painting:true},
 {path:'/papers',title:'Papers',line:'AI agents, their graders, and a fluid that might have blown up',kind:'papers'},
 ...papers.map(p=>({path:`/papers/${p.slug}`,title:p.plain,line:`${p.kind}, ${day(p.date)}. Not peer reviewed.`,kind:'papers'})),
 {path:'/writing',title:'Blog',line:'What I built, what I measured, and what I’d check next',kind:'blog'},
 ...notes.map(n=>({path:`/writing/${n.slug}`,title:n.title,line:finding(n),kind:'blog'})),
 {path:'/work',title:'Work',line:'Everdust, Decosa, benchmarks and case studies',kind:'work'},
 {path:'/work/archive',title:'Earlier product work',line:'NVIDIA, Lyft and Intuit',kind:'work'},
 ...caseStudies.map(c=>({path:`/work/${c.slug}`,title:c.h1.join(''),line:chip(c.slug),kind:'work'})),
 ...independentProjects.map(p=>({path:`/work/${p.slug}`,title:p.title.replace(/\.$/,''),line:chip(p.slug),kind:'work'})),
 {path:'/lab',title:'Lab',line:'Physics, chaos and molecules, computed at home',kind:'lab',image:'attr-discoveries-ii'},
 ...labSeries.map(s=>({path:`/lab/${s.slug}`,title:s.name,line:`${s.hero.title}: ${s.hero.fact}`,kind:'lab',image:s.hero.image})),
 {path:'/about',title:'About Seth Pratt',line:'Applied AI product leader at NVIDIA, in San Francisco',portrait:true},
 {path:'/resume',title:'Seth Pratt: résumé',line:'NVIDIA, Lyft, Intuit, Meta and Visa',portrait:true},
 {path:'/start',title:'Five things, in reading order',line:'About 18 minutes, the most important first'},
 {path:'/how-i-write',title:'How I write these',line:'AI-assisted drafting, every number checked against its source'},
 {path:'/privacy',title:'What this site counts',line:'No cookies, no recordings, nothing you type'},
].map(o=>({...o,line:o.line.replace(/ → /g,' to ').replace(/ · /g,', '),key:ogKey(o.path)}));  // the fonts have no arrow
const missing=paths.filter(p=>!og.some(o=>o.path===p));
if(missing.length)throw new Error('OG card missing for '+missing.join(', '));
await writeFile('scripts/og-routes.json',JSON.stringify(og,null,1)+'\n');
console.log(`Prepared sitemap for ${paths.length} routes, llms.txt and rss.xml; preview indexing remains controlled by page metadata.`);
