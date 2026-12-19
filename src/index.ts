import { Plugin } from "@opencode/plugin"
import { Notes } from "./rpc"
import { NotesStore } from "./shared/store"
import type {
  ConvertNoteInput,
  CreateNoteInput,
  RemoveNoteInput,
  SetLocaleInput,
  ToggleNoteInput,
  UpdateNoteInput,
} from "./shared/types"

type ChangedAction = "created" | "updated" | "toggled" | "deleted" | "converted" | "exported"

type Registration = {
  dispose(): Promise<void>
  events: {
    emit(name: "changed", data: { itemID: string; action: ChangedAction }): Promise<void>
  }
}

export default Plugin.define({
  id: "agency.notes",
  async setup(ctx) {
    const root = ctx.location.project.canonical || ctx.location.directory
    const store = new NotesStore(root)

    let registration: Registration | undefined

    const changed = async (itemID: string, action: ChangedAction) => {
      try {
        await registration?.events.emit("changed", { itemID, action })
      } catch (error) {
        console.error("[agency-notes] Failed to emit change event", error)
      }
    }

    registration = await ctx.rpc.register(Notes, {
      list: async () => store.read(),

      create: async (input) => {
        const note = await store.create(input as CreateNoteInput)
        await changed(note.id, "created")
        return note
      },

      update: async (input) => {
        const note = await store.update(input as UpdateNoteInput)
        await changed(note.id, "updated")
        return note
      },

      toggle: async (input) => {
        const note = await store.toggle(input as ToggleNoteInput)
        await changed(note.id, "toggled")
        return note
      },

      convert: async (input) => {
        const note = await store.convert(input as ConvertNoteInput)
        await changed(note.id, "converted")
        return note
      },

      setLocale: async (input) => store.setLocale(input as SetLocaleInput),

      remove: async (input) => {
        const result = await store.remove(input as RemoveNoteInput)
        await changed((input as { id: string }).id, "deleted")
        return result
      },

      exportMarkdown: async () => {
        const result = await store.exportMarkdown()
        await changed("", "exported")
        return result
      },
    })

    return async () => {
      await registration?.dispose()
    }
  },
})
