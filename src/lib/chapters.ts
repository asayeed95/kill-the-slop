export interface ChapterMeta {
  id: number
  title: string
  subtitle: string
  built: boolean
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 1,  title: 'The 12 Tells of AI-Generated UI',      subtitle: 'Spot the fingerprints before you ship them.',      built: true  },
  { id: 2,  title: 'Lock the Design System',               subtitle: 'MASTER.md as the single source of truth.',         built: true  },
  { id: 3,  title: 'The Verb Interface',                   subtitle: 'Commands, not menus.',                              built: false },
  { id: 4,  title: 'Before/After: Hero Sections',         subtitle: 'Side-by-side transformations.',                     built: false },
  { id: 5,  title: 'Before/After: Dashboards',            subtitle: 'Data density without visual chaos.',                built: false },
  { id: 6,  title: 'Before/After: Forms',                 subtitle: "Forms that don't feel like forms.",                 built: false },
  { id: 7,  title: "Typography That Doesn't Look AI",     subtitle: 'Scale, weight, rhythm.',                            built: false },
  { id: 8,  title: 'Color Systems vs Random Hex',         subtitle: 'Systematic palettes, not vibes.',                   built: false },
  { id: 9,  title: 'Motion That Earns Its Place',         subtitle: 'When to animate and when to stop.',                 built: false },
  { id: 10, title: 'The Glass Aesthetic Done Right',      subtitle: 'Glassmorphism with discipline.',                    built: false },
  { id: 11, title: "Accessibility You Can't Skip",        subtitle: 'Focus, contrast, motion, semantics.',               built: false },
  { id: 12, title: 'The Lint Rules Reference',            subtitle: 'All 12 rules, annotated.',                          built: false },
  { id: 13, title: 'MASTER.md in the Wild',               subtitle: 'Real-world examples from production.',              built: false },
  { id: 14, title: 'Prompting for Killer UI',             subtitle: 'The prompts that actually work.',                   built: false },
  { id: 15, title: 'The Three-Layer Stack',               subtitle: 'R3F + Remotion + Framer Motion.',                   built: false },
  { id: 16, title: 'Hero Sections That Stop the Scroll', subtitle: 'First-impression design patterns.',                  built: false },
  { id: 17, title: 'CI Pipeline for UI Quality',          subtitle: 'Lint on every PR.',                                 built: false },
  { id: 18, title: 'Shipping on Vercel Without Breaking', subtitle: 'Deploy discipline.',                                built: false },
  { id: 19, title: 'The Anti-Slop Checklist',            subtitle: '19 questions before every ship.',                    built: false },
  { id: 20, title: "What's Next",                        subtitle: 'The road ahead.',                                    built: false },
]
