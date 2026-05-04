import Link from 'next/link';
import { getAllCaseStudies } from '@/lib/articles';

export const metadata = {
  title: 'Client Results & Operational Case Studies',
  description:
    "Real operational problems, what changed, and what improved. No vague outcomes — just what actually happened and why it mattered.",
  alternates: { canonical: 'https://ironline.systems/case-studies' },
  openGraph: {
    title: 'Client Results & Operational Case Studies | IronLine Systems',
    description: "Real operational problems, what changed, and what improved. No vague outcomes — just what actually happened and why it mattered.",
    url: 'https://ironline.systems/case-studies',
  },
  twitter: {
    title: 'Client Results & Operational Case Studies | IronLine Systems',
    description: "Real operational problems, what changed, and what improved.",
  },
};

export default function CaseStudiesPage() {
  const caseStudies = getAllCaseStudies();

  return (
    <>
      <section style={{ padding: '86px 0 40px' }}>
        <div className="container" style={{ maxWidth: '780px' }}>
          <div className="badge">Case Studies | IronLine Systems</div>
          <h1
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 'clamp(3rem, 7vw, 5.4rem)',
              lineHeight: '.97',
              letterSpacing: '-.045em',
              margin: '18px 0 18px',
            }}
          >
            Real problems. Real fixes. Measurable results.
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '1.1rem' }}>
            These are the operational changes we&apos;ve helped businesses make — the specific problem, how we approached it, and what improved. No vague outcomes, no chest-thumping.
          </p>
        </div>
      </section>

      <section style={{ paddingBottom: '94px' }}>
        <div className="container">
          <div style={{ display: 'grid', gap: '18px' }}>
            {caseStudies.map((cs) => (
              <article key={cs.slug} className="list-card card">
                <div style={{ maxWidth: '760px' }}>
                  <div className="tag">{cs.category}</div>
                  <h3 style={{ fontSize: '1.14rem', marginBottom: '10px' }}>{cs.title}</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '.97rem', marginBottom: '12px' }}>{cs.summary}</p>
                  <div className="list-card-meta">
                    {(cs.tags || []).map((tag) => (
                      <span key={tag} className="pill">{tag}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <Link href={`/case-studies/${cs.slug}`} className="btn btn-primary">
                    View Case
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
