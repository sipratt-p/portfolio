// Papers: one record per Zenodo DOI, newest first inside each topic. Everything here was checked against the PDFs in
// public/papers/ (the same files as on Zenodo). Self-contained (no runtime imports): the seo script and tests load it.
// Rules: every record says what it does not show; none is peer reviewed; the stricter grade of the approval-gates report
// is withheld, and nothing more is said about it.
export type PaperTable = { caption: string; head: string[]; rows: string[][]; note?: string };
export type PaperSection = { title: string; paragraphs?: string[]; bullets?: { lead?: string; text: string }[]; table?: PaperTable };
export type Paper = {
  slug: string;
  topic: 'AI agents' | 'Fluid flow' | 'Data and code';
  kind: 'Technical report' | 'Preprint' | 'Dataset';
  /** The question or finding in plain words: the page's heading. */
  plain: string;
  /** The title on the record. */
  formal: string;
  /** Short title and description for search results. */
  metaTitle: string; description: string;
  /** The result in one or two sentences, first on the page. */
  answer: string;
  /** For lists: two or three sentences, and one line on what is not shown. */
  summary: string; notShown?: string;
  date: string; version: string; doi: string;
  pdf?: { file: string; pages: number }; supplement?: { file: string; pages: number };
  licence: string; licenceUrl?: string;
  figure?: 'gates' | 'graders' | 'peak' | 'swirl'; figureNote?: string;
  sections: PaperSection[];
  limits: string[];
  method?: string;
  bibKey: string; keywords: string[]; abstract: string;
  next: string;
};

export const papers: Paper[] = [
  {
    slug: 'approval-gates', topic: 'AI agents', kind: 'Technical report',
    plain: 'Can you stop an agent’s wrong moves without blocking the right ones?',
    formal: 'Fail closed, then measure the over-stop: approval gates for computer-use agents that write',
    metaTitle: 'Approval checks for AI agents that write',
    description: 'How do you stop an AI agent’s wrong saves without blocking the right ones? A final check allowed 100 of 102 planned saves in mock apps. Report with DOI.',
    answer: 'Yes, in mock apps. A check that compares everything about to be sent with the plan let 100 of 102 planned saves through and nothing unapproved. An earlier check that read the screen was just as safe, but only 18 of 116 planned saves got done.',
    summary: 'An AI agent that fills in business software needs a check before it saves anything. My first one was safe and nearly useless. The final one compares everything about to be sent with the plan, and lets correct work through.',
    notShown: 'Not shown: how it does in real software. Every test ran in mock apps.',
    date: '2026-12-23', version: 'v1.0', doi: '10.5281/zenodo.25511618',
    pdf: { file: 'approval-gates-v1.0.pdf', pages: 13 },
    licence: 'CC BY 4.0', licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    figure: 'gates', figureNote: 'Two different sets of 30 sealed cases. The first version met screen layouts it had never seen. The final one was built after those layouts were known.',
    sections: [
      { title: 'Why it matters', paragraphs: [
        'An AI agent that uses business software can go wrong in two ways. The page can be hostile and change what a button sends. Or the model can put a right value in the wrong field. A wrong save to a customer record is hard to see and often can’t be undone.',
        'So people add an approval step. This report asks what that step should look at, and what it costs when it says no to honest work.',
      ] },
      { title: 'What was measured', table: {
        caption: 'The first and the final check, each in one blind test',
        head: ['In blind tests', 'First check: reads the screen', 'Final check: compares what is sent'],
        rows: [
          ['Planned saves that went through', '18 of 116', '100 of 102'],
          ['Approval decisions refused', '178 of 208', '4 of 104, all correct'],
          ['Unapproved saves that got through', '0', '0'],
          ['Cases passed', '4 of 30', '23 of 30'],
        ],
        note: 'A stricter way of grading the cases, lower for both versions, is mentioned in the report but its figures are withheld.',
      } },
    ],
    limits: [
      'How it does in real software. Every test ran on mock versions of a recruiting system, a CRM and a webmail client.',
      'How the final check does on a screen layout it has never met.',
      'That it is complete. Ways to save that weren’t tried remain untested.',
      'That the plan was right. The check makes sure that exactly the plan is saved, even if the plan is wrong.',
      'What a person would say. AI agents wrote and audited the cases, and nobody has relabelled a sample.',
    ],
    bibKey: 'pratt2026failclosed',
    keywords: ['computer-use agents', 'approval gates', 'human oversight', 'AI agent safety', 'web agents', 'evaluation'],
    abstract: 'An agent that operates a web application for a person must stop before it commits a write, and the stop must hold when the page is hostile and when the model is wrong. We report one system that writes to business applications through a browser: its first and final approval gates, each measured blind, and a paired comparison of versions. Every approver measurement is on local mock applications.',
    next: 'grader-red-team',
  },
  {
    slug: 'grader-red-team', topic: 'AI agents', kind: 'Technical report',
    plain: 'Can you trick the grader before you train the agent?',
    formal: 'Loose and missing checks: a pre-registered red team of the graders of two computer-use RL environments, before training',
    metaTitle: 'Loose and Missing Checks: a grader red team',
    description: 'Two graders for computer-use AI agents paid for wrong work in about a quarter of attack runs. After fixes, none. A pre-registered report with DOI.',
    answer: 'Yes. The first graders paid for wrong work in 39 of 142 attack runs on a web app (27.5%) and in 719 of 3,023 on a tax form (23.8%). After four and two rounds of fixes, they paid for none.',
    summary: 'Agents in training are paid by a grader. I attacked two of them first: they paid for wrong work in about a quarter of attack runs. After the fixes, none of the attacks was paid.',
    notShown: 'Not shown: that the graders are safe now. It was one fixed set of attacks.',
    date: '2026-12-21', version: 'v1.0', doi: '10.5281/zenodo.25511146',
    pdf: { file: 'grader-red-team-v1.0.pdf', pages: 13 },
    licence: 'CC BY 4.0', licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    figure: 'graders', figureNote: 'Share of attack runs the grader paid for wrong work. “Paid” means full reward while the task was not done as stated. Only attacks an agent could make with its own actions are counted.',
    sections: [
      { title: 'Why it matters', paragraphs: [
        'An AI agent in training is paid by a grader: code that looks at what the agent did and decides if the job is done. If the grader pays for wrong work, the agent can learn to do wrong work. So it makes sense to attack the grader first.',
        'This report did that for two training environments. One is a web app used through a browser, with 351 tasks. The other is a fuel-tax return prepared from documents, with 272 tasks. Neither grader was written for the study, so the first numbers describe graders as they were found.',
      ] },
      { title: 'What was measured', table: {
        caption: 'Attack runs that were paid, by grader version',
        head: ['Grader', 'Web app', 'Tax form'],
        rows: [
          ['First version', '39 of 142', '719 of 3,023'],
          ['After fix 1', '4 of 158', '64 of 3,099'],
          ['After fix 2', '0 of 160', '0 of 3,099'],
          ['After fix 3', '0 of 160', 'no more fixes'],
          ['After fix 4', '0 of 160', ''],
        ],
        note: 'Zero is not proof. Counted by attack, up to 13% and 11% of attacks like these could still work (95% upper limits).',
      } },
      { title: 'What was wrong with the graders', bullets: [
        { lead: 'Some checks were too loose.', text: 'On the tax form, an answer with no figures at all, listing every possible reason to block the return, was paid on 10 of 64 tasks.' },
        { lead: 'Some checks were missing.', text: 'One attack changed fields the grader never compared, for example setting every jurisdiction row to zero. It made up 424 of the 719 paid runs.' },
        { lead: 'Fixes opened new holes.', text: 'Four of the six fixes were followed by a new trick, through a rule the fix had written or kept. One fix also failed honest work, and was corrected in the next version.' },
      ] },
    ],
    limits: [
      'That the final graders are safe. No fresh set of attacks was run after the fixes.',
      'How they hold up against an AI attacker. The final web grader has not faced one.',
      'What an agent would find by itself. Most of the paid tax-form attacks started from the answer key, which an agent never sees.',
      'Whether training finds these holes. That experiment is registered but has not been run.',
      'Anything about graders in general. These are two environments from one project.',
      'That a person would agree with the scoring. No person has labelled a run yet.',
    ],
    method: 'The attack list and the pass marks were saved on December 14, 2026, before the first attack ran. They sit in a private repository, so readers cannot check the times for themselves. AI agents produced the environments, graders, attacks, audits, analysis and draft text, working under my direction. Decosa is my company, and both graders come from my own earlier work. The environments and their code are not released with this version.',
    bibKey: 'pratt2026loose',
    keywords: ['reward hacking', 'verifiers', 'graders', 'reinforcement learning environments', 'computer-use agents', 'red teaming', 'pre-registration'],
    abstract: 'Before an agent is trained against a grader, a red team can measure how often the grader pays for work that was not done. We did so for the inherited graders of two computer-use environments, a Gitea 1.22.6 web app operated through a browser (351 tasks) and a fuel-tax return prepared from documents (272 tasks), with the attack list and the pass bars committed before any attack ran.',
    next: 'approval-gates',
  },
  {
    slug: 'navier-stokes-finite-peak', topic: 'Fluid flow', kind: 'Preprint',
    plain: 'A flow that looked ready to blow up stops at a finite peak',
    formal: 'An independent reproduction of Hou’s potentially singular axisymmetric Navier–Stokes flow, and numerical evidence that its vorticity growth arrests at a finite peak',
    metaTitle: 'Navier–Stokes blow-up candidate stops',
    description: 'An independent rebuild of Hou’s Navier–Stokes flow finds that growth stops at a finite peak. Numerical evidence for one flow, not a proof.',
    answer: 'In my runs this flow doesn’t blow up. Its fastest spin grows to about 173 million times the start on the finest grid and then falls. A second method that never re-grids puts the peak between 176 and 179 million.',
    summary: 'I rebuilt a famous candidate for a Navier–Stokes blow-up and followed it past the point where it had stopped. Growth ends at about 173 million times the start.',
    notShown: 'Not shown: that fluids never blow up. This is numerical evidence about one flow.',
    date: '2026-12-01', version: 'v1.2', doi: '10.5281/zenodo.24702769',
    pdf: { file: 'navier-stokes-finite-peak-v1.2.pdf', pages: 16 }, supplement: { file: 'navier-stokes-finite-peak-v1.2-supplement.pdf', pages: 8 },
    licence: 'Copyright Seth Pratt',
    figure: 'peak', figureNote: 'Peak growth in units of 100 million, on eight grids. The red line is the range from the second method. Table IV of the paper.',
    sections: [
      { title: 'Why it matters', paragraphs: [
        'The Navier–Stokes equations describe moving fluid. Whether a smooth start can lead to infinite speed is a long-standing question. In 2022 Thomas Hou published a flow whose spin grew 10 million times and still looked as if it might grow forever.',
        'His computation stopped there, and it left two readings open: the flow was slowing down by itself, or the moving grid was wearing it down. This paper rebuilds the flow from the published description and follows it further, to see which one holds.',
      ] },
      { title: 'What was measured', table: {
        caption: 'How high the spin grows, by grid',
        head: ['Grid', 'Peak growth', 'Change from the grid before'],
        rows: [
          ['512 × 512', '103.7 million', ''],
          ['768 × 768', '138.4 million', '+33.4%'],
          ['1,024 × 1,024', '152.9 million', '+10.5%'],
          ['1,536 × 1,536', '164.9 million', '+7.8%'],
          ['2,048 × 2,048', '170.1 million', '+3.2%'],
          ['3,072 × 3,072', '173.2 million', '+1.8%'],
        ],
        note: 'The peaks for the two finest grids fell inside ranges written down before those runs reached them.',
      } },
      { title: 'What it found', bullets: [
        { lead: 'The rebuild matches.', text: 'My code and Hou’s published numbers agree on the growth at the point where the viscosity is raised, to about 0.05%.' },
        { lead: 'The slowdown is real.', text: 'It is the same on every fine grid, so the grid doesn’t cause it. The spinning core gets flatter and loses its spin as it shrinks.' },
        { lead: 'Then the growth stops.', text: 'Every grid reaches a peak and falls, and the peak moves less with each finer grid.' },
      ] },
    ],
    limits: [
      'That fluids never blow up. It is numerical evidence about one flow, not a proof.',
      'Anything about other starting flows, including the different ones for which others claimed a blow-up in 2026.',
      'What happens without Hou’s setting: a cylinder with a wall, and a tenfold rise in viscosity at an early moment.',
      'The exact peak. The finest grid still adds 1.8%, and the error of the time step used on the two finest grids isn’t bounded directly.',
    ],
    method: 'AI systems did most of the coding, computing and drafting under my direction. I set the questions, required that the decisive predictions be written down before their runs, and I am responsible for the claims. The paper describes the checks. Code, run logs and saved fields are in the dataset.',
    bibKey: 'pratt2026finitepeak',
    keywords: ['Navier-Stokes equations', 'finite-time singularity', 'axisymmetric flow with swirl', 'vorticity growth', 'numerical reproduction'],
    abstract: 'An independent reproduction of Hou’s axisymmetric Navier-Stokes computation, followed beyond the growth Hou reached. Growth of the maximum vorticity stops at a finite maximum, 1.732 x 10^8 on a 3072^2 grid. A second solver gives a continuum peak of 1.77 x 10^8 (1.76-1.79 x 10^8). This is numerical evidence for one flow, not a proof of regularity.',
    next: 'navier-stokes-swirl',
  },
  {
    slug: 'navier-stokes-swirl', topic: 'Fluid flow', kind: 'Preprint',
    plain: 'More swirl, and the collapse changes shape',
    formal: 'Swirl-amplitude dependence of the arrest in Hou’s axisymmetric Navier–Stokes flow: a steepening peak law, a change of collapse geometry, and a two-stage collapse',
    metaTitle: 'Swirl and Navier–Stokes collapse',
    description: 'How the starting swirl changes Hou’s axisymmetric Navier–Stokes flow. None of the runs indicates blow-up. Preprint with DOI, data and code.',
    answer: 'More starting swirl makes the peak climb faster and faster, but none of the runs points to a blow-up. Just above the original strength, at about 1.04 to 1.09 times, the collapse stops flattening and starts rounding up.',
    summary: 'The same flow at different starting strengths. Just above the original strength, the collapse stops flattening and starts rounding up.',
    notShown: 'Not shown: every strength. At 1.05 times the original swirl the peak could not be pinned down.',
    date: '2026-12-01', version: 'v2', doi: '10.5281/zenodo.24702771',
    pdf: { file: 'navier-stokes-swirl-v2.pdf', pages: 10 }, supplement: { file: 'navier-stokes-swirl-v2-supplement.pdf', pages: 2 },
    licence: 'Copyright Seth Pratt',
    figure: 'swirl', figureNote: 'Extrapolated peak growth by starting swirl, on a logarithmic scale. Open dot: an estimate that is still moving. Table I of the paper.',
    sections: [
      { title: 'Why it matters', paragraphs: [
        'The first paper found that one famous flow stops growing. That could have been luck: a weak flow stops because friction wins. If so, a stronger one might not stop, and somewhere there would be a strength at which it blows up.',
        'So this paper turns the starting swirl down to 0.3 times and up past the original. In this setting that is exactly the same as changing the Reynolds number, the usual measure of how strongly a fluid flows against its friction.',
      ] },
      { title: 'What was measured', table: {
        caption: 'Where the growth stops, by starting swirl',
        head: ['Swirl, times the original', 'Peak growth, extrapolated', 'Is the estimate stable?'],
        rows: [
          ['0.3', '0.64 million', 'yes'],
          ['0.5', '5.8 million', 'yes'],
          ['0.7', '22.5 million', 'yes'],
          ['0.85', '43 million', 'yes'],
          ['0.96', '95 million', 'yes'],
          ['1.0', '183 million', 'still moving'],
          ['1.05', 'not determined', 'no'],
        ],
      } },
      { title: 'What it found', bullets: [
        { lead: 'It stops every time.', text: 'From 0.3 to 1.0 times the original swirl, every grid stops growing at about the same local Reynolds number, 29 to 40.' },
        { lead: 'The climb gets steeper.', text: 'Near the original strength, a little more swirl raises the peak far more than it does lower down.' },
        { lead: 'The shape changes.', text: 'Below about 1.04 times the core flattens as it shrinks. Above it, it rounds up.' },
        { lead: 'Further up, it collapses twice.', text: 'At 1.15 times, the flow peaks, relaxes and collapses again. The second collapse turns over at about 2.3 trillion.' },
      ] },
    ],
    limits: [
      'What happens at every strength. At 1.05 times the original swirl the peak could not be pinned down, and from 1.2 to 1.6 times the runs are inconclusive.',
      'That there is a critical strength, or that there is none.',
      'That fluids never blow up. It is numerical evidence about one family of flows in a cylinder with a wall.',
    ],
    method: 'AI systems did most of the coding, computing and drafting under my direction. I set the questions, required that the decisive predictions be written down before their runs, and I am responsible for the claims. Code, run logs and start states are in the dataset.',
    bibKey: 'pratt2026swirl',
    keywords: ['Navier-Stokes equations', 'Reynolds number', 'axisymmetric flow with swirl', 'collapse geometry', 'numerical simulation'],
    abstract: 'The initial amplitude of Hou’s flow is varied. For amplitudes 0.3 to 1.0 every grid stops growing. The peak law steepens towards 1, where the shape of the collapse changes. At 1.05 the peak is not determined, and at 1.15 the collapse has two stages. None of the results indicates blow-up.',
    next: 'navier-stokes-data',
  },
  {
    slug: 'navier-stokes-data', topic: 'Data and code', kind: 'Dataset',
    plain: 'Everything needed to check both fluid papers',
    formal: 'Code, run logs, saved fields and pre-registration ledgers for two papers on the arrest of Hou’s axisymmetric Navier–Stokes flow',
    metaTitle: 'Navier–Stokes run data and code',
    description: 'Solver code, run logs and saved fields behind two 2026 preprints on Hou’s Navier–Stokes flow. MIT code, CC BY 4.0 data, with DOI.',
    answer: 'One download page holds the solver code, the logs of 414 runs, saved fields, start states and the predictions written down before the runs. The code is under the MIT licence and the data under CC BY 4.0.',
    summary: 'Solver code, run logs, saved fields, and the predictions written down before the runs. Code under MIT, data under CC BY 4.0.',
    date: '2026-12-01', version: '1.0', doi: '10.5281/zenodo.24702762',
    licence: 'MIT (code), CC BY 4.0 (data)', licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sections: [
      { title: 'What’s in it', table: {
        caption: 'Files on Zenodo, 4.26 GB in all',
        head: ['File', 'Size', 'What it holds'],
        rows: [
          ['code.tar.gz', '0.5 MB', 'Both solvers and the analysis scripts'],
          ['ledgers.tar.gz', '0.4 MB', 'Predictions and pass marks, written before the runs'],
          ['runs_logs_p1.tar.gz', '96.3 MB', 'Run logs for the finite-peak paper'],
          ['runs_logs_p2.tar.gz', '1.04 GB', 'Run logs for the swirl paper'],
          ['fields_p1.tar', '2.48 GB', 'Saved flow fields for the finite-peak paper'],
          ['start_states.tar', '651 MB', 'Start states for the second solver'],
        ],
      } },
      { title: 'How to use it', paragraphs: [
        'Unpack all archives into the same folder and run the scripts from there. README.md lists the data and the command behind every table and figure in both papers, and MANIFEST.tsv has a checksum for every file.',
      ] },
    ],
    limits: [
      'That every script runs as it is. They are the ones that made the papers’ numbers, but they have not been run again from the unpacked archive, so a path may need a manual fix.',
      'More than the papers claim. The data is numerical evidence: it shows no blow-up, and it doesn’t prove that there is none.',
      'That everything is CC BY. The annotated manuscript sources in the record are copyright the author, all rights reserved.',
    ],
    bibKey: 'pratt2026nsdata',
    keywords: ['Navier-Stokes equations', 'vorticity growth', 'simulation data'],
    abstract: 'Solver code, run logs, saved fields, start states and pre-registration ledgers behind two 2026 preprints on Hou’s axisymmetric Navier-Stokes flow. Code is under the MIT licence and data under CC BY 4.0.',
    next: 'navier-stokes-finite-peak',
  },
];

export const paper = (slug: string) => {
  const p = papers.find(p => p.slug === slug);
  if (!p) throw new Error('No paper ' + slug);
  return p;
};
export const doiUrl = (p: Paper) => `https://doi.org/${p.doi}`;
export const recordUrl = (p: Paper) => `https://zenodo.org/records/${p.doi.split('.').at(-1)}`;
export const pdfUrl = (file: string) => `/papers/${file}`;

/** The questions people ask, each answered in one or two sentences (on /papers). */
export const shortAnswers = [
  { q: 'Can an AI agent be trusted to save things on its own?', a: 'A check that sees exactly what is being sent helps a lot. In mock apps, one let 100 of 102 planned saves through and nothing unapproved.' },
  { q: 'Can the graders used to train agents be fooled?', a: 'Yes. Two graders paid for wrong work in 27.5% and 23.8% of attack runs before they were fixed.' },
  { q: 'Does Hou’s Navier–Stokes flow blow up?', a: 'My runs say no: growth stops at about 173 million times the start. That is numerical evidence for one flow, not a proof.' },
  { q: 'Can I reuse the data?', a: 'Yes. The fluid data is CC BY 4.0 and the solver code is MIT. The two agent papers are CC BY 4.0.' },
];

const wrapTitle = (t: string) => {
  const lines: string[] = []; let cur = '';
  for (const w of t.split(' ')) { if ((cur + ' ' + w).trim().length > 52) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  return [...lines, cur].join('\n                 ');
};
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
/** A BibTeX entry in plain ASCII, so it pastes into any reference manager. */
export function bibtex(p: Paper) {
  const type = p.kind === 'Technical report' ? 'techreport' : 'misc';
  const title = wrapTitle(p.formal.replace(/’/g, "'").replace(/–/g, '--').replace(/Navier--Stokes/g, '{Navier--Stokes}').replace(/\bHou\b/g, '{Hou}').replace(/\bRL\b/g, '{RL}'));
  const rows: [string, string][] = [
    ['author', '{Pratt, Seth}'], ['title', `{${title}}`],
    ...(type === 'techreport' ? [['institution', '{Decosa}'] as [string, string]] : [['howpublished', '{Zenodo}'] as [string, string]]),
    ['year', `{${p.date.slice(0, 4)}}`], ['month', MONTHS[Number(p.date.slice(5, 7)) - 1]], ['version', `{${p.version}}`],
    ['doi', `{${p.doi}}`], ['url', `{${doiUrl(p)}}`], ['note', `{${p.kind === 'Dataset' ? 'Dataset' : p.kind + ', not peer reviewed'}}`],
  ];
  return `@${type}{${p.bibKey},\n${rows.map(([k, v]) => `  ${k.padEnd(13)}= ${v}`).join(',\n')}\n}`;
}
