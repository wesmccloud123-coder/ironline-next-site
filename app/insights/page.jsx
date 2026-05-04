import Link from 'next/link';
import { getAllArticles } from '@/lib/articles';

export const metadata = {
  title: 'Operational Automation & Workflow Strategy Guides',
  description:
    'Practical guides on automation, workflow design, systems integration, and building the operational infrastructure your business actually needs — written by practitioners, not content marketers.',
  alternates: { canonical: 'https://ironline.systems/insights' },
  openGraph: {
    title: 'Operational Automation & Workflow Strategy Guides | IronLine Systems',
    description:
      'Practical guides on automation, workflow design, systems integration, and building the operational infrastructure your business actually needs.',
    url: 'https://ironline.systems/insights',
  },
  twitter: {
    title: 'Operational Automation & Workflow Strategy Guides | IronLine Systems',
    description:
      'Practical guides on automation, workflow design, systems integration, and building the operational infrastructure your business actually needs.',
  },
};

export default function InsightsPage() {
  const articles = getAllArticles();

  return (
    <>
      {/* Hero */}
      <section style={{ padding: '86px 0 40px' }}>
        <div className="container" style={{ maxWidth: '780px' }}>
          <div className="badge">Insights | IronLine Systems</div>
          <h1
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 'clamp(3rem, 7vw, 5.4rem)',
              lineHeight: '.97',
              letterSpacing: '-.045em',
              margin: '18px 0 18px',
            }}
          >
            Operational intelligence for growing businesses
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '1.1rem' }}>
            Practical guides on automation, workflow design, systems integration, and building the operational infrastructure your business actually needs — written by practitioners, not content marketers.
          </p>
        </div>
      </section>

      {/* Article list */}
      <section style={{ paddingBottom: '94px' }}>
        <div className="container">
          <div style={{ display: 'grid', gap: '18px' }}>
            {articles.map((article) => (
              <article key={article.slug} className="list-card card">
                <div style={{ maxWidth: '760px' }}>
                  <div className="tag">{article.category}</div>
                  <h3 style={{ fontSize: '1.14rem', marginBottom: '10px' }}>{article.title}</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '.97rem', marginBottom: '12px' }}>{article.summary}</p>
                  <div className="list-card-meta">
                    {(article.tags || []).map((tag) => (
                      <span key={tag} className="pill">{tag}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <Link href={`/insights/${article.slug}`} className="btn btn-primary">
                    Read Article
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
