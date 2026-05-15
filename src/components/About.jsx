import React from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const stats = [
  { value: '40%', label: 'Boost in client operational efficiency' },
  { value: '95%+', label: 'Client satisfaction rate' },
  { value: '50+', label: 'Learners trained across India' },
  { value: '20%', label: 'Business growth contribution' },
]

const languages = ['English', 'Telugu', 'Hindi', 'Kannada']

export default function About() {
  const [leftRef, leftVisible] = useScrollReveal()
  const [rightRef, rightVisible] = useScrollReveal()

  return (
    <section id="about" style={{ padding: '8rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '5rem', alignItems: 'center' }}>

        {/* Left */}
        <div ref={leftRef} className={`reveal-left ${leftVisible ? 'visible' : ''}`}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.2rem' }}>
            01 / About
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', fontWeight: 400, lineHeight: 1.15, marginBottom: '2rem' }}>
            Builder.<br />
            <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Connector.</span><br />
            Problem-Solver.
          </h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: '1rem', marginBottom: '1.4rem' }}>
            I'm an IT graduate from Hyderabad with a passion for turning complex technical challenges
            into clean, impactful solutions. I bridge the gap between engineering and business —
            whether that means writing Python scripts, analyzing data, building CV applications,
            or presenting AI platforms to enterprise clients.
          </p>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: '1rem' }}>
            My work spans machine learning, computer vision, robotics, and product management.
            I've trained 50+ professionals across India, onboarded enterprise clients, and contributed
            to real product improvements — all while maintaining a strong communication layer between teams.
          </p>

          <div style={{ marginTop: '2.5rem' }}>
            <a
              href="mailto:harshavardhan752003@gmail.com"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent)', border: '1px solid var(--accent)', padding: '0.5rem 1.2rem', borderRadius: 'var(--radius)', letterSpacing: '0.05em', display: 'inline-block', transition: 'all 0.25s ease' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.color = 'var(--bg)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(212,255,90,0.4)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              harshavardhan752003@gmail.com
            </a>
          </div>

          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {languages.map(lang => (
              <span key={lang} className="lang-tag">{lang}</span>
            ))}
          </div>
        </div>

        {/* Right — stats */}
        <div ref={rightRef} className={`reveal-right ${rightVisible ? 'visible' : ''}`}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5px', background: 'var(--border)' }}>
            {stats.map((s, i) => (
              <div key={i} className="stat-card">
                <span className="stat-value" style={{ fontFamily: 'var(--font-display)', fontSize: '3.2rem', color: 'var(--accent)', lineHeight: 1, fontStyle: 'italic', transition: 'text-shadow 0.3s ease' }}>
                  {s.value}
                </span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5 }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
