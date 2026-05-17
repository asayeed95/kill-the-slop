const STORAGE_KEY = 'kts:progress'

export function getCompletedChapters(): number[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as number[]) : []
  } catch {
    return []
  }
}

export function markChapterComplete(id: number): void {
  if (typeof window === 'undefined') return
  const completed = getCompletedChapters()
  if (!completed.includes(id)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed, id]))
  }
}

export function markChapterIncomplete(id: number): void {
  if (typeof window === 'undefined') return
  const completed = getCompletedChapters().filter((n) => n !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
}

export function clearProgress(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
}
