import Link from 'next/link';

export default function Footer() {
  return (
    <footer
      style={{
        padding: '30px 0 46px',
        borderTop: '1px solid rgba(255,255,255,.06)',
        color: 'var(--muted)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '24px',
          flexWrap: 'wrap',
        }}
      >
        {/* Brand + tagline */}
        <div>
          <strong style={{ color: 'var(--text)' }}>IRONLINE SYSTEMS</strong>
          <br />
          <span style={{ color: 'var(--muted)' }}>
            Operational software. Automation. Systems strategy.
          </span>
          <div style={{ marginTop: '10px', fontSize: '.9rem' }}>
            📍 Kentucky, USA
          </div>
        </div>

        {/* Contact + social */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '.9rem' }}>
          <Link
            href="mailto:wesleym@ironline.systems"
            style={{ color: 'var(--muted)' }}
          >
            wesleym@ironline.systems
          </Link>
          <Link
            href="https://www.linkedin.com/company/ironline-systems"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--muted)' }}
          >
            LinkedIn ↗
          </Link>
        </div>

        {/* Copyright */}
        <div style={{ fontSize: '.88rem' }}>
          © 2026 IronLine Systems. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
