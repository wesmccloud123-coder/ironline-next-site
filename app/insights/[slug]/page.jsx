import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllArticles, getArticleBySlug } from '@/lib/articles';

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  const url = `https://ironline.systems/insights/${article.slug}`;
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: url },
    openGraph: {
      title: `${article.title} | IronLine Systems`,
      description: article.summary,
      url,
      type: 'article',
    },
    twitter: {
      title: `${article.title} | IronLine Systems`,
      description: article.summary,
    },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const url = `https://ironline.systems/insights/${article.slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    url,
    author: {
      '@type': 'Organization',
      name: 'IronLine Systems',
      url: 'https://ironline.systems',
    },
    publisher: {
      '@type': 'Organization',
      name: 'IronLine Systems',
      url: 'https://ironline.systems',
    },
    keywords: (article.tags || []).join(', '),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero */}
      <section style={{ padding: '86px 0 40px' }}>
        <div className="container" style={{ maxWidth: '780px' }}>
          <div className="badge">{article.category} | IronLine Systems</div>
          <h1
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 'clamp(2.3rem, 4vw, 3.8rem)',
              lineHeight: '.97',
              letterSpacing: '-.045em',
              margin: '14px 0 16px',
            }}
          >
            {article.title}
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '1.1rem', marginBottom: '16px' }}>{article.summary}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {(article.tags || []).map((tag) => (
              <span key={tag} className="tag" style={{ margin: 0 }}>{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Body + sidebar */}
      <section style={{ paddingBottom: '94px' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 320px', gap: '24px', alignItems: 'start' }}>
          {/* Article body */}
          <div className="card" style={{ padding: '30px' }}>
            <div className="article-body">
              {(article.sections || []).map((section) => (
                <div key={section.heading} style={{ marginBottom: '28px' }}>
                  <h2>{section.heading}</h2>
                  {(section.paragraphs || []).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {/* References */}
              {article.references && article.references.length > 0 && (
                <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,.06)' }}>
                  <h2 style={{ fontSize: '1.2rem', marginBottom: '12px' }}>References</h2>
                  <ul style={{ paddingLeft: '0', listStyle: 'none' }}>
                    {article.references.map((ref) => (
                      <li key={ref.label} style={{ marginBottom: '8px', fontSize: '.9rem', color: 'var(--muted)' }}>
                        <a href={ref.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent2)' }}>
                          {ref.label}
                        </a>{' '}
                        — {ref.source}, {ref.year}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,.06)' }}>
                <p>If this sounds like your business, the first step is a conversation.</p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '16px' }}>
                  <Link href="/contact" className="btn btn-primary">Get a Free Bottleneck Review</Link>
                  <Link href="/insights" className="btn btn-secondary">Read More Articles</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside>
            <div className="card sidebar-card">
              <div className="meta-block">
                <p className="meta-label">Category</p>
                <p>{article.category}</p>
              </div>
              <div className="meta-block">
                <p className="meta-label">Topics</p>
                <div className="tag-row">
                  {(article.tags || []).map((tag) => (
                    <span key={tag} className="tag" style={{ margin: 0 }}>{tag}</span>
                  ))}
                </div>
              </div>
              <div className="meta-block">
                <p className="meta-label">Published by</p>
                <p>IronLine Systems</p>
              </div>
              <div className="meta-block">
                <Link href="/contact" className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>
                  Book a Strategy Call
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
