import DashboardNav from '@/components/DashboardNav'
import Link from 'next/link'
import { guides } from '@/lib/data'
import { notFound } from 'next/navigation'
import { ArrowLeft, Clock, CheckCircle, Copy, Terminal } from 'lucide-react'

export async function generateStaticParams() {
  return guides.map(g => ({ id: g.id }))
}

export default async function GuideDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const guide = guides.find(g => g.id === id)
  if (!guide) notFound()

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-base)' }}>
      <DashboardNav />
      <main style={{ flex: 1, marginLeft: 240, padding: '32px 32px' }}>
        <Link href="/guides" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', textDecoration: 'none', fontSize: 14, marginBottom: 28 }}>
          <ArrowLeft size={16} /> Volver a guías
        </Link>

        <div style={{ maxWidth: 780 }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <div style={{ width: 60, height: 60, borderRadius: 16, background: `${guide.color}15`, border: `1px solid ${guide.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>
              {guide.icon}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em' }}>{guide.title}</h1>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-muted)', fontSize: 14 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={13} /> {guide.readTime}</span>
                <span>·</span>
                <span>{guide.steps.length} pasos</span>
              </div>
            </div>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: 16, lineHeight: 1.7, marginBottom: 40 }}>{guide.description}</p>

          {/* Progress */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 40 }}>
            {guide.steps.map((_, i) => (
              <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i === 0 ? `linear-gradient(90deg, ${guide.color}, ${guide.color}99)` : 'var(--border)' }} />
            ))}
          </div>

          {/* Steps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {guide.steps.map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: 20 }}>
                {/* Step number */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: `${guide.color}20`, border: `2px solid ${guide.color}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: guide.color, flexShrink: 0 }}>
                    {i + 1}
                  </div>
                  {i < guide.steps.length - 1 && (
                    <div style={{ width: 2, flex: 1, minHeight: 40, background: `${guide.color}20`, marginTop: 8 }} />
                  )}
                </div>

                {/* Step content */}
                <div style={{ flex: 1, paddingBottom: i < guide.steps.length - 1 ? 8 : 0 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{step.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.7, marginBottom: step.code ? 16 : 0 }}>
                    {step.content}
                  </p>

                  {step.code && (
                    <div style={{ background: '#0D0D14', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, overflow: 'hidden', marginTop: 4 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: 12 }}>
                          <Terminal size={12} /> Código / Configuración
                        </div>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444' }} />
                          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#F59E0B' }} />
                          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#10B981' }} />
                        </div>
                      </div>
                      <pre style={{ padding: '20px', margin: 0, fontSize: 13, lineHeight: 1.7, color: '#E2E8F0', overflow: 'auto', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                        {step.code}
                      </pre>
                    </div>
                  )}

                  {/* Completion checkbox */}
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 16, padding: '8px 14px', background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)', borderRadius: 8, cursor: 'pointer' }}>
                    <CheckCircle size={15} style={{ color: '#10B981' }} />
                    <span style={{ fontSize: 13, color: '#34D399', fontWeight: 600 }}>Marcar como completado</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Completion banner */}
          <div style={{ marginTop: 48, background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(6,182,212,0.06))', border: `1px solid ${guide.color}30`, borderRadius: 16, padding: '28px', textAlign: 'center' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🎉</div>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>¡Guía completada!</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 20 }}>
              {guide.id === 'obsidian' && 'Ahora configura n8n para conectar tus automatizaciones.'}
              {guide.id === 'n8n' && 'Ahora conecta Claude AI para agregar inteligencia a tus flujos.'}
              {guide.id === 'claude' && 'Stack completo. Activa tu primera automatización.'}
            </p>
            <Link
              href={guide.id === 'obsidian' ? '/guides/n8n' : guide.id === 'n8n' ? '/guides/claude' : '/automations'}
              className="btn-primary"
              style={{ display: 'inline-flex' }}
            >
              {guide.id === 'claude' ? 'Ver Automatizaciones' : 'Siguiente guía'} →
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
