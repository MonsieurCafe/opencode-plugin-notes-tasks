import type { Note } from "./types"

export function sortNotes(items: readonly Note[]): Note[] {
  return [...items].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1
    if (a.done) {
      return (b.doneAt ?? b.updatedAt).localeCompare(a.doneAt ?? a.updatedAt)
    }
    return b.updatedAt.localeCompare(a.updatedAt)
  })
}
