import React, { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const experiences = [
  {
    role: 'Product Solution Intern',
    company: 'BentoLabs India',
    period: 'Jul 2025 – Jan 2026',
    type: 'Internship',
    bullets: [
      'Acted as the primary bridge between 20+ enterprise clients and internal IT teams — translating business needs into precise technical requirements and ensuring on-time delivery.',
      'Onboarded 15+ clients onto AI-driven platforms via tailored live demos, replacing manual Excel-based workflows and achieving a 40% improvement in operational efficiency.',
      'Championed AI adoption, driving a 30% increase in active platform engagement within the first quarter through coaching, follow-ups, and use-case demonstrations.',
      'Maintained a 95%+ client satisfaction rate through proactive communication, rapid issue resolution, and personalized support.',
      'Diagnosed recurring client escalations, identified systemic gaps, and collaborated with developers to deliver 3+ new features — directly improving product reliability and UX.',
    ],
  },
  {
    role: 'Robotics Engineer',
    company: 'JoinBotics India',
    period: 'Apr 2024 – Nov 2024',
    type: 'Full-time',
    bullets: [
      'Designed and delivered technical training programs for 50+ students and professionals across India covering AI, ML, Cloud Computing, Robotics, and Blockchain.',
      'Led two cross-functional teams across Recruitment, Marketing, and Teaching, coordinating timelines and deliverables to ensure smooth program execution.',
      'Introduced structured Knowledge Transfer (KT) and performance review sessions that boosted team efficiency by 50% and increased engagement scores by 30%.',
      'Analyzed training feedback and learner performance data using Python and Excel, driving continuous improvements to curriculum quality.',
      'Secured 3 new institutional clients by presenting AI education solutions, directly contributing to 20% business growth.',
    ],
  },
]

export default function Experience() {
  const [active, setActive] = useState(0)
  const exp = experiences[active]
  const [headerRef, headerVisible] = useScrollReveal()
  const [bodyRef, bodyVisible] = useScrollReveal()

  return (
    <section id="experience" style={{ padding: '8rem 2rem', background: 'var(--bg-2)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div ref={headerRef} className={`reveal ${headerVisible ? 'visible' : ''}`}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.2rem' }}>
            02 / Experience
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 400, lineHeight: 1.2, marginBottom: '4rem' }}>
            Where I've <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>worked</span>
          </h2>
        </div>

        <div ref={bodyRef} className={`reveal ${bodyVisible ? 'visible' : ''}`} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem' }}>
          {/* Tabs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {experiences.map((e, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`exp-tab ${active === i ? 'active' : ''}`}
              >
                <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '0.95rem', color: active === i ? 'var(--accent)' : 'var(--text-primary)', marginBottom: '0.3rem' }}>
                  {e.role}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                  {e.company}
                </div>
              </button>
            ))}
          </div>

          {/* Detail */}
          <div key={active} style={{ animation: 'fadeUp 0.4s ease both' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.75rem' }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.3rem' }}>{exp.role}</h3>
                <p style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>@ {exp.company}</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.4rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>{exp.period}</span>
                <span style={{ background: 'var(--accent-muted)', color: 'var(--accent)', fontSize: '0.7rem', fontFamily: 'var(--font-mono)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius)', letterSpacing: '0.08em' }}>{exp.type}</span>
              </div>
            </div>
            <div style={{ width: '100%', height: '1px', background: 'var(--border)', margin: '1.5rem 0' }} />
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {exp.bullets.map((b, i) => (
                <li key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--accent)', fontSize: '0.8rem', marginTop: '0.25rem', flexShrink: 0, fontFamily: 'var(--font-mono)' }}>▸</span>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.75 }}>{b}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
