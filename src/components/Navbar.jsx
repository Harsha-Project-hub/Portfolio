import React, { useState, useEffect } from 'react'

const navItems = ['About', 'Experience', 'Projects', 'Skills', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 100,
      padding: '0 2rem',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: scrolled ? 'rgba(10,10,8,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      transition: 'all 0.3s ease',
    }}>
      <a href="#hero" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent)', letterSpacing: '0.05em', textDecoration: 'none' }}>
        HKS<span style={{ color: 'var(--text-muted)' }}>.dev</span>
      </a>

      <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none', alignItems: 'center' }} className="desktop-nav">
        {navItems.map(item => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
          </li>
        ))}
        <li>
          <a
            href="/Harshavardhan_Resume.pdf"
            download="Harshavardhan_Resume.pdf"
            className="btn-glow btn-hire"
            style={{ textDecoration: 'none' }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              Hire Me
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" className="hire-icon" style={{transition:'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)'}}>
                <path d="M6 1v7M3 6l3 3 3-3M1 11h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </a>
        </li>
      </ul>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="mobile-menu-btn"
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', display: 'none', flexDirection: 'column', gap: '5px' }}
        aria-label="Toggle menu"
      >
        {[0,1,2].map(i => (
          <span key={i} style={{
            display: 'block', width: '22px', height: '2px',
            background: 'var(--text-primary)', borderRadius: '2px', transition: 'all 0.3s',
            transform: menuOpen && i === 0 ? 'rotate(45deg) translate(5px, 5px)' :
                       menuOpen && i === 2 ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
            opacity: menuOpen && i === 1 ? 0 : 1,
          }} />
        ))}
      </button>

      {menuOpen && (
        <div style={{
          position: 'fixed', top: '64px', left: 0, right: 0,
          background: 'var(--bg-2)', borderBottom: '1px solid var(--border)',
          padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem',
        }}>
          {navItems.map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="nav-link">{item}</a>
          ))}
          <a
            href="/Harshavardhan_Resume.pdf"
            download="Harshavardhan_Resume.pdf"
            className="btn-glow btn-primary"
            style={{ textAlign: 'center', textDecoration: 'none' }}
            onClick={() => setMenuOpen(false)}
          >
            Download Resume
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        .btn-hire:hover .hire-icon { transform: translateY(3px); }
      `}</style>
    </nav>
  )
}
