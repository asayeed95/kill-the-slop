'use client'

import { useState } from 'react'

interface DiffLine {
  type: 'add' | 'remove' | 'context'
  content: string
}

interface CodeDiffProps {
  filename?: string
  lines: DiffLine[]
}

function parseDiff(raw: string): DiffLine[] {
  return raw.split('\n').map((line) => {
    if (line.startsWith('+')) return { type: 'add', content: line.slice(1) }
    if (line.startsWith('-')) return { type: 'remove', content: line.slice(1) }
    return { type: 'context', content: line.startsWith(' ') ? line.slice(1) : line }
  })
}

export function CodeDiffRaw({ filename, raw }: { filename?: string; raw: string }) {
  return <CodeDiff filename={filename} lines={parseDiff(raw)} />
}

export default function CodeDiff({ filename, lines }: CodeDiffProps) {
  const [copied, setCopied] = useState(false)

  const addedLines = lines.filter((l) => l.type === 'add').map((l) => l.content).join('\n')

  const copy = async () => {
    await navigator.clipboard.writeText(addedLines)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{ background: 'var(--code-bg)', border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden', marginBottom: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}>
        {filename ? (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-code)', color: 'var(--muted)' }}>
            {filename}
          </span>
        ) : (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>diff</span>
        )}
        <button
          onClick={copy}
          style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: copied ? '#86efac' : 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          {copied ? '✓ copied' : 'copy +lines'}
        </button>
      </div>
      <div style={{ padding: '8px 0', overflowX: 'auto' }}>
        {lines.map((line, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              padding: '1px 16px',
              background: line.type === 'add' ? 'rgba(134,239,172,0.07)' : line.type === 'remove' ? 'rgba(248,113,113,0.07)' : 'transparent',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-code)', color: line.type === 'add' ? '#86efac' : line.type === 'remove' ? '#f87171' : 'var(--muted)', userSelect: 'none', width: '14px', flexShrink: 0 }}>
              {line.type === 'add' ? '+' : line.type === 'remove' ? '-' : ' '}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-code)', color: line.type === 'add' ? '#dcfce7' : line.type === 'remove' ? '#fecaca' : '#a1a1aa', lineHeight: 1.6, whiteSpace: 'pre' }}>
              {line.content}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
