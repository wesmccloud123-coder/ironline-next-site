import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllCaseStudies, getCaseStudyBySlug } from '@/lib/articles';

export async function generateStaticParams() {
  const caseStudies = getAllCaseStudies();
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};
  const url = `https://ironline.systems/case-studies/${cs.slug}`;
  return {
    title: cs.title,
    description: cs.summary,
    alternates: { canonical: url },
    openGraph: {
      title: `${cs.title} | IronLine Systems`,
      description: cs.summary,
      url,
      type: 'article',
    },
    twitter: {
      title: `${cs.title} | IronLine Systems`,
      description: cs.summary,
    },
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const url = `https://ironline.systems/case-studies/${cs.slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: cs.title,
    description: cs.summary,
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
    keywords: (cs.tags || []).join(', '),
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
          <div className="badge">{cs.category} | IronLine Systems</div>
          <h1
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 'clamp(2.3rem, 4vw, 3.8rem)',
              lineHeight: '.97',
              letterSpacing: '-.045em',
              margin: '14px 0 16px',
            }}
          >
            {cs.title}
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '1.1rem', marginBottom: '16px' }}>{cs.summary}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {(cs.tags || []).map((tag) => (
              <span key={tag} className="tag" style={{ margin: 0 }}>{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Body + sidebar */}
      <section style={{ paddingBottom: '94px' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 320px', gap: '24px', alignItems: 'start' }}>
          <div className="card" style={{ padding: '30px' }}>
            {/* Result grid */}
            <div className="result-grid">
              <div className="result-box">
                <small>Problem</small>
                <strong>{cs.problem_title}</strong>
                <span>{cs.problem}</span>
              </div>
              <div className="result-box">
                <small>What changed</small>
                <strong>{cs.change_title}</strong>
                <span>{cs.change}</span>
              </div>
              <div className="result-box">
                <small>The result</small>
                <strong>{cs.outcome_title}</strong>
                <span>{cs.outcome}</span>
              </div>
            </div>

            {/* Details */}
            <div className="article-body" style={{ marginTop: '28px' }}>
              {(cs.details || []).map((detail, i) => (
                <p key={i}>{detail}</p>
              ))}
            </div>

            <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,.06)' }}>
              <p style={{ color: 'var(--muted)', marginBottom: '16px' }}>Dealing with a similar problem?</p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn btn-primary">Get a Free Bottleneck Review</Link>
                <Link href="/case-studies" className="btn btn-secondary">See All Case Studies</Link>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside>
            <div className="card sidebar-card">
              <div className="meta-block">
                <p className="meta-label">Category</p>
                <p>{cs.category}</p>
              </div>
              <div className="meta-block">
                <p className="meta-label">Topics</p>
                <div className="tag-row">
                  {(cs.tags || []).map((tag) => (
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
