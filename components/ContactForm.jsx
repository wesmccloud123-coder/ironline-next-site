'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    const form = e.target;
    const data = {
      name: form.name.value,
      company: form.company.value,
      email: form.email.value,
      need: form.need.value,
      message: form.message.value,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || 'Server error');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'Unknown error');
    }
  }

  return (
    <form id="contactForm" onSubmit={handleSubmit}>
      <div className="form-grid" style={{ marginBottom: '14px' }}>
        <div className="input-group">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" required />
        </div>
        <div className="input-group">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" />
        </div>
      </div>
      <div className="form-grid" style={{ marginBottom: '14px' }}>
        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required />
        </div>
        <div className="input-group">
          <label htmlFor="need">What do you need help with?</label>
          <select id="need" name="need">
            <option>Custom Software Development</option>
            <option>Automation &amp; AI Workflows</option>
            <option>Systems Integration</option>
            <option>Systems Strategy / Audit</option>
            <option>Website Design / Development</option>
          </select>
        </div>
      </div>
      <div className="input-group" style={{ marginBottom: '18px' }}>
        <label htmlFor="message">What is breaking?</label>
        <textarea id="message" name="message" required />
      </div>

      <button
        className="btn btn-primary"
        type="submit"
        disabled={status === 'sending'}
        style={{ opacity: status === 'sending' ? 0.7 : 1 }}
      >
        {status === 'sending' ? 'Sending…' : 'Send My Inquiry'}
      </button>

      {status === 'success' && (
        <p style={{ marginTop: '14px', color: 'var(--success)' }}>
          Got it — we&apos;ll be in touch within one business day.
        </p>
      )}
      {status === 'error' && (
        <p style={{ marginTop: '14px', color: 'var(--accent)' }}>
          Something went wrong. Please email us directly at{' '}
          <a href="mailto:wesleym@ironline.systems" style={{ color: 'var(--accent2)' }}>
            wesleym@ironline.systems
          </a>{' '}
          and we&apos;ll get back to you within one business day.
          {errorMsg && <span style={{ display: 'block', fontSize: '.85rem', marginTop: '4px', color: 'var(--muted)' }}>{errorMsg}</span>}
        </p>
      )}
    </form>
  );
}
