// Our own visits don't count. Open any page with ?team=1 once and this browser sends nothing from then on; ?team=0
// turns counting back on. The choice is kept in the browser's local storage (like light/dark), never in a cookie.
export const TEAM_KEY = 'sethpratt-team';

export function isTeamBrowser(): boolean {
  try {
    const url = new URL(location.href), v = url.searchParams.get('team');
    if (v === '1' || v === '0') {
      if (v === '1') localStorage.setItem(TEAM_KEY, '1'); else localStorage.removeItem(TEAM_KEY);
      url.searchParams.delete('team');
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
      if (v === '1') return true;
    }
    return localStorage.getItem(TEAM_KEY) === '1';
  } catch { return false; }
}

/** Do Not Track or Global Privacy Control: the visitor asked not to be counted, so the counter is never loaded. */
export function asksNotToBeTracked(): boolean {
  const n = navigator as Navigator & { globalPrivacyControl?: boolean; msDoNotTrack?: string };
  const dnt = n.doNotTrack ?? n.msDoNotTrack ?? (window as unknown as { doNotTrack?: string }).doNotTrack;
  return dnt === '1' || dnt === 'yes' || n.globalPrivacyControl === true;
}
