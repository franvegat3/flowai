import DashboardNav from '@/components/DashboardNav'
import Link from 'next/link'
import { guides } from '@/lib/data'
import { ArrowRight, Clock, BookOpen } from 'lucide-react'

export default function GuidesPage() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-base)' }}>
      <DashboardNav />
      <main style={{ flex: 1, marginLeft: 240, padding: '32px 32px' }}>
        <div style={{ marginBottom: 40 }}>
          <div className="badge badge-cyan" style={{ marginBottom: 12 }}>Stack de implementación</div>
          <h1 style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 8 }}>
            Guías de Configuración
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 16, maxWidth: 600 }}>
            Instrucciones paso a paso para configurar las tres herramientas del sistema. Sin programadores, sin código.
          </p>
        </div>

        {/* Stack diagram */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, padding: 28, marginBottom: 36 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, color: 'var(--text-secondary)' }}>El stack de tu agencia automatizada</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {[
              { emoji: '🧠', title: 'Obsidian', desc: 'Cerebro y memoria operacional', color: '#8B5CF6', role: 'Conocimiento + SOPs' },
              { emoji: '⚡', title: 'n8n', desc: 'Motor de automatizaciones', color: '#06B6D4', role: 'Flujos + Ejecución' },
              { emoji: '🤖', title: 'Claude AI', desc: 'Inteligencia artificial', color: '#10B981', role: 'Generación + Análisis' },
            ].map((item, i) => (
              <div key={i} style={{ textAlign: 'center', padding: '24px 16px', background: 'var(--bg-surface)', borderRadius: 12, border: `1px solid ${item.color}20` }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{item.emoji}</div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{item.title}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 10 }}>{item.desc}</div>
                <span style={{ padding: '4px 12px', borderRadius: 20, background: `${item.color}15`, color: item.color, fontSize: 12, fontWeight: 600, border: `1px solid ${item.color}25` }}>
                  {item.role}
                </span>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 16, color: 'var(--text-muted)', fontSize: 13 }}>
            Los tres trabajan juntos: Obsidian almacena el contexto → n8n ejecuta los procesos → Claude AI genera el contenido inteligente
          </div>
        </div>

        {/* Guide cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {guides.map((guide, i) => (
            <Link key={i} href={`/guides/${guide.id}`} className="card-hover" style={{
              textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 24,
              padding: '28px', background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 18,
            }}>
              <div style={{ width: 72, height: 72, borderRadius: 18, background: `${guide.color}15`, border: `1px solid ${guide.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, flexShrink: 0 }}>
                {guide.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <h3 style={{ fontSize: 19, fontWeight: 700 }}>{guide.title}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)', fontSize: 13 }}>
                    <Clock size={13} /> {guide.readTime}
                  </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.6, marginBottom: 14 }}>{guide.description}</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  {guide.steps.slice(0, 3).map((s, j) => (
                    <span key={j} style={{ fontSize: 12, padding: '3px 10px', borderRadius: 6, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                      {s.title.slice(0, 22)}{s.title.length > 22 ? '...' : ''}
                    </span>
                  ))}
                  {guide.steps.length > 3 && (
                    <span style={{ fontSize: 12, padding: '3px 10px', borderRadius: 6, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                      +{guide.steps.length - 3} pasos
                    </span>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: guide.color, fontSize: 14, fontWeight: 600, flexShrink: 0 }}>
                Leer guía <ArrowRight size={16} />
              </div>
            </Link>
          ))}
        </div>

        {/* Help section */}
        <div style={{ marginTop: 36, background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.15)', borderRadius: 16, padding: '24px 28px', display: 'flex', alignItems: 'center', gap: 20 }}>
          <BookOpen size={28} style={{ color: '#67E8F9', flexShrink: 0 }} />
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>¿Por dónde empezar?</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
              Recomendamos este orden: <strong style={{ color: 'var(--text-primary)' }}>Obsidian → n8n → Claude AI</strong>. Cada guía toma menos de 20 minutos. En un fin de semana tienes el stack completo configurado.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
