import Navbar from '@/components/Navbar'
import Link from 'next/link'
import {
  Zap, ArrowRight, CheckCircle, Clock, TrendingUp,
  Brain, Workflow, Users, MessageSquare, BarChart3,
  Star, ChevronRight, Play, Shield, Globe
} from 'lucide-react'

const stats = [
  { value: '20-30h', label: 'ahorradas por semana', sub: 'en tareas manuales' },
  { value: '16%', label: 'más retención', sub: 'de clientes con buen onboarding' },
  { value: '5min', label: 'por propuesta', sub: 'antes: 4 horas' },
  { value: '50%', label: 'más rápido', sub: 'cobras tus facturas' },
]

const features = [
  {
    icon: Workflow,
    title: 'Automatizaciones Plug & Play',
    description: '6 automatizaciones pre-configuradas para los procesos más críticos de tu agencia. Listas para activar con un click.',
    color: '#8B5CF6',
  },
  {
    icon: Brain,
    title: 'Claude AI Integrado',
    description: 'El modelo de IA más avanzado del mercado para propuestas, investigación, reportes y copywriting en español.',
    color: '#06B6D4',
  },
  {
    icon: BarChart3,
    title: 'Reportes Automáticos',
    description: 'Conecta Google Analytics, Meta Ads y Google Ads. Genera reportes profesionales para cada cliente en minutos.',
    color: '#10B981',
  },
  {
    icon: Users,
    title: 'Onboarding de Clientes',
    description: 'Del formulario a la carpeta de Drive en segundos. Primera impresión profesional que aumenta la retención.',
    color: '#F59E0B',
  },
  {
    icon: MessageSquare,
    title: 'Biblioteca de Prompts',
    description: '8 prompts específicos para agencias: propuestas, análisis de competencia, follow-ups, calendarios de contenido.',
    color: '#EF4444',
  },
  {
    icon: Shield,
    title: 'Guías de Implementación',
    description: 'Pasos detallados para configurar Obsidian, n8n y Claude. Sin necesitar programadores.',
    color: '#8B5CF6',
  },
]

const automationPreviews = [
  { title: 'Onboarding de Clientes', impact: 'Mayor impacto', saved: '8h por cliente', color: '#8B5CF6', dotColor: '#A78BFA' },
  { title: 'Reportes Mensuales', impact: 'Más popular', saved: '2.5h por reporte', color: '#06B6D4', dotColor: '#67E8F9' },
  { title: 'Follow-up de Leads', impact: 'ROI alto', saved: '15h por semana', color: '#10B981', dotColor: '#34D399' },
  { title: 'Generador de Propuestas', impact: 'Rápido de implementar', saved: '4h por propuesta', color: '#F59E0B', dotColor: '#FCD34D' },
]

const testimonials = [
  {
    name: 'Rodrigo M.',
    role: 'Fundador, Agencia Performance MX',
    text: 'En 2 semanas automaticé el onboarding completo de clientes. Ahora onboarding a 3x más clientes con el mismo equipo.',
    avatar: 'RM',
    stars: 5,
  },
  {
    name: 'Sofía L.',
    role: 'CEO, Digital Growth Agency',
    text: 'Los reportes automáticos me ahorraron 40 horas al mes. Ahora ese tiempo lo invierto en conseguir más clientes.',
    avatar: 'SL',
    stars: 5,
  },
  {
    name: 'Carlos V.',
    role: 'Director, Agencia SEO Colombia',
    text: 'La integración de Claude con n8n es un game-changer. Mis propuestas ahora se generan solas desde el brief.',
    avatar: 'CV',
    stars: 5,
  },
]

const howSteps = [
  {
    number: '01',
    title: 'Configura tu perfil de agencia',
    description: 'Cuéntanos sobre tu agencia en 5 minutos. Tamaño, servicios, herramientas actuales y principales dolores operativos.',
  },
  {
    number: '02',
    title: 'Elige tus automatizaciones',
    description: 'Selecciona las 3 automatizaciones de mayor impacto para tu agencia. Cada una viene con guía paso a paso.',
  },
  {
    number: '03',
    title: 'Implementa con guías visuales',
    description: 'Guías detalladas para configurar Obsidian, n8n y Claude. Sin saber programar. En promedio: 1 fin de semana.',
  },
  {
    number: '04',
    title: 'Tu agencia corre sola',
    description: 'Procesos críticos automatizados. Tu equipo enfocado en lo que importa. Tú tomando decisiones estratégicas.',
  },
]

export default function LandingPage() {
  return (
    <div style={{ background: 'var(--bg-base)', minHeight: '100vh' }}>
      <Navbar />

      {/* Hero */}
      <section style={{ padding: '140px 24px 100px', maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
        {/* Badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 20, background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.25)', marginBottom: 32 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 6px #10B981' }} />
          <span style={{ fontSize: 13, color: '#A78BFA', fontWeight: 600 }}>Plug & Play para Agencias de Marketing</span>
        </div>

        <h1 style={{ fontSize: 'clamp(36px, 6vw, 68px)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: 24 }}>
          Tu Agencia en{' '}
          <span className="gradient-text">Piloto Automático</span>
          <br />en un Fin de Semana
        </h1>

        <p style={{ fontSize: 'clamp(16px, 2vw, 20px)', color: 'var(--text-secondary)', maxWidth: 600, margin: '0 auto 40px', lineHeight: 1.7 }}>
          Automatiza el 80% de tus procesos repetitivos usando Claude AI, Obsidian y n8n.
          Sin saber programar. Sin contratar más gente. Recupera 20-30 horas por semana.
        </p>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 60 }}>
          <Link href="/signup" className="btn-primary" style={{ fontSize: 16, padding: '14px 28px' }}>
            Empezar gratis ahora <ArrowRight size={18} />
          </Link>
          <Link href="/#how" className="btn-secondary" style={{ fontSize: 16, padding: '14px 28px' }}>
            <Play size={16} /> Ver cómo funciona
          </Link>
        </div>

        {/* Stats bar */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: 1, background: 'var(--border)', borderRadius: 16, overflow: 'hidden',
          maxWidth: 800, margin: '0 auto',
          border: '1px solid var(--border)',
        }}>
          {stats.map((stat, i) => (
            <div key={i} style={{ padding: '24px 16px', background: 'var(--bg-card)', textAlign: 'center' }}>
              <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1 }} className="gradient-text">{stat.value}</div>
              <div style={{ fontSize: 13, color: 'var(--text-primary)', marginTop: 4, fontWeight: 600 }}>{stat.label}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof strip */}
      <div style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '16px 24px', textAlign: 'center', background: 'var(--bg-surface)' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: 13, letterSpacing: '0.05em' }}>
          VALIDADO POR AGENCIAS DE MARKETING EN MX · CO · AR · CL · ES
        </p>
      </div>

      {/* Features */}
      <section id="features" style={{ padding: '100px 24px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="badge badge-violet" style={{ marginBottom: 16 }}>Todo incluido</div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 16 }}>
            Un sistema completo para tu agencia
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto', fontSize: 17 }}>
            Todo lo que necesitas para automatizar tu agencia. Listo para implementar desde el día uno.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div key={i} className="card-hover" style={{
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                borderRadius: 16, padding: 28, transition: 'all 0.25s ease',
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: `${feature.color}18`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 20,
                  border: `1px solid ${feature.color}30`,
                }}>
                  <Icon size={22} style={{ color: feature.color }} />
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 10 }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.6 }}>{feature.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Automations preview */}
      <section id="automations" style={{ padding: '80px 24px', background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
            <div>
              <div className="badge badge-cyan" style={{ marginBottom: 20 }}>6 automatizaciones incluidas</div>
              <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 20 }}>
                Procesos críticos<br />
                <span className="gradient-text">automatizados en horas</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>
                Cada automatización viene con flujo n8n listo para importar, guía paso a paso y prompts para Claude AI.
              </p>
              <Link href="/signup" className="btn-primary">
                Ver todas las automatizaciones <ChevronRight size={18} />
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {automationPreviews.map((auto, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  padding: '16px 20px', borderRadius: 12,
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: auto.dotColor, flexShrink: 0, boxShadow: `0 0 8px ${auto.dotColor}` }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{auto.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{auto.impact}</div>
                  </div>
                  <div style={{ fontSize: 13, color: auto.dotColor, fontWeight: 600, background: `${auto.color}15`, padding: '4px 10px', borderRadius: 8 }}>
                    {auto.saved}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" style={{ padding: '100px 24px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="badge badge-green" style={{ marginBottom: 16 }}>Simple de implementar</div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 16 }}>
            De cero a agencia automatizada<br />en 4 pasos
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 32 }}>
          {howSteps.map((step, i) => (
            <div key={i} style={{ position: 'relative' }}>
              <div style={{ fontSize: 48, fontWeight: 900, color: 'rgba(139,92,246,0.15)', lineHeight: 1, marginBottom: 16 }}>
                {step.number}
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>{step.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.7 }}>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '80px 24px', background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 36, fontWeight: 800, marginBottom: 48, letterSpacing: '-0.02em' }}>
            Lo que dicen los fundadores
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, padding: 28 }}>
                <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} size={16} style={{ color: '#F59E0B', fill: '#F59E0B' }} />
                  ))}
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.7, marginBottom: 20 }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: 14, color: 'white', flexShrink: 0,
                  }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section style={{ padding: '100px 24px', maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <div style={{
          border: '1px solid rgba(139,92,246,0.2)',
          borderRadius: 24, padding: '60px 40px',
          background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(6,182,212,0.08))',
        }}>
          <div className="badge badge-violet" style={{ marginBottom: 20 }}>Empieza gratis</div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 16 }}>
            Tu agencia automatizada<br />te espera
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 17, lineHeight: 1.7, marginBottom: 36 }}>
            Únete a fundadores de agencias que ya recuperaron 20+ horas por semana.
            Configura tu primer automatización hoy.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/signup" className="btn-primary" style={{ fontSize: 17, padding: '16px 32px' }}>
              Empezar ahora — Es gratis <ArrowRight size={18} />
            </Link>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, marginTop: 24 }}>
            {['Sin tarjeta de crédito', 'Setup en 1 fin de semana', 'Soporte en español'].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: 13 }}>
                <CheckCircle size={14} style={{ color: '#10B981', flexShrink: 0 }} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '40px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 7, background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={15} color="white" fill="white" />
            </div>
            <span style={{ fontWeight: 700, fontSize: 16 }}>FlowAI</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
            © 2025 FlowAI. Automatización para agencias de marketing en LATAM.
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacidad', 'Términos', 'Contacto'].map((item) => (
              <span key={item} style={{ color: 'var(--text-muted)', fontSize: 13, cursor: 'pointer' }}>{item}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
