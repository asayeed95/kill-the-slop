'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import ChapterNav from '@/components/ChapterNav'
import ChapterHeader from '@/components/ChapterHeader'
import LintCard from '@/components/LintCard'
import PromptBlock from '@/components/PromptBlock'
import CalloutBlock from '@/components/CalloutBlock'
import BeforeAfter from '@/components/BeforeAfter'
import { CodeDiffRaw } from '@/components/CodeDiff'
import { markChapterComplete, markChapterIncomplete, getCompletedChapters } from '@/lib/progress'
import { useEffect } from 'react'

const ChatPanel = dynamic(() => import('@/components/ChatPanel'), { ssr: false })

const LINT_RULES = [
  { id: 'L001', label: 'Emoji as icon', severity: 'Critical' as const, description: 'Emojis used as interface icons (🔒, 🚀, ⚡). Emojis render inconsistently across platforms, cannot be styled, and signal that no icon library was configured.', fix: 'import { LockClosedIcon } from "@heroicons/react/24/solid" — replace every emoji with an SVG icon from Heroicons or Lucide.' },
  { id: 'L002', label: 'Purple gradient hero', severity: 'High' as const, description: 'A linear gradient from purple/violet to indigo on a white background. This is the most recognizable AI fingerprint — GPT-4 uses it in roughly 60% of generated hero sections.', fix: 'Use a single brand color on a dark background. bg-[#09090b] with a red accent is one option. Any decisive color choice beats a purple gradient.' },
  { id: 'L003', label: 'Raw hex in className', severity: 'High' as const, description: 'Hardcoded hex values in Tailwind className attributes like bg-[#6366f1] or text-[#a1a1aa]. This breaks your design system — the agent picks arbitrary values each time.', fix: 'Define color tokens in your CSS variables (:root { --accent: #dc2626 }) and reference them via class="bg-[var(--accent)]" or through Tailwind\'s theme extension.' },
  { id: 'L004', label: 'Inter on white (again)', severity: 'Info' as const, description: 'Inter font on a white background with a purple accent color. Not wrong by itself, but it is the default aesthetic for every AI-generated page — it signals zero intentionality.', fix: 'Pick a heading font with personality. Instrument Serif, Playfair Display, Fraunces, or Syne. Pair with a complementary body font. The heading font is the first signal of craft.' },
  { id: 'L005', label: 'Placeholder as label', severity: 'High' as const, description: 'Input fields where the placeholder text is the only label. Placeholder text disappears when the user types, creating confusion, and fails WCAG 2.1 1.3.1.', fix: 'Add a visible <label htmlFor="field-id"> above every input. The placeholder can remain as a hint, but it cannot be the label.' },
  { id: 'L006', label: 'Random z-index values', severity: 'Medium' as const, description: 'z-index values like 9999, 99999, 1000, 2000 scattered through the codebase. Stacking contexts become unpredictable and impossible to reason about.', fix: 'Define a z-index scale: 10 (dropdowns), 20 (sticky nav), 30 (modals), 100 (tooltips), 1000 (toasts). Enforce via CSS variables: --z-modal: 30.' },
  { id: 'L007', label: 'Animating width/height', severity: 'Medium' as const, description: 'CSS transitions on width or height properties trigger layout recalculation on every frame, causing expensive repaints and janky animations.', fix: 'Use transform: scaleX() for width changes, max-height with overflow:hidden for expand/collapse, or opacity+transform for visibility transitions.' },
  { id: 'L008', label: 'Missing focus ring', severity: 'High' as const, description: 'Interactive elements with outline:none or outline: 0 and no replacement focus indicator. Keyboard users cannot tell where they are on the page.', fix: ':focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 2px; } — Add this to your global CSS and never remove it.' },
  { id: 'L009', label: 'Hardcoded blur value', severity: 'Medium' as const, description: 'backdrop-filter: blur(8px) hardcoded in multiple places instead of using a design token. Blur values need to be consistent to create cohesion in glass UI.', fix: 'Define --glass-blur: 12px in :root and use backdrop-filter: blur(var(--glass-blur)) everywhere. Adjust the token, not every usage.' },
  { id: 'L010', label: 'No prefers-reduced-motion', severity: 'Medium' as const, description: 'Animations with no consideration for users who have vestibular disorders or have enabled reduced motion in their OS settings.', fix: '@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }' },
  { id: 'L011', label: 'Touch target under 44px', severity: 'Critical' as const, description: 'Buttons, links, or interactive elements with a click/tap target smaller than 44×44px. Fails Apple HIG and WCAG 2.5.5 — causes mis-taps on mobile and fails accessibility audits.', fix: 'min-height: 44px; min-width: 44px on all interactive elements. For icon-only buttons, use padding to extend the hit area beyond the visual bounds.' },
  { id: 'L012', label: 'Gray-on-gray text', severity: 'High' as const, description: 'Light gray text on a medium gray background. A 4.5:1 contrast ratio is required by WCAG AA for normal text — gray-on-gray almost never meets this.', fix: 'Test all text with axe DevTools or WebAIM Contrast Checker. text-zinc-400 on bg-zinc-900 is typically fine; text-zinc-500 on bg-zinc-700 is not.' },
]

function Chapter1() {
  return (
    <article>
      <ChapterHeader
        id={1}
        title="The 12 Tells of AI-Generated UI"
        subtitle="Every AI-generated interface has the same fingerprints. Learn to see them, and you'll never ship them again."
        estimatedMinutes={8}
      />

      <div className="prose" style={{ maxWidth: '640px' }}>
        <p>Run <code style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-code)', background: 'var(--code-bg)', padding: '2px 6px', borderRadius: '4px', color: '#e2e8f0' }}>uipro lint src/</code> on any AI-generated project and you will see the same 12 findings, in roughly the same order, every time.</p>
        <p style={{ marginTop: '16px' }}>This is not a coincidence. AI models trained on GitHub learn from the average, and the average is: Inter on white, purple gradient, emojis as icons, placeholder-only labels, and a z-index of 9999. These are the 12 tells. They are specific, detectable, and fixable — one line each.</p>
      </div>

      <div style={{ marginTop: '40px', marginBottom: '16px' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-label)', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '8px' }}>
          CI output — what fails your PR
        </p>
        <div style={{ background: 'var(--code-bg)', border: '1px solid var(--border)', borderRadius: '8px', padding: '16px', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-code)', color: '#e2e8f0', lineHeight: 1.7 }}>
          <span style={{ color: '#f87171' }}>[Critical]</span> L001 emoji-as-icon          Hero.tsx:23{'\n'}
          <span style={{ color: '#fb923c' }}>[High]    </span> L003 raw-hex-classname      Hero.tsx:41{'\n'}
          <span style={{ color: '#facc15' }}>[Medium]  </span> L007 animate-width-height   Button.tsx:12{'\n'}
          <span style={{ color: '#a1a1aa' }}>[Info]    </span> L004 inter-on-white          globals.css:3
        </div>
      </div>

      <CalloutBlock variant="critical" title="Two rules block your CI">
        L001 (emoji-as-icon) and L011 (touch-target-under-44px) cause the linter to exit non-zero. Drop <code style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-code)' }}>npx uipro-cli lint src/</code> into your GitHub Actions workflow and these two tells will never reach production.
      </CalloutBlock>

      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-h2)', fontWeight: 400, marginBottom: '24px', marginTop: '48px' }}>All 12 rules</h2>
      <p style={{ color: 'var(--muted)', marginBottom: '24px', lineHeight: 1.6 }}>Click any rule to see the description and the one-line fix.</p>

      {LINT_RULES.map((rule) => (
        <LintCard key={rule.id} {...rule} />
      ))}

      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-h2)', fontWeight: 400, marginBottom: '24px', marginTop: '56px' }}>Running the linter</h2>

      <PromptBlock label="One-time setup">
{`npx uipro-cli init
# Installs the design system + lint config into your project
# Takes 30 seconds`}
      </PromptBlock>

      <PromptBlock label="Lint on demand">
{`npx uipro-cli lint src/
# Scans all .tsx .ts .css files
# Exits 0 if no Critical/High findings
# Exits 1 otherwise — use this in CI`}
      </PromptBlock>

      <PromptBlock label="JSON output (for CI comments)">
{`npx uipro-cli lint src/ --json | jq '.[] | select(.severity == "Critical")'`}
      </PromptBlock>

      <BeforeAfter
        label="L001 — Emoji as icon"
        before={
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-code)', color: '#f87171', lineHeight: 1.8 }}>
            <div>{'<button>'}</div>
            <div style={{ paddingLeft: '16px' }}>{'🔒 Secure checkout'}</div>
            <div>{'</button>'}</div>
            <br />
            <div style={{ color: 'var(--muted)' }}>{'// Platform: renders as emoji on iOS,'}</div>
            <div style={{ color: 'var(--muted)' }}>{'// different on Android, text on Windows'}</div>
          </div>
        }
        after={
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-code)', color: '#86efac', lineHeight: 1.8 }}>
            <div>{'<button>'}</div>
            <div style={{ paddingLeft: '16px' }}>{'<LockClosedIcon className="w-4 h-4" />'}</div>
            <div style={{ paddingLeft: '16px' }}>{'Secure checkout'}</div>
            <div>{'</button>'}</div>
            <br />
            <div style={{ color: 'var(--muted)' }}>{'// Consistent, styleable, scalable,'}</div>
            <div style={{ color: 'var(--muted)' }}>{'// accessible, dark-mode ready'}</div>
          </div>
        }
      />
    </article>
  )
}

function Chapter2() {
  return (
    <article>
      <ChapterHeader
        id={2}
        title="Lock the Design System"
        subtitle="The agent can't drift from what it can't see. A MASTER.md is the single source of truth."
        estimatedMinutes={10}
      />

      <div className="prose" style={{ maxWidth: '640px' }}>
        <p>Every time you ask an AI to build a component, it makes 40+ micro-decisions: what color, what font size, what border radius, what z-index. Without a design system, it pulls from its training data — which is the average of GitHub, which is slop.</p>
        <p style={{ marginTop: '16px' }}>The fix is not better prompting. The fix is removing the decisions. MASTER.md is a file in your project root that your Claude prompt always reads before touching any component. It contains every token. If the token is not in MASTER.md, the agent has to invent it — and invention is where slop comes from.</p>
      </div>

      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-h2)', fontWeight: 400, marginBottom: '24px', marginTop: '48px' }}>MASTER.md structure</h2>

      <PromptBlock label="MASTER.md — minimal starter">
{`# MASTER.md — Design System Source of Truth

## Identity
Product: [name]
Audience: [who]
Aesthetic: [dark editorial / clean minimal / technical brutalist]

## Colors
--background: #09090b
--foreground: #fafafa
--accent: #dc2626
--accent-hover: #b91c1c
--muted: #a1a1aa
--border: #27272a
--code-bg: #111113

## Typography
Display: Instrument Serif, 48px, weight 400, tracking -0.02em
H2: Instrument Serif, 32px, weight 400
H3: system-ui, 24px, weight 600
Body: system-ui, 15px, weight 400, line-height 1.6
Label: JetBrains Mono, 11px, weight 500, UPPERCASE, tracking 0.08em
Code: JetBrains Mono, 13px, weight 400

## Spacing
Base: 4px. Use multiples: 4 8 12 16 20 24 32 40 48 64 80 96

## Border Radius
sm: 4px | md: 8px | lg: 12px | full: 9999px

## Shadows
sm: 0 1px 3px rgba(0,0,0,0.5)
md: 0 4px 16px rgba(0,0,0,0.4)
lg: 0 8px 32px rgba(0,0,0,0.6)

## Motion
micro: 150ms ease-out
standard: 300ms ease-out
complex: 500ms ease-in-out
Only animate: transform, opacity. Never: width, height, top, left.
Always: @media (prefers-reduced-motion: reduce) { }

## Icons
Library: @heroicons/react/24/solid + /24/outline
Never: emojis as icons

## Rules
- Never use raw hex values in components — always use CSS variables
- Never use z-index values outside: 10 20 30 100 1000
- Every interactive element: min-height 44px, min-width 44px
- Every form input: visible <label>, not placeholder-only
- Every animation: prefers-reduced-motion fallback`}
      </PromptBlock>

      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-h2)', fontWeight: 400, marginBottom: '24px', marginTop: '48px' }}>Wiring MASTER.md into Claude</h2>

      <p style={{ color: 'var(--muted)', marginBottom: '24px', lineHeight: 1.6 }}>Add this to your <code style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-code)', background: 'var(--code-bg)', padding: '2px 6px', borderRadius: '4px', color: '#e2e8f0' }}>CLAUDE.md</code> project instructions:</p>

      <PromptBlock label="CLAUDE.md — design system enforcement">
{`## Design System

Before writing any component, read MASTER.md completely.

Rules:
- All colors must use CSS variables from MASTER.md. Never hardcode hex.
- All font sizes must match the typography scale exactly.
- All spacing must be multiples of 4px.
- All animations: transform/opacity only, always with reduced-motion fallback.
- All interactive elements: min 44px touch target.
- All forms: visible <label> for every input.
- All icons: Heroicons SVGs, never emojis.

After writing a component, run: npx uipro-cli lint <file>
If lint returns Critical or High findings, fix them before marking the task done.`}
      </PromptBlock>

      <CalloutBlock variant="tip" title="The two-file system">
        <p>MASTER.md is the human-readable spec. CLAUDE.md tells the agent to read MASTER.md. Together they form a closed loop: the token is defined once, the agent is forced to use it, the linter catches drift. Three layers, zero slop.</p>
      </CalloutBlock>

      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-h2)', fontWeight: 400, marginBottom: '24px', marginTop: '48px' }}>CSS custom properties vs Tailwind tokens</h2>

      <CodeDiffRaw
        filename="src/app/globals.css"
        raw={`-/* ❌ Before — raw hex everywhere, agent picks new values each time */
-:root {}
-.hero { background: #6366f1; }
-.card { border-color: #e5e7eb; }
-.text { color: #6b7280; }
+/* ✓ After — tokens defined once, used everywhere */
+:root {
+  --accent: #dc2626;
+  --border: #27272a;
+  --muted: #a1a1aa;
+}
+.hero { background: var(--accent); }
+.card { border-color: var(--border); }
+.text { color: var(--muted); }`}
      />

      <p style={{ color: 'var(--muted)', lineHeight: 1.6, marginTop: '24px' }}>
        Chapter 3 covers the five verb commands that use this design system as their constraint. The agent can audit, polish, critique, redesign, or harden — but always within the bounds of what MASTER.md defines.
      </p>
    </article>
  )
}

const CHAPTER_COMPONENTS: Record<number, React.ComponentType> = {
  1: Chapter1,
  2: Chapter2,
}

function ComingSoon({ id }: { id: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', textAlign: 'center' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '64px', color: 'var(--border)', marginBottom: '24px', lineHeight: 1 }}>
        {String(id).padStart(2, '0')}
      </div>
      <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-h3)', color: 'var(--muted)', marginBottom: '8px' }}>
        Coming soon
      </p>
      <p style={{ fontSize: 'var(--text-body)', color: 'var(--muted)', opacity: 0.6 }}>
        This chapter is in production. Check back after launch.
      </p>
    </div>
  )
}

export default function KillTheSlopApp() {
  const [activeChapterId, setActiveChapterId] = useState(1)
  const [completed, setCompleted] = useState<number[]>([])

  useEffect(() => {
    setCompleted(getCompletedChapters())
  }, [])

  const ChapterContent = CHAPTER_COMPONENTS[activeChapterId]
  const isComplete = completed.includes(activeChapterId)
  const hasContent = activeChapterId in CHAPTER_COMPONENTS

  const toggleComplete = () => {
    if (isComplete) {
      markChapterIncomplete(activeChapterId)
      setCompleted((prev) => prev.filter((id) => id !== activeChapterId))
    } else {
      markChapterComplete(activeChapterId)
      setCompleted((prev) => [...prev, activeChapterId])
    }
  }

  const goNext = () => {
    if (activeChapterId < 20) {
      markChapterComplete(activeChapterId)
      setCompleted((prev) => [...prev, activeChapterId])
      setActiveChapterId((id) => id + 1)
      window.scrollTo(0, 0)
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--background)' }}>
      <ChapterNav activeChapterId={activeChapterId} onChapterSelect={(id) => { setActiveChapterId(id); window.scrollTo(0, 0) }} />

      <main style={{ flex: 1, minWidth: 0, maxWidth: '640px', padding: '48px 40px', overflowX: 'hidden' }}>
        {ChapterContent ? <ChapterContent /> : <ComingSoon id={activeChapterId} />}

        {hasContent && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '64px', paddingTop: '32px', borderTop: '1px solid var(--border)' }}>
            <button
              onClick={toggleComplete}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                border: `1px solid ${isComplete ? 'var(--accent)' : 'var(--border)'}`,
                borderRadius: '6px',
                background: isComplete ? 'rgba(220,38,38,0.08)' : 'transparent',
                color: isComplete ? 'var(--accent)' : 'var(--muted)',
                fontSize: 'var(--text-body)',
                cursor: 'pointer',
                transition: 'all var(--dur-micro)',
              }}
            >
              {isComplete ? '✓ Marked complete' : 'Mark complete'}
            </button>
            {activeChapterId < 20 && (
              <button
                onClick={goNext}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  background: 'var(--accent)',
                  border: 'none',
                  borderRadius: '6px',
                  color: 'white',
                  fontSize: 'var(--text-body)',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'background var(--dur-micro)',
                }}
              >
                Next chapter →
              </button>
            )}
          </div>
        )}
      </main>

      <ChatPanel />
    </div>
  )
}
