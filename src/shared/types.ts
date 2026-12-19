import type { Locale } from "./i18n"

export type NoteKind = "idea" | "task"

export interface Note {
  id: string
  kind: NoteKind
  title: string
  description: string
  createdAt: string
  updatedAt: string
  done: boolean
  doneAt: string | null
}

export interface NotesSettings {
  locale: Locale
}

export interface NotesFile {
  version: 1
  project: string
  updatedAt: string
  settings: NotesSettings
  items: Note[]
}

export interface NotesSnapshot {
  items: Note[]
  updatedAt: string
}

export interface CreateNoteInput {
  kind: NoteKind
  title: string
  description?: string
}

export interface UpdateNoteInput {
  id: string
  title: string
  description?: string
}

export interface ToggleNoteInput {
  id: string
  done: boolean
}

export interface RemoveNoteInput {
  id: string
}

export interface ConvertNoteInput {
  id: string
  kind: NoteKind
}

export interface SetLocaleInput {
  locale: Locale
}

export interface ChangedEvent {
  itemID: string
  action: "created" | "updated" | "toggled" | "deleted" | "converted" | "exported"
}

export interface TokenUsage {
  input: number
  output: number
  reasoning: number
  cacheRead: number
  cacheWrite: number
  total: number
}

export interface UsageSnapshot {
  tokens: TokenUsage
  cost: number
}

export function emptyNotes(): NotesFile {
  return {
    version: 1,
    project: "",
    updatedAt: new Date(0).toISOString(),
    settings: { locale: "fr" },
    items: [],
  }
}

export function usageFromSession(info: {
  cost?: number
  tokens?: {
    input?: number
    output?: number
    reasoning?: number
    cache?: { read?: number; write?: number }
  }
}): UsageSnapshot {
  const input = info.tokens?.input ?? 0
  const output = info.tokens?.output ?? 0
  const reasoning = info.tokens?.reasoning ?? 0
  const cacheRead = info.tokens?.cache?.read ?? 0
  const cacheWrite = info.tokens?.cache?.write ?? 0

  return {
    tokens: {
      input,
      output,
      reasoning,
      cacheRead,
      cacheWrite,
      total: input + output + reasoning,
    },
    cost: info.cost ?? 0,
  }
}
