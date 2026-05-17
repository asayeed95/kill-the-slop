'use client'

import { useState } from 'react'

interface PromptBlockProps {
  label?: string
  children: string
}

export default function PromptBlock({ label = 'Claude Prompt', children }: PromptBlockProps) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(children)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{ background: 'var(--code-bg)', border: '1px solid var(--border)', borderLeft: '3px solid var(--accent)', borderRadius: '8px', overflow: 'hidden', marginBottom: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', borderBottom: '1px solid var(--border)' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          {label}
        </span>
        <button
          onClick={copy}
          style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: copied ? '#86efac' : 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer', transition: 'color var(--dur-micro)' }}
        >
          {copied ? '✓ copied' : 'copy'}
        </button>
      </div>
      <pre style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-code)', color: '#e2e8f0', lineHeight: 1.65, padding: '16px', overflowX: 'auto', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
        <code>{children}</code>
      </pre>
    </div>
  )
}
