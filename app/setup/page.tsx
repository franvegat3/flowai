'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Zap, ArrowRight, ArrowLeft, CheckCircle, Building2, Users, DollarSign, Wrench, AlertCircle, Sparkles, Clock } from 'lucide-react'

type StepData = {
  agencyName: string
  size: string
  services: string[]
  revenue: string
  crm: string
  pmTool: string
  communication: string
  billing: string
  painPrimary: string
  hoursAdmin: string
  painSecondary: string
}

type StringKeys = 'crm' | 'pmTool' | 'communication' | 'billing'

const agencySizes = [
  { value: 'solo', label: 'Solo yo', sub: '1 persona' },
  { value: 'small', label: 'Pequeña', sub: '2-5 personas' },
  { value: 'medium', label: 'Mediana', sub: '6-15 personas' },
  { value: 'large', label: 'Grande', sub: '15+ personas' },
]

const serviceOptions = [
  'Social Media', 'SEO/SEM', 'Paid Ads', 'Diseño Gráfico',
  'Email Marketing', 'Contenido / Copywriting', 'Web Development',
  'Branding', 'PR / Relaciones Públicas', 'Consultoría'
]

const revenueOptions = [
  { value: 'under3k', label: 'Menos de $3K USD/mes' },
  { value: '3k-10k', label: '$3K – $10K USD/mes' },
  { value: '10k-30k', label: '$10K – $30K USD/mes' },
  { value: 'over30k', label: 'Más de $30K USD/mes' },
]

const toolOptions: Record<string, { value: string; label: string }[]> = {
  crm: [
    { value: 'none', label: 'No uso CRM' },
    { value: 'hubspot', label: 'HubSpot' },
    { value: 'salesforce', label: 'Salesforce' },
    { value: 'pipedrive', label: 'Pipedrive' },
    { value: 'notion', label: 'Notion como CRM' },
    { value: 'sheets', label: 'Google Sheets' },
    { value: 'whatsapp', label: 'WhatsApp' },
  ],
  pm: [
    { value: 'none', label: 'Sin herramienta' },
    { value: 'notion', label: 'Notion' },
    { value: 'asana', label: 'Asana' },
    { value: 'clickup', label: 'ClickUp' },
    { value: 'trello', label: 'Trello' },
    { value: 'monday', label: 'Monday.com' },
  ],
  comm: [
    { value: 'whatsapp', label: 'WhatsApp' },
    { value: 'slack', label: 'Slack' },
    { value: 'email', label: 'Solo email' },
    { value: 'teams', label: 'Microsoft Teams' },
    { value: 'discord', label: 'Discord' },
  ],
  billing: [
    { value: 'manual', label: 'Manual / Word' },
    { value: 'excel', label: 'Excel / Sheets' },
    { value: 'stripe', label: 'Stripe' },
    { value: 'conekta', label: 'Conekta' },
    { value: 'factura', label: 'Facturama / SAT' },
    { value: 'xero', label: 'Xero / QuickBooks' },
  ],
}

const painPoints = [
  { value: 'onboarding', label: 'Onboarding de clientes lento y manual', hours: '8h/cliente', color: '#8B5CF6' },
  { value: 'reports', label: 'Generar reportes mensuales toma demasiado tiempo', hours: '2.5h/cliente/mes', color: '#06B6D4' },
  { value: 'followup', label: 'Se pierden leads por falta de follow-up', hours: '15h/semana', color: '#10B981' },
  { value: 'proposals', label: 'Crear propuestas comerciales consume horas', hours: '4h/propuesta', color: '#F59E0B' },
  { value: 'invoicing', label: 'Perseguir pagos de clientes es incómodo', hours: '5h/mes', color: '#EF4444' },
  { value: 'content', label: 'Gestionar contenido de redes para múltiples clientes', hours: '10h/semana', color: '#8B5CF6' },
]

const recommendedAutomations: Record<string, string[]> = {
  onboarding: ['Onboarding de Clientes', 'Generador de Propuestas', 'Reportes Mensuales'],
  reports: ['Reportes Mensuales Automáticos', 'Onboarding de Clientes', 'Contenido Redes Sociales'],
  followup: ['Secuencias de Follow-up', 'Generador de Propuestas', 'Cobros y Pagos'],
  proposals: ['Generador de Propuestas', 'Secuencias de Follow-up', 'Onboarding de Clientes'],
  invoicing: ['Cobros y Pagos Automáticos', 'Secuencias de Follow-up', 'Reportes Mensuales'],
  content: ['Contenido Redes Sociales', 'Reportes Mensuales', 'Onboarding de Clientes'],
}

export default function SetupPage() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState<StepData>({
    agencyName: '', size: '', services: [], revenue: '',
    crm: '', pmTool: '', communication: '', billing: '',
    painPrimary: '', hoursAdmin: '', painSecondary: '',
  })
  const router = useRouter()
  const totalSteps = 4

  function toggleService(s: string) {
    setData(prev => ({
      ...prev,
      services: prev.services.includes(s) ? prev.services.filter(x => x !== s) : [...prev.services, s],
    }))
  }

  const recommended = data.painPrimary ? recommendedAutomations[data.painPrimary] || [] : []
  const timeSaved = data.painPrimary ? painPoints.find(p => p.value === data.painPrimary)?.hours : null

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', padding: '40px 24px' }}>
      {/* Header */}
      <div style={{ maxWidth: 700, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 48 }}>
        <Link href="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={16} color="white" fill="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: 17 }}>FlowAI</span>
        </Link>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} style={{
              width: i < step - 1 ? 24 : i === step - 1 ? 32 : 8,
              height: 8, borderRadius: 4,
              background: i < step - 1 ? '#10B981' : i === step - 1 ? '#8B5CF6' : 'var(--border)',
              transition: 'all 0.3s ease',
            }} />
          ))}
          <span style={{ color: 'var(--text-muted)', fontSize: 13, marginLeft: 8 }}>{step}/{totalSteps}</span>
        </div>
      </div>

      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        {/* Step 1: Agency Profile */}
        {step === 1 && (
          <div className="animate-fadeInUp">
            <div style={{ marginBottom: 40 }}>
              <div className="badge badge-violet" style={{ marginBottom: 16 }}>Paso 1 de 4</div>
              <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 12, letterSpacing: '-0.02em' }}>
                Perfil de tu agencia
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>
                Cuéntanos sobre tu agencia para personalizar tu plan de automatización.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>
                  <Building2 size={14} style={{ display: 'inline', marginRight: 6 }} />Nombre de tu agencia
                </label>
                <input type="text" value={data.agencyName} onChange={e => setData(p => ({ ...p, agencyName: e.target.value }))}
                  placeholder="Ej: Digital Growth Agency" className="input-field" />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12 }}>
                  <Users size={14} style={{ display: 'inline', marginRight: 6 }} />Tamaño del equipo
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
                  {agencySizes.map(s => (
                    <button key={s.value} onClick={() => setData(p => ({ ...p, size: s.value }))} style={{
                      padding: '16px', borderRadius: 12, border: `2px solid ${data.size === s.value ? '#8B5CF6' : 'var(--border)'}`,
                      background: data.size === s.value ? 'rgba(139,92,246,0.1)' : 'var(--bg-card)',
                      cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s',
                    }}>
                      <div style={{ fontWeight: 600, fontSize: 15, color: data.size === s.value ? '#A78BFA' : 'var(--text-primary)' }}>{s.label}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{s.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12 }}>
                  Servicios que ofreces
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {serviceOptions.map(s => (
                    <button key={s} onClick={() => toggleService(s)} style={{
                      padding: '8px 14px', borderRadius: 20, cursor: 'pointer',
                      border: `1px solid ${data.services.includes(s) ? '#8B5CF6' : 'var(--border)'}`,
                      background: data.services.includes(s) ? 'rgba(139,92,246,0.12)' : 'var(--bg-card)',
                      color: data.services.includes(s) ? '#A78BFA' : 'var(--text-secondary)',
                      fontSize: 14, fontWeight: data.services.includes(s) ? 600 : 400,
                      transition: 'all 0.15s',
                    }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12 }}>
                  <DollarSign size={14} style={{ display: 'inline', marginRight: 6 }} />Facturación mensual aproximada
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {revenueOptions.map(r => (
                    <button key={r.value} onClick={() => setData(p => ({ ...p, revenue: r.value }))} style={{
                      padding: '14px 18px', borderRadius: 10, border: `2px solid ${data.revenue === r.value ? '#8B5CF6' : 'var(--border)'}`,
                      background: data.revenue === r.value ? 'rgba(139,92,246,0.1)' : 'var(--bg-card)',
                      cursor: 'pointer', textAlign: 'left', fontSize: 15,
                      color: data.revenue === r.value ? '#A78BFA' : 'var(--text-primary)',
                      fontWeight: data.revenue === r.value ? 600 : 400,
                      transition: 'all 0.2s',
                    }}>
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Current Tools */}
        {step === 2 && (
          <div className="animate-fadeInUp">
            <div style={{ marginBottom: 40 }}>
              <div className="badge badge-cyan" style={{ marginBottom: 16 }}>Paso 2 de 4</div>
              <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 12, letterSpacing: '-0.02em' }}>
                Tus herramientas actuales
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>
                Conectaremos todo en un sistema automatizado. ¿Qué usas hoy?
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {([
                { key: 'crm' as StringKeys, label: 'CRM / Gestión de clientes', icon: Users, opts: 'crm' },
                { key: 'pmTool' as StringKeys, label: 'Gestión de proyectos', icon: Wrench, opts: 'pm' },
                { key: 'communication' as StringKeys, label: 'Comunicación interna', icon: Zap, opts: 'comm' },
                { key: 'billing' as StringKeys, label: 'Facturación / Cobros', icon: DollarSign, opts: 'billing' },
              ] as { key: StringKeys; label: string; icon: React.ElementType; opts: string }[]).map(({ key, label, icon: Icon, opts }) => (
                <div key={key}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12 }}>
                    <Icon size={14} /> {label}
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    {toolOptions[opts].map(t => (
                      <button key={t.value} onClick={() => setData(p => ({ ...p, [key]: t.value }))} style={{
                        padding: '9px 16px', borderRadius: 10, cursor: 'pointer',
                        border: `2px solid ${data[key] === t.value ? '#06B6D4' : 'var(--border)'}`,
                        background: data[key] === t.value ? 'rgba(6,182,212,0.1)' : 'var(--bg-card)',
                        color: data[key] === t.value ? '#67E8F9' : 'var(--text-secondary)',
                        fontSize: 14, fontWeight: data[key] === t.value ? 600 : 400,
                        transition: 'all 0.15s',
                      }}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Pain Points */}
        {step === 3 && (
          <div className="animate-fadeInUp">
            <div style={{ marginBottom: 40 }}>
              <div className="badge badge-orange" style={{ marginBottom: 16 }}>Paso 3 de 4</div>
              <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 12, letterSpacing: '-0.02em' }}>
                ¿Dónde pierdes más tiempo?
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>
                Elige el proceso que más te quita tiempo. Empezaremos por ahí.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
              {painPoints.map(p => (
                <button key={p.value} onClick={() => setData(prev => ({ ...prev, painPrimary: p.value }))} style={{
                  padding: '18px 20px', borderRadius: 14,
                  border: `2px solid ${data.painPrimary === p.value ? p.color : 'var(--border)'}`,
                  background: data.painPrimary === p.value ? `${p.color}12` : 'var(--bg-card)',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  textAlign: 'left', transition: 'all 0.2s',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: p.color, flexShrink: 0, boxShadow: data.painPrimary === p.value ? `0 0 8px ${p.color}` : 'none' }} />
                    <span style={{ fontSize: 15, fontWeight: data.painPrimary === p.value ? 600 : 400, color: data.painPrimary === p.value ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                      {p.label}
                    </span>
                  </div>
                  <span style={{ fontSize: 13, color: p.color, fontWeight: 700, background: `${p.color}15`, padding: '4px 10px', borderRadius: 8, flexShrink: 0, marginLeft: 12 }}>
                    {p.hours}
                  </span>
                </button>
              ))}
            </div>

            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 10 }}>
                <Clock size={14} /> ¿Cuántas horas por semana pierdes en tareas administrativas?
              </label>
              <div style={{ display: 'flex', gap: 10 }}>
                {['5-10h', '10-20h', '20-30h', '30h+'].map(h => (
                  <button key={h} onClick={() => setData(p => ({ ...p, hoursAdmin: h }))} style={{
                    padding: '10px 16px', borderRadius: 10, cursor: 'pointer', flex: 1,
                    border: `2px solid ${data.hoursAdmin === h ? '#8B5CF6' : 'var(--border)'}`,
                    background: data.hoursAdmin === h ? 'rgba(139,92,246,0.1)' : 'var(--bg-card)',
                    color: data.hoursAdmin === h ? '#A78BFA' : 'var(--text-secondary)',
                    fontSize: 14, fontWeight: data.hoursAdmin === h ? 700 : 400,
                    transition: 'all 0.15s',
                  }}>
                    {h}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Blueprint */}
        {step === 4 && (
          <div className="animate-fadeInUp">
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                <Sparkles size={32} style={{ color: '#A78BFA' }} />
              </div>
              <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 12, letterSpacing: '-0.02em' }}>
                Tu Blueprint Personalizado
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: 16, maxWidth: 500, margin: '0 auto' }}>
                Basado en tu agencia, aquí está tu plan de automatización priorizado.
              </p>
            </div>

            {/* Summary */}
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, padding: 24, marginBottom: 24 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: 'var(--text-secondary)' }}>Tu agencia</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { label: 'Nombre', value: data.agencyName || 'Tu Agencia' },
                  { label: 'Tamaño', value: agencySizes.find(s => s.value === data.size)?.label || '—' },
                  { label: 'Facturación', value: revenueOptions.find(r => r.value === data.revenue)?.label || '—' },
                  { label: 'Servicios', value: data.services.slice(0, 2).join(', ') + (data.services.length > 2 ? '...' : '') || '—' },
                ].map(item => (
                  <div key={item.label}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>{item.label}</div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Time savings estimate */}
            {data.hoursAdmin && (
              <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 16, padding: 20, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(16,185,129,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Clock size={22} style={{ color: '#10B981' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: '#34D399' }}>
                    Puedes recuperar {data.hoursAdmin} por semana
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 2 }}>
                    Con las automatizaciones recomendadas para tu agencia
                  </div>
                </div>
              </div>
            )}

            {/* Recommended automations */}
            <div style={{ marginBottom: 32 }}>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 16 }}>
                <Sparkles size={16} style={{ display: 'inline', marginRight: 8, color: '#A78BFA' }} />
                Tus 3 automatizaciones prioritarias
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {(recommended.length > 0 ? recommended : ['Onboarding de Clientes', 'Reportes Mensuales', 'Generador de Propuestas']).map((auto, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12 }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: 'white', flexShrink: 0 }}>
                      {i + 1}
                    </div>
                    <span style={{ fontWeight: 600, fontSize: 15 }}>{auto}</span>
                    <CheckCircle size={18} style={{ color: '#10B981', marginLeft: 'auto' }} />
                  </div>
                ))}
              </div>
            </div>

            <button onClick={() => router.push('/dashboard')} className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 17, padding: 16 }}>
              Ir a mi Dashboard <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 40 }}>
          <button onClick={() => setStep(s => Math.max(1, s - 1))} disabled={step === 1} className="btn-secondary" style={{ opacity: step === 1 ? 0 : 1, pointerEvents: step === 1 ? 'none' : 'auto' }}>
            <ArrowLeft size={16} /> Anterior
          </button>
          {step < 4 && (
            <button onClick={() => setStep(s => Math.min(4, s + 1))} className="btn-primary">
              Continuar <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
