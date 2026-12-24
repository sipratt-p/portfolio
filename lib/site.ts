// Site-wide identity, navigation and contact. Keep this module free of runtime imports:
// scripts/generate-seo.mjs and the tests load it on its own.
export const SITE_NAME = 'Seth Pratt';
export const TITLE = 'Applied AI Product Leader';
export const EMAIL = 'sipratt@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/sethpratt/';
export const GITHUB = 'https://github.com/sipratt-p';
export const ORCID_ID = '0009-0001-3239-1259';
export const ORCID = `https://orcid.org/${ORCID_ID}`;
export const X_URL = 'https://x.com/sethprattsf';
export const EVERDUST = 'https://everdust.ai';
export const EVERDUST_INSTAGRAM = 'https://www.instagram.com/everdustapp/';
export const EVERDUST_TIKTOK = 'https://www.tiktok.com/@everdustapp';
export const DECOSA = 'https://decosa.ai';

/** Each kind of work has one colour everywhere on the site (tokens in app/globals.css). */
export const nav = [
  { href: '/papers', label: 'Papers', color: '--c1', match: ['/papers'] },
  { href: '/writing', label: 'Blog', color: '--c2', match: ['/writing', '/how-i-write'] },
  { href: '/work', label: 'Work', color: '--c3', match: ['/work'] },
  { href: '/lab', label: 'Lab', color: '--c4', match: ['/lab'] },
  { href: '/about', label: 'About', color: '--ink', match: ['/about', '/start', '/resume'] },
] as const;

export const contacts = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, external: false },
  { label: 'LinkedIn', value: 'sethpratt', href: LINKEDIN, external: true },
  { label: 'ORCID', value: ORCID_ID, href: ORCID, external: true },
  { label: 'GitHub', value: 'sipratt-p', href: GITHUB, external: true },
  { label: 'X', value: '@sethprattsf', href: X_URL, external: true },
] as const;

/** The reading path on /start. Times are honest estimates and add up to about 18 minutes. */
export const startHere = [
  { n: '1', label: 'The flagship case study: scribe-bench', prefix: '', href: '/work/scribe-bench', minutes: 9, external: false },
  { n: '2', label: 'coding-agent-bench on GitHub', prefix: 'The repo:', href: 'https://github.com/sipratt-p/coding-agent-bench', minutes: 2, external: true },
  { n: '3', label: 'The same answer scored 17/100, then 97/100', prefix: 'One post:', href: '/writing/local-agent-evaluations', minutes: 4, external: false },
  { n: '4', label: 'Strange Attractors, from the Lab', prefix: 'One visual piece:', href: '/lab/strange-attractors', minutes: 2, external: false },
  { n: '5', label: 'Résumé', prefix: '', href: '/resume', minutes: 1, external: false },
] as const;
