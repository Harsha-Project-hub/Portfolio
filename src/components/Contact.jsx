import React, { useState } from 'react'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('harshavardhan752003@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section id="contact" style={{ padding: '8rem 2rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
          05 / Contact
        </p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.8rem, 6vw, 5rem)', fontWeight: 400, lineHeight: 1.1, marginBottom: '1.5rem' }}>
          Let's build something <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>great</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '500px', margin: '0 auto 3rem' }}>
          I'm currently open to Software Engineer, Data Analyst, and Analyst roles.
          Whether you have a project in mind or just want to connect — my inbox is open.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <a href="mailto:harshavardhan752003@gmail.com" className="btn-glow btn-primary" style={{ textDecoration: 'none' }}>
            Send Email
          </a>
          <button onClick={copyEmail} className="btn-glow btn-outline">
            {copied ? '✓ Copied!' : 'Copy Email'}
          </button>
        </div>

        <div style={{ marginBottom: '4rem' }}>
          <a
            href="/Harshavardhan_Resume.pdf"
            download="Harshavardhan_Resume.pdf"
            className="btn-glow btn-download"
            style={{ textDecoration: 'none', animation: 'glowPulse 3s ease-in-out infinite' }}
          >
            <span className="icon">
              <svg width="15" height="15" viewBox="0 0 14 14" fill="none">
                <path d="M7 1v8M4 7l3 4 3-4M1 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            Download My Resume
          </a>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', flexWrap: 'wrap', padding: '2rem', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
          {[
            { label: 'Phone', value: '+91-9493830704', href: 'tel:+919493830704' },
            { label: 'Location', value: 'Hyderabad, India', href: null },
            { label: 'Email', value: 'harshavardhan752003@gmail.com', href: 'mailto:harshavardhan752003@gmail.com' },
          ].map((item, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                {item.label}
              </p>
              {item.href ? (
                <a href={item.href} className="contact-link" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: 'var(--text-secondary)', textDecoration: 'none', transition: 'all 0.2s ease' }}>
                  {item.value}
                </a>
              ) : (
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'none' }}>{item.value}</p>
              )}
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .contact-link:hover {
          color: var(--accent) !important;
          text-shadow: 0 0 12px rgba(212,255,90,0.6), 0 0 30px rgba(212,255,90,0.3);
        }
      `}</style>
    </section>
  )
}
