'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function PortfolioCard({ item, onQuickView }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="portfolio-card card">
      <div
        className={`portfolio-shot${imgError ? ' is-placeholder' : ''}`}
        data-placeholder={item.title}
      >
        {item.featured && <span className="portfolio-flag">Featured</span>}
        {!imgError && item.image && (
          <img
            src={item.image}
            alt={`${item.title} website preview`}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
        <div className="portfolio-shot-overlay">
          <div className="portfolio-shot-meta">
            <span>{item.category}</span>
            <strong>{item.slug}</strong>
          </div>
        </div>
      </div>
      <div className="portfolio-card-body">
        <div className="tag">{item.category}</div>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <div className="list-card-meta">
          {(item.services || []).map((s) => (
            <span key={s} className="pill">{s}</span>
          ))}
        </div>
        <div className="portfolio-actions">
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => onQuickView(item)}
          >
            Quick Preview
          </button>
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function PortfolioModal({ item, onClose }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    document.body.classList.add('modal-open');
    const origTop = `-${window.scrollY}px`;
    document.body.style.top = origTop;

    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);

    return () => {
      const scrollY = parseInt(document.body.style.top || '0') * -1;
      document.body.classList.remove('modal-open');
      document.body.style.top = '';
      window.scrollTo(0, scrollY);
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="portfolio-modal open" aria-hidden="false">
      <div className="portfolio-modal-overlay" onClick={onClose} />
      <div
        className="portfolio-modal-dialog card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="portfolioModalTitle"
      >
        <button
          className="portfolio-modal-close"
          type="button"
          aria-label="Close quick view"
          onClick={onClose}
        >
          ×
        </button>
        <div className="portfolio-modal-content">
          <div className="portfolio-detail-shell">
            <div
              className={`portfolio-detail-shot${imgError ? ' is-placeholder' : ''}`}
              data-placeholder={item.title}
            >
              {!imgError && item.image && (
                <img
                  src={item.image}
                  alt={`${item.title} website preview`}
                  loading="lazy"
                  onError={() => setImgError(true)}
                />
              )}
              <div className="portfolio-shot-overlay">
                <div className="portfolio-shot-meta">
                  <span>{item.category}</span>
                  <strong>{item.slug}</strong>
                </div>
              </div>
            </div>
            <div className="portfolio-detail-copy">
              <div className="portfolio-detail-scroll">
                <div className="tag">{item.category}</div>
                <h2 id="portfolioModalTitle">{item.title}</h2>
                <p>{item.summary}</p>
                <div className="list-card-meta">
                  {(item.services || []).map((s) => (
                    <span key={s} className="pill">{s}</span>
                  ))}
                </div>
              </div>
              <div className="portfolio-actions portfolio-modal-actions">
                {item.liveUrl ? (
                  <a
                    href={item.liveUrl}
                    className="btn btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </a>
                ) : (
                  <span
                    className="btn btn-primary"
                    style={{ opacity: 0.5, cursor: 'default' }}
                  >
                    No Live Demo
                  </span>
                )}
                <button
                  className="btn btn-secondary"
                  type="button"
                  onClick={onClose}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PortfolioGrid({ items }) {
  const [activeItem, setActiveItem] = useState(null);

  const featured = items.filter((i) => i.featured);
  const standard = items.filter((i) => !i.featured);
  const ordered = [...featured, ...standard];

  return (
    <>
      <div className="portfolio-grid">
        {ordered.map((item) => (
          <PortfolioCard key={item.slug} item={item} onQuickView={setActiveItem} />
        ))}
      </div>
      {activeItem && (
        <PortfolioModal item={activeItem} onClose={() => setActiveItem(null)} />
      )}
    </>
  );
}
