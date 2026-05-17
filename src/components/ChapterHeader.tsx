interface ChapterHeaderProps {
  id: number
  title: string
  subtitle: string
  estimatedMinutes?: number
}

export default function ChapterHeader({ id, title, subtitle, estimatedMinutes }: ChapterHeaderProps) {
  return (
    <header style={{ marginBottom: '48px', paddingBottom: '32px', borderBottom: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-label)', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
          Chapter {String(id).padStart(2, '0')}
        </span>
        {estimatedMinutes && (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-label)', color: 'var(--muted)' }}>
            · {estimatedMinutes} min read
          </span>
        )}
      </div>
      <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 5vw, var(--text-display))', fontWeight: 400, lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--foreground)', marginBottom: '16px' }}>
        {title}
      </h1>
      <p style={{ fontSize: 'var(--text-subhead)', color: 'var(--muted)', lineHeight: 1.5, maxWidth: '520px' }}>
        {subtitle}
      </p>
    </header>
  )
}
