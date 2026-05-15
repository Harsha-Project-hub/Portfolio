import React from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Footer() {
  const [ref, visible] = useScrollReveal()
  return (
    <footer ref={ref} className={`reveal ${visible ? 'visible' : ''}`} style={{ padding: '2rem', textAlign: 'center', borderTop: '1px solid var(--border)', background: 'var(--bg-2)' }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
        Designed & Built by{' '}
        <span style={{ color: 'var(--accent)' }}>Basineni Kodanda Sai Harshavardhan</span>
        {' '}· {new Date().getFullYear()}
      </p>
    </footer>
  )
}
