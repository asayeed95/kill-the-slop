'use client'

import { useState } from 'react'

type Severity = 'Critical' | 'High' | 'Medium' | 'Info'

interface LintCardProps {
  id: string
  label: string
  severity: Severity
  description: string
  fix: string
  example?: string
}

const SEVERITY_STYLES: Record<Severity, { border: string; badge: string; text: string }> = {
  Critical: { border: '#7f1d1d', badge: 'rgba(220,38,38,0.15)', text: '#f87171' },
  High:     { border: '#78350f', badge: 'rgba(249,115,22,0.12)', text: '#fb923c' },
  Medium:   { border: '#713f12', badge: 'rgba(234,179,8,0.12)',  text: '#facc15' },
  Info:     { border: '#27272a', badge: 'rgba(161,161,170,0.12)', text: '#a1a1aa' },
}

export default function LintCard({ id, label, severity, description, fix, example }: LintCardProps) {
  const [expanded, setExpanded] = useState(false)
  const s = SEVERITY_STYLES[severity]

  return (
    <div style={{ border: `1px solid ${s.border}`, borderRadius: '10px', background: 'rgba(255,255,255,0.02)', overflow: 'hidden', marginBottom: '12px' }}>
      <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 600, color: s.text, background: s.badge, border: `1px solid ${s.border}`, borderRadius: '4px', padding: '2px 6px', textTransform: 'uppercase', letterSpacing: '0.06em', flexShrink: 0 }}>
          {severity}
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-code)', color: 'var(--muted)', flexShrink: 0 }}>
          {id}
        </span>
        <span style={{ fontSize: 'var(--text-body)', color: 'var(--foreground)', flex: 1 }}>
          {label}
        </span>
        <button
          onClick={() => setExpanded(!expanded)}
          style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px', borderRadius: '4px', transition: 'color var(--dur-micro)' }}
          aria-label={expanded ? 'Collapse fix details' : 'Expand fix details'}
        >
          {expanded ? '▲ hide' : '▼ fix'}
        </button>
      </div>
      {expanded && (
        <div style={{ padding: '0 16px 16px', borderTop: `1px solid ${s.border}` }}>
          <p style={{ fontSize: 'var(--text-body)', color: 'var(--muted)', lineHeight: 1.6, marginTop: '12px', marginBottom: '12px' }}>
            {description}
          </p>
          <div style={{ background: 'var(--code-bg)', border: '1px solid var(--border)', borderRadius: '6px', padding: '12px 14px' }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--accent)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Fix</p>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-code)', color: '#86efac', lineHeight: 1.5 }}>
              {fix}
            </p>
          </div>
          {example && (
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-code)', color: 'var(--muted)', marginTop: '10px', lineHeight: 1.5 }}>
              {example}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
