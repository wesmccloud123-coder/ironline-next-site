'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/insights', label: 'Insights' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/contact', label: 'Contact' },
];

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          height: 'var(--nav)',
          backdropFilter: 'blur(12px)',
          background: 'rgba(10,12,15,.76)',
          borderBottom: '1px solid rgba(255,255,255,.06)',
        }}
      >
        <div
          className="container"
          style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
          }}
        >
          <Link
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontWeight: 800,
              letterSpacing: '.04em',
            }}
          >
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 800,
                color: 'var(--accent2)',
                border: '1px solid rgba(232,101,31,.32)',
                background: 'linear-gradient(145deg, rgba(232,101,31,.18), rgba(255,255,255,.02))',
              }}
            >
              IL
            </div>
            <div>IRONLINE SYSTEMS</div>
          </Link>

          {/* Desktop nav */}
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '24px',
              color: 'var(--muted)',
              fontSize: '.95rem',
            }}
            className="desktop-nav"
          >
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                style={{
                  color:
                    pathname === href ||
                    (href !== '/' && pathname.startsWith(href))
                      ? 'var(--text)'
                      : 'var(--muted)',
                }}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link href="/contact" className="btn btn-primary" style={{ fontSize: '.9rem', padding: '10px 18px' }}>
              Book a Strategy Call
            </Link>
            <button
              className="menu-btn"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,.08)',
                background: 'rgba(255,255,255,.02)',
                color: 'var(--text)',
                cursor: 'pointer',
                fontSize: '1.2rem',
              }}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 'var(--nav) 0 auto 0',
            background: 'rgba(10,12,15,.98)',
            borderBottom: '1px solid rgba(255,255,255,.06)',
            padding: '18px 1rem 22px',
            zIndex: 99,
          }}
        >
          <div
            className="container"
            style={{ display: 'grid', gap: '12px' }}
          >
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                style={{
                  padding: '14px 16px',
                  borderRadius: '14px',
                  background: 'rgba(255,255,255,.03)',
                  border: '1px solid rgba(255,255,255,.06)',
                  display: 'block',
                }}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="btn btn-primary"
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'center',
                marginTop: '4px',
              }}
            >
              Get a Free Bottleneck Review
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 821px) { .menu-btn { display: none !important; } }
        @media (max-width: 820px) { .desktop-nav, .desktop-nav + * { display: none !important; } }
      `}</style>
    </>
  );
}
