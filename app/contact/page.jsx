import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Book a Free Systems Bottleneck Review',
  description:
    'Book a free 30-minute Systems Bottleneck Review with IronLine Systems. We identify your highest-impact operational fixes — whether you work with us or not.',
  alternates: { canonical: 'https://ironline.systems/contact' },
  openGraph: {
    title: 'Book a Free Systems Bottleneck Review | IronLine Systems',
    description:
      'Book a free 30-minute Systems Bottleneck Review with IronLine Systems. We identify your highest-impact operational fixes.',
    url: 'https://ironline.systems/contact',
  },
  twitter: {
    title: 'Book a Free Systems Bottleneck Review | IronLine Systems',
    description:
      'Book a free 30-minute Systems Bottleneck Review with IronLine Systems.',
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ padding: '86px 0 40px' }}>
        <div className="container" style={{ maxWidth: '780px' }}>
          <div className="badge">Contact | IronLine Systems</div>
          <h1
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 'clamp(3rem, 7vw, 5.4rem)',
              lineHeight: '.97',
              letterSpacing: '-.045em',
              margin: '18px 0 18px',
            }}
          >
            Tell us what&apos;s breaking. We&apos;ll tell you what to fix first.
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '1.1rem' }}>
            Book a free 30-minute Systems Bottleneck Review. No pitch deck, no generic advice. We look at your actual workflow, identify the 2&ndash;3 highest-impact fixes, and give you a clear action plan — whether you work with us or not.
          </p>
        </div>
      </section>

      {/* What to expect */}
      <section style={{ paddingBottom: '24px' }}>
        <div className="container">
          <div className="card" style={{ padding: '28px', maxWidth: '680px' }}>
            <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.8rem', marginBottom: '16px' }}>
              What happens in the review
            </h2>
            <ul className="check-list">
              <li>We walk through your current tools, handoffs, and biggest pain points</li>
              <li>We identify where time and money are leaking and why</li>
              <li>You leave with a clear, prioritized list of what to fix — and in what order</li>
            </ul>
            <p style={{ color: 'var(--muted)', marginTop: '16px' }}>
              Most reviews surface 2&ndash;4 fixes that pay for themselves within 60 days.
            </p>
          </div>
        </div>
      </section>

      {/* Form section */}
      <section style={{ paddingBottom: '94px' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {/* Pain prompts */}
          <article className="card" style={{ padding: '24px' }}>
            <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.4rem', marginBottom: '16px' }}>
              Not sure how to describe it? Start here:
            </h3>
            <ul className="check-list">
              <li>&ldquo;Our leads come in from multiple places and nothing connects them.&rdquo;</li>
              <li>&ldquo;We&apos;re paying staff to move data between systems manually.&rdquo;</li>
              <li>&ldquo;I can&apos;t trust our reporting and I&apos;m making decisions blind.&rdquo;</li>
              <li>&ldquo;Our tools don&apos;t talk to each other and we&apos;re compensating with labor.&rdquo;</li>
            </ul>
          </article>

          {/* Contact form */}
          <article className="card" style={{ padding: '24px' }}>
            <ContactForm />
          </article>
        </div>
      </section>
    </>
  );
}
