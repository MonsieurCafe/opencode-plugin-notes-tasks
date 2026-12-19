import { randomUUID } from "node:crypto"
import { mkdir, readFile as readTextFile, rename, rm, writeFile } from "node:fs/promises"
import { join } from "node:path"
import type {
  ConvertNoteInput,
  CreateNoteInput,
  Note,
  NoteKind,
  NotesFile,
  NotesSnapshot,
  RemoveNoteInput,
  SetLocaleInput,
  ToggleNoteInput,
  UpdateNoteInput,
} from "./types"
import { emptyNotes } from "./types"
import { sortNotes } from "./sort"
import { isLocale, translate, type Locale } from "./i18n"

const MAX_TITLE = 200
const MAX_DESCRIPTION = 4_000

/** One write queue per notes file, shared by every plugin instance in this process. */
const queues = new Map<string, Promise<unknown>>()

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isValidDate(value: string): boolean {
  return !Number.isNaN(Date.parse(value))
}

function cleanTitle(value: unknown): string {
  if (typeof value !== "string") return ""
  return value.replace(/\s+/g, " ").trim().slice(0, MAX_TITLE)
}

function cleanDescription(value: unknown): string {
  if (typeof value !== "string") return ""
  return value.replace(/\r\n/g, "\n").trim().slice(0, MAX_DESCRIPTION)
}

function isKind(value: unknown): value is NoteKind {
  return value === "idea" || value === "task"
}

function normalizeLocale(value: unknown): Locale {
  return isLocale(value) ? value : "fr"
}

function toNote(value: unknown, now: string): Note | undefined {
  if (!isRecord(value)) return undefined

  const id = typeof value.id === "string" && value.id.trim() ? value.id : randomUUID()
  const kind = isKind(value.kind) ? value.kind : undefined
  const title = cleanTitle(value.title)
  if (!kind || !title) return undefined

  const createdAt = typeof value.createdAt === "string" && isValidDate(value.createdAt) ? value.createdAt : now
  const updatedAt = typeof value.updatedAt === "string" && isValidDate(value.updatedAt) ? value.updatedAt : createdAt
  const done = value.done === true
  const doneAt =
    done && typeof value.doneAt === "string" && isValidDate(value.doneAt)
      ? value.doneAt
      : done
        ? updatedAt
        : null

  return {
    id,
    kind,
    title,
    description: cleanDescription(value.description),
    createdAt,
    updatedAt,
    done,
    doneAt,
  }
}

function normalize(value: unknown, root: string): NotesFile {
  const now = new Date().toISOString()
  const base = emptyNotes()
  base.project = root
  base.updatedAt = now

  if (!isRecord(value)) return base

  const items = Array.isArray(value.items)
    ? value.items.map((item) => toNote(item, now)).filter((item): item is Note => item !== undefined)
    : []
  const settings = isRecord(value.settings) ? value.settings : undefined

  return {
    version: 1,
    project: typeof value.project === "string" && value.project ? value.project : root,
    updatedAt: typeof value.updatedAt === "string" && isValidDate(value.updatedAt) ? value.updatedAt : now,
    settings: { locale: normalizeLocale(settings?.locale) },
    items,
  }
}

function markdownFor(file: NotesFile): string {
  const locale = file.settings.locale

  const date = (value: string) => {
    try {
      return new Intl.DateTimeFormat(locale, {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(value))
    } catch {
      return value
    }
  }

  const line = (note: Note) => {
    const title = note.done ? `~~${note.title}~~` : note.title
    const description = note.description.replace(/\s*\n\s*/g, " ").trim()
    const suffix = description ? ` — ${description}` : ""
    const created = translate(locale, "markdown.created", { date: date(note.createdAt) })
    const done = note.doneAt
      ? ` · ${translate(locale, "markdown.done", { date: date(note.doneAt) })}`
      : ""
    return `- [${note.done ? "x" : " "}] ${title}${suffix} · ${created}${done}`
  }

  const section = (kind: NoteKind) => {
    const items = sortNotes(file.items.filter((note) => note.kind === kind))
    const heading = translate(locale, kind === "idea" ? "markdown.ideas" : "markdown.tasks")
    const empty = translate(locale, "markdown.empty")
    return `## ${heading}\n\n${items.length ? items.map(line).join("\n") : empty}\n`
  }

  return [
    translate(locale, "markdown.title"),
    "",
    translate(locale, "markdown.projectLine", { project: file.project || "?" }),
    translate(locale, "markdown.updatedLine", { date: date(file.updatedAt) }),
    "",
    section("idea"),
    section("task"),
    "",
    "---",
    "",
    translate(locale, "markdown.generated"),
    "",
  ].join("\n")
}

export class NotesStore {
  readonly root: string
  readonly directory: string
  readonly jsonPath: string
  readonly markdownPath: string

  constructor(root: string) {
    this.root = root
    this.directory = join(root, ".opencode", "notes")
    this.jsonPath = join(this.directory, "notes.json")
    this.markdownPath = join(this.directory, "NOTES.md")
  }

  async read(): Promise<NotesSnapshot> {
    const file = await this.readFile()
    return { items: file.items, updatedAt: file.updatedAt }
  }

  async create(input: CreateNoteInput): Promise<Note> {
    const title = cleanTitle(input.title)
    if (!title) throw new Error("Le titre est obligatoire.")
    if (!isKind(input.kind)) throw new Error("Type de note invalide.")

    return this.mutate((file) => {
      const now = new Date().toISOString()
      const note: Note = {
        id: randomUUID(),
        kind: input.kind,
        title,
        description: cleanDescription(input.description),
        createdAt: now,
        updatedAt: now,
        done: false,
        doneAt: null,
      }
      file.items.push(note)
      file.updatedAt = now
      return note
    })
  }

  async update(input: UpdateNoteInput): Promise<Note> {
    const title = cleanTitle(input.title)
    if (!title) throw new Error("Le titre est obligatoire.")

    return this.mutate((file) => {
      const note = file.items.find((item) => item.id === input.id)
      if (!note) throw new Error("Note introuvable.")

      const now = new Date().toISOString()
      note.title = title
      note.description = cleanDescription(input.description)
      note.updatedAt = now
      file.updatedAt = now
      return note
    })
  }

  async toggle(input: ToggleNoteInput): Promise<Note> {
    return this.mutate((file) => {
      const note = file.items.find((item) => item.id === input.id)
      if (!note) throw new Error("Note introuvable.")

      const done = input.done === true
      if (note.done === done) return note

      const now = new Date().toISOString()
      note.done = done
      note.doneAt = done ? now : null
      note.updatedAt = now
      file.updatedAt = now
      return note
    })
  }

  async convert(input: ConvertNoteInput): Promise<Note> {
    if (!isKind(input.kind)) throw new Error("Type de note invalide.")

    return this.mutate((file) => {
      const note = file.items.find((item) => item.id === input.id)
      if (!note) throw new Error("Note introuvable.")
      if (note.kind === input.kind) return note

      const now = new Date().toISOString()
      note.kind = input.kind
      note.updatedAt = now
      file.updatedAt = now
      return note
    })
  }

  async setLocale(input: SetLocaleInput): Promise<{ locale: Locale }> {
    const locale = normalizeLocale(input.locale)
    const current = await this.readFile()
    if (current.settings.locale === locale) return { locale }

    return this.mutate((file) => {
      file.settings.locale = locale
      file.updatedAt = new Date().toISOString()
      return { locale }
    })
  }

  async remove(input: RemoveNoteInput): Promise<{ ok: true }> {
    return this.mutate((file) => {
      const index = file.items.findIndex((item) => item.id === input.id)
      if (index >= 0) {
        file.items.splice(index, 1)
        file.updatedAt = new Date().toISOString()
      }
      return { ok: true as const }
    })
  }

  async exportMarkdown(): Promise<{ path: string }> {
    return this.enqueue(this.jsonPath, async () => {
      const file = await this.readFile()
      await this.writeMarkdown(file)
      return { path: this.markdownPath }
    })
  }

  private async readFile(): Promise<NotesFile> {
    await mkdir(this.directory, { recursive: true })

    let text: string
    try {
      text = await readTextFile(this.jsonPath, "utf8")
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") {
        return normalize(undefined, this.root)
      }
      throw error
    }

    try {
      return normalize(JSON.parse(text), this.root)
    } catch {
      const stamp = new Date().toISOString().replace(/[:.]/g, "-")
      await rename(this.jsonPath, `${this.jsonPath}.corrupt-${stamp}`).catch(() => undefined)
      return normalize(undefined, this.root)
    }
  }

  private mutate<T>(fn: (file: NotesFile) => T): Promise<T> {
    return this.enqueue(this.jsonPath, async () => {
      const file = await this.readFile()
      const result = fn(file)
      file.version = 1
      file.project = this.root
      await this.writeJson(file)
      await this.writeMarkdown(file).catch((error) => {
        console.error("[agency-notes] Markdown export failed", error)
      })
      return result
    })
  }

  private enqueue<T>(key: string, fn: () => Promise<T>): Promise<T> {
    const previous = queues.get(key) ?? Promise.resolve()
    const next = previous.then(fn, fn)
    queues.set(key, next.then(() => undefined, () => undefined))
    return next
  }

  private async writeJson(file: NotesFile): Promise<void> {
    await mkdir(this.directory, { recursive: true })
    const text = `${JSON.stringify(file, null, 2)}\n`
    const temporary = `${this.jsonPath}.${process.pid}.${Date.now()}.tmp`

    await writeFile(temporary, text, "utf8")
    try {
      await rename(temporary, this.jsonPath)
    } catch {
      await rm(this.jsonPath, { force: true }).catch(() => undefined)
      await rename(temporary, this.jsonPath)
    }
  }

  private async writeMarkdown(file: NotesFile): Promise<void> {
    await mkdir(this.directory, { recursive: true })
    const text = markdownFor(file)
    const temporary = `${this.markdownPath}.${process.pid}.${Date.now()}.tmp`

    await writeFile(temporary, text, "utf8")
    try {
      await rename(temporary, this.markdownPath)
    } catch {
      await rm(this.markdownPath, { force: true }).catch(() => undefined)
      await rename(temporary, this.markdownPath)
    }
  }
}
