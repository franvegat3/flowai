'use client'
import DashboardNav from '@/components/DashboardNav'
import { prompts } from '@/lib/data'
import { useState } from 'react'
import { Copy, Check, MessageSquare, Search, ChevronDown } from 'lucide-react'

const categories = ['Todos', 'Estrategia', 'Ventas', 'Reportes', 'Operaciones', 'Contenido', 'Publicidad']

export default function PromptsPage() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [search, setSearch] = useState('')
  const [copied, setCopied] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)

  const filtered = prompts.filter(p => {
    const matchCat = activeCategory === 'Todos' || p.category === activeCategory
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  function copyPrompt(id: string, text: string) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(id)
      setTimeout(() => setCopied(null), 2000)
    })
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-base)' }}>
      <DashboardNav />
      <main style={{ flex: 1, marginLeft: 240, padding: '32px 32px' }}>
        {/* Header */}
        <div style={{ marginBottom: 36 }}>
          <div className="badge badge-green" style={{ marginBottom: 12 }}>Listos para usar</div>
          <h1 style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 8 }}>
            Biblioteca de Prompts
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>
            Prompts específicos para agencias de marketing. Copia, personaliza con tus variables y úsalos en Claude AI.
          </p>
        </div>

        {/* Usage tip */}
        <div style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.15)', borderRadius: 14, padding: '16px 20px', marginBottom: 28, display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <MessageSquare size={18} style={{ color: '#A78BFA', flexShrink: 0, marginTop: 1 }} />
          <div>
            <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>Cómo usar estos prompts</p>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              Los textos entre <code style={{ background: 'rgba(255,255,255,0.08)', padding: '1px 6px', borderRadius: 4, fontSize: 12 }}>{'{{corchetes}}'}</code> son variables que debes reemplazar con información real de tu cliente antes de enviar el prompt a Claude.
            </p>
          </div>
        </div>

        {/* Search + filters */}
        <div style={{ display: 'flex', gap: 16, marginBottom: 28, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar prompts..."
              className="input-field"
              style={{ paddingLeft: 42 }}
            />
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                padding: '10px 16px', borderRadius: 10, cursor: 'pointer', fontSize: 14,
                border: `1px solid ${activeCategory === cat ? '#8B5CF6' : 'var(--border)'}`,
                background: activeCategory === cat ? 'rgba(139,92,246,0.12)' : 'var(--bg-card)',
                color: activeCategory === cat ? '#A78BFA' : 'var(--text-secondary)',
                fontWeight: activeCategory === cat ? 600 : 400,
                transition: 'all 0.15s',
              }}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Count */}
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 20 }}>
          {filtered.length} prompt{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Prompts list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {filtered.map((prompt) => (
            <div key={prompt.id} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden', transition: 'border-color 0.2s' }}>
              {/* Header */}
              <div style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                    <h3 style={{ fontSize: 17, fontWeight: 700 }}>{prompt.title}</h3>
                    <span className={`badge ${prompt.badge}`} style={{ fontSize: 11 }}>{prompt.category}</span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{prompt.description}</p>
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexShrink: 0 }}>
                  <button
                    onClick={() => copyPrompt(prompt.id, prompt.prompt)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      padding: '8px 14px', borderRadius: 8, border: '1px solid var(--border)',
                      background: copied === prompt.id ? 'rgba(16,185,129,0.1)' : 'var(--bg-surface)',
                      color: copied === prompt.id ? '#34D399' : 'var(--text-secondary)',
                      cursor: 'pointer', fontSize: 13, fontWeight: 600, transition: 'all 0.2s',
                    }}
                  >
                    {copied === prompt.id ? <Check size={14} /> : <Copy size={14} />}
                    {copied === prompt.id ? 'Copiado' : 'Copiar'}
                  </button>
                  <button
                    onClick={() => setExpanded(expanded === prompt.id ? null : prompt.id)}
                    style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 4, display: 'flex', alignItems: 'center' }}
                  >
                    <ChevronDown size={18} style={{ transform: expanded === prompt.id ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                  </button>
                </div>
              </div>

              {/* Expanded content */}
              {expanded === prompt.id && (
                <div style={{ borderTop: '1px solid var(--border)' }}>
                  <div style={{ background: '#0D0D14', padding: '20px 24px' }}>
                    <pre style={{ margin: 0, fontSize: 13, lineHeight: 1.8, color: '#E2E8F0', whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontFamily: 'monospace' }}>
                      {prompt.prompt}
                    </pre>
                  </div>
                  <div style={{ padding: '12px 24px', background: 'rgba(139,92,246,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      Reemplaza los textos entre {'{{corchetes}}'} con la información de tu cliente
                    </span>
                    <button
                      onClick={() => copyPrompt(prompt.id, prompt.prompt)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        padding: '8px 16px', borderRadius: 8, border: 'none',
                        background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
                        color: 'white', cursor: 'pointer', fontSize: 13, fontWeight: 600,
                      }}
                    >
                      <Copy size={13} /> Copiar prompt completo
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            <MessageSquare size={40} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
            <p style={{ fontSize: 16 }}>No se encontraron prompts</p>
          </div>
        )}
      </main>
    </div>
  )
}
