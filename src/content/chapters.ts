export interface Chapter {
  id: number
  slug: string
  title: string
  subtitle: string
  estimatedMinutes: number
  sections: Section[]
}

export interface Section {
  id: string
  type: 'prose' | 'lint-card' | 'before-after' | 'prompt-block' | 'verb-command' | 'code-diff' | 'callout'
  content: unknown
}

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    slug: 'the-12-tells',
    title: 'The 12 Tells of AI-Generated UI',
    subtitle: 'Every AI-generated interface has the same fingerprints. Learn to see them, and you\'ll never ship them again.',
    estimatedMinutes: 8,
    sections: [],
  },
  {
    id: 2,
    slug: 'lock-the-design-system',
    title: 'Lock the Design System',
    subtitle: 'The agent can\'t drift from what it can\'t see. A MASTER.md is the single source of truth.',
    estimatedMinutes: 10,
    sections: [],
  },
  {
    id: 3,
    slug: 'the-verb-interface',
    title: 'The Verb Interface',
    subtitle: 'Audit. Polish. Critique. Redesign. Harden. Five commands that replace a junior designer.',
    estimatedMinutes: 12,
    sections: [],
  },
  {
    id: 4,
    slug: 'hero-sections',
    title: 'Before/After: Hero Sections',
    subtitle: 'The hero is the handshake. Most AI-generated heroes feel like a cold fish. Here\'s the fix.',
    estimatedMinutes: 10,
    sections: [],
  },
  {
    id: 5,
    slug: 'dashboards',
    title: 'Before/After: Dashboards',
    subtitle: 'Data without hierarchy is noise. How to turn an AI dashboard into something people actually read.',
    estimatedMinutes: 12,
    sections: [],
  },
  {
    id: 6,
    slug: 'forms',
    title: 'Before/After: Forms',
    subtitle: 'Forms are where conversion lives and dies. The 8 form patterns AI gets wrong every time.',
    estimatedMinutes: 8,
    sections: [],
  },
  {
    id: 7,
    slug: 'typography',
    title: 'Typography That Doesn\'t Look AI',
    subtitle: 'Inter on white with purple accents is the fingerprint. Here\'s what a real type system looks like.',
    estimatedMinutes: 14,
    sections: [],
  },
  {
    id: 8,
    slug: 'color-systems',
    title: 'Color Systems vs Random Hex',
    subtitle: 'Raw hex in className is a lint error for a reason. Build a token system the agent can\'t break.',
    estimatedMinutes: 10,
    sections: [],
  },
  {
    id: 9,
    slug: 'motion',
    title: 'Motion That Earns Its Place',
    subtitle: '300ms ease-out. Transform and opacity only. Every animation must express cause and effect.',
    estimatedMinutes: 12,
    sections: [],
  },
  {
    id: 10,
    slug: 'glass-aesthetic',
    title: 'The Glass Aesthetic Done Right',
    subtitle: 'Glassmorphism is everywhere and almost always wrong. The three rules that make it work.',
    estimatedMinutes: 10,
    sections: [],
  },
  {
    id: 11,
    slug: 'accessibility',
    title: 'Accessibility You Can\'t Skip',
    subtitle: '4.5:1 contrast. 44px touch targets. Focus rings. The six rules that block Critical lint findings.',
    estimatedMinutes: 10,
    sections: [],
  },
  {
    id: 12,
    slug: 'lint-rules-reference',
    title: 'The Lint Rules Reference',
    subtitle: 'All 12 rules, their severity, what triggers them, and the one-line fix for each.',
    estimatedMinutes: 8,
    sections: [],
  },
  {
    id: 13,
    slug: 'master-md-in-the-wild',
    title: 'MASTER.md in the Wild',
    subtitle: 'Three real MASTER.md files for a SaaS, an e-commerce store, and a developer tool. Steal them.',
    estimatedMinutes: 14,
    sections: [],
  },
  {
    id: 14,
    slug: 'prompting-for-killer-ui',
    title: 'Prompting for Killer UI',
    subtitle: 'The exact prompt templates that produce design-system-compliant components on the first try.',
    estimatedMinutes: 16,
    sections: [],
  },
  {
    id: 15,
    slug: 'three-layer-stack',
    title: 'The Three-Layer Stack',
    subtitle: 'React Three Fiber for real-time. Remotion for cinematics. Framer for motion. One canvas.',
    estimatedMinutes: 20,
    sections: [],
  },
  {
    id: 16,
    slug: 'hero-sections-that-stop-scroll',
    title: 'Hero Sections That Stop the Scroll',
    subtitle: 'Glass torus knot, scroll-driven camera, cinematic pre-render. Step by step.',
    estimatedMinutes: 18,
    sections: [],
  },
  {
    id: 17,
    slug: 'ci-pipeline',
    title: 'CI Pipeline for UI Quality',
    subtitle: 'uipro lint in GitHub Actions. Blocks on Critical. Reports findings as PR comments.',
    estimatedMinutes: 8,
    sections: [],
  },
  {
    id: 18,
    slug: 'shipping-on-vercel',
    title: 'Shipping on Vercel Without Breaking Design',
    subtitle: 'The three deployment checks that catch design regressions before they hit production.',
    estimatedMinutes: 8,
    sections: [],
  },
  {
    id: 19,
    slug: 'anti-slop-checklist',
    title: 'The Anti-Slop Checklist',
    subtitle: '19 checks. Run before every PR. If it passes, it ships. If it fails, you know exactly why.',
    estimatedMinutes: 6,
    sections: [],
  },
  {
    id: 20,
    slug: 'whats-next',
    title: 'What\'s Next',
    subtitle: 'The roadmap for ui-ux-pro-max, the community, and how to stay ahead of the AI slop wave.',
    estimatedMinutes: 4,
    sections: [],
  },
]

export function getChapter(slug: string): Chapter | undefined {
  return CHAPTERS.find(c => c.slug === slug)
}

export function getChapterById(id: number): Chapter | undefined {
  return CHAPTERS.find(c => c.id === id)
}
