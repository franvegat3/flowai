import DashboardNav from '@/components/DashboardNav'
import Link from 'next/link'
import { automations } from '@/lib/data'
import { notFound } from 'next/navigation'
import { ArrowLeft, CheckCircle, ExternalLink, Workflow, Clock, Zap, Star, ChevronRight } from 'lucide-react'

export async function generateStaticParams() {
  return automations.map(a => ({ id: a.id }))
}

export default async function AutomationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const auto = automations.find(a => a.id === id)
  if (!auto) notFound()

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-base)' }}>
      <DashboardNav />
      <main style={{ flex: 1, marginLeft: 240, padding: '32px 32px' }}>
        {/* Back */}
        <Link href="/automations" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', textDecoration: 'none', fontSize: 14, marginBottom: 28 }}>
          <ArrowLeft size={16} /> Volver a automatizaciones
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 28, alignItems: 'start' }}>
          {/* Main content */}
          <div>
            {/* Header */}
            <div style={{ marginBottom: 36 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: `${auto.color}15`, border: `1px solid ${auto.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Workflow size={26} style={{ color: auto.color }} />
                </div>
                <div>
                  <span className={`badge ${auto.badgeColor}`} style={{ fontSize: 11, marginBottom: 6 }}>{auto.badge}</span>
                  <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em' }}>{auto.title}</h1>
                </div>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: 16, lineHeight: 1.7 }}>{auto.description}</p>
            </div>

            {/* Steps */}
            <div style={{ marginBottom: 36 }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>
                <Zap size={18} style={{ display: 'inline', marginRight: 8, color: auto.color }} />
                Cómo funciona
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {auto.steps.map((step, i) => (
                  <div key={i} style={{ display: 'flex', gap: 16, padding: '16px 20px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: `${auto.color}20`, border: `2px solid ${auto.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, color: auto.color, flexShrink: 0 }}>
                      {i + 1}
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.5, margin: 0, paddingTop: 2 }}>{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div style={{ marginBottom: 36 }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>
                <Star size={18} style={{ display: 'inline', marginRight: 8, color: '#F59E0B' }} />
                Beneficios
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
                {auto.benefits.map((benefit, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, padding: '16px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12 }}>
                    <CheckCircle size={18} style={{ color: '#10B981', flexShrink: 0, marginTop: 1 }} />
                    <p style={{ color: 'var(--text-primary)', fontSize: 14, lineHeight: 1.5, margin: 0 }}>{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Herramientas necesarias</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {auto.tools.map((tool, i) => (
                  <span key={i} style={{ padding: '8px 16px', borderRadius: 10, background: 'var(--bg-card)', border: '1px solid var(--border)', fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)' }}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Quick stats */}
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, padding: 24 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20 }}>Resumen</h3>
              {[
                { label: 'Tiempo de setup', value: auto.timeToSetup, icon: Clock },
                { label: 'Tiempo ahorrado', value: auto.timeSaved, icon: Zap },
                { label: 'Dificultad', value: auto.difficulty, icon: Star },
                { label: 'Categoría', value: auto.category, icon: Workflow },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 14, marginBottom: 14, borderBottom: i < 3 ? '1px solid var(--border)' : 'none' }}>
                    <Icon size={15} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    <span style={{ color: 'var(--text-muted)', fontSize: 14, flex: 1 }}>{item.label}</span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{item.value}</span>
                  </div>
                )
              })}

              {/* Impact bar */}
              <div style={{ marginTop: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Impacto</span>
                  <span style={{ fontWeight: 700, color: auto.color }}>{auto.impactScore}/100</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${auto.impactScore}%`, background: `linear-gradient(90deg, ${auto.color}, ${auto.color}99)` }} />
                </div>
              </div>
            </div>

            {/* n8n template */}
            <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 16, padding: 24 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>Template de n8n</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 13, lineHeight: 1.5, marginBottom: 16 }}>
                Importa el flujo base directamente en tu instancia de n8n y personalízalo para tu agencia.
              </p>
              <a href={auto.n8nTemplate} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 14, padding: '12px' }}>
                <ExternalLink size={15} /> Abrir template en n8n
              </a>
            </div>

            {/* Related */}
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, padding: 24 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Guías relacionadas</h3>
              {[
                { label: 'Configurar n8n', href: '/guides/n8n' },
                { label: 'Conectar Claude AI', href: '/guides/claude' },
                { label: 'Setup de Obsidian', href: '/guides/obsidian' },
              ].map((g, i) => (
                <Link key={i} href={g.href} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: i < 2 ? '1px solid var(--border)' : 'none', textDecoration: 'none', color: 'var(--text-secondary)', fontSize: 14 }}>
                  <ChevronRight size={14} style={{ color: auto.color }} />
                  {g.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
