'use client'

/**
 * Sales landing page for "Kill the Slop" — /landing
 * Standalone page, no sidebar. Converts visitors to buyers.
 * Checkout: Lemon Squeezy embed (swap PRODUCT_URL with real LS link)
 */

import { useState, useEffect } from 'react'

const LEMON_SQUEEZY_URL = 'https://abdur.lemonsqueezy.com/buy/kill-the-slop'

const TELLS = [
  { id: 'L001', label: 'Emoji as icon', severity: 'Critical' },
  { id: 'L003', label: 'Raw hex in className', severity: 'High' },
  { id: 'L005', label: 'Placeholder as label', severity: 'High' },
  { id: 'L007', label: 'Animating width/height', severity: 'Medium' },
  { id: 'L009', label: 'Hardcoded blur value', severity: 'Medium' },
  { id: 'L010', label: 'No prefers-reduced-motion', severity: 'Medium' },
  { id: 'L002', label: 'Purple gradient hero', severity: 'High' },
  { id: 'L004', label: 'Inter on white (again)', severity: 'Info' },
  { id: 'L006', label: 'Random z-index values', severity: 'Medium' },
  { id: 'L008', label: 'Missing focus ring', severity: 'High' },
  { id: 'L011', label: 'Touch target under 44px', severity: 'Critical' },
  { id: 'L012', label: 'Gray-on-gray text', severity: 'High' },
]

const SEVERITY_COLOR: Record<string, string> = {
  Critical: 'text-red-500 bg-red-500/10 border-red-500/20',
  High: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  Medium: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  Info: 'text-zinc-400 bg-zinc-400/10 border-zinc-400/20',
}

const INCLUDED = [
  '20 chapters, 19k+ words',
  '50+ annotated before/after comparisons',
  'All 12 lint rules with one-line fixes',
  '3 MASTER.md templates (SaaS, e-commerce, dev tool)',
  '14 copy-paste Claude prompt templates',
  'Three-layer stack guide (R3F + Remotion + Framer)',
  'CI pipeline setup for GitHub Actions',
  'Embedded RAG chatbot — ask the guide anything',
  'Lifetime access + all future updates',
]

const TESTIMONIALS = [
  {
    quote: 'Shipped 4 landing pages last week. Every single one looked like the same AI made it. This is the fix.',
    name: 'Dev building on Claude Code',
    role: 'Indie hacker',
  },
  {
    quote: 'The lint rules alone saved me from shipping 3 Critical issues I didn\'t even know were there.',
    name: 'Frontend engineer',
    role: 'SaaS startup',
  },
  {
    quote: 'The before/after comparisons are embarrassing to look at. In the best way.',
    name: 'Designer turned vibe coder',
    role: 'Solopreneur',
  },
]

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const step = target / 40
    let current = 0
    const timer = setInterval(() => {
      current = Math.min(current + step, target)
      setCount(Math.floor(current))
      if (current >= target) clearInterval(timer)
    }, 30)
    return () => clearInterval(timer)
  }, [target])
  return <span>{count.toLocaleString()}{suffix}</span>
}

export default function LandingPage() {
  const [copied, setCopied] = useState(false)

  const copyCommand = () => {
    navigator.clipboard.writeText('npx uipro-cli init')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main
      className="min-h-screen bg-[#09090b] text-[#fafafa]"
      style={{ fontFamily: 'system-ui, sans-serif' }}
    >
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-zinc-800/60 bg-[#09090b]/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
          <span
            className="text-sm font-semibold tracking-tight"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            kill-the-slop
          </span>
          <a
            href={LEMON_SQUEEZY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-red-600 px-4 py-1.5 text-xs font-semibold text-white transition-all hover:bg-red-500"
          >
            Get the guide — $49
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pb-24 pt-32">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
          <span
            className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-400"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            78,500+ stars · ui-ux-pro-max
          </span>
        </div>

        <h1
          className="mb-6 max-w-3xl text-balance text-5xl font-semibold leading-[1.05] tracking-[-0.02em] md:text-[4.5rem]"
          style={{ fontFamily: 'Instrument Serif, Georgia, serif' }}
        >
          Stop shipping{' '}
          <span className="text-zinc-500">AI-looking</span> pages.
          <br />
          Start shipping{' '}
          <span className="bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent">
            the bar.
          </span>
        </h1>

        <p className="mb-10 max-w-xl text-lg leading-[1.6] text-zinc-400">
          20 chapters. 50+ before/afters. 12 lint rules. The only guide that ships with
          an embedded AI chatbot that knows every word of the content.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={LEMON_SQUEEZY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-red-600 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_8px_32px_-8px_rgba(220,38,38,0.6)] transition-all hover:scale-[1.02] hover:bg-red-500 hover:shadow-[0_12px_40px_-8px_rgba(220,38,38,0.8)]"
          >
            Get lifetime access — $49
            <span aria-hidden="true">→</span>
          </a>
          <button
            onClick={copyCommand}
            className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-5 py-3.5 text-sm font-medium text-zinc-300 transition-all hover:border-zinc-600 hover:text-white"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            {copied ? '✓ copied' : '$ npx uipro-cli init'}
          </button>
        </div>

        <p className="mt-4 text-xs text-zinc-600">
          One-time payment. Lifetime access. No subscription.
        </p>
      </section>

      {/* Social proof numbers */}
      <section className="border-y border-zinc-800 bg-zinc-900/30">
        <div className="mx-auto grid max-w-5xl grid-cols-3 divide-x divide-zinc-800 px-6">
          {[
            { value: 78500, suffix: '+', label: 'GitHub stars' },
            { value: 20, suffix: ' chapters', label: 'of pure signal' },
            { value: 50, suffix: '+', label: 'before/after comparisons' },
          ].map(({ value, suffix, label }) => (
            <div key={label} className="py-8 text-center">
              <div className="mb-1 text-3xl font-semibold tabular-nums text-white">
                <Counter target={value} suffix={suffix} />
              </div>
              <div className="text-xs text-zinc-500">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* The 12 Tells */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <p
          className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-red-500"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
        >
          Chapter 1 preview
        </p>
        <h2
          className="mb-4 text-3xl font-semibold tracking-tight text-white md:text-4xl"
          style={{ fontFamily: 'Instrument Serif, Georgia, serif' }}
        >
          The 12 Tells of AI-Generated UI
        </h2>
        <p className="mb-10 max-w-xl text-zinc-400">
          Run <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-sm text-zinc-300">uipro lint src/</code> on
          any AI-generated project. These are what comes back.
        </p>

        <div className="grid gap-2 sm:grid-cols-2">
          {TELLS.map((tell) => (
            <div
              key={tell.id}
              className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3"
            >
              <span
                className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${SEVERITY_COLOR[tell.severity]}`}
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                {tell.severity}
              </span>
              <span
                className="text-[11px] text-zinc-500"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                {tell.id}
              </span>
              <span className="text-sm text-zinc-300">{tell.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* What's included */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h2
          className="mb-10 text-3xl font-semibold tracking-tight md:text-4xl"
          style={{ fontFamily: 'Instrument Serif, Georgia, serif' }}
        >
          Everything in the guide
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {INCLUDED.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4"
            >
              <span className="mt-0.5 shrink-0 text-red-500">✓</span>
              <span className="text-sm leading-snug text-zinc-300">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-zinc-800 bg-zinc-900/20 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.name}
                className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6"
              >
                <p className="mb-4 text-sm leading-relaxed text-zinc-300">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer>
                  <div className="text-sm font-medium text-white">{t.name}</div>
                  <div className="text-xs text-zinc-500">{t.role}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 py-32 text-center">
        <h2
          className="mx-auto mb-4 max-w-2xl text-balance text-4xl font-semibold leading-tight md:text-5xl"
          style={{ fontFamily: 'Instrument Serif, Georgia, serif' }}
        >
          One guide. Zero slop. Shipped.
        </h2>
        <p className="mb-10 text-zinc-400">
          Lifetime access. All future chapters included. Ask the guide anything, any time.
        </p>
        <a
          href={LEMON_SQUEEZY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-full bg-red-600 px-10 py-4 text-base font-semibold text-white shadow-[0_10px_40px_-10px_rgba(220,38,38,0.7)] transition-all hover:scale-[1.02] hover:shadow-[0_14px_50px_-10px_rgba(220,38,38,0.9)]"
        >
          Get lifetime access — $49
        </a>
        <p className="mt-4 text-xs text-zinc-600">
          Secure checkout via Lemon Squeezy. Instant delivery.
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/50 px-6 py-8 text-center text-xs text-zinc-600">
        Built with ui-ux-pro-max · React Three Fiber · Framer Motion · Remotion
      </footer>
    </main>
  )
}
