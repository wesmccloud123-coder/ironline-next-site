import { getPortfolioData } from '@/lib/articles';
import PortfolioGrid from '@/components/PortfolioGrid';

export const metadata = {
  title: 'Custom Software & Automation Projects',
  description:
    'Website design demos, mock projects, and client-style builds from IronLine Systems — built to solve real operational problems, not just look good.',
  alternates: { canonical: 'https://ironline.systems/portfolio' },
  openGraph: {
    title: 'Custom Software & Automation Projects | IronLine Systems',
    description:
      'Website design demos, mock projects, and client-style builds from IronLine Systems.',
    url: 'https://ironline.systems/portfolio',
  },
  twitter: {
    title: 'Custom Software & Automation Projects | IronLine Systems',
    description: 'Built to solve problems, not just look good.',
  },
};

export default function PortfolioPage() {
  const items = getPortfolioData();

  return (
    <>
      {/* Hero */}
      <section style={{ padding: '86px 0 40px' }}>
        <div className="container" style={{ maxWidth: '780px' }}>
          <div className="badge">Portfolio | IronLine Systems</div>
          <h1
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 'clamp(3rem, 7vw, 5.4rem)',
              lineHeight: '.97',
              letterSpacing: '-.045em',
              margin: '18px 0 18px',
            }}
          >
            Built to solve problems, not just look good.
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '1.1rem' }}>
            Every project here was designed around a real operational need — faster workflows, cleaner user experiences, and systems that do the heavy lifting. Browse the work, then see how it applies to your business.
          </p>
        </div>
      </section>

      {/* Intro card */}
      <section style={{ paddingTop: 0, paddingBottom: '24px' }}>
        <div className="container">
          <div
            className="card"
            style={{
              padding: '28px',
              display: 'grid',
              gridTemplateColumns: '1.1fr .9fr',
              gap: '24px',
              alignItems: 'start',
              background:
                'radial-gradient(circle at top right,rgba(232,101,31,.12),transparent 28%),linear-gradient(180deg,rgba(255,255,255,.03),rgba(255,255,255,.015))',
            }}
          >
            <div>
              <div className="eyebrow">What is included</div>
              <h2
                style={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: 'clamp(2rem, 4vw, 3.1rem)',
                  lineHeight: '1',
                  letterSpacing: '-.04em',
                  margin: '18px 0 12px',
                }}
              >
                Custom builds, demos, and client-style projects
              </h2>
              <p style={{ color: 'var(--muted)' }}>
                Click any project to preview the work. Each one includes the problem it was built to solve, the services involved, and a link to the live experience.
              </p>
            </div>
            <div style={{ display: 'grid', gap: '14px' }}>
              {[
                ['Quick Preview', 'See the scope, service tags, and screenshots without leaving the page.'],
                ['Live Demo', 'Open the full project in a new tab for the complete experience.'],
                ['Clear context', 'Every project shows what it was built for, not just what it looks like.'],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  style={{
                    padding: '18px',
                    borderRadius: '18px',
                    background: 'rgba(255,255,255,.03)',
                    border: '1px solid rgba(255,255,255,.06)',
                  }}
                >
                  <strong style={{ display: 'block', marginBottom: '6px' }}>{title}</strong>
                  <span style={{ color: 'var(--muted)', fontSize: '.95rem' }}>{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section style={{ paddingBottom: '94px' }}>
        <div className="container">
          <PortfolioGrid items={items} />
        </div>
      </section>
    </>
  );
}
