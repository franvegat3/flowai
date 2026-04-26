import DashboardNav from '@/components/DashboardNav'
import Link from 'next/link'
import { automations } from '@/lib/data'
import { Workflow, Clock, ArrowRight, Zap, ChevronRight } from 'lucide-react'

export default function AutomationsPage() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-base)' }}>
      <DashboardNav />
      <main style={{ flex: 1, marginLeft: 240, padding: '32px 32px' }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div className="badge badge-violet" style={{ marginBottom: 12 }}>6 automatizaciones incluidas</div>
          <h1 style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 8 }}>
            Automatizaciones para tu Agencia
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 16, maxWidth: 600 }}>
            Flujos pre-configurados para los procesos críticos de cualquier agencia. Cada uno incluye guía de implementación, flujo n8n para importar, y prompts para Claude AI.
          </p>
        </div>

        {/* Impact banner */}
        <div style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(6,182,212,0.06))', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 16, padding: '20px 24px', marginBottom: 36, display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <Zap size={24} style={{ color: '#A78BFA', flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 700, fontSize: 15 }}>
              Activar todas las automatizaciones puede ahorrarte <span className="gradient-text">25-30 horas por semana</span>
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>
              Promedio basado en agencias de 1-10 personas que implementaron el sistema completo
            </p>
          </div>
          <Link href="/setup" className="btn-primary" style={{ fontSize: 13, padding: '10px 18px', flexShrink: 0 }}>
            Ver mi plan personalizado <ChevronRight size={14} />
          </Link>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
          {automations.map((auto, i) => (
            <Link key={i} href={`/automations/${auto.id}`} className="card-hover" style={{
              textDecoration: 'none',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 18,
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}>
              {/* Top row */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: `${auto.color}15`, border: `1px solid ${auto.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Workflow size={22} style={{ color: auto.color }} />
                </div>
                <span className={`badge ${auto.badgeColor}`} style={{ fontSize: 11 }}>{auto.badge}</span>
              </div>

              {/* Title + description */}
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>{auto.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.6 }}>{auto.description}</p>
              </div>

              {/* Stats */}
              <div style={{ display: 'flex', gap: 16, borderTop: '1px solid var(--border)', paddingTop: 16 }}>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>Tiempo de setup</div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{auto.timeToSetup}</div>
                </div>
                <div style={{ width: 1, background: 'var(--border)' }} />
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>Tiempo ahorrado</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: auto.color }}>{auto.timeSaved}</div>
                </div>
                <div style={{ width: 1, background: 'var(--border)' }} />
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>Dificultad</div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{auto.difficulty}</div>
                </div>
              </div>

              {/* Tools */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {auto.tools.slice(0, 4).map((tool, j) => (
                  <span key={j} style={{ padding: '3px 10px', borderRadius: 6, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', fontSize: 12, color: 'var(--text-muted)' }}>
                    {tool}
                  </span>
                ))}
                {auto.tools.length > 4 && (
                  <span style={{ padding: '3px 10px', borderRadius: 6, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', fontSize: 12, color: 'var(--text-muted)' }}>
                    +{auto.tools.length - 4} más
                  </span>
                )}
              </div>

              {/* CTA */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#A78BFA', fontSize: 14, fontWeight: 600 }}>
                Ver guía de implementación <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
