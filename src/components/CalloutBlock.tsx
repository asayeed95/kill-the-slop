type Variant = 'tip' | 'warning' | 'critical'

interface CalloutBlockProps {
  variant: Variant
  title?: string
  children: React.ReactNode
}

const VARIANT_STYLES: Record<Variant, { bg: string; border: string; label: string; labelColor: string }> = {
  tip:      { bg: 'rgba(59,130,246,0.06)',  border: '#1e3a5f',  label: 'Tip',      labelColor: '#60a5fa' },
  warning:  { bg: 'rgba(234,179,8,0.06)',   border: '#713f12',  label: 'Warning',  labelColor: '#fbbf24' },
  critical: { bg: 'rgba(220,38,38,0.06)',   border: '#7f1d1d',  label: 'Critical', labelColor: '#f87171' },
}

export default function CalloutBlock({ variant, title, children }: CalloutBlockProps) {
  const s = VARIANT_STYLES[variant]
  return (
    <div style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: '8px', padding: '16px 20px', marginBottom: '24px' }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 600, color: s.labelColor, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: title ? '6px' : '10px' }}>
        {s.label}
      </p>
      {title && (
        <p style={{ fontSize: 'var(--text-body)', fontWeight: 500, color: 'var(--foreground)', marginBottom: '8px' }}>
          {title}
        </p>
      )}
      <div style={{ fontSize: 'var(--text-body)', color: 'var(--muted)', lineHeight: 1.65 }}>
        {children}
      </div>
    </div>
  )
}
