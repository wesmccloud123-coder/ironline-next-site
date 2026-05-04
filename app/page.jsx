import Link from 'next/link';
import BottleneckAnimation from '@/components/BottleneckAnimation';

export const metadata = {
  title: 'IronLine Systems | Operational Software, Automation & Systems Strategy',
  description:
    'IronLine Systems builds custom software, automation, and systems integrations that fix broken operations for businesses with 5–75 employees.',
  alternates: { canonical: 'https://ironline.systems' },
  openGraph: {
    title: 'IronLine Systems | Operational Software, Automation & Systems Strategy',
    description:
      'IronLine Systems builds custom software, automation, and systems integrations that fix broken operations for businesses with 5–75 employees.',
    url: 'https://ironline.systems',
    type: 'website',
  },
  twitter: {
    title: 'IronLine Systems | Operational Software, Automation & Systems Strategy',
    description:
      'IronLine Systems builds custom software, automation, and systems integrations that fix broken operations for businesses with 5–75 employees.',
  },
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'IronLine Systems',
  url: 'https://ironline.systems',
  description:
    'IronLine Systems builds custom software, automation, and systems integrations that fix broken operations for businesses with 5–75 employees.',
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'KY',
    addressCountry: 'US',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'wesleym@ironline.systems',
    contactType: 'customer service',
  },
  sameAs: ['https://www.linkedin.com/company/ironline-systems'],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />

      {/* ── Hero ── */}
      <section style={{ padding: '86px 0 54px' }}>
        <div className="container hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.08fr .92fr', gap: '28px', alignItems: 'stretch' }}>
          <div>
            <div className="badge">Operational systems for messy growing businesses</div>
            <h1
              style={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: 'clamp(3rem, 7vw, 5.4rem)',
                lineHeight: '.97',
                letterSpacing: '-.045em',
                margin: '18px 0 18px',
              }}
            >
              Your operations are the bottleneck. We fix that.
            </h1>
            <p style={{ color: 'var(--muted)', fontSize: '1.1rem', maxWidth: '720px', marginBottom: '28px' }}>
              IronLine Systems builds custom software, automation, and systems integrations for growing businesses that have outgrown their patchwork of tools — and are losing time, deals, and money because of it.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '24px' }}>
              <Link href="/contact" className="btn btn-primary">Get a Free Bottleneck Review</Link>
              <Link href="#fit" className="btn btn-secondary">See How We Work</Link>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '24px' }}>
              <div className="proof-pill" style={{ borderRadius: '999px', padding: '10px 14px', background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.07)', color: 'var(--muted)', fontSize: '.92rem' }}>
                Built for businesses losing time to manual work, broken handoffs, and tools that don&apos;t talk to each other
              </div>
              <div className="proof-pill" style={{ borderRadius: '999px', padding: '10px 14px', background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.07)', color: 'var(--muted)', fontSize: '.92rem' }}>
                Custom software · Automation · AI workflows · Systems integration · Web design
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '14px' }}>
              {[
                ['Custom Software', 'Built around how your business actually runs — not what a SaaS template allows. Replace the workarounds your team has normalized.'],
                ['Automation', 'Stop paying people to move data. Automate the repetitive, high-stakes tasks that eat your team\'s time and introduce errors.'],
                ['AI Workflows', 'Practical AI built into your operations — not experiments sitting in a demo, but working systems that reduce load and speed up decisions.'],
                ['Systems Integration', 'Connect your tools so data flows cleanly between them. No more duplicate entry, broken handoffs, or platforms that don\'t talk to each other.'],
                ['Systems Strategy & Audit', 'Diagnose what is actually broken before spending money on the wrong fix. We map your workflow and tell you exactly where to act first.'],
                ['Web Design', 'Sites built to convert and perform — structured around your buyer\'s decision process, not just what looks good in a mockup.'],
              ].map(([title, desc]) => (
                <div key={title} style={{ padding: '16px', borderRadius: '18px', background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.06)' }}>
                  <strong style={{ display: 'block', marginBottom: '4px' }}>{title}</strong>
                  <span style={{ fontSize: '.92rem', color: 'var(--muted)' }}>{desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard card */}
          <div className="card" style={{ padding: '24px', background: 'radial-gradient(circle at top right, rgba(232,101,31,.12), transparent 30%), linear-gradient(180deg,rgba(255,255,255,.03),rgba(255,255,255,.015))' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '16px' }}>
              <div>
                <div className="eyebrow">Operational reality check</div>
                <h3 style={{ marginTop: '10px', fontFamily: '"DM Serif Display", serif', fontSize: '1.6rem' }}>Sound familiar?</h3>
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--success)', fontSize: '.86rem', padding: '6px 10px', borderRadius: '999px', background: 'rgba(143,212,167,.08)', border: '1px solid rgba(143,212,167,.18)', whiteSpace: 'nowrap' }}>
                These are the three places growing businesses lose the most time and revenue
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '14px', margin: '18px 0 14px' }}>
              {[
                ['Leads go cold before your team responds', 'Leads arrive from multiple channels with no unified tracking and no automatic follow-up. By the time a rep acts, the prospect has moved on.', 'You don\'t have a speed problem. You have a systems problem.'],
                ['Work disappears between tools and people', 'Handoffs break because the process lives in someone\'s head, not in the software. Work gets dropped and no one knows until it is already too late.', 'The people are fine. The system is broken.'],
                ['You can\'t trust your own numbers', 'Reporting is scattered across spreadsheets, dashboards, and gut feel. Leadership finds out about problems weeks after they start — when the cost is already baked in.', 'Partial truth leads to expensive decisions.'],
                ['The IronLine outcome', 'Operational control', 'Faster response, cleaner handoffs, reporting you can trust, and systems that scale with you — not against you.'],
              ].map(([small, strong, span]) => (
                <div key={small} style={{ padding: '18px', borderRadius: '18px', background: 'var(--panel2)', border: '1px solid rgba(255,255,255,.06)' }}>
                  <small style={{ display: 'block', color: 'var(--muted)', marginBottom: '8px' }}>{small}</small>
                  <strong style={{ display: 'block', fontSize: '1rem', marginBottom: '6px' }}>{strong}</strong>
                  <span style={{ display: 'block', color: 'var(--muted)', fontSize: '.9rem' }}>{span}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Fit section ── */}
      <section style={{ padding: '94px 0' }} id="fit">
        <div className="container">
          <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 'clamp(2.2rem, 4vw, 3.8rem)', lineHeight: '.97', letterSpacing: '-.045em', marginBottom: '14px' }}>
            IronLine is built for businesses growing faster than their systems
          </h2>
          <p style={{ color: 'var(--muted)', marginBottom: '24px' }}>If any of these describe your situation, you are in the right place.</p>
          <ul style={{ display: 'grid', gap: '10px', paddingLeft: '20px', marginBottom: '32px' }}>
            {[
              'You have 5–75 employees and your operations feel increasingly manual',
              'You are duct-taping tools together and it is starting to cost you',
              'You want solutions built around your workflow, not another SaaS subscription',
              'You need someone who understands operations, not just code',
            ].map((item) => (
              <li key={item} style={{ color: 'var(--muted)' }}>{item}</li>
            ))}
          </ul>
          <Link href="/contact" className="btn btn-primary">Book a 30-min Strategy Call</Link>
        </div>
      </section>

      {/* ── Bottleneck Animation ── */}
      <BottleneckAnimation />

      {/* ── Insights + Case Studies ── */}
      <section style={{ padding: '94px 0' }}>
        <div className="container">
          <div className="eyebrow">Thinking &amp; Results</div>
          <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 'clamp(2.2rem, 4vw, 3.8rem)', lineHeight: '.97', letterSpacing: '-.045em', margin: '18px 0 14px' }}>
            Authority comes from insight and results, not empty claims.
          </h2>
          <p style={{ color: 'var(--muted)', marginBottom: '28px' }}>Read the thinking behind the work — then see the outcomes.</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }}>
            <article className="card" style={{ padding: '28px' }}>
              <div className="eyebrow">Insights</div>
              <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.8rem', lineHeight: '1', margin: '14px 0 10px' }}>Read the thinking behind the work.</h3>
              <p style={{ color: 'var(--muted)', marginBottom: '20px' }}>Operational breakdowns, workflow guides, and systems thinking that helps you build a business that runs tighter.</p>
              <Link href="/insights" className="btn btn-secondary">Go to Insights →</Link>
            </article>
            <article className="card" style={{ padding: '28px' }}>
              <div className="eyebrow">Case Studies</div>
              <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.8rem', lineHeight: '1', margin: '14px 0 10px' }}>Real results, no chest-thumping.</h3>
              <p style={{ color: 'var(--muted)', marginBottom: '20px' }}>Real operational problems, what changed, and what improved. No vague outcomes — just what actually happened and why it mattered.</p>
              <Link href="/case-studies" className="btn btn-secondary">Go to Case Studies →</Link>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
