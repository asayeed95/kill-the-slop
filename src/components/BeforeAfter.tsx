'use client'

import { useState } from 'react'

interface BeforeAfterProps {
  label?: string
  before: React.ReactNode
  after: React.ReactNode
  beforeLabel?: string
  afterLabel?: string
}

export default function BeforeAfter({
  label,
  before,
  after,
  beforeLabel = 'Before (AI slop)',
  afterLabel = 'After (bar raised)',
}: BeforeAfterProps) {
  const [showing, setShowing] = useState<'before' | 'after'>('before')

  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: '10px', overflow: 'hidden', marginBottom: '32px' }}>
      {label && (
        <div style={{ padding: '10px 16px', borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.01)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</span>
        </div>
      )}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
        {(['before', 'after'] as const).map((side) => (
          <button
            key={side}
            onClick={() => setShowing(side)}
            style={{
              flex: 1,
              padding: '10px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: showing === side ? 'var(--foreground)' : 'var(--muted)',
              background: showing === side ? (side === 'after' ? 'rgba(134,239,172,0.06)' : 'rgba(248,113,113,0.06)') : 'transparent',
              border: 'none',
              borderBottom: showing === side ? `2px solid ${side === 'after' ? '#86efac' : '#f87171'}` : '2px solid transparent',
              cursor: 'pointer',
              transition: 'all var(--dur-micro)',
            }}
          >
            {side === 'before' ? beforeLabel : afterLabel}
          </button>
        ))}
      </div>
      <div style={{ padding: '24px', minHeight: '160px' }}>
        {showing === 'before' ? before : after}
      </div>
    </div>
  )
}
