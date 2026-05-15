import React, { useEffect, useRef } from 'react'

export default function Hero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = canvas.width = canvas.offsetWidth
    let h = canvas.height = canvas.offsetHeight
    let particles = []

    const resize = () => {
      w = canvas.width = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', resize)

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
      })
    }

    let animId
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(212,255,90,${p.opacity})`
        ctx.fill()
      })
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <section id="hero" style={{
      position: 'relative', minHeight: '100vh',
      display: 'flex', alignItems: 'center',
      padding: '0 2rem', overflow: 'hidden',
    }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.6 }} />
      <div style={{ position: 'absolute', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(212,255,90,0.06) 0%, transparent 70%)', top: '-10%', right: '-15%', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(212,255,90,0.04) 0%, transparent 70%)', bottom: '10%', left: '-10%', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto', paddingTop: '5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', animation: 'fadeUp 0.6s 0.1s both' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)', display: 'inline-block', animation: 'pulse 2s infinite' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-secondary)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Available for opportunities
          </span>
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3.2rem, 8vw, 7rem)', fontWeight: 400, lineHeight: 1.05, marginBottom: '0.5rem', animation: 'fadeUp 0.7s 0.2s both' }}>
          Harsha<br />
          <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>vardhan</span>
        </h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', animation: 'fadeUp 0.7s 0.35s both' }}>
          <div style={{ height: '1px', width: '50px', background: 'var(--accent)', flexShrink: 0 }} />
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', color: 'var(--text-secondary)', fontWeight: 500, letterSpacing: '0.05em' }}>
            Software Engineer · ML Developer · Data Analyst
          </p>
        </div>

        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.95rem, 2vw, 1.05rem)', color: 'var(--text-secondary)', maxWidth: '560px', lineHeight: 1.8, marginBottom: '3rem', animation: 'fadeUp 0.7s 0.45s both' }}>
          I build intelligent systems and bridge the gap between technical teams
          and business stakeholders — turning ideas into measurable outcomes.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', animation: 'fadeUp 0.7s 0.55s both' }}>
          <a href="#projects" className="btn-glow btn-primary">View Projects</a>
          <a
            href="/Harshavardhan_Resume.pdf"
            download="Harshavardhan_Resume.pdf"
            className="btn-glow btn-download"
          >
            <span className="icon">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1v8M4 7l3 4 3-4M1 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            Download Resume
          </a>
          <a href="#contact" className="btn-glow btn-outline">Get In Touch</a>
        </div>

        <div style={{ position: 'absolute', bottom: '-12vh', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', opacity: 0.4, animation: 'fadeIn 1s 1.2s both' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Scroll</span>
          <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--text-muted), transparent)' }} />
        </div>
      </div>
    </section>
  )
}
