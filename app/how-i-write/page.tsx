import { pageMetadata } from '@/lib/seo';
import PageHead from '@/components/portfolio/page-head';

export const metadata = pageMetadata('/how-i-write', 'How I Write These', 'How the notes and case studies on sethpratt.com are made: AI-assisted drafting from experiment records, every number checked against its source, negative results kept, private data left out.');

export default function HowIWrite() {
  return <main id="main">
    <PageHead crumbs={[{ label: 'Blog', href: '/writing' }]} title="How I write these" sub="One note for the whole site, instead of a disclaimer on every page."/>
    <div className="wrap" style={{ paddingBottom: 100 }}>
      <div className="prose">
        <section><h2>Drafting</h2>
          <p>Most pages here are drafted with AI assistance, from my experiment logs, results files, wikis and the public repositories. I decide what each page claims, and I edit it. The same is true of the code: a fleet of AI coding agents does much of the building, against specs and gates I write.</p></section>
        <section><h2>Numbers</h2>
          <p>Every number comes from a recorded run, and each page says which files it came from. Where a page and a source disagree, the source wins and the page is corrected; the correction is noted in that page’s sources box. Intervals are reported when the run produced them, and a difference counts only when its interval excludes zero.</p>
          <p>I don’t re-run experiments for a page unless it says so. The date on a post is when the work was done, not the day I put it online, which is often some weeks later. “Updated” is when its facts changed.</p></section>
        <section><h2>What stays in</h2>
          <ul className="bullets">
            <li>Negative results, retractions and the bugs in my own harnesses.</li>
            <li>Limits, stated plainly: sample sizes, synthetic data, uncalibrated judges.</li>
            <li>For the Lab: what is real physics and what is choreography, and a photosensitivity gate on every render.</li>
          </ul></section>
        <section><h2>What stays out</h2>
          <ul className="bullets">
            <li>Employer-confidential information, private operational data and anyone’s personal data.</li>
            <li>Patient data. Every clinical result here is on public mock or synthetic visits.</li>
            <li>Claims I can’t back with a file: no “researcher” titles, and “discovered” always comes with its caveat.</li>
          </ul></section>
      </div>
    </div>
  </main>;
}
