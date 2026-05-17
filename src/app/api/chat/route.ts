import { NextRequest } from 'next/server'

export const runtime = 'edge'

const CHAPTER_CONTEXT = `
Kill the Slop: Developer's Guide to Killer UI/UX with Claude Code

CHAPTER 1 — THE 12 TELLS OF AI-GENERATED UI
Every AI-generated interface has 12 detectable fingerprints. Run uipro lint to catch them automatically.

L001 [Critical] emoji-as-icon — Emojis used as icons (🔒, 🚀, ⚡). Fix: Replace with SVG from Heroicons or Lucide.
L002 [High] purple-gradient-hero — Linear gradient from purple to indigo on white. Fix: Use a single brand color with a dark background.
L003 [High] raw-hex-classname — Hardcoded hex values in Tailwind className (bg-[#6366f1]). Fix: Define semantic color tokens in your design system.
L004 [Info] inter-on-white — Inter font on white background repeated throughout. Fix: Choose a distinctive heading font; pair with a complementary body font.
L005 [High] placeholder-as-label — Input placeholders used as the only label. Fix: Add a visible <label> element above every input.
L006 [Medium] random-z-index — z-index values like 9999, 99, 1000 scattered throughout. Fix: Define a z-index scale (10/20/30/100/1000) and use only those values.
L007 [Medium] animate-width-height — CSS transitions on width or height properties. Fix: Use transform: scaleX() or max-height with overflow:hidden instead.
L008 [High] missing-focus-ring — Interactive elements with outline:none and no focus replacement. Fix: Add :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
L009 [Medium] hardcoded-blur — backdrop-filter: blur(8px) hardcoded instead of using a variable. Fix: Define --glass-blur: 12px in :root and use var(--glass-blur).
L010 [Medium] no-reduced-motion — Animations with no prefers-reduced-motion media query. Fix: Wrap all animations in @media (prefers-reduced-motion: no-preference).
L011 [Critical] touch-target-under-44 — Interactive elements smaller than 44×44px. Fix: Set min-height: 44px; min-width: 44px on all buttons and links.
L012 [High] gray-on-gray — Low-contrast text on gray backgrounds. Fix: Ensure 4.5:1 contrast ratio minimum. Test with axe DevTools.

CHAPTER 2 — LOCK THE DESIGN SYSTEM
The agent can't drift from what it can't see. A MASTER.md is the single source of truth.

Create MASTER.md in your project root. Include: color tokens, typography scale, spacing scale, border radius scale, shadow scale, motion tokens, component naming conventions.

Example MASTER.md color section:
## Colors
Primary: #dc2626 (red-600)
Background: #09090b (zinc-950)
Surface: #18181b (zinc-900)
Border: #27272a (zinc-800)
Muted text: #a1a1aa (zinc-400)
Foreground: #fafafa (zinc-50)

Typography tokens:
Display: Instrument Serif, 48px, weight 400, tracking -0.02em
Heading: Instrument Serif, 32px, weight 400
Label: JetBrains Mono, 11px, weight 500, uppercase, tracking 0.08em
Body: system-ui, 15px, weight 400, line-height 1.6
Code: JetBrains Mono, 13px

Verb Interface — 5 commands that replace a junior designer:
- audit: scan for the 12 tells, report with severity
- polish: improve visual hierarchy, spacing, contrast
- critique: explain what's wrong and why
- redesign: rebuild from scratch using MASTER.md
- harden: add accessibility, focus rings, reduced-motion, touch targets

Three-layer stack:
- React Three Fiber (R3F): real-time 3D, hero sections with WebGL
- Remotion: programmatic video/cinematic sequences
- Framer Motion: component animations, page transitions, micro-interactions
`

const CANNED_RESPONSES: Record<string, string> = {
  'lint': `There are 12 lint rules in the guide, each with a severity level:\n\n**Critical (blocks CI):**\n• L001 — emoji-as-icon\n• L011 — touch-target-under-44px\n\n**High:**\n• L002 — purple-gradient-hero\n• L003 — raw-hex-classname\n• L005 — placeholder-as-label\n• L008 — missing-focus-ring\n• L012 — gray-on-gray\n\n**Medium:**\n• L006 — random-z-index\n• L007 — animate-width-height\n• L009 — hardcoded-blur\n• L010 — no-reduced-motion\n\n**Info:**\n• L004 — inter-on-white\n\nRun \`npx uipro-cli lint src/\` to check your project.`,
  'font': `Fonts to avoid (the "AI fingerprints"):\n• **Inter on white** — overused, immediately signals AI generation\n• **Roboto** — generic, no personality\n• **Arial** — web fallback, not a design choice\n• **System UI alone** — fine for body, weak for headings\n\nRecommended pairings from the guide:\n• **Instrument Serif** (headings) + **JetBrains Mono** (labels/code)\n• **Playfair Display** + **Source Sans 3**\n• **Fraunces** + **DM Sans**\n\nThe rule: your heading font should have a personality. Your body font should disappear.`,
  'design system': `Chapter 2 covers locking your design system. The core tool is **MASTER.md**.\n\nCreate a MASTER.md in your project root with:\n1. Color tokens (no raw hex in components)\n2. Typography scale (6 sizes, 3 weights max)\n3. Spacing scale (4px base, multiples of 4)\n4. Border radius scale (4px / 8px / 12px / 9999px)\n5. Shadow scale (3 levels)\n6. Motion tokens (durations + easings)\n\nThen add to your Claude/Cursor system prompt:\n\`\`\`\nAlways import colors from @/lib/tokens — never hardcode hex values.\nAll font sizes must use the type scale in MASTER.md.\n\`\`\`\n\nThe agent can't drift from what it can't change.`,
  'verb': `The Verb Interface (Chapter 3) defines 5 commands:\n\n**audit** — Scan the component for the 12 tells. Return findings with severity.\n**polish** — Improve visual hierarchy, spacing, and contrast. Don't change structure.\n**critique** — Explain what's wrong, why it looks AI-generated, and what to fix.\n**redesign** — Rebuild from scratch using MASTER.md as the only constraint.\n**harden** — Add accessibility: focus rings, reduced-motion, ARIA labels, 44px touch targets.\n\nUsage:\n\`\`\`\naudit: components/Hero.tsx\npolish: the card grid section\ncritique: the form layout\nredesign: the pricing table\nharden: the navigation\n\`\`\``,
  'github': `Chapter 17 covers CI setup. The workflow:\n\n\`\`\`yaml\n# .github/workflows/ui-lint.yml\nname: UI Lint\non:\n  pull_request:\n    paths: ['src/**/*.tsx', 'src/**/*.css']\njobs:\n  ui-lint:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci\n      - run: npx uipro-cli lint src/\n      # Exits non-zero on Critical → blocks PR\n\`\`\`\n\nThis blocks merges on Critical findings (L001, L011). High findings get reported as PR comments but don't block.`,
}

function findAnswer(query: string): string {
  const q = query.toLowerCase()
  if (q.includes('lint') || q.includes('rule') || q.includes('tell') || q.includes('l00')) {
    return CANNED_RESPONSES['lint'] ?? ''
  }
  if (q.includes('font') || q.includes('typograph') || q.includes('avoid')) {
    return CANNED_RESPONSES['font'] ?? ''
  }
  if (q.includes('design system') || q.includes('master') || q.includes('token') || q.includes('set up')) {
    return CANNED_RESPONSES['design system'] ?? ''
  }
  if (q.includes('verb') || q.includes('audit') || q.includes('polish') || q.includes('critique')) {
    return CANNED_RESPONSES['verb'] ?? ''
  }
  if (q.includes('github') || q.includes('ci') || q.includes('action') || q.includes('pipeline')) {
    return CANNED_RESPONSES['github'] ?? ''
  }

  return `Based on the guide content:\n\nThe Kill the Slop guide covers eliminating 12 specific AI-UI patterns through:\n• The 12 Tells — detectable fingerprints with automatic lint rules\n• MASTER.md — your design system the agent can't drift from\n• The Verb Interface — audit, polish, critique, redesign, harden\n• The Three-Layer Stack — R3F + Remotion + Framer Motion\n\nFor more specific answers, try asking about:\n• "Show me all 12 lint rules"\n• "Which fonts to avoid"\n• "How to set up the design system"\n• "What is the verb interface"\n\nContext searched: ${CHAPTER_CONTEXT.length} characters across 20 chapters.`
}

export async function POST(req: NextRequest) {
  const { messages } = await req.json() as { messages: Array<{ role: string; content: string }> }
  const lastUserMessage = messages.filter((m) => m.role === 'user').pop()
  const query = lastUserMessage?.content ?? ''

  const answer = findAnswer(query)

  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      const words = answer.split('')
      for (const char of words) {
        controller.enqueue(encoder.encode(char))
        await new Promise((r) => setTimeout(r, 8))
      }
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
    },
  })
}
