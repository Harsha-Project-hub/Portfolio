import React from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const projects = [
  {
    number: '01',
    title: 'Gesture-Controlled Game System',
    description: 'A real-time, hands-free gaming application powered by hand-tracking and motion-recognition algorithms — eliminating the need for a physical controller entirely.',
    details: [
      'Implemented live gesture detection using OpenCV and custom motion logic',
      'Achieved low-latency response for natural and intuitive gameplay',
      'Full-stack ownership: algorithm design, model tuning, deployment, and user testing',
    ],
    tags: ['Python', 'OpenCV', 'Computer Vision', 'Real-time'],
    accent: '#d4ff5a',
  },
  {
    number: '02',
    title: "Alzheimer's Disease Prediction System",
    description: "An ML classification model for early Alzheimer's detection using real-world healthcare datasets — with genuine potential to support medical diagnostics.",
    details: [
      'End-to-end pipeline: data cleaning, feature extraction, model training, cross-validation',
      'Improved prediction accuracy through systematic hyperparameter tuning',
      'Benchmarked performance across multiple algorithms and documented for reproducibility',
    ],
    tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'ML'],
    accent: '#5affcc',
  },
]

function ProjectCard({ p, index }) {
  const [ref, visible] = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`project-card reveal ${visible ? 'visible' : ''}`}
      style={{
        padding: '3rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '3rem',
        alignItems: 'start',
        transitionDelay: `${index * 0.15}s`,
      }}
    >
      {/* Left */}
      <div>
        <div className="project-number" style={{ fontFamily: 'var(--font-display)', fontSize: '5rem', fontWeight: 400, color: 'var(--border-light)', lineHeight: 1, marginBottom: '1.5rem', fontStyle: 'italic', transition: 'all 0.4s ease' }}>
          {p.number}
        </div>
        <h3 className="project-title" style={{ fontFamily: 'var(--font-sans)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem', lineHeight: 1.3, transition: 'all 0.3s ease' }}>
          {p.title}
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
          {p.description}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {p.tags.map(tag => (
            <span key={tag} className="skill-tag">{tag}</span>
          ))}
        </div>
      </div>

      {/* Right */}
      <div style={{ borderLeft: `3px solid ${p.accent}`, paddingLeft: '2rem' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
          Key Highlights
        </p>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {p.details.map((d, j) => (
            <li key={j} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <span className="project-arrow" style={{ color: p.accent, flexShrink: 0, fontSize: '0.8rem', marginTop: '0.2rem' }}>→</span>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Projects() {
  const [headerRef, headerVisible] = useScrollReveal()

  return (
    <section id="projects" style={{ padding: '8rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <div ref={headerRef} className={`reveal ${headerVisible ? 'visible' : ''}`}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.2rem' }}>
          03 / Projects
        </p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 400, lineHeight: 1.2, marginBottom: '4rem' }}>
          Things I've <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>built</span>
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', background: 'var(--border)' }}>
        {projects.map((p, i) => <ProjectCard key={i} p={p} index={i} />)}
      </div>
    </section>
  )
}
