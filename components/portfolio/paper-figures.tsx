import type { Paper } from '@/lib/papers';

// Small charts for the papers. Every number is in the paper: gates in Sections 3 and 5.3, graders in Section 5.1,
// peak in Table IV, swirl in Table I. Colours follow the light/dark tokens.

/** Planned saves that went through, before and after (approval gates). */
export function GateBars() {
  const rows = [{ name: 'First version', n: 18, of: 116, low: true }, { name: 'Final version', n: 100, of: 102, low: false }];
  return <div className="hb">{rows.map(r => <div key={r.name}>
    <div><span>{r.name}</span><b>{r.n} of {r.of}</b></div>
    <div className="track" aria-hidden="true"><span className={r.low ? 'lo' : undefined} style={{ width: `${(100 * r.n / r.of).toFixed(1)}%` }}/></div>
  </div>)}</div>;
}

const Svg = ({ label, children }: { label: string; children: React.ReactNode }) =>
  <svg viewBox="0 0 340 178" role="img" aria-label={label} fontFamily="var(--sans)" fontSize="15">{children}</svg>;

function GraderChart() {
  const bars = [{ x: 14, v: 27.5, c: 'var(--link)' }, { x: 66, v: 2.5, c: 'var(--link)' }, { x: 118, v: 0, c: 'var(--link)' }, { x: 190, v: 23.8, c: 'var(--hot)' }, { x: 242, v: 2.1, c: 'var(--hot)' }, { x: 294, v: 0, c: 'var(--hot)' }];
  return <Svg label="Share of attack runs paid for wrong work. Web app: 27.5% at first, 2.5% after one fix, then zero. Tax form: 23.8% at first, 2.1% after one fix, then zero.">
    <line x1="8" x2="332" y1="138" y2="138" stroke="var(--line-strong)" strokeWidth="1.5"/>
    {bars.map((b, i) => <g key={b.x}>
      {b.v > 0 && <rect x={b.x} y={138 - b.v * 4} width="44" height={b.v * 4} fill={b.c}/>}
      <text x={b.x + 22} y={138 - b.v * 4 - 7} textAnchor="middle" fontWeight="600" fill="var(--ink)">{b.v}%</text>
      <text x={b.x + 22} y="156" textAnchor="middle" fill="var(--muted)">{['first', 'fix 1', 'last'][i % 3]}</text>
    </g>)}
    <text x="88" y="175" textAnchor="middle" fill="var(--muted)">web app</text><text x="264" y="175" textAnchor="middle" fill="var(--muted)">tax form</text>
  </Svg>;
}

/** Growth of the maximum vorticity, units of 100 million, by grid size (logarithmic). */
function PeakChart() {
  const pts: [number, number][] = [[256, .36979], [384, .78779], [512, 1.0374], [768, 1.3837], [1024, 1.5292], [1536, 1.6487], [2048, 1.7011], [3072, 1.732]];
  const x = (n: number) => 44 + 276 * Math.log2(n / 256) / Math.log2(12), y = (v: number) => 150 - 64 * v;
  return <Svg label="Peak growth for eight grid sizes. It climbs from 0.37 to 1.73 hundred million and levels off just under the 1.76 to 1.79 found by a second solver.">
    {[0, 1, 2].map(v => <g key={v}><line x1="36" x2="328" y1={y(v)} y2={y(v)} stroke="var(--line)"/><text x="29" y={y(v) + 5} textAnchor="end" fill="var(--muted)">{v}</text></g>)}
    <rect x="36" width="292" y={y(1.79)} height={y(1.76) - y(1.79) + 1} fill="var(--hot)"/>
    <text x="40" y="17" fill="var(--ink)">Second method: 1.76 to 1.79</text>
    <polyline fill="none" stroke="var(--link)" strokeWidth="2" strokeLinejoin="round" points={pts.map(([n, v]) => `${x(n).toFixed(1)},${y(v).toFixed(1)}`).join(' ')}/>
    {pts.map(([n, v]) => <circle key={n} cx={x(n).toFixed(1)} cy={y(v).toFixed(1)} r="4.5" fill="var(--link)" stroke="var(--ground)" strokeWidth="2"/>)}
    <text x="326" y="64" textAnchor="end" fontWeight="600" fill="var(--ink)">1.73</text>
    {[['44', '256'], ['166', '768'], ['243', 'finer grid'], ['316', '3,072']].map(([px, t]) => <text key={t} x={px} y="172" textAnchor="middle" fill="var(--muted)">{t}</text>)}
  </Svg>;
}

/** Extrapolated peak growth by starting swirl, logarithmic scale. */
function SwirlChart() {
  const pts: [number, number][] = [[.3, 6.36e5], [.4, 2.29e6], [.5, 5.81e6], [.6, 1.22e7], [.7, 2.25e7], [.85, 4.33e7], [.92, 6.57e7], [.96, 9.53e7], [1, 1.83e8]];
  const x = (a: number) => 52 + 262 * (a - .3) / .7, y = (p: number) => 128.7 - 42.7 * (Math.log10(p) - 6);
  return <Svg label="Peak growth against starting swirl on a log scale. It rises from about 640 thousand at 0.3 to 183 million at 1.0, more steeply near 1.0.">
    {([['1M', 1e6], ['10M', 1e7], ['100M', 1e8]] as const).map(([t, v]) => <g key={t}><line x1="44" x2="328" y1={y(v)} y2={y(v)} stroke="var(--line)"/><text x="38" y={y(v) + 5} textAnchor="end" fill="var(--muted)">{t}</text></g>)}
    <polyline fill="none" stroke="var(--link)" strokeWidth="2" strokeLinejoin="round" points={pts.map(([a, p]) => `${x(a).toFixed(1)},${y(p).toFixed(1)}`).join(' ')}/>
    {pts.map(([a, p]) => <circle key={a} cx={x(a).toFixed(1)} cy={y(p).toFixed(1)} r="4.5" fill={a === 1 ? 'var(--ground)' : 'var(--link)'} stroke={a === 1 ? 'var(--link)' : 'var(--ground)'} strokeWidth="2"/>)}
    <text x="302" y="29" textAnchor="end" fill="var(--ink)">183M, still settling</text>
    {[['52', '0.3'], ['126.9', '0.5'], ['201.7', '0.7'], ['258', 'more swirl'], ['318', '1.0']].map(([px, t]) => <text key={t} x={px} y="172" textAnchor="middle" fill="var(--muted)">{t}</text>)}
  </Svg>;
}

export default function PaperFigure({ id }: { id: NonNullable<Paper['figure']> }) {
  switch (id) {
    case 'gates': return <GateBars/>;
    case 'graders': return <GraderChart/>;
    case 'peak': return <PeakChart/>;
    case 'swirl': return <SwirlChart/>;
  }
}
