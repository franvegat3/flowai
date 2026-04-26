import DashboardNav from '@/components/DashboardNav'
import Link from 'next/link'
import { automations, guides, prompts } from '@/lib/data'
import {
  ArrowRight, Workflow, BookOpen, MessageSquare,
  TrendingUp, Clock, CheckCircle, Zap, Target,
  ChevronRight, Star, Play
} from 'lucide-react'

const quickStats = [
  { label: 'Automatizaciones disponibles', value: '6', change: 'Listas para activar', icon: Workflow, color: '#8B5CF6' },
  { label: 'Horas ahorradas / semana', value: '25h', change: 'Estimado post-setup', icon: Clock, color: '#06B6D4' },
  { label: 'Guías de implementación', value: '3', change: 'Obsidian · n8n · Claude', icon: BookOpen, color: '#10B981' },
  { label: 'Prompts para agencias', value: '8', change: 'Listos para usar', icon: MessageSquare, color: '#F59E0B' },
]

const startingSteps = [
  { title: 'Configura tu perfil', description: 'Dinos sobre tu agencia para personalizar el plan', href: '/setup', done: false, icon: Target },
  { title: 'Instala Obsidian', description: 'Tu cerebro operacional — 15 minutos de setup', href: '/guides/obsidian', done: false, icon: BookOpen },
  { title: 'Configura n8n', description: 'El motor de automatizaciones de tu agencia', href: '/guides/n8n', done: false, icon: Zap },
  { title: 'Conecta Claude AI', description: 'Activa la inteligencia artificial en tus flujos', href: '/guides/claude', done: false, icon: Star },
  { title: 'Activa tu primera automatización', description: 'Empieza con el onboarding de clientes', href: '/automations/client-onboarding', done: false, icon: Play },
]

export default function DashboardPage() {
  const topAutomations = automations.slice(0, 3)

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-base)' }}>
      <DashboardNav />

      {/* Main content */}
      <main style={{ flex: 1, marginLeft: 240, padding: '32px 32px', minHeight: '100vh', overflow: 'auto' }}>
        {/* Welcome header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="badge badge-green" style={{ marginBottom: 12 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 6px #10B981' }} />
                Sistema listo para activar
              </div>
              <h1 style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 8 }}>
                Bienvenido a FlowAI 👋
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>
                Tu agencia automatizada empieza hoy. Sigue los pasos de abajo para activar tu primera automatización.
              </p>
            </div>
            <Link href="/setup" className="btn-primary" style={{ flexShrink: 0 }}>
              Configurar mi agencia <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 40 }}>
          {quickStats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <div key={i} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 9, background: `${stat.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${stat.color}30` }}>
                    <Icon size={17} style={{ color: stat.color }} />
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {stat.label}
                  </span>
                </div>
                <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1, marginBottom: 4 }} className="gradient-text">
                  {stat.value}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{stat.change}</div>
              </div>
            )
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24, alignItems: 'start' }}>
          {/* Left column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Getting started */}
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden' }}>
              <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <h2 style={{ fontSize: 17, fontWeight: 700 }}>Checklist de activación</h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 2 }}>Completa estos pasos para tener tu agencia automatizada</p>
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>0/5</div>
              </div>
              <div style={{ display: 'progress-bar', height: 3, background: 'var(--border)' }}>
                <div style={{ height: 3, width: '0%', background: 'linear-gradient(90deg, #8B5CF6, #06B6D4)' }} />
              </div>
              <div>
                {startingSteps.map((step, i) => {
                  const Icon = step.icon
                  return (
                    <Link key={i} href={step.href} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 24px', borderBottom: i < startingSteps.length - 1 ? '1px solid var(--border)' : 'none', textDecoration: 'none', transition: 'background 0.15s' }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: step.done ? 'rgba(16,185,129,0.15)' : 'rgba(139,92,246,0.1)', border: `2px solid ${step.done ? '#10B981' : 'rgba(139,92,246,0.3)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        {step.done ? <CheckCircle size={17} style={{ color: '#10B981' }} /> : <Icon size={16} style={{ color: '#A78BFA' }} />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>{step.title}</div>
                        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{step.description}</div>
                      </div>
                      <ChevronRight size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* Top automations */}
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden' }}>
              <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h2 style={{ fontSize: 17, fontWeight: 700 }}>Automatizaciones recomendadas</h2>
                <Link href="/automations" style={{ fontSize: 13, color: '#A78BFA', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                  Ver todas <ChevronRight size={14} />
                </Link>
              </div>
              <div>
                {topAutomations.map((auto, i) => (
                  <Link key={i} href={`/automations/${auto.id}`} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 24px', borderBottom: i < topAutomations.length - 1 ? '1px solid var(--border)' : 'none', textDecoration: 'none', transition: 'background 0.15s' }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: `${auto.color}18`, border: `1px solid ${auto.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Workflow size={18} style={{ color: auto.color }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>{auto.title}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>Ahorra {auto.timeSaved}</div>
                    </div>
                    <span className={`badge ${auto.badgeColor}`} style={{ fontSize: 11 }}>{auto.badge}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Quick links */}
            {[
              { title: 'Guías de setup', description: 'Obsidian, n8n, Claude', href: '/guides', icon: BookOpen, color: '#06B6D4' },
              { title: 'Biblioteca de Prompts', description: '8 prompts para agencias', href: '/prompts', icon: MessageSquare, color: '#10B981' },
              { title: 'Todas las Automatizaciones', description: '6 flujos listos para usar', href: '/automations', icon: Workflow, color: '#8B5CF6' },
            ].map((card, i) => {
              const Icon = card.icon
              return (
                <Link key={i} href={card.href} className="card-hover" style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '18px 20px', borderRadius: 14,
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  textDecoration: 'none',
                }}>
                  <div style={{ width: 44, height: 44, borderRadius: 11, background: `${card.color}15`, border: `1px solid ${card.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={20} style={{ color: card.color }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text-primary)' }}>{card.title}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{card.description}</div>
                  </div>
                  <ChevronRight size={15} style={{ color: 'var(--text-muted)' }} />
                </Link>
              )
            })}

            {/* Impact card */}
            <div style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(6,182,212,0.06))', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 16, padding: 24 }}>
              <TrendingUp size={28} style={{ color: '#A78BFA', marginBottom: 14 }} />
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>Tu potencial de ahorro</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                {[
                  { label: 'Onboarding de clientes', value: '8h/cliente' },
                  { label: 'Reportes mensuales', value: '2.5h/reporte' },
                  { label: 'Generación de propuestas', value: '4h/propuesta' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{item.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#34D399' }}>{item.value}</span>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 14, fontWeight: 700 }}>Total estimado</span>
                  <span style={{ fontSize: 18, fontWeight: 800 }} className="gradient-text">25h+/semana</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
