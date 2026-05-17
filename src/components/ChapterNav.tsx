'use client'

import { useEffect, useState } from 'react'
import { CHAPTERS } from '@/lib/chapters'
import { getCompletedChapters } from '@/lib/progress'

interface ChapterNavProps {
  activeChapterId: number
  onChapterSelect: (id: number) => void
}

export default function ChapterNav({ activeChapterId, onChapterSelect }: ChapterNavProps) {
  const [completed, setCompleted] = useState<number[]>([])

  useEffect(() => {
    setCompleted(getCompletedChapters())
    const handleStorage = () => setCompleted(getCompletedChapters())
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const totalBuilt = CHAPTERS.filter((c) => c.built).length
  const completedBuilt = completed.filter((id) => CHAPTERS.some((c) => c.id === id && c.built)).length
  const pct = totalBuilt > 0 ? (completedBuilt / totalBuilt) * 100 : 0

  return (
    <nav
      aria-label="Chapter navigation"
      style={{
        width: '240px',
        minWidth: '240px',
        height: '100vh',
        position: 'sticky',
        top: 0,
        overflowY: 'auto',
        borderRight: '1px solid var(--border)',
        background: 'var(--background)',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
      }}
    >
      <div style={{ padding: '20px 16px 16px', borderBottom: '1px solid var(--border)' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-label)', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
          Kill the Slop
        </p>
        <p style={{ fontSize: 'var(--text-label)', color: 'var(--muted)' }}>
          {completedBuilt}/{totalBuilt} chapters complete
        </p>
        <div style={{ marginTop: '8px', height: '2px', background: 'var(--border)', borderRadius: '1px', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${pct}%`, background: 'var(--accent)', borderRadius: '1px', transition: 'width var(--dur-standard) var(--ease-enter)' }} />
        </div>
      </div>

      <ul role="list" style={{ listStyle: 'none', flex: 1, padding: '8px 0' }}>
        {CHAPTERS.map((chapter) => {
          const isActive = chapter.id === activeChapterId
          const isDone = completed.includes(chapter.id)
          const isDisabled = !chapter.built

          return (
            <li key={chapter.id}>
              <button
                onClick={() => !isDisabled && onChapterSelect(chapter.id)}
                disabled={isDisabled}
                aria-current={isActive ? 'page' : undefined}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  background: isActive ? 'rgba(220,38,38,0.08)' : 'transparent',
                  borderLeft: isActive ? '2px solid var(--accent)' : '2px solid transparent',
                  cursor: isDisabled ? 'not-allowed' : 'pointer',
                  opacity: isDisabled ? 0.4 : 1,
                  transition: 'background var(--dur-micro) var(--ease-enter)',
                  border: 'none',
                  outline: 'none',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: isDone ? 'var(--accent)' : 'var(--muted)', minWidth: '16px', lineHeight: '1.8', flexShrink: 0 }}>
                  {isDone ? '✓' : String(chapter.id).padStart(2, '0')}
                </span>
                <div>
                  <p style={{ fontSize: 'var(--text-label)', color: isActive ? 'var(--foreground)' : 'var(--muted)', fontWeight: isActive ? 500 : 400, lineHeight: '1.4', marginBottom: '2px' }}>
                    {chapter.title}
                  </p>
                  {isActive && (
                    <p style={{ fontSize: '10px', color: 'var(--muted)', lineHeight: '1.4' }}>
                      {chapter.subtitle}
                    </p>
                  )}
                </div>
              </button>
            </li>
          )
        })}
      </ul>

      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', textAlign: 'center' }}>
          ui-ux-pro-max · 78.5k ★
        </p>
      </div>
    </nav>
  )
}
