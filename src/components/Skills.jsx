import React from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const skillGroups = [
  { category: 'Languages', items: ['Python', 'Java', 'C', 'SQL'] },
  { category: 'Data Science', items: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'Data Preprocessing', 'Statistical Analysis'] },
  { category: 'ML & AI', items: ['Machine Learning', 'Computer Vision', 'OpenCV', 'Feature Engineering', 'Model Tuning'] },
  { category: 'Robotics & Hardware', items: ['Arduino', 'Embedded Systems', 'Gesture Recognition', 'Sensor Integration'] },
  { category: 'Tools & Platforms', items: ['Linux', 'Git', 'VS Code', 'VM Workstation', 'Microsoft Excel', 'Microsoft Office'] },
  { category: 'Business & Soft Skills', items: ['Client Onboarding', 'Stakeholder Management', 'Technical Training', 'Cross-functional Collaboration', 'Process Optimization'] },
]

const certs = [
  { name: 'AI, Robotics & Cloud Computing', issuer: 'Certified Training Program' },
  { name: 'Cybersecurity', issuer: 'SOC and Professional Certification' },
]

function SkillGroup({ group, index }) {
  const [ref, visible] = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`reveal-scale ${visible ? 'visible' : ''}`}
      style={{ background: 'var(--bg)', padding: '2rem', transition: 'background 0.25s ease', transitionDelay: `${index * 0.08}s` }}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--surface)'}
      onMouseLeave={e => e.currentTarget.style.background = 'var(--bg)'}
    >
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1.2rem' }}>
        {group.category}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {group.items.map(skill => (
          <span key={skill} className="skill-tag">{skill}</span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const [headerRef, headerVisible] = useScrollReveal()
  const [certRef, certVisible] = useScrollReveal()

  return (
    <section id="skills" style={{ padding: '8rem 2rem', background: 'var(--bg-2)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div ref={headerRef} className={`reveal ${headerVisible ? 'visible' : ''}`}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.2rem' }}>
            04 / Skills
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 400, lineHeight: 1.2, marginBottom: '4rem' }}>
            What I <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>bring</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5px', background: 'var(--border)', marginBottom: '4rem' }}>
          {skillGroups.map((group, i) => <SkillGroup key={i} group={group} index={i} />)}
        </div>

        <div ref={certRef} className={`reveal ${certVisible ? 'visible' : ''}`}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
            Certifications
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {certs.map((c, i) => (
              <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '1.2rem 1.8rem', display: 'flex', alignItems: 'center', gap: '1rem', transition: 'all 0.25s ease', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = '0 0 25px rgba(212,255,90,0.2), inset 0 0 15px rgba(212,255,90,0.04)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                <span style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-muted)', border: '1px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', fontSize: '0.8rem', flexShrink: 0 }}>✓</span>
                <div>
                  <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>{c.name}</p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>{c.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
