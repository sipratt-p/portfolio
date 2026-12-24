// Visitor counting: only with a key at build time, no cookies, no storage, no recordings, and addresses are cleaned first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { transpileModule, ModuleKind, ScriptTarget } from 'typescript';
const read = p => readFileSync(p, 'utf8');
const js = p => transpileModule(read(p), { compilerOptions: { module: ModuleKind.ESNext, target: ScriptTarget.ES2022 } }).outputText;
const { clickEvent, cleanProps, cleanUrl, paperOf } = await import('data:text/javascript;base64,' + Buffer.from(js('lib/analytics/events.ts')).toString('base64'));
const root = read('components/analytics/AnalyticsRoot.tsx');

test('Clicks become the agreed events, and nothing else is counted', () => {
  const ev = h => clickEvent(h, '/papers/approval-gates');
  assert.deepEqual(ev('/papers/approval-gates-v1.0.pdf'), { name: 'pdf_click', props: { file: 'approval-gates-v1.0.pdf', page: '/papers/approval-gates' } });
  assert.deepEqual(ev('https://doi.org/10.5281/zenodo.25511618').props.doi, '10.5281/zenodo.25511618');
  assert.deepEqual(ev('https://everdust.ai/play?utm_source=sethpratt.com'), { name: 'product_click', props: { product: 'everdust', to: '/play', page: '/papers/approval-gates' } });
  assert.equal(ev('https://decosa.ai').props.product, 'decosa');
  assert.deepEqual(ev('mailto:sipratt@gmail.com'), { name: 'email_click', props: { page: '/papers/approval-gates' } });
  for (const h of ['/about', '#cite', 'https://github.com/sipratt-p', 'https://zenodo.org/records/1', 'https://noteverdust.ai', 'javascript:void 0']) assert.equal(ev(h), null, h);
  assert.equal(paperOf('/papers/navier-stokes-swirl'), 'navier-stokes-swirl'); assert.equal(paperOf('/papers'), null); assert.equal(paperOf('/papers/x-v1.0.pdf'), null);
  for (const n of ['$pageview', 'paper_open', 'cite_copy']) assert(root.includes(`'${n}'`), n);
});

test('Every event says which site it is from and carries no search words, other pages’ addresses or stray parameters', () => {
  const p = cleanProps({ $current_url: 'https://www.sethpratt.com/papers?utm_source=x&email=a@b.c#h', $referrer: 'https://www.google.com/search?q=secret', $session_entry_url: 'https://www.sethpratt.com/?token=1', $referring_domain: 'www.google.com', ph_keyword: 'secret', $session_entry_ph_keyword: 'secret', gclid: null, $session_entry_fbclid: 'z', title: 'Papers' });
  assert.deepEqual(p, { site: 'sethpratt.com', $current_url: 'https://www.sethpratt.com/papers?utm_source=x', $referrer: 'https://www.google.com', $session_entry_url: 'https://www.sethpratt.com/', $referring_domain: 'www.google.com', title: 'Papers' });
  assert.equal(cleanProps({ $referrer: '$direct' }).$referrer, '$direct'); assert.equal(cleanUrl('nonsense'), '');
});

test('PostHog runs in memory only, without recordings, automatic capture, flags or profiles', () => {
  for (const s of ["persistence: 'memory'", "person_profiles: 'never'", 'respect_dnt: true', 'autocapture: false', 'disable_session_recording: true', 'disable_surveys: true', 'advanced_disable_flags: true', 'disable_external_dependency_loading: true', "api_host: '/ingest'"]) assert(root.includes(s), s);
  assert(root.includes('if (!KEY || started) return;')); assert(root.includes('asksNotToBeTracked()'));
  // The project key is public by design (every visitor's browser gets it). It stands once, in the build command. Never a personal key.
  assert(!/ph[cx]_/.test(root + read('README.md')), 'no key in the code');
  assert(!/phx_/.test(read('vercel.json')), 'no personal key'); assert.equal((read('vercel.json').match(/phc_/g) || []).length, 1);
  assert.match(JSON.parse(read('vercel.json')).buildCommand, /^NEXT_PUBLIC_POSTHOG_KEY=phc_[A-Za-z0-9]+ PORTFOLIO_PUBLIC_INDEXING=true npm run build$/);
  const rw = JSON.parse(read('vercel.json')).rewrites; assert.deepEqual(rw, [{ source: '/ingest/:path(.*)', destination: 'https://us.i.posthog.com/:path' }]);
  for (const t of ['No cookies', 'PostHog', '?team=1', 'Do Not Track', 'IP address']) assert(read('app/privacy/page.tsx').includes(t), t);
});

test('?team=1 stops counting in this browser for good, ?team=0 starts it again, and neither uses a cookie', () => {
  const store = {}; const visit = href => {
    const loc = { href }, ctx = { URL, location: loc, history: { state: null, replaceState: (_, __, u) => { loc.href = new URL(u, href).href; } }, localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: k => { delete store[k]; } }, navigator: {}, window: {} };
    vm.createContext(ctx); vm.runInContext(js('lib/analytics/team.ts').replace(/export /g, ''), ctx); return [vm.runInContext('isTeamBrowser()', ctx), loc.href];
  };
  assert.deepEqual(visit('https://www.sethpratt.com/papers?team=1&a=2#x'), [true, 'https://www.sethpratt.com/papers?a=2#x']);
  assert.equal(visit('https://www.sethpratt.com/')[0], true); assert.equal(visit('https://www.sethpratt.com/?team=0')[0], false); assert.equal(visit('https://www.sethpratt.com/')[0], false);
  assert(!/document\.cookie/.test(read('lib/analytics/team.ts') + root));
});

test('A build without a key has none in it', { skip: (!existsSync('dist/client') || !!process.env.NEXT_PUBLIC_POSTHOG_KEY) && 'no build, or built with a key' }, () => {
  const dir = 'dist/client/_next/static/chunks'; for (const f of readdirSync(dir)) assert(!/phc_[A-Za-z0-9]{8}/.test(read(path.join(dir, f))), f);
});
