'use client';
import { useEffect } from 'react';
import { clickEvent, cleanProps, paperOf, SITE, type Tracked } from '@/lib/analytics/events';
import { asksNotToBeTracked, isTeamBrowser } from '@/lib/analytics/team';

// Mounted once in the layout. Without NEXT_PUBLIC_POSTHOG_KEY at build time it does nothing and loads nothing.
// With it: page views and the events in lib/analytics/events.ts, sent through our own address (/ingest, vercel.json).
// PostHog runs in memory only: no cookies, no local or session storage, no session replay, no automatic click capture,
// no surveys, no flags, no person profiles. Do Not Track and Global Privacy Control are respected. /privacy says this
// in plain words; change both together.
const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY || '';
const DEBUG = process.env.NEXT_PUBLIC_POSTHOG_DEBUG === '1';   // also counts on localhost, for testing with a fake key

type Client = { capture: (name: string, props?: Record<string, unknown>, opts?: { transport?: 'sendBeacon' }) => unknown };
let started = false;

export default function AnalyticsRoot() {
  useEffect(() => {
    if (!KEY || started) return;
    const team = isTeamBrowser();   // also takes ?team= off the address
    const live = location.hostname === SITE || location.hostname.endsWith('.' + SITE);
    if (team || asksNotToBeTracked() || !(live || DEBUG)) return;
    started = true;
    let client: Client | null = null;
    const waiting: [Tracked, boolean][] = [];
    const send = (e: Tracked, leaving = false) => {
      if (client) client.capture(e.name, e.props, leaving ? { transport: 'sendBeacon' } : undefined);
      else if (waiting.length < 20) waiting.push([e, leaving]);
    };
    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as Element | null)?.closest?.('a[href]');
      const e = a && clickEvent(a.getAttribute('href')!, location.pathname);
      if (e) send(e, true);
    };
    const onCite = () => send({ name: 'cite_copy', props: { paper: paperOf(location.pathname) ?? '', page: location.pathname } });
    document.addEventListener('click', onClick, { capture: true });
    document.addEventListener('auxclick', onClick, { capture: true });
    window.addEventListener('sp:cite', onCite);
    const paper = paperOf(location.pathname);
    if (paper) send({ name: 'paper_open', props: { paper, page: location.pathname } });
    const load = () => import('posthog-js/dist/module.slim.no-external').then(({ default: posthog }) => {
      posthog.init(KEY, {
        api_host: '/ingest', ui_host: 'https://us.posthog.com',
        persistence: 'memory', person_profiles: 'never', respect_dnt: true,
        autocapture: false, rageclick: false, capture_pageview: false, capture_pageleave: false, capture_heatmaps: false, capture_dead_clicks: false,
        capture_performance: false, capture_exceptions: false, disable_session_recording: true, disable_surveys: true,
        advanced_disable_flags: true, disable_external_dependency_loading: true, mask_personal_data_properties: true,
        opt_out_useragent_filter: DEBUG,   // a test browser is a headless one, which PostHog drops
        before_send: ev => {
          if (!ev?.properties) return ev;
          ev.properties = cleanProps(ev.properties) as typeof ev.properties;
          delete ev.$set; delete ev.$set_once;
          return ev;
        },
      });
      client = posthog as unknown as Client;
      client.capture('$pageview');
      for (const [e, leaving] of waiting.splice(0)) send(e, leaving);
    }).catch(() => { /* counting never breaks the page */ });
    // After the page has settled: the counter is not worth a slower page.
    if ('requestIdleCallback' in window) requestIdleCallback(() => void load(), { timeout: 2500 }); else setTimeout(load, 1200);
  }, []);
  return null;
}
