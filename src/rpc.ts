import { Rpc } from "@opencode/plugin/rpc"

const emptyInput = {
  type: "object",
  properties: {},
  additionalProperties: false,
} as const

const noteSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    kind: { type: "string", enum: ["idea", "task"] },
    title: { type: "string" },
    description: { type: "string" },
    createdAt: { type: "string" },
    updatedAt: { type: "string" },
    done: { type: "boolean" },
    doneAt: { anyOf: [{ type: "string" }, { type: "null" }] },
  },
  required: ["id", "kind", "title", "description", "createdAt", "updatedAt", "done", "doneAt"],
  additionalProperties: false,
} as const

const snapshotSchema = {
  type: "object",
  properties: {
    items: { type: "array", items: noteSchema },
    updatedAt: { type: "string" },
  },
  required: ["items", "updatedAt"],
  additionalProperties: false,
} as const

const changedSchema = {
  type: "object",
  properties: {
    itemID: { type: "string" },
    action: { type: "string", enum: ["created", "updated", "toggled", "deleted", "converted", "exported"] },
  },
  required: ["itemID", "action"],
  additionalProperties: false,
} as const

export const Notes = Rpc.define({
  id: "agency.notes",
  methods: {
    list: {
      input: emptyInput,
      output: snapshotSchema,
    },
    create: {
      input: {
        type: "object",
        properties: {
          kind: { type: "string", enum: ["idea", "task"] },
          title: { type: "string" },
          description: { type: "string" },
        },
        required: ["kind", "title"],
        additionalProperties: false,
      },
      output: noteSchema,
    },
    update: {
      input: {
        type: "object",
        properties: {
          id: { type: "string" },
          title: { type: "string" },
          description: { type: "string" },
        },
        required: ["id", "title"],
        additionalProperties: false,
      },
      output: noteSchema,
    },
    toggle: {
      input: {
        type: "object",
        properties: {
          id: { type: "string" },
          done: { type: "boolean" },
        },
        required: ["id", "done"],
        additionalProperties: false,
      },
      output: noteSchema,
    },
    convert: {
      input: {
        type: "object",
        properties: {
          id: { type: "string" },
          kind: { type: "string", enum: ["idea", "task"] },
        },
        required: ["id", "kind"],
        additionalProperties: false,
      },
      output: noteSchema,
    },
    setLocale: {
      input: {
        type: "object",
        properties: {
          locale: { type: "string", enum: ["fr", "en", "es", "it", "vi"] },
        },
        required: ["locale"],
        additionalProperties: false,
      },
      output: {
        type: "object",
        properties: {
          locale: { type: "string", enum: ["fr", "en", "es", "it", "vi"] },
        },
        required: ["locale"],
        additionalProperties: false,
      },
    },
    remove: {
      input: {
        type: "object",
        properties: {
          id: { type: "string" },
        },
        required: ["id"],
        additionalProperties: false,
      },
      output: {
        type: "object",
        properties: { ok: { type: "boolean" } },
        required: ["ok"],
        additionalProperties: false,
      },
    },
    exportMarkdown: {
      input: emptyInput,
      output: {
        type: "object",
        properties: { path: { type: "string" } },
        required: ["path"],
        additionalProperties: false,
      },
    },
  },
  events: {
    changed: { schema: changedSchema },
  },
})
