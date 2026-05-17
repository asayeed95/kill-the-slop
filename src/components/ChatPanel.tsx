'use client'

import { useEffect, useRef, useState } from 'react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const STARTERS = [
  'Show me all 12 lint rules',
  'Which fonts should I avoid?',
  'How do I set up the design system?',
  'What is the verb interface?',
  'How do I configure GitHub Actions?',
]

export default function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const send = async (text: string) => {
    if (!text.trim() || loading) return
    const userMsg: Message = { role: 'user', content: text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    const assistantMsg: Message = { role: 'assistant', content: '' }
    setMessages((prev) => [...prev, assistantMsg])

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      })

      if (!res.body) throw new Error('No stream')
      const reader = res.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value, { stream: true })
        setMessages((prev) => {
          const updated = [...prev]
          const last = updated[updated.length - 1]
          if (last && last.role === 'assistant') {
            updated[updated.length - 1] = { ...last, content: last.content + chunk }
          }
          return updated
        })
      }
    } catch {
      setMessages((prev) => {
        const updated = [...prev]
        const last = updated[updated.length - 1]
        if (last && last.role === 'assistant') {
          updated[updated.length - 1] = { ...last, content: 'Something went wrong. Try again.' }
        }
        return updated
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        width: '280px',
        minWidth: '280px',
        height: '100vh',
        position: 'sticky',
        top: 0,
        display: 'flex',
        flexDirection: 'column',
        borderLeft: '1px solid var(--border)',
        background: 'rgba(255,255,255,0.01)',
        flexShrink: 0,
      }}
    >
      {/* Header */}
      <div style={{ padding: '16px', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', display: 'inline-block', animation: 'pulse 2s infinite' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-label)', color: 'var(--foreground)', fontWeight: 500 }}>Ask the guide</span>
        </div>
        <p style={{ fontSize: '10px', color: 'var(--muted)', marginTop: '4px' }}>RAG search across all 20 chapters</p>
      </div>

      {/* Messages */}
      <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
        {messages.length === 0 ? (
          <div>
            <p style={{ fontSize: '11px', color: 'var(--muted)', marginBottom: '10px', textAlign: 'center' }}>Try asking:</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {STARTERS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  style={{
                    textAlign: 'left',
                    padding: '8px 10px',
                    border: '1px solid var(--border)',
                    borderRadius: '6px',
                    background: 'rgba(255,255,255,0.02)',
                    color: 'var(--muted)',
                    fontSize: '11px',
                    cursor: 'pointer',
                    transition: 'all var(--dur-micro)',
                    lineHeight: 1.4,
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                <div
                  style={{
                    maxWidth: '88%',
                    padding: '8px 12px',
                    borderRadius: msg.role === 'user' ? '10px 10px 2px 10px' : '10px 10px 10px 2px',
                    background: msg.role === 'user' ? 'var(--accent)' : 'rgba(255,255,255,0.05)',
                    border: msg.role === 'assistant' ? '1px solid var(--border)' : 'none',
                    fontSize: '12px',
                    color: 'var(--foreground)',
                    lineHeight: 1.55,
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {msg.content || (loading && i === messages.length - 1 ? '…' : '')}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Input */}
      <div style={{ padding: '12px', borderTop: '1px solid var(--border)', flexShrink: 0 }}>
        <form
          onSubmit={(e) => { e.preventDefault(); void send(input) }}
          style={{ display: 'flex', gap: '6px' }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything…"
            disabled={loading}
            style={{
              flex: 1,
              background: 'var(--code-bg)',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              padding: '8px 10px',
              fontSize: '12px',
              color: 'var(--foreground)',
              outline: 'none',
            }}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            style={{
              background: 'var(--accent)',
              border: 'none',
              borderRadius: '6px',
              padding: '8px 12px',
              color: 'white',
              fontSize: '12px',
              cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
              opacity: loading || !input.trim() ? 0.5 : 1,
              transition: 'opacity var(--dur-micro)',
            }}
          >
            ↑
          </button>
        </form>
      </div>
    </div>
  )
}
