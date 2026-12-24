import { pageMetadata } from '@/lib/seo';
import PageHead from '@/components/portfolio/page-head';
import SmartLink from '@/components/portfolio/smart-link';
import { EMAIL } from '@/lib/site';

export const metadata = pageMetadata('/privacy', 'Privacy: what this site counts', 'What sethpratt.com counts and what it doesn’t: pages opened and a few clicks. No cookies, no recordings, no profiles, and Do Not Track is respected.');

export default function Privacy() {
  return <main id="main">
    <PageHead title="What this site counts" sub="Which pages people open and a few clicks, to see what is useful. No cookies, no recordings, and nothing you type."/>
    <div className="wrap" style={{ paddingBottom: 100 }}>
      <div className="prose">
        <section><h2>What is counted</h2>
          <ul className="bullets">
            <li>Each page you open.</li>
            <li>Opening a paper’s page, and clicks on its PDF or DOI.</li>
            <li>Copying a paper’s citation.</li>
            <li>Clicks on links to my products, and on my email address. The address you write from is not part of it.</li>
          </ul>
          <p style={{ marginTop: 14 }}>With each of these come the page’s address, the name of the site that sent you, your browser, device type, screen size, language and time zone, and the country, region or city that your IP address points to.</p></section>
        <section><h2>What isn’t</h2>
          <ul className="bullets">
            <li>No cookies, and no code that follows you to other sites.</li>
            <li>No recording of your visit, your mouse or your screen.</li>
            <li>No profile of you. Each page load gets a random number that is kept in memory and gone when you leave the page, so two visits can’t be joined.</li>
            <li>No search words or full addresses of the pages you came from.</li>
          </ul></section>
        <section><h2>Who sees it</h2>
          <p>The counting is done by <SmartLink className="" href="https://posthog.com/privacy">PostHog</SmartLink> on servers in the United States, working for me. The site is hosted by <SmartLink className="" href="https://vercel.com/legal/privacy-policy">Vercel</SmartLink>. Both receive your IP address with each request, as any website does. I look at totals, and don’t sell or share them.</p></section>
        <section><h2>How to stay out</h2>
          <p>If your browser sends Do Not Track or Global Privacy Control, the counter is never loaded. You can also add <code>?team=1</code> to any address on this site once: from then on that browser isn’t counted.</p></section>
        <section><h2>What stays in your browser</h2>
          <p>Your choice of light or dark, and the note that you don’t want to be counted if you made one. Both stay on your device.</p></section>
        <section><h2>Questions</h2>
          <p>Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Links to other sites, such as Everdust and Decosa, lead to pages with their own privacy notes.</p></section>
      </div>
    </div>
  </main>;
}
