// Research signal for applied-AI research roles: synthetic data, post-training and benchmark method are visible on
// About, the résumé and llms.txt (the home page leads with the papers since December 2026), and every number added here comes from a public source with its conditions.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { transpileModule, ModuleKind, ScriptTarget } from 'typescript';
const read = p => readFileSync(p, 'utf8');
const load = async p => import('data:text/javascript;base64,' + Buffer.from(transpileModule(read(p), { compilerOptions: { module: ModuleKind.ESNext, target: ScriptTarget.ES2022 } }).outputText).toString('base64'));
const { notes } = await load('lib/editorial.ts');

test('The coding-agent note shows harness, sampling and engine effects from the public README, with run-note caveats', () => {
  const n = notes.find(n => n.slug === 'local-agent-evaluations');
  const s = n.sections.find(s => s.id === 'harness-effects'); assert(s);
  const t = JSON.stringify(s);
  for (const term of ['453 to 459', '481 to 495', '25 to 40 points', '376', '98 and 13', 'temperature 0', '62 to 63', '193', '387', '478', 'run notes'])
    assert(t.includes(term), term);
  assert(s.links.some(l => l.href.startsWith('https://github.com/sipratt-p/coding-agent-bench')));
  assert.equal(n.updated, '2026-10-20');
  assert(n.basis.includes('October 20, 2026'));
  assert(n.findings.length >= 3 && n.findings.length <= 5);
  assert(!t.includes('—'), 'no em dashes in the new section');
});

test('Synthetic data and the open models are on About and the résumé; the papers lead the home page', () => {
  assert(read('app/page.tsx').includes('I publish papers on how AI agents get graded and stopped.'));
  assert(read('app/about/page.tsx').includes('train small verifier models on planted-error synthetic data'));
  const cv = read('app/resume/page.tsx');
  for (const term of ["href: '/work/models'", 'planted-error synthetic data', '73.5% to 94.0%', 'Synthetic data and training', '25 to 40 point harness effect'])
    assert(cv.includes(term), term);
  assert(read('public/llms.txt').includes('small verifier models trained on planted-error synthetic data'));
});

test('The serving note credits the community work behind its rows, with links to the originals', () => {
  const n = notes.find(n => n.slug === 'local-model-performance-engineering');
  const s = n.sections.find(s => s.id === 'serving'); const t = JSON.stringify(s);
  for (const term of ['hikari', 'Fraser Price', 'drowzeys', 'local-inference-lab', 'measured by hikari', 'measured by drowzeys'])
    assert(t.includes(term), term);
  for (const href of ['https://github.com/hikarioyama/dsv4-flash-nvfp4-sm120', 'https://huggingface.co/fraserprice/DeepSeek-V4-Flash-DSpark', 'https://github.com/drowzeys/keys-MAC-oMLX-0.6.1-DualANE-Qwen3.8-27B-Abliterated-oQ4e-MTP'])
    assert(s.links.some(l => l.href === href), href);
  assert(!read('lib/work.ts').includes("'+38% decode with MTP'"), 'the +38% chip was hikari’s measurement');
});

test('The coding-agent note says whose DeepSeek weights and recipe each result used', () => {
  const n = notes.find(n => n.slug === 'local-agent-evaluations'); const t = JSON.stringify(n);
  for (const term of ['apetersson', 'drowzeys', 'Fraser Price', 'three builds']) assert(t.includes(term), term);
  for (const href of ['https://huggingface.co/apetersson/DeepSeek-V4-Flash-0731-Abliterated-FP8', 'https://huggingface.co/drowzeys/keys-DeepSeekV4-Flash-GA-0731-Dspark-Abliterated-Anchored-Tensors'])
    assert(t.includes(href), href);
  assert(!t.includes("'DeepSeek V4-Flash (abliterated), DSpark drafts'"));
});
