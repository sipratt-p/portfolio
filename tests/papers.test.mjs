// Papers: the facts on each page are the ones in the PDF next to it, every record says what it does not show and that it
// is not peer reviewed, and search engines get the tags they read. Also: dates, and links to our own products.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { transpileModule, ModuleKind, ScriptTarget } from 'typescript';
const read = p => readFileSync(p, 'utf8');
const load = async p => import('data:text/javascript;base64,' + Buffer.from(transpileModule(read(p), { compilerOptions: { module: ModuleKind.ESNext, target: ScriptTarget.ES2022 } }).outputText).toString('base64'));
const { papers, paper, bibtex, shortAnswers } = await load('lib/papers.ts');
const { notes, independentProjects, written, modified, byWritten } = await load('lib/editorial.ts');
const { shortTitles } = await load('lib/seo.ts');
const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const built = existsSync('dist/client/papers.html');
const html = slug => read(`dist/client/papers/${slug}.html`);

test('Five records with the right DOI, version and date', () => {
  assert.deepEqual(papers.map(p => [p.slug, p.doi, p.version, p.date]), [
    ['approval-gates', '10.5281/zenodo.25511618', 'v1.0', '2026-12-23'],
    ['grader-red-team', '10.5281/zenodo.25511146', 'v1.0', '2026-12-21'],
    ['navier-stokes-finite-peak', '10.5281/zenodo.24702769', 'v1.2', '2026-12-01'],
    ['navier-stokes-swirl', '10.5281/zenodo.24702771', 'v2', '2026-12-01'],
    ['navier-stokes-data', '10.5281/zenodo.24702762', '1.0', '2026-12-01'],
  ]);
});

test('The hosted PDFs are byte for byte the files on Zenodo', () => {
  const md5 = {
    'approval-gates-v1.0.pdf': '38121c0e65582e200a0c74deef8e1e6a',
    'grader-red-team-v1.0.pdf': 'f53eb84082d909594240cd3247613969',
    'navier-stokes-finite-peak-v1.2.pdf': '8b1e6954e6463d64288f072ee070f732',
    'navier-stokes-finite-peak-v1.2-supplement.pdf': '1d6ddc46d2c66110411963388b7b7dd9',
    'navier-stokes-swirl-v2.pdf': '527a7e6ad7a9cc0fc24981e06b159f08',
    'navier-stokes-swirl-v2-supplement.pdf': 'ba64583ab3d4ababee94808d601c7167',
  };
  assert.deepEqual(readdirSync('public/papers').sort(), Object.keys(md5).sort());
  for (const [f, sum] of Object.entries(md5)) assert.equal(createHash('md5').update(readFileSync('public/papers/' + f)).digest('hex'), sum, f);
  assert.deepEqual(papers.flatMap(p => [p.pdf?.file, p.supplement?.file]).filter(Boolean).sort(), Object.keys(md5).sort());
});

test('Key numbers stay as in the papers', () => {
  const has = (slug, terms) => { const s = JSON.stringify(paper(slug)); for (const t of terms) assert(s.includes(t), `${slug}: ${t}`); };
  has('approval-gates', ['18 of 116', '100 of 102', '178 of 208', '4 of 104', '4 of 30', '23 of 30', 'mock versions of a recruiting system, a CRM and a webmail client']);
  has('grader-red-team', ['39 of 142', '719 of 3,023', '27.5%', '23.8%', '4 of 158', '64 of 3,099', '0 of 160', '0 of 3,099', '13% and 11%', '10 of 64', '424 of the 719', '351 tasks', '272 tasks']);
  has('navier-stokes-finite-peak', ['173 million', '176 and 179 million', '0.05%', 'not a proof', '103.7 million', '173.2 million']);
  has('navier-stokes-swirl', ['1.05 times', '183 million', '29 to 40', 'none of the runs points to a blow-up', '2.3 trillion']);
  has('navier-stokes-data', ['414 runs', '4.26 GB', 'MIT', 'CC BY 4.0']);
  assert(JSON.stringify(shortAnswers).includes('27.5% and 23.8%'));
});

test('Every record says what it does not show; no journal is named; the withheld grade gets one sentence and no more', () => {
  for (const p of papers) {
    assert(p.limits.length >= 3, p.slug); assert(p.answer.length > 80 && p.answer.length < 330, `${p.slug}: ${p.answer.length}`);
    assert(p.description.length <= 160, `${p.slug}: description is ${p.description.length}`);
  }
  const all = read('lib/papers.ts') + read('app/papers/page.tsx') + read('components/portfolio/paper-page.tsx') + read('components/portfolio/paper-list.tsx');
  assert(!/journal|under review|submitted|accepted|Phys\. ?Rev|\bPRF\b|\bJFM\b|Found\. Comput/i.test(all));
  const text = JSON.stringify(papers);
  assert.equal((text.match(/stricter/g) || []).length, 1);
  assert(text.includes('A stricter way of grading the cases, lower for both versions, is mentioned in the report but its figures are withheld.'));
});

test('BibTeX entries are plain ASCII with the DOI', () => {
  for (const p of papers) {
    const b = bibtex(p); assert(/^@(techreport|misc)\{pratt2026[a-z]+,\n/.test(b), b); assert(b.includes(`doi          = {${p.doi}}`), b);
    assert(/^[\x20-\x7e\n]+$/.test(b), `${p.slug}: ${b.match(/[^\x20-\x7e\n]/)?.[0]}`);
    assert.equal((b.match(/\{/g) || []).length, (b.match(/\}/g) || []).length);
  }
});

test('Built paper pages: answer first, not peer reviewed, Scholar tags, structured data, copy button', { skip: !built && 'no build' }, () => {
  for (const p of papers) {
    const h = html(p.slug), meta = n => h.match(new RegExp(`<meta name="${n}" content="([^"]*)"`))?.[1];
    assert.equal(meta('citation_author'), 'Pratt, Seth'); assert.equal(meta('citation_doi'), p.doi);
    assert.equal(meta('citation_title').replaceAll('&#x27;', "'"), p.formal); assert.equal(meta('citation_publication_date'), p.date.replaceAll('-', '/'));
    assert.equal(meta('citation_pdf_url'), p.pdf ? `https://www.sethpratt.com/papers/${p.pdf.file}` : undefined);
    const main = h.slice(h.indexOf('<main')); assert(main.indexOf(p.answer.slice(0, 40)) > 0 && main.indexOf(p.answer.slice(0, 40)) < main.indexOf('<h2'), `${p.slug}: the answer is not first`);
    assert(main.includes('Not peer reviewed'), p.slug); assert(main.includes('Copy BibTeX'), p.slug); assert(main.includes('What it doesn’t'), p.slug);
    const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1])), rec = ld.find(x => [x['@type']].flat().some(t => t === 'ScholarlyArticle' || t === 'Dataset'));
    assert.equal(rec.identifier.value, p.doi); assert.equal(rec.datePublished, p.date); assert.equal(rec.name, p.formal);
  }
  assert(read('dist/client/papers.html').includes('None is peer reviewed yet.'));
  assert(read('dist/client/index.html').includes('None is peer reviewed yet.'));
});

test('Dates: pages, structured data and the feed carry the day a post was written, not the day the work ended', () => {
  const by = s => [...notes, ...independentProjects].find(e => e.slug === s);
  assert.equal(written(by('refusal-ablation-measured')), '2026-09-23'); assert.equal(by('refusal-ablation-measured').work.end, '2026-08-21');
  assert.equal(written(by('long-running-ai-agents')), '2026-09-05'); assert.equal(modified(by('local-agent-evaluations')), '2026-10-20');
  const order = [...notes].sort(byWritten).map(written); assert.deepEqual(order, [...order].sort().reverse());
  const rss = read('public/rss.xml');
  for (const n of notes) assert(rss.includes(`/writing/${n.slug}</guid><pubDate>${new Date(written(n) + 'T16:00:00Z').toUTCString()}</pubDate>`), n.slug);
  if (built) for (const e of [...notes, ...independentProjects]) {
    const h = read(`dist/client/${e.type === 'note' ? 'writing' : 'work'}/${e.slug}.html`);
    assert(h.includes(`"datePublished":"${written(e)}"`), e.slug);
    assert(/Work: <time[^>]*>/.test(h) && h.includes(`Written <time dateTime="${written(e)}">`), `${e.slug}: byline`);
  }
});

test('Titles are short enough to be shown whole in search results; headings keep the full wording', { skip: !built && 'no build' }, () => {
  const seen = new Map();
  for (const f of walk('dist/client').filter(f => f.endsWith('.html') && !/404|experiences/.test(f))) {
    const h = read(f), t = h.match(/<title>([^<]*)<\/title>/)[1].replaceAll('&#x27;', "'").replaceAll('&amp;', '&');
    assert(t.length <= 65, `${f}: ${t.length} characters: ${t}`); assert(t.includes('Seth Pratt'), `${f}: ${t}`);
    assert(!seen.has(t), `${f} and ${seen.get(t)} share a title`); seen.set(t, f);
    assert(h.includes('type="application/rss+xml"'), `${f} does not announce the feed`);
  }
  assert(Object.keys(shortTitles).length >= 27);
  for (const n of notes) assert(read(`dist/client/writing/${n.slug}.html`).includes(`"headline":${JSON.stringify(n.title)}`), n.slug);
});

test('Links to Everdust and Decosa keep the referrer and carry a source tag; other links off the site do not leak it', { skip: !built && 'no build' }, () => {
  let ours = 0, others = 0;
  for (const f of walk('dist/client').filter(f => f.endsWith('.html') && !f.includes('experiences'))) for (const m of read(f).matchAll(/<a\b([^>]*)>/g)) {
    const href = m[1].match(/href="(https?:[^"]*)"/)?.[1]?.replaceAll('&amp;', '&'); if (!href) continue;
    const rel = m[1].match(/rel="([^"]*)"/)?.[1], url = new URL(href);
    if (/^(www\.)?(everdust|decosa)\.ai$/.test(url.hostname)) {
      ours++; assert.equal(rel, 'noopener', `${f}: ${href}`);
      assert.equal(url.searchParams.get('utm_source'), 'sethpratt.com', `${f}: ${href}`); assert.equal(url.searchParams.get('utm_medium'), 'portfolio', `${f}: ${href}`);
    } else { others++; assert.equal(rel, 'noreferrer', `${f}: ${href}`); assert(!url.search.includes('utm_'), href); }
  }
  assert(ours > 40 && others > 100, `${ours} product links, ${others} others`);
});
