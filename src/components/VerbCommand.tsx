'use client'

import { useEffect, useRef, useState } from 'react'

interface VerbCommandProps {
  verb: string
  command: string
  description: string
}

export default function VerbCommand({ verb, command, description }: VerbCommandProps) {
  const [displayed, setDisplayed] = useState('')
  const ref = useRef<HTMLDivElement>(null)
  const full = `${verb}: ${command}`

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setDisplayed(full)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry?.isIntersecting) {
          let i = 0
          const id = setInterval(() => {
            i++
            setDisplayed(full.slice(0, i))
            if (i >= full.length) clearInterval(id)
          }, 28)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [full])

  return (
    <div ref={ref} style={{ background: '#0a0a0c', border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden', marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', borderBottom: '1px solid var(--border)' }}>
        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f87171', display: 'inline-block' }} />
        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#fbbf24', display: 'inline-block' }} />
        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#4ade80', display: 'inline-block' }} />
      </div>
      <div style={{ padding: '14px 16px' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-code)', color: '#fafafa', lineHeight: 1.5, minHeight: '20px' }}>
          <span style={{ color: 'var(--accent)', marginRight: '8px' }}>$</span>
          {displayed}
          <span style={{ borderRight: '2px solid var(--accent)', marginLeft: '1px', animation: 'pulse 1s step-end infinite' }}>&nbsp;</span>
        </p>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginTop: '8px', lineHeight: 1.5 }}>
          {description}
        </p>
      </div>
    </div>
  )
}
