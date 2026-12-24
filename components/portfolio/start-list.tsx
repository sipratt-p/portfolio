import { startHere } from '@/lib/site';
import { link, NewTab } from './smart-link';
/** The five-step reading path, shared by /start and /about. */
export default function StartList() {
  return <ol>{startHere.map(s => <li key={s.n}>
    <a {...link(s.href)}>
      <span className="i">{s.n}</span>
      <span className="st">{s.prefix && <span className="m">{s.prefix} </span>}{s.label}<NewTab href={s.href}/></span>
      <span className="min">{s.minutes} min</span>
    </a>
  </li>)}</ol>;
}
export const startMinutes = startHere.reduce((n, s) => n + s.minutes, 0);
