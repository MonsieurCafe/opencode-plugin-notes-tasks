import plugin from "@opencode/plugin"
import ui from "@opencode/ui"

// ---------------------------------------------------------------------------
// Translations (kept inline so the Psychoscript GUI stays one self-contained
// module inside this folder).
// ---------------------------------------------------------------------------

type Params = Record<string, string | number | boolean>

const SUPPORTED = ["fr", "en", "es", "it", "vi"] as const
type Locale = (typeof SUPPORTED)[number]

const LANGUAGE_NAMES: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  es: "Español",
  it: "Italiano",
  vi: "Tiếng Việt",
}

const MESSAGES: Record<Locale, Record<string, string>> = {
  fr: {
    "notes.title": "Idées & tâches",
    "notes.tab": "Idées & tâches",
    "panel.menu": "Idées & tâches",
    "error.title": "Notes",
    "command.toggle": "Ouvrir le panneau Idées & tâches",
    "ideas.one": "{{count}} idée",
    "ideas.other": "{{count}} idées",
    "tasks.one": "{{count}} tâche",
    "tasks.other": "{{count}} tâches",
    "column.ideas": "Idées",
    "column.tasks": "Tâches",
    "column.done": "Terminées",
    "column.total": "{{count}} au total",
    "date.created": "Créée le {{date}}",
    "date.done": "Validée le {{date}}",
    "convert.task": "Transformer en tâche",
    "add.idea": "Nouvelle idée…",
    "add.task": "Nouvelle tâche…",
    "add.description": "Description (optionnelle)",
    "add.button": "Ajouter",
    "empty.ideas": "Aucune idée pour le moment.",
    "empty.tasks": "Aucune tâche pour le moment.",
    edit: "Modifier",
    "edit.title": "Titre",
    "edit.save": "Enregistrer",
    "edit.cancel": "Annuler",
    delete: "Supprimer",
    "delete.title": "Supprimer cet élément ?",
    "delete.description": "« {{title}} » sera supprimé définitivement.",
    "delete.confirm": "Supprimer",
    "toggle.done": "Marquer comme traitée : {{title}}",
    "toggle.undone": "Marquer comme non traitée : {{title}}",
    "export.title": "Exporter en Markdown",
    "export.done": "Export Markdown terminé",
    refresh: "Rafraîchir",
    "usage.title": "Consommation",
    "usage.session": "Session",
    "usage.project": "Projet",
    "usage.input": "Entrée",
    "usage.output": "Sortie",
    "usage.reasoning": "Raisonnement",
    "usage.cacheRead": "Cache lu",
    "usage.cacheWrite": "Cache écrit",
    "usage.cost": "Coût",
    "usage.tokens": "tokens",
    language: "Langue",
    "language.auto": "Automatique (OpenCode)",
  },
  en: {
    "notes.title": "Ideas & tasks",
    "notes.tab": "Ideas & tasks",
    "panel.menu": "Ideas & tasks",
    "error.title": "Notes",
    "command.toggle": "Open the Ideas & tasks panel",
    "ideas.one": "{{count}} idea",
    "ideas.other": "{{count}} ideas",
    "tasks.one": "{{count}} task",
    "tasks.other": "{{count}} tasks",
    "column.ideas": "Ideas",
    "column.tasks": "Tasks",
    "column.done": "Done",
    "column.total": "{{count}} total",
    "date.created": "Created {{date}}",
    "date.done": "Done {{date}}",
    "convert.task": "Convert to task",
    "add.idea": "New idea…",
    "add.task": "New task…",
    "add.description": "Description (optional)",
    "add.button": "Add",
    "empty.ideas": "No ideas yet.",
    "empty.tasks": "No tasks yet.",
    edit: "Edit",
    "edit.title": "Title",
    "edit.save": "Save",
    "edit.cancel": "Cancel",
    delete: "Delete",
    "delete.title": "Delete this item?",
    "delete.description": "“{{title}}” will be permanently deleted.",
    "delete.confirm": "Delete",
    "toggle.done": "Mark as done: {{title}}",
    "toggle.undone": "Mark as not done: {{title}}",
    "export.title": "Export as Markdown",
    "export.done": "Markdown export finished",
    refresh: "Refresh",
    "usage.title": "Usage",
    "usage.session": "Session",
    "usage.project": "Project",
    "usage.input": "Input",
    "usage.output": "Output",
    "usage.reasoning": "Reasoning",
    "usage.cacheRead": "Cache read",
    "usage.cacheWrite": "Cache write",
    "usage.cost": "Cost",
    "usage.tokens": "tokens",
    language: "Language",
    "language.auto": "Automatic (OpenCode)",
  },
  es: {
    "notes.title": "Ideas y tareas",
    "notes.tab": "Ideas y tareas",
    "panel.menu": "Ideas y tareas",
    "error.title": "Notas",
    "command.toggle": "Abrir el panel Ideas y tareas",
    "ideas.one": "{{count}} idea",
    "ideas.other": "{{count}} ideas",
    "tasks.one": "{{count}} tarea",
    "tasks.other": "{{count}} tareas",
    "column.ideas": "Ideas",
    "column.tasks": "Tareas",
    "column.done": "Completadas",
    "column.total": "{{count}} en total",
    "date.created": "Creada el {{date}}",
    "date.done": "Completada el {{date}}",
    "convert.task": "Convertir en tarea",
    "add.idea": "Nueva idea…",
    "add.task": "Nueva tarea…",
    "add.description": "Descripción (opcional)",
    "add.button": "Añadir",
    "empty.ideas": "Aún no hay ideas.",
    "empty.tasks": "Aún no hay tareas.",
    edit: "Editar",
    "edit.title": "Título",
    "edit.save": "Guardar",
    "edit.cancel": "Cancelar",
    delete: "Eliminar",
    "delete.title": "¿Eliminar este elemento?",
    "delete.description": "«{{title}}» se eliminará definitivamente.",
    "delete.confirm": "Eliminar",
    "toggle.done": "Marcar como completada: {{title}}",
    "toggle.undone": "Marcar como no completada: {{title}}",
    "export.title": "Exportar como Markdown",
    "export.done": "Exportación Markdown terminada",
    refresh: "Actualizar",
    "usage.title": "Consumo",
    "usage.session": "Sesión",
    "usage.project": "Proyecto",
    "usage.input": "Entrada",
    "usage.output": "Salida",
    "usage.reasoning": "Razonamiento",
    "usage.cacheRead": "Caché leída",
    "usage.cacheWrite": "Caché escrita",
    "usage.cost": "Coste",
    "usage.tokens": "tokens",
    language: "Idioma",
    "language.auto": "Automático (OpenCode)",
  },
  it: {
    "notes.title": "Idee e attività",
    "notes.tab": "Idee e attività",
    "panel.menu": "Idee e attività",
    "error.title": "Note",
    "command.toggle": "Apri il pannello Idee e attività",
    "ideas.one": "{{count}} idea",
    "ideas.other": "{{count}} idee",
    "tasks.one": "{{count}} attività",
    "tasks.other": "{{count}} attività",
    "column.ideas": "Idee",
    "column.tasks": "Attività",
    "column.done": "Completate",
    "column.total": "{{count}} in totale",
    "date.created": "Creata il {{date}}",
    "date.done": "Completata il {{date}}",
    "convert.task": "Converti in attività",
    "add.idea": "Nuova idea…",
    "add.task": "Nuova attività…",
    "add.description": "Descrizione (opzionale)",
    "add.button": "Aggiungi",
    "empty.ideas": "Nessuna idea per ora.",
    "empty.tasks": "Nessuna attività per ora.",
    edit: "Modifica",
    "edit.title": "Titolo",
    "edit.save": "Salva",
    "edit.cancel": "Annulla",
    delete: "Elimina",
    "delete.title": "Eliminare questo elemento?",
    "delete.description": "«{{title}}» verrà eliminato definitivamente.",
    "delete.confirm": "Elimina",
    "toggle.done": "Segna come completata: {{title}}",
    "toggle.undone": "Segna come non completata: {{title}}",
    "export.title": "Esporta come Markdown",
    "export.done": "Esportazione Markdown completata",
    refresh: "Aggiorna",
    "usage.title": "Consumo",
    "usage.session": "Sessione",
    "usage.project": "Progetto",
    "usage.input": "Input",
    "usage.output": "Output",
    "usage.reasoning": "Ragionamento",
    "usage.cacheRead": "Cache letta",
    "usage.cacheWrite": "Cache scritta",
    "usage.cost": "Costo",
    "usage.tokens": "token",
    language: "Lingua",
    "language.auto": "Automatico (OpenCode)",
  },
  vi: {
    "notes.title": "Ý tưởng & công việc",
    "notes.tab": "Ý tưởng & công việc",
    "panel.menu": "Ý tưởng & công việc",
    "error.title": "Ghi chú",
    "command.toggle": "Mở bảng Ý tưởng & công việc",
    "ideas.one": "{{count}} ý tưởng",
    "ideas.other": "{{count}} ý tưởng",
    "tasks.one": "{{count}} công việc",
    "tasks.other": "{{count}} công việc",
    "column.ideas": "Ý tưởng",
    "column.tasks": "Công việc",
    "column.done": "Đã hoàn thành",
    "column.total": "Tổng cộng {{count}}",
    "date.created": "Tạo ngày {{date}}",
    "date.done": "Hoàn thành ngày {{date}}",
    "convert.task": "Chuyển thành công việc",
    "add.idea": "Ý tưởng mới…",
    "add.task": "Công việc mới…",
    "add.description": "Mô tả (không bắt buộc)",
    "add.button": "Thêm",
    "empty.ideas": "Chưa có ý tưởng nào.",
    "empty.tasks": "Chưa có công việc nào.",
    edit: "Sửa",
    "edit.title": "Tiêu đề",
    "edit.save": "Lưu",
    "edit.cancel": "Hủy",
    delete: "Xóa",
    "delete.title": "Xóa mục này?",
    "delete.description": "«{{title}}» sẽ bị xóa vĩnh viễn.",
    "delete.confirm": "Xóa",
    "toggle.done": "Đánh dấu đã hoàn thành: {{title}}",
    "toggle.undone": "Đánh dấu chưa hoàn thành: {{title}}",
    "export.title": "Xuất dưới dạng Markdown",
    "export.done": "Xuất Markdown hoàn tất",
    refresh: "Làm mới",
    "usage.title": "Mức sử dụng",
    "usage.session": "Phiên",
    "usage.project": "Dự án",
    "usage.input": "Đầu vào",
    "usage.output": "Đầu ra",
    "usage.reasoning": "Suy luận",
    "usage.cacheRead": "Bộ nhớ đệm đọc",
    "usage.cacheWrite": "Bộ nhớ đệm ghi",
    "usage.cost": "Chi phí",
    "usage.tokens": "token",
    language: "Ngôn ngữ",
    "language.auto": "Tự động (OpenCode)",
  },
}

function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (SUPPORTED as readonly string[]).includes(value)
}

function detectLocale(tag: string | null | undefined): Locale {
  const base = String(tag ?? "")
    .toLowerCase()
    .split(/[-_]/)[0]
  return isLocale(base) ? base : "en"
}

function interpolate(template: string, params?: Params): string {
  if (!params) return template
  return template.replace(/\{\{(\w+)\}\}/g, (_, name: string) => {
    const value = params[name]
    return value === undefined ? "" : String(value)
  })
}

function translate(loc: Locale, key: string, params?: Params): string {
  const template = MESSAGES[loc]?.[key] ?? MESSAGES.en[key] ?? key
  return interpolate(template, params)
}

function pluralCategory(loc: Locale, count: number): string {
  const n = Math.abs(count)
  if (loc === "fr") return n === 0 || n === 1 ? "one" : "other"
  if (loc === "vi") return "other"
  return n === 1 ? "one" : "other"
}

function translatePlural(loc: Locale, key: string, count: number): string {
  const category = pluralCategory(loc, count)
  const template =
    MESSAGES[loc]?.[`${key}.${category}`] ??
    MESSAGES[loc]?.[`${key}.other`] ??
    MESSAGES.en[`${key}.${category}`] ??
    MESSAGES.en[`${key}.other`] ??
    key
  return interpolate(template, { count })
}

// ---------------------------------------------------------------------------
// Domain types and formatting helpers
// ---------------------------------------------------------------------------

type NoteKind = "idea" | "task"

interface Note {
  id: string
  kind: NoteKind
  title: string
  description: string
  createdAt: string
  updatedAt: string
  done: boolean
  doneAt: string | null
}

interface NotesSnapshot {
  items: Note[]
  updatedAt: string
}

interface TokenUsage {
  input: number
  output: number
  reasoning: number
  cacheRead: number
  cacheWrite: number
  total: number
}

interface UsageSnapshot {
  tokens: TokenUsage
  cost: number
}

interface ServerSessionInfo {
  id: string
  projectID?: string
  parentID?: string
  cost?: number
  tokens?: {
    input?: number
    output?: number
    reasoning?: number
    cache?: { read?: number; write?: number }
  }
}

function sortNotes(items: readonly Note[]): Note[] {
  return [...items].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1
    if (a.done) {
      return (b.doneAt ?? b.updatedAt).localeCompare(a.doneAt ?? a.updatedAt)
    }
    return b.updatedAt.localeCompare(a.updatedAt)
  })
}

function usageFromInfo(info: ServerSessionInfo): UsageSnapshot {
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

function groupDigits(text: string, separator: string): string {
  const parts = text.split(".")
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, separator)
  return parts.join(".")
}

function formatTokens(value: number, loc: Locale): string {
  if (!Number.isFinite(value) || value <= 0) return "0"
  const n = Math.round(value)
  if (n < 1000) return groupDigits(String(n), loc === "en" ? "," : " ")

  const units: Record<Locale, [number, string][]> = {
    fr: [
      [1e9, "Md"],
      [1e6, "M"],
      [1e3, "k"],
    ],
    en: [
      [1e9, "B"],
      [1e6, "M"],
      [1e3, "K"],
    ],
    es: [
      [1e9, "mil M"],
      [1e6, "M"],
      [1e3, "mil"],
    ],
    it: [
      [1e9, "Mld"],
      [1e6, "Mln"],
      [1e3, "mila"],
    ],
    vi: [
      [1e9, "Tỷ"],
      [1e6, "Tr"],
      [1e3, "N"],
    ],
  }

  let threshold = 1e3
  let suffix = "k"
  for (const [limit, label] of units[loc] ?? units.en) {
    if (n >= limit) {
      threshold = limit
      suffix = label
      break
    }
  }

  const scaled = n / threshold
  const decimals = scaled >= 10 ? 0 : 1
  let text = scaled.toFixed(decimals)
  if (decimals > 0) text = text.replace(/\.0$/, "")
  if (loc !== "en") text = text.replace(".", ",")
  return `${text} ${suffix}`
}

function formatCost(value: number, loc: Locale): string {
  const amount = Number.isFinite(value) ? value : 0
  const highPrecision = amount > 0 && amount < 0.01
  const digits = highPrecision ? 4 : 2
  const fixed = amount.toFixed(digits)
  const [whole, frac] = fixed.split(".")
  const grouped = groupDigits(whole, loc === "en" ? "," : " ")
  const number = `${grouped}.${frac}`.replace(".", loc === "en" ? "." : ",")
  return loc === "en" ? `$${number}` : `${number} $`
}

function pad2(value: number): string {
  return value < 10 ? `0${value}` : String(value)
}

function formatDate(value: string | null | undefined, loc: Locale): string {
  if (!value) return ""
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  const day = pad2(date.getDate())
  const month = pad2(date.getMonth() + 1)
  const year = date.getFullYear()
  const hours24 = date.getHours()
  if (loc === "en") {
    const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12
    const suffix = hours24 < 12 ? "AM" : "PM"
    return `${month}/${day}/${year}, ${pad2(hours12)}:${pad2(date.getMinutes())} ${suffix}`
  }
  return `${day}/${month}/${year} ${pad2(hours24)}:${pad2(date.getMinutes())}`
}

function baseName(path: string | null | undefined): string {
  const cleaned = String(path ?? "").replace(/[\\/]+$/, "")
  const parts = cleaned.split(/[\\/]/)
  return parts[parts.length - 1] || cleaned
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

// ---------------------------------------------------------------------------
// Plugin window half
// ---------------------------------------------------------------------------

interface NotesState {
  status: "loading" | "ready" | "error"
  loaded: boolean
  items: Note[]
  updatedAt: string
  error?: string
}

interface UsageEntry {
  loaded: boolean
  session?: UsageSnapshot
  project?: UsageSnapshot
}

export default plugin.defineWindow((ctx) => {
  const Layout = ctx.GetService("Layout")
  const Server = ctx.GetService("Server")
  const Sessions = ctx.GetService("Sessions")
  const Store = ctx.GetService("Store")
  const I18n = ctx.GetService("I18n")
  const Toast = ctx.GetService("Toast")
  const Dialog = ctx.GetService("Dialog")
  const Menu = ctx.GetService("Menu")

  const prefs = Store.Value<{ locale: Locale | null }>("prefs", { locale: null })

  const changed = ctx.CreateSignal()
  const RPC_ID = "agency.notes"
  const PANEL_ID = "notes"

  // -- Language -------------------------------------------------------------

  function hostLocale(): Locale {
    try {
      const info = I18n.Locale()
      return detectLocale(info?.tag || info?.id)
    } catch {
      return "en"
    }
  }

  function currentLocale(): Locale {
    return prefs.Get().locale ?? hostLocale()
  }

  function t(key: string, params?: Params): string {
    return translate(currentLocale(), key, params)
  }

  function plural(key: string, count: number): string {
    return translatePlural(currentLocale(), key, count)
  }

  // -- Data caches ----------------------------------------------------------

  const notes = new Map<string, NotesState>()
  const notesRequests = new Map<string, number>()
  const knownDirectories = new Set<string>()
  const syncedLocales = new Map<string, Locale>()

  const usage = new Map<string, UsageEntry>()
  const usageRequests = new Map<string, number>()
  const usageInflight = new Set<string>()

  let notesPill: Contribution | undefined
  let usagePill: Contribution | undefined

  function refreshPills(): void {
    notesPill?.Refresh()
    usagePill?.Refresh()
  }

  // -- RPC ------------------------------------------------------------------

  async function rpc<T>(method: string, input: unknown, directory: string): Promise<T> {
    const res = await Server.RpcAsync<any, any>(RPC_ID, method, input, { directory })
    const body = res?.json
    if (!res?.ok) {
      const message = body?.message || body?._tag || res?.error || `HTTP ${res?.status ?? 0}`
      throw new Error(String(message))
    }
    if (body && typeof body === "object" && "output" in body) {
      return (body as { output: T }).output
    }
    return body as T
  }

  // -- Notes ----------------------------------------------------------------

  function ensureNotes(directory: string): void {
    knownDirectories.add(directory)
    if (notes.has(directory)) return
    task.spawn(() => loadNotes(directory, true))
  }

  async function loadNotes(directory: string, quiet = true): Promise<void> {
    knownDirectories.add(directory)
    const seq = (notesRequests.get(directory) ?? 0) + 1
    notesRequests.set(directory, seq)

    const previous = notes.get(directory)
    if (!previous) {
      notes.set(directory, { status: "loading", loaded: false, items: [], updatedAt: "" })
      changed.Fire()
    } else if (previous.status !== "loading") {
      previous.status = "loading"
      previous.error = undefined
    }

    try {
      const snapshot = await rpc<NotesSnapshot>("list", {}, directory)
      if (notesRequests.get(directory) !== seq) return

      const items = Array.isArray(snapshot?.items) ? snapshot.items : []
      notes.set(directory, {
        status: "ready",
        loaded: true,
        items,
        updatedAt: snapshot?.updatedAt ?? "",
      })
      changed.Fire()
      refreshPills()
      void syncLocaleFor(directory)
    } catch (error) {
      if (notesRequests.get(directory) !== seq) return
      const prev = notes.get(directory)
      notes.set(directory, {
        status: "error",
        loaded: prev?.loaded ?? false,
        items: prev?.items ?? [],
        updatedAt: prev?.updatedAt ?? "",
        error: errorMessage(error),
      })
      changed.Fire()
      refreshPills()
      if (!quiet) Toast.Error(t("error.title"), errorMessage(error))
    }
  }

  async function mutate(directory: string, method: string, input: unknown): Promise<boolean> {
    try {
      await rpc(method, input, directory)
      await loadNotes(directory, false)
      return true
    } catch (error) {
      Toast.Error(t("error.title"), errorMessage(error))
      return false
    }
  }

  async function syncLocaleFor(directory: string): Promise<void> {
    const loc = currentLocale()
    if (syncedLocales.get(directory) === loc) return
    syncedLocales.set(directory, loc)
    try {
      await rpc("setLocale", { locale: loc }, directory)
    } catch (error) {
      syncedLocales.delete(directory)
      console.log("[agency-notes] Failed to sync locale", errorMessage(error))
    }
  }

  function syncAllLocales(): void {
    const directories = new Set<string>(knownDirectories)
    const routed = Sessions.Routed()
    if (routed) directories.add(routed.directory)
    for (const directory of directories) {
      void syncLocaleFor(directory)
    }
  }

  function setLanguagePreference(value: string | null | undefined): void {
    const next: Locale | null = value && value !== "auto" && isLocale(value) ? value : null
    prefs.Set({ locale: next })
    changed.Fire()
    refreshPills()
    syncAllLocales()
  }

  async function openLanguageMenu(): Promise<void> {
    const stored = prefs.Get().locale
    let picked: string | null
    try {
      picked = await Menu.OpenAsync({
        anchorKey: "notes-language",
        label: t("language"),
        minWidth: 210,
        items: [
          { id: "auto", title: t("language.auto"), checked: stored === null },
          { kind: "separator" },
          ...SUPPORTED.map((code) => ({
            id: code,
            title: LANGUAGE_NAMES[code],
            checked: stored === code,
          })),
        ],
      })
    } catch (error) {
      console.log("[agency-notes] Failed to open language menu", errorMessage(error))
      return
    }
    if (!picked) return
    setLanguagePreference(picked)
  }

  // -- Usage ----------------------------------------------------------------

  function ensureUsage(sessionId: string, directory: string): void {
    if (usage.has(sessionId) || usageInflight.has(sessionId)) return
    task.spawn(() => loadUsage(sessionId, directory))
  }

  async function loadUsage(sessionId: string, directory: string): Promise<void> {
    const seq = (usageRequests.get(sessionId) ?? 0) + 1
    usageRequests.set(sessionId, seq)
    usageInflight.add(sessionId)

    try {
      const single = await Server.RequestAsync<any>(
        "GET",
        `/api/session/${encodeURIComponent(sessionId)}`,
        undefined,
        { directory },
      )
      const list = await Server.RequestAsync<any>("GET", "/api/session", undefined, { directory })
      if (usageRequests.get(sessionId) !== seq) return

      const raw = single?.json
      const info: ServerSessionInfo | undefined = raw?.data ?? raw
      if (!single?.ok || !info || !info.id) {
        usage.set(sessionId, { loaded: false })
        changed.Fire()
        return
      }

      const sessionSnapshot = usageFromInfo(info)
      let project: UsageSnapshot | undefined
      const projectID = info.projectID
      if (projectID) {
        const rows: ServerSessionInfo[] = Array.isArray(list?.json?.data)
          ? list.json.data
          : Array.isArray(list?.json)
            ? list.json
            : []
        let input = 0
        let output = 0
        let reasoning = 0
        let cacheRead = 0
        let cacheWrite = 0
        let cost = 0
        let found = false
        for (const row of rows) {
          if (row.projectID !== projectID || row.parentID) continue
          found = true
          input += row.tokens?.input ?? 0
          output += row.tokens?.output ?? 0
          reasoning += row.tokens?.reasoning ?? 0
          cacheRead += row.tokens?.cache?.read ?? 0
          cacheWrite += row.tokens?.cache?.write ?? 0
          cost += row.cost ?? 0
        }
        if (found) {
          project = {
            tokens: {
              input,
              output,
              reasoning,
              cacheRead,
              cacheWrite,
              total: input + output + reasoning,
            },
            cost,
          }
        }
      }

      usage.set(sessionId, { loaded: true, session: sessionSnapshot, project })
      changed.Fire()
      usagePill?.Refresh()
    } catch (error) {
      if (usageRequests.get(sessionId) !== seq) return
      usage.set(sessionId, { loaded: false })
      console.log("[agency-notes] Failed to load usage", errorMessage(error))
    } finally {
      if (usageRequests.get(sessionId) === seq) usageInflight.delete(sessionId)
    }
  }

  let usageTimer: TaskHandle | null = null

  function scheduleUsage(sessionId: string, directory: string): void {
    if (usageTimer) usageTimer.cancel()
    usageTimer = task.delay(0.6, () => {
      usageTimer = null
      void loadUsage(sessionId, directory)
    })
  }

  // -- Editor state ---------------------------------------------------------

  const addEditors: Record<NoteKind, { title: Editor; description: Editor }> = {
    idea: { title: ctx.CreateEditor(""), description: ctx.CreateEditor("") },
    task: { title: ctx.CreateEditor(""), description: ctx.CreateEditor("") },
  }
  const editTitleEditor = ctx.CreateEditor("")
  const editDescriptionEditor = ctx.CreateEditor("")

  let editingId: string | null = null
  let addingBusy: NoteKind | null = null
  let editingBusy = false
  let busyNoteId: string | null = null

  // -- Mutations ------------------------------------------------------------

  async function submitAdd(kind: NoteKind, directory: string): Promise<void> {
    const editors = addEditors[kind]
    const title = editors.title.Text().trim()
    if (!title || addingBusy) return
    addingBusy = kind
    changed.Fire()
    const ok = await mutate(directory, "create", {
      kind,
      title,
      description: editors.description.Text(),
    })
    addingBusy = null
    if (ok) {
      editors.title.SetText("")
      editors.description.SetText("")
    }
    changed.Fire()
  }

  function startEdit(note: Note): void {
    editingId = note.id
    editTitleEditor.SetText(note.title)
    editDescriptionEditor.SetText(note.description)
    changed.Fire()
    task.defer(() => editTitleEditor.Focus())
  }

  function cancelEdit(): void {
    editingId = null
    changed.Fire()
  }

  async function saveEdit(note: Note, directory: string): Promise<void> {
    const title = editTitleEditor.Text().trim()
    if (!title || editingBusy) return
    editingBusy = true
    changed.Fire()
    const ok = await mutate(directory, "update", {
      id: note.id,
      title,
      description: editDescriptionEditor.Text(),
    })
    editingBusy = false
    if (ok && editingId === note.id) editingId = null
    changed.Fire()
  }

  async function toggleNote(note: Note, done: boolean, directory: string): Promise<void> {
    if (busyNoteId) return
    busyNoteId = note.id
    changed.Fire()
    await mutate(directory, "toggle", { id: note.id, done })
    busyNoteId = null
    changed.Fire()
  }

  async function convertNote(note: Note, directory: string): Promise<void> {
    if (busyNoteId || note.kind !== "idea") return
    busyNoteId = note.id
    changed.Fire()
    await mutate(directory, "convert", { id: note.id, kind: "task" })
    busyNoteId = null
    changed.Fire()
  }

  async function deleteNote(note: Note, directory: string): Promise<void> {
    if (busyNoteId) return
    let confirmed = false
    try {
      confirmed = await Dialog.ConfirmAsync({
        title: t("delete.title"),
        body: t("delete.description", { title: note.title }),
        confirmLabel: t("delete.confirm"),
        cancelLabel: t("edit.cancel"),
        destructive: true,
      })
    } catch (error) {
      console.log("[agency-notes] Failed to open confirmation", errorMessage(error))
      return
    }
    if (!confirmed) return
    busyNoteId = note.id
    changed.Fire()
    await mutate(directory, "remove", { id: note.id })
    busyNoteId = null
    changed.Fire()
  }

  async function exportMarkdown(directory: string): Promise<void> {
    try {
      const result = await rpc<{ path?: string }>("exportMarkdown", {}, directory)
      Toast.Success(t("export.done"), result?.path ?? "")
    } catch (error) {
      Toast.Error(t("error.title"), errorMessage(error))
    }
  }

  async function manualRefresh(directory: string, sessionId: string): Promise<void> {
    await loadNotes(directory, false)
    await loadUsage(sessionId, directory)
  }

  // -- Render helpers -------------------------------------------------------

  const DATE_STYLE = Object.freeze({ size: 10, color: "text-weaker" as const, tabular: true })
  const CARD_BOX = Object.freeze({
    w: "full" as const,
    gap: 8,
    pad: 9,
    align: "start" as const,
    border: "border-weak" as const,
    borderWidth: 1,
    radius: 10,
    hover: "surface-hover" as const,
    hoverGroup: true,
  })

  function renderAddForm(kind: NoteKind, directory: string): UiNode {
    const editors = addEditors[kind]
    const busy = addingBusy === kind
    return ui.col(
      {
        w: "full",
        gap: 6,
        pad: 8,
        border: "border-weak",
        borderWidth: 1,
        radius: 10,
        key: "add-" + kind,
      },
      [
        ui.field({
          key: "add-title-" + kind,
          editor: editors.title,
          w: "full",
          placeholder: t(kind === "idea" ? "add.idea" : "add.task"),
          disabled: busy,
          onSubmit: () => void submitAdd(kind, directory),
        }),
        ui.field({
          key: "add-desc-" + kind,
          editor: editors.description,
          w: "full",
          placeholder: t("add.description"),
          multiline: true,
          disabled: busy,
        }),
        ui.row({ w: "full", justify: "end" }, [
          ui.button({
            key: "add-button-" + kind,
            text: t("add.button"),
            icon: "plus",
            size: "small",
            variant: "neutral",
            loading: busy,
            onPress: () => void submitAdd(kind, directory),
          }),
        ]),
      ],
    )
  }

  function renderEditForm(note: Note, directory: string): UiNode {
    return ui.col({ w: "full", gap: 6, key: "edit-form-" + note.id }, [
      ui.field({
        key: "edit-title-" + note.id,
        editor: editTitleEditor,
        w: "full",
        placeholder: t("edit.title"),
        disabled: editingBusy,
        onSubmit: () => void saveEdit(note, directory),
      }),
      ui.field({
        key: "edit-desc-" + note.id,
        editor: editDescriptionEditor,
        w: "full",
        placeholder: t("add.description"),
        multiline: true,
        disabled: editingBusy,
      }),
      ui.row({ w: "full", justify: "end", gap: 6 }, [
        ui.button({
          key: "edit-cancel-" + note.id,
          text: t("edit.cancel"),
          size: "small",
          variant: "ghost",
          disabled: editingBusy,
          onPress: () => cancelEdit(),
        }),
        ui.button({
          key: "edit-save-" + note.id,
          text: t("edit.save"),
          size: "small",
          variant: "contrast",
          loading: editingBusy,
          onPress: () => void saveEdit(note, directory),
        }),
      ]),
    ])
  }

  function renderCard(view: View, note: Note, directory: string): UiNode {
    const loc = currentLocale()
    const busy = busyNoteId === note.id
    const editing = editingId === note.id
    const done = note.done

    const checkLabel = done
      ? t("toggle.undone", { title: note.title })
      : t("toggle.done", { title: note.title })

    const body: UiNode[] = editing
      ? [renderEditForm(note, directory)]
      : [
          ui.checkbox({
            key: "check-" + note.id,
            text: "",
            label: checkLabel,
            checked: done,
            disabled: busy,
            onChange: (event: UiEvent) => void toggleNote(note, event.checked === true, directory),
          }),
          ui.col({ grow: 1, shrink: true, minW: 0, gap: 3 }, [
            ui.rich([{ text: note.title, strike: done ? true : undefined }], {
              size: 13,
              weight: "medium",
              color: done ? "text-weaker" : "text-strong",
              wrap: true,
            }),
            note.description
              ? ui.text(note.description, { size: 12, color: "text-weak", wrap: true })
              : null,
            ui.col({ gap: 1, mt: 1 }, [
              ui.text(t("date.created", { date: formatDate(note.createdAt, loc) }), DATE_STYLE),
              note.doneAt
                ? ui.text(t("date.done", { date: formatDate(note.doneAt, loc) }), {
                    ...DATE_STYLE,
                    color: "text-weak",
                  })
                : null,
            ]),
          ]),
          ui.row(
            { gap: 0, align: "start", shrink: false, revealOnHover: true },
            [
              note.kind === "idea"
                ? ui.iconButton({
                    key: "convert-" + note.id,
                    icon: "arrow-right",
                    label: t("convert.task"),
                    help: t("convert.task"),
                    size: "small",
                    variant: "ghost-muted",
                    disabled: busy,
                    onPress: () => void convertNote(note, directory),
                  })
                : null,
              ui.iconButton({
                key: "edit-" + note.id,
                icon: "pencil-line",
                label: t("edit"),
                help: t("edit"),
                size: "small",
                variant: "ghost-muted",
                disabled: busy,
                onPress: () => startEdit(note),
              }),
              ui.iconButton({
                key: "delete-" + note.id,
                icon: "trash",
                label: t("delete"),
                help: t("delete"),
                size: "small",
                variant: "ghost-muted",
                disabled: busy,
                onPress: () => void deleteNote(note, directory),
              }),
            ],
          ),
        ]

    return ui.row(
      {
        ...CARD_BOX,
        key: note.id,
        opacity: done ? 0.62 : 1,
        fill: done ? undefined : "surface-1",
        align: editing ? "start" : "start",
      },
      editing
        ? [ui.col({ w: "full", gap: 6 }, body)]
        : body,
    )
  }

  function renderColumn(view: View, kind: NoteKind, directory: string): UiNode {
    const state = notes.get(directory)
    const all = sortNotes((state?.items ?? []).filter((note) => note.kind === kind))
    const open = all.filter((note) => !note.done).length
    const title = t(kind === "idea" ? "column.ideas" : "column.tasks")

    const children: (UiNode | null)[] = [
      ui.row({ w: "full", align: "center", gap: 6 }, [
        ui.text(title, { size: 11, weight: "semibold", color: "text-weak" }),
        ui.badge({ text: String(open), variant: "neutral", help: t("column.total", { count: all.length }) }),
      ]),
      renderAddForm(kind, directory),
    ]

    if (!all.length) {
      children.push(
        ui.text(t(kind === "idea" ? "empty.ideas" : "empty.tasks"), {
          size: 12,
          color: "text-weaker",
          pad: 4,
        }),
      )
    } else {
      let separatorShown = false
      for (const note of all) {
        if (note.done && !separatorShown) {
          separatorShown = true
          children.push(
            ui.row({ w: "full", align: "center", gap: 8, mt: 4 }, [
              ui.text(t("column.done"), {
                size: 10,
                weight: "semibold",
                color: "text-weaker",
              }),
            ]),
          )
        }
        children.push(renderCard(view, note, directory))
      }
    }

    return ui.col({ grow: 1, shrink: true, minW: 0, gap: 8, align: "stretch" }, children)
  }

  function usageLabel(value: UsageSnapshot | undefined, loc: Locale): string {
    if (!value) return "—"
    return `${formatTokens(value.tokens.total, loc)} ${t("usage.tokens")} · ${formatCost(value.cost, loc)}`
  }

  function buildPanel(view: View, props: PanelProps): UiNode {
    const directory = props.directory
    const sessionId = props.sessionId
    const loc = currentLocale()
    const state = notes.get(directory)
    const usageEntry = usage.get(sessionId)

    const header = ui.row({ w: "full", align: "start", gap: 8, px: 14, pt: 12, pb: 8 }, [
      ui.col({ grow: 1, shrink: true, gap: 2 }, [
        ui.text(t("notes.title"), { size: 13, weight: "semibold", color: "text-strong", truncate: true }),
        ui.text(baseName(directory), { size: 11, color: "text-weaker", truncate: true }),
      ]),
      ui.row({ gap: 2, align: "center", shrink: false }, [
        ui.iconButton({
          key: "notes-language",
          icon: "globe",
          label: t("language"),
          help: t("language"),
          size: "small",
          variant: "ghost-muted",
          onPress: () => void openLanguageMenu(),
        }),
        ui.iconButton({
          key: "notes-refresh",
          icon: "refresh",
          label: t("refresh"),
          help: t("refresh"),
          size: "small",
          variant: "ghost-muted",
          onPress: () => void manualRefresh(directory, sessionId),
        }),
        ui.iconButton({
          key: "notes-export",
          icon: "download",
          label: t("export.title"),
          help: t("export.title"),
          size: "small",
          variant: "ghost-muted",
          onPress: () => void exportMarkdown(directory),
        }),
      ]),
    ])

    const summary = ui.row({ w: "full", gap: 14, wrap: true, px: 14, py: 7, align: "center" }, [
      ui.text(`${t("usage.session")} · ${usageLabel(usageEntry?.session, loc)}`, {
        size: 11,
        color: "text-weak",
        tabular: true,
      }),
      ui.text(`${t("usage.project")} · ${usageLabel(usageEntry?.project, loc)}`, {
        size: 11,
        color: "text-weak",
        tabular: true,
      }),
    ])

    let body: UiNode
    if (!state || (!state.loaded && state.status === "loading")) {
      body = ui.row({ w: "full", pad: 24, justify: "center", align: "center" }, [
        ui.loader({ size: 16 }),
      ])
    } else if (state.status === "error" && !state.items.length) {
      body = ui.col({ w: "full", pad: 16, gap: 8, align: "start" }, [
        ui.text(t("error.title"), { size: 13, weight: "semibold", color: "text-strong" }),
        ui.text(state.error || "", { size: 12, color: "status-danger", wrap: true }),
        ui.button({
          key: "notes-retry",
          text: t("refresh"),
          icon: "refresh",
          size: "small",
          variant: "neutral",
          onPress: () => void manualRefresh(directory, sessionId),
        }),
      ])
    } else {
      const columns = [renderColumn(view, "idea", directory), renderColumn(view, "task", directory)]
      if (props.width < 360) {
        body = ui.col({ w: "full", gap: 16, align: "stretch" }, columns)
      } else {
        body = ui.row({ w: "full", gap: 14, align: "start" }, columns)
      }
    }

    return ui.col(
      {
        w: "full",
        h: "full",
        minH: 0,
        fill: "bg-base",
        color: "text-base",
        gap: 0,
      },
      [
        header,
        ui.divider(),
        summary,
        ui.divider(),
        ui.col(
          {
            w: "full",
            grow: 1,
            minH: 0,
            scrollY: true,
            pad: 14,
          },
          [body],
        ),
      ],
    )
  }

  function renderPanel(view: View, props: PanelProps): UiNode | null {
    ensureNotes(props.directory)
    ensureUsage(props.sessionId, props.directory)

    const loc = currentLocale()
    const version = [
      "panel",
      loc,
      changed.Version(),
      prefs.Version(),
      props.sessionId,
      props.directory,
      props.width,
      props.active ? 1 : 0,
      addEditors.idea.title.Version(),
      addEditors.idea.description.Version(),
      addEditors.task.title.Version(),
      addEditors.task.description.Version(),
      editTitleEditor.Version(),
      editDescriptionEditor.Version(),
    ].join("|")

    return view.Memo("agency-notes:panel:" + props.sessionId + ":" + props.directory, version, () =>
      buildPanel(view, props),
    )
  }

  // -- Contributions --------------------------------------------------------

  ctx.AddPanel({
    id: PANEL_ID,
    title: t("notes.tab"),
    icon: "checklist",
    order: 10,
    wide: true,
    fallback: true,
    launcher: true,
    tabTitle: () => t("notes.tab"),
    render: (view, props) => renderPanel(view, props),
    onFocus: (props) => {
      void loadNotes(props.directory, true)
      void loadUsage(props.sessionId, props.directory)
      void syncLocaleFor(props.directory)
    },
  })

  notesPill = ctx.AddComposerPill({
    id: "notes",
    order: 10,
    show: (props: ComposerPillProps): ComposerPillView | null => {
      knownDirectories.add(props.directory)
      ensureNotes(props.directory)
      const state = notes.get(props.directory)
      if (!state?.loaded) return null

      const open = state.items.filter((note) => !note.done)
      const ideas = open.filter((note) => note.kind === "idea").length
      const tasks = open.filter((note) => note.kind === "task").length

      return {
        icon: "checklist",
        label: `${plural("ideas", ideas)} · ${plural("tasks", tasks)}`,
        title: t("notes.title"),
      }
    },
    run: (props: ComposerPillProps) => {
      Layout.TogglePanel(PANEL_ID, { sessionId: props.sessionId })
    },
  })

  usagePill = ctx.AddComposerPill({
    id: "usage",
    order: 20,
    show: (props: ComposerPillProps): ComposerPillView | null => {
      ensureUsage(props.sessionId, props.directory)
      const entry = usage.get(props.sessionId)
      if (!entry?.loaded || !entry.session) return null

      const loc = currentLocale()
      const snap = entry.session
      const project = entry.project
      const rows: ComposerPillRow[] = [
        {
          id: "input",
          label: t("usage.input"),
          detail: formatTokens(snap.tokens.input, loc),
        },
        {
          id: "output",
          label: t("usage.output"),
          detail: formatTokens(snap.tokens.output, loc),
        },
        {
          id: "reasoning",
          label: t("usage.reasoning"),
          detail: formatTokens(snap.tokens.reasoning, loc),
        },
        {
          id: "cache-read",
          label: t("usage.cacheRead"),
          detail: formatTokens(snap.tokens.cacheRead, loc),
        },
        {
          id: "cache-write",
          label: t("usage.cacheWrite"),
          detail: formatTokens(snap.tokens.cacheWrite, loc),
        },
        {
          id: "cost",
          label: t("usage.cost"),
          detail: formatCost(snap.cost, loc),
        },
      ]
      if (project) {
        rows.push({
          id: "project",
          label: t("usage.project"),
          detail: `${formatTokens(project.tokens.total, loc)} · ${formatCost(project.cost, loc)}`,
        })
      }
      rows.push({
        id: "notes",
        label: t("notes.title"),
        icon: "checklist",
        run: () => Layout.TogglePanel(PANEL_ID, { sessionId: props.sessionId }),
      })

      return {
        icon: "brain",
        label: `${formatTokens(snap.tokens.total, loc)} ${t("usage.tokens")} · ${formatCost(snap.cost, loc)}`,
        title: t("usage.title"),
        rows,
      }
    },
  })

  ctx.AddCommand({
    id: "toggle-notes",
    title: t("command.toggle"),
    keywords: "notes idées tâches ideas tasks",
    slash: { name: "notes" },
    requiresSession: true,
    run: () => {
      const session = Sessions.Routed()
      if (session) Layout.TogglePanel(PANEL_ID, { sessionId: session.id })
    },
  })

  ctx.AddMenuItem({
    id: "notes",
    menu: "session.panel",
    title: t("panel.menu"),
    icon: "checklist",
    run: (sessionId?: string) => {
      const id = sessionId ?? Sessions.Routed()?.id
      if (id) Layout.TogglePanel(PANEL_ID, { sessionId: id })
    },
  })

  // -- Reactivity and initial load -----------------------------------------

  I18n.Changed.Connect(() => {
    changed.Fire()
    refreshPills()
    if (prefs.Get().locale === null) syncAllLocales()
  })

  prefs.Changed.Connect(() => {
    changed.Fire()
    refreshPills()
    syncAllLocales()
  })

  Server.OnEvent("rpc.agency.notes").Connect(() => {
    const directories = new Set<string>(knownDirectories)
    const routed = Sessions.Routed()
    if (routed) directories.add(routed.directory)
    for (const directory of directories) void loadNotes(directory, true)
  })

  Sessions.RoutedChanged.Connect((session?: Session) => {
    changed.Fire()
    if (session) {
      void loadNotes(session.directory, true)
      void loadUsage(session.id, session.directory)
    }
    refreshPills()
  })

  Sessions.Changed.Connect((session?: Session) => {
    if (!session) return
    const routed = Sessions.Routed()
    if (routed && session.id === routed.id) scheduleUsage(session.id, session.directory)
  })

  const initial = Sessions.Routed()
  if (initial) {
    void loadNotes(initial.directory, true)
    void loadUsage(initial.id, initial.directory)
  }
})
