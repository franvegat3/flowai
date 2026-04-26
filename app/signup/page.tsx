'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Zap, Mail, Lock, Eye, EyeOff, User, ArrowRight, CheckCircle } from 'lucide-react'

const perks = [
  '6 automatizaciones plug & play',
  'Guías de Obsidian, n8n y Claude',
  'Biblioteca de prompts para agencias',
  'Sin tarjeta de crédito',
]

export default function SignupPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.')
      return
    }
    setLoading(true)
    setError('')
    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } },
    })
    if (error) {
      setError(error.message === 'User already registered' ? 'Este email ya está registrado.' : 'Ocurrió un error. Intenta de nuevo.')
      setLoading(false)
    } else {
      setSuccess(true)
      setTimeout(() => router.push('/setup'), 2000)
    }
  }

  if (success) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-base)' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <CheckCircle size={36} style={{ color: '#10B981' }} />
          </div>
          <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 12 }}>¡Cuenta creada!</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Redirigiendo a tu configuración...</p>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--bg-base)' }}>
      {/* Left panel (desktop) */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px', background: 'linear-gradient(135deg, rgba(139,92,246,0.06) 0%, rgba(6,182,212,0.04) 100%)', borderRight: '1px solid var(--border)', minWidth: 0 }}
        className="hidden-mobile-panel">
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none', marginBottom: 60 }}>
          <div style={{ width: 36, height: 36, borderRadius: 9, background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={18} color="white" fill="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: 20 }}>FlowAI</span>
        </Link>
        <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 20, letterSpacing: '-0.02em' }}>
          Tu agencia en<br />
          <span className="gradient-text">piloto automático</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 16, lineHeight: 1.7, marginBottom: 40, maxWidth: 380 }}>
          Automatiza el 80% de tus procesos en un fin de semana. Sin saber programar. Sin contratar más gente.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {perks.map((perk, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <CheckCircle size={18} style={{ color: '#10B981', flexShrink: 0 }} />
              <span style={{ color: 'var(--text-primary)', fontSize: 15 }}>{perk}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, minWidth: 0 }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          {/* Mobile logo */}
          <div style={{ textAlign: 'center', marginBottom: 36 }} className="show-mobile-block">
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Zap size={18} color="white" fill="white" />
              </div>
              <span style={{ fontWeight: 800, fontSize: 20 }}>FlowAI</span>
            </Link>
          </div>

          <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>Crear cuenta gratis</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 32 }}>Configura tu agencia automatizada en minutos</p>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, padding: 32 }}>
            <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>Nombre</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Tu nombre" required className="input-field" style={{ paddingLeft: 42 }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>Email</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="tu@agencia.com" required className="input-field" style={{ paddingLeft: 42 }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>Contraseña</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Mínimo 6 caracteres" required className="input-field" style={{ paddingLeft: 42, paddingRight: 42 }} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0 }}>
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <div style={{ padding: '12px 16px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 10, color: '#FCA5A5', fontSize: 14 }}>
                  {error}
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-primary" style={{ justifyContent: 'center', padding: '14px', fontSize: 16, opacity: loading ? 0.7 : 1 }}>
                {loading ? 'Creando cuenta...' : 'Crear cuenta gratis'}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: 20, color: 'var(--text-muted)', fontSize: 13 }}>
              ¿Ya tienes cuenta?{' '}
              <Link href="/login" style={{ color: 'var(--violet-light)', textDecoration: 'none', fontWeight: 600 }}>
                Iniciar sesión
              </Link>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile-panel { display: none !important; }
          .show-mobile-block { display: block !important; }
        }
        @media (min-width: 769px) {
          .hidden-mobile-panel { display: flex !important; }
          .show-mobile-block { display: none !important; }
        }
      `}</style>
    </div>
  )
}
