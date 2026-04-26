'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Zap, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(9,9,15,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : 'none',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Zap size={18} color="white" fill="white" />
            </div>
            <span style={{ fontWeight: 700, fontSize: 18, color: 'var(--text-primary)' }}>FlowAI</span>
          </Link>

          {/* Desktop nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="hidden-mobile">
            <Link href="/#features" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: 14, padding: '8px 12px', borderRadius: 8, transition: 'color 0.2s' }}>
              Funciones
            </Link>
            <Link href="/#automations" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: 14, padding: '8px 12px', borderRadius: 8, transition: 'color 0.2s' }}>
              Automatizaciones
            </Link>
            <Link href="/#how" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: 14, padding: '8px 12px', borderRadius: 8, transition: 'color 0.2s' }}>
              Cómo funciona
            </Link>
            <div style={{ width: 1, height: 20, background: 'var(--border)', margin: '0 8px' }} />
            <Link href="/login" className="btn-secondary" style={{ padding: '8px 16px', fontSize: 14 }}>
              Iniciar sesión
            </Link>
            <Link href="/signup" className="btn-primary" style={{ padding: '8px 16px', fontSize: 14 }}>
              Empezar gratis
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', padding: 8 }}
            className="show-mobile"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          background: 'rgba(9,9,15,0.98)',
          borderTop: '1px solid var(--border)',
          padding: '16px 24px',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {['/#features', '/#automations', '/#how'].map((href, i) => (
              <Link key={i} href={href} onClick={() => setMobileOpen(false)}
                style={{ color: 'var(--text-secondary)', textDecoration: 'none', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                {['Funciones', 'Automatizaciones', 'Cómo funciona'][i]}
              </Link>
            ))}
            <div style={{ display: 'flex', gap: 12, paddingTop: 16 }}>
              <Link href="/login" className="btn-secondary" style={{ flex: 1, justifyContent: 'center', padding: '10px' }}>
                Iniciar sesión
              </Link>
              <Link href="/signup" className="btn-primary" style={{ flex: 1, justifyContent: 'center', padding: '10px' }}>
                Empezar gratis
              </Link>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
