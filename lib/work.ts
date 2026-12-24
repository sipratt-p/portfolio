// The Work index: every piece of evidence, filterable by topic. Self-contained (no runtime imports).
export type WorkTopic = 'Computer use' | 'Evals' | 'Agents' | 'Inference' | 'Products';
export type WorkLink = { label: string; href: string };
export type WorkItem = {
  slug: string; title: string; topics: WorkTopic[]; date: string; kicker: string;
  summary: string; chips: string[]; links: WorkLink[]; primary: string;
  status?: string; flagship?: boolean; note?: string;
};

export const workTopics: WorkTopic[] = ['Computer use', 'Evals', 'Agents', 'Inference', 'Products'];

export const workItems: WorkItem[] = [
  {
    slug: 'approval-checks', title: 'Approval checks for AI agents that write', topics: ['Computer use', 'Evals'], date: '2026-12', kicker: 'Computer use · Paper',
    summary: 'A last check before an agent saves anything in business software: compare everything about to be sent with the plan. It let correct work through and nothing unapproved, in mock apps.',
    chips: ['100 of 102 planned saves', '0 unapproved'],
    primary: '/papers/approval-gates',
    links: [{ label: 'The paper', href: '/papers/approval-gates' }, { label: 'DOI', href: 'https://doi.org/10.5281/zenodo.25511618' }],
  },
  {
    slug: 'grader-red-team', title: 'Attacking the grader before training the agent', topics: ['Computer use', 'Evals'], date: '2026-12', kicker: 'Computer use · Paper',
    summary: 'Agents in training are paid by a grader. I attacked two of them first, a web app and a tax form. They paid for wrong work in about a quarter of attack runs, and after the fixes in none.',
    chips: ['27.5% → 0 on the web app', '23.8% → 0 on the tax form'],
    primary: '/papers/grader-red-team',
    links: [{ label: 'The paper', href: '/papers/grader-red-team' }, { label: 'DOI', href: 'https://doi.org/10.5281/zenodo.25511146' }],
  },
  {
    slug: 'decosa-cu', title: 'decosa-cu: a browser engine that stops before the commit', topics: ['Computer use', 'Agents'], date: '2026-09', kicker: 'Computer use · Open source',
    summary: 'An open-source engine for web agents. It drives a browser with any OpenAI-compatible model, and a click that pays, sends, deletes or signs waits for a person. A small open model helps spot those clicks.',
    chips: ['Apache-2.0', 'works with local models'],
    primary: 'https://github.com/sethclawd-prog/decosa-cu',
    links: [{ label: 'Code', href: 'https://github.com/sethclawd-prog/decosa-cu' }, { label: 'The commit detector', href: '/work/models#commit-detector' }],
  },
  {
    slug: 'agent-browsers', title: 'A swarm of agents, each with its own browser', topics: ['Computer use', 'Agents'], date: '2026-12', kicker: 'Computer use · Agents',
    summary: 'How my agents went from taking turns on my screen to working side by side in headless browsers and a virtual Mac, and what that does for output.',
    chips: ['4 browsers in 1.4 s', '36 side by side on the busiest day'],
    primary: '/writing/agents-with-their-own-browsers',
    links: [{ label: 'The post', href: '/writing/agents-with-their-own-browsers' }],
  },
  {
    slug: 'fresh-eyes', title: 'AI testers with fresh eyes', topics: ['Computer use', 'Evals'], date: '2026-11', kicker: 'Computer use · Product testing',
    summary: 'After every fix, an agent that has never seen the app picks up a phone, a headset or a TV remote and tries to use it. Each round shows what a first-time user would meet.',
    chips: ['iPhone: 12 touches → 4', 'Apple TV: 14 presses → 2'],
    primary: '/writing/ai-testers-with-fresh-eyes',
    links: [{ label: 'The post', href: '/writing/ai-testers-with-fresh-eyes' }],
  },
  {
    slug: 'scribe-bench', flagship: true, title: 'scribe-bench: when ROUGE goes up and the notes get worse', topics: ['Evals'], date: '2026-09', kicker: 'Flagship · Evals',
    summary: 'A benchmark for ambient clinical documentation: seven speech recognizers, note generation, a LoRA fine-tune and a claim-level verifier, on open mock consultations.',
    chips: ['ROUGE-L +8.6', '+0.11 misattributions/note', 'verifier 98.7–99.6%'],
    primary: '/work/scribe-bench',
    links: [{ label: 'Case study', href: '/work/scribe-bench' }, { label: 'Every result', href: '/writing/ambient-clinical-documentation-open-weights' }],
  },
  {
    slug: 'models', title: 'Open models: verifiers and readers, mostly trained on planted errors', topics: ['Evals'], date: '2026-09', kicker: 'Evals · Synthetic data',
    summary: 'Eleven Apache-2.0 models on Hugging Face for checking notes, tables, citations, translations and agent clicks. Each has held-out results, a 27B baseline where there is one, and its measured limits.',
    chips: ['11 open models', 'details caught 73.5% → 94.0%'],
    primary: '/work/models',
    links: [{ label: 'The models', href: '/work/models' }, { label: 'Hugging Face', href: 'https://huggingface.co/decosaai' }],
  },
  {
    slug: 'decosa', title: 'Decosa: AI tools that do one job and show their work', topics: ['Products', 'Evals'], date: '2026-10', kicker: 'Products · My company',
    summary: 'My applied-AI company: 86 tools on open models, with each tool’s accuracy, cost and time published with its caveats. Self-host on request; the hosted service is paused before launch.',
    chips: ['86 tools · 69 scored held out', 'self-host on request'],
    primary: '/work/decosa',
    links: [{ label: 'Project', href: '/work/decosa' }, { label: 'decosa.ai', href: 'https://decosa.ai' }, { label: 'Open models', href: '/work/models' }],
  },
  {
    slug: 'everdust', title: 'Everdust', topics: ['Products'], date: '2026-10', kicker: 'Products · Shipped',
    summary: 'A particle universe simulator with more than 170 worlds, hands-on games and 22 narrated science stories, where every world is a live simulation. Free to download on iPhone, iPad, Mac, Apple TV, Apple Vision Pro, Android and Meta Quest. In its first week of reels, October 13–18, 2026, 21 Instagram reels drew 3.17M views.',
    chips: ['Out on seven platforms', '2,000+ people a month', '4.6 stars, 15 ratings', '3.17M reel views in week one'],
    primary: '/work/everdust',
    links: [{ label: 'Project', href: '/work/everdust' }, { label: 'everdust.ai', href: 'https://everdust.ai' }, { label: 'App Store', href: 'https://apps.apple.com/us/app/everdust-space-science-games/id6818004038' }, { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=ai.decosa.everdust' }, { label: 'Instagram', href: 'https://www.instagram.com/everdustapp/' }, { label: 'TikTok', href: 'https://www.tiktok.com/@everdustapp' }, { label: 'The Lab', href: '/lab' }],
  },
  {
    slug: 'video-evals', title: 'When the lip-sync score picked the worse take', topics: ['Evals', 'Agents'], date: '2026-08', kicker: 'Evals · Video',
    summary: 'Measurement gates for AI-generated video: why ranking takes on SyncNet alone rewarded mouth noise, and the tiered suite that now checks every render.',
    chips: ['4 tiers · 54 checks', '26 of 59 clips: extra speech'],
    primary: '/work/video-evals',
    links: [{ label: 'Case study', href: '/work/video-evals' }, { label: 'Code', href: 'https://github.com/sipratt-p/video-rsi' }],
  },
  {
    slug: 'coding-agent-bench', title: 'coding-agent-bench', topics: ['Evals', 'Agents'], date: '2026-09', kicker: 'Evals · Agents',
    summary: '82 scored runs of local models and agent harnesses on a fixed task set, and the grading bugs that had to be fixed before any number meant anything.',
    chips: ['82 runs · task set v4', 'grading bug: 17 → 97/100'],
    primary: '/writing/local-agent-evaluations',
    links: [{ label: 'Notes', href: '/writing/local-agent-evaluations' }, { label: 'Code', href: 'https://github.com/sipratt-p/coding-agent-bench' }],
  },
  {
    slug: 'live-copilot', title: 'From benchmark to a live visit copilot', topics: ['Agents', 'Evals'], date: '2026-09', kicker: 'Agents · Evals',
    summary: 'The scribe-bench pipeline turned into a live copilot that listens to a visit, suggests questions, and drafts a cited note and EHR fields for review. Measured on synthetic visits only.',
    chips: ['speaker labels 99.71%', '0/419 wrong EHR fields', '~$0.07 per visit'],
    primary: '/work/scribe-bench#copilot',
    note: 'Synthetic visits only; no real patients.',
    links: [{ label: 'In the case study', href: '/work/scribe-bench#copilot' }],
  },
  {
    slug: 'serving-kits', title: 'Serving 100B+ open models on two workstation GPUs', topics: ['Inference'], date: '2026-09', kicker: 'Inference',
    summary: 'NVFP4 and FP8, expert offload and speculative decoding on 2× RTX PRO 6000 Blackwell and a Mac Studio, with the traps written down. Three public recipe repos.',
    chips: ['MTP depth 4: 113.9 → 242.5 tok/s', 'DeepSeek kit built on hikari’s work'],
    primary: '/writing/local-model-performance-engineering',
    links: [{ label: 'Notes', href: '/writing/local-model-performance-engineering' }, { label: 'blackwell-serving-kit', href: 'https://github.com/sipratt-p/blackwell-serving-kit' }, { label: 'dsv4-flash-nvfp4-sm120', href: 'https://github.com/sipratt-p/dsv4-flash-nvfp4-sm120' }, { label: 'omlx-dualane-recipe', href: 'https://github.com/sipratt-p/omlx-dualane-recipe' }],
  },
  {
    slug: 'ai-playtesters', title: 'A game tuned by AI playtesters', topics: ['Agents', 'Evals'], date: '2026-10', kicker: 'Agents · Product',
    summary: 'A Handful, a VR physics game, went through 21 revisions scored each round by cold-play AI tester panels and scripted bots. The panel plateaued short of its target, and we say so.',
    chips: ['panel 5.11 → 7.72', 'target 8.5, not reached'],
    primary: '/lab/step-inside#a-handful',
    links: [{ label: 'In the Lab', href: '/lab/step-inside#a-handful' }, { label: 'Notes', href: '/writing/tuning-a-game-with-ai-playtesters' }],
  },
  {
    slug: 'refusal-ablation', title: 'Refusal ablation, measured', topics: ['Evals'], date: '2026-09', kicker: 'Evals · Model adaptation',
    summary: 'Refusal-direction ablation on a mixture-of-experts model with a matched benign set and a capability gate, plus an A/B of a community “abliterated” upload.',
    chips: ['refusals 10–11/12 → 0', 'coding 489/500, as base'],
    primary: '/writing/refusal-ablation-measured',
    links: [{ label: 'Notes', href: '/writing/refusal-ablation-measured' }, { label: 'Code', href: 'https://github.com/sipratt-p/refusal-ablation-eval' }],
  },
  {
    slug: 'confidential-research-platform', title: 'Confidential Research Platform', topics: ['Products', 'Evals'], date: '2026-09', kicker: 'Products · Privacy',
    summary: 'A local, encrypted AI assistant with private search over Tor or your own VPN, tested end to end from clean installs with packet captures.',
    chips: ['584 tests', '32-case model benchmark'],
    primary: '/writing/private-local-ai-assistant',
    links: [{ label: 'Notes', href: '/writing/private-local-ai-assistant' }, { label: 'Code', href: 'https://github.com/sipratt-p/confidential-research-platform' }],
  },
  {
    slug: 'cue', title: 'Cue', topics: ['Products'], date: '2026-09', kicker: 'Products · Audio ML',
    summary: 'A mixtape app for iPhone and an open engine that finds where each song starts inside a DJ mix, scored against DJ-published timestamps.',
    chips: ['99/190 starts within 10 s'],
    primary: '/work/cue',
    links: [{ label: 'Project', href: '/work/cue' }, { label: 'cue-engine', href: 'https://github.com/sipratt-p/cue-engine' }],
  },
  {
    slug: 'autotalent', title: 'AutoTalent', topics: ['Products', 'Agents'], date: '2026-09', kicker: 'Products · Agents',
    summary: 'Agentic recruiting: candidate search agents, MCP integrations, and workflows for outreach and pipeline management, with recruiters in control of decisions.',
    chips: ['web · CLI · MCP'],
    primary: '/work/autotalent',
    links: [{ label: 'Project', href: '/work/autotalent' }, { label: 'autotalent.ai', href: 'https://autotalent.ai' }, { label: 'Tuning notes', href: '/writing/tuning-autotalent' }],
  },
  {
    slug: 'drgrey-ai', title: 'Winnowleaf', topics: ['Products'], date: '2026-10', kicker: 'Products · Shipped',
    summary: 'An evidence-focused research tool for exploring supplements, clinical studies and health topics, with evidence grading.',
    chips: ['live', 'evidence grading'],
    primary: '/work/drgrey-ai',
    links: [{ label: 'Project', href: '/work/drgrey-ai' }, { label: 'winnowleaf.com', href: 'https://winnowleaf.com' }],
  },
  {
    slug: 'elmoseo', title: 'ElmoSEO', topics: ['Products'], date: '2026-10', kicker: 'Products · Shipped',
    summary: 'An SEO service for the age of AI search. Live, with paying customers.',
    chips: ['live · paying customers'],
    primary: 'https://elmoseo.com',
    links: [{ label: 'elmoseo.com', href: 'https://elmoseo.com' }],
  },
  {
    slug: 'create', title: 'Create', topics: ['Products', 'Agents'], date: '2026-10', kicker: 'Products · Agents',
    summary: 'Describe a world, get a playable simulation: a language model writes a recipe from registered physics primitives, and a validator checks it before it runs.',
    chips: ['20/20 playable in our eval', '~$0.29 per game'],
    primary: 'https://everdust.ai',
    links: [{ label: 'everdust.ai', href: 'https://everdust.ai' }, { label: 'Notes', href: '/writing/create-constrained-generation' }],
  },
];
