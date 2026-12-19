import { test } from "node:test"
import assert from "node:assert/strict"
import { mkdtemp, readFile, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { NotesStore } from "../src/shared/store"
import { sortNotes } from "../src/shared/sort"

test("creates, edits, toggles and removes notes on disk", async () => {
  const root = await mkdtemp(join(tmpdir(), "agency-notes-"))
  try {
    const store = new NotesStore(root)

    const empty = await store.read()
    assert.equal(empty.items.length, 0)

    const idea = await store.create({
      kind: "idea",
      title: "  Ajouter un mode hors-ligne  ",
      description: "Synchronisation différée",
    })
    assert.equal(idea.title, "Ajouter un mode hors-ligne")
    assert.equal(idea.done, false)

    const task = await store.create({ kind: "task", title: "Écrire les tests" })

    const done = await store.toggle({ id: idea.id, done: true })
    assert.equal(done.done, true)
    assert.ok(done.doneAt)
    assert.equal(done.createdAt, idea.createdAt)
    assert.ok(done.updatedAt)

    const doneAgain = await store.toggle({ id: idea.id, done: true })
    assert.equal(doneAgain.doneAt, done.doneAt)

    const converted = await store.convert({ id: idea.id, kind: "task" })
    assert.equal(converted.kind, "task")
    assert.equal(converted.createdAt, idea.createdAt)
    assert.equal(converted.doneAt, done.doneAt)

    const updated = await store.update({
      id: task.id,
      title: "Écrire les tests unitaires",
      description: "Couvrir le CRUD",
    })
    assert.equal(updated.title, "Écrire les tests unitaires")
    assert.equal(updated.description, "Couvrir le CRUD")
    assert.equal(updated.createdAt, task.createdAt)
    assert.equal(updated.doneAt, null)

    const json = JSON.parse(
      await readFile(join(root, ".opencode", "notes", "notes.json"), "utf8"),
    ) as { version: number; settings: { locale: string }; items: unknown[] }
    assert.equal(json.version, 1)
    assert.equal(json.settings.locale, "fr")
    assert.equal(json.items.length, 2)

    const markdown = await readFile(
      join(root, ".opencode", "notes", "NOTES.md"),
      "utf8",
    )
    assert.match(markdown, /Écrire les tests unitaires/)
    assert.match(markdown, /\[x\]/)
    assert.match(markdown, /créée le/)
    assert.match(markdown, /validée le/)

    const english = await store.setLocale({ locale: "en" })
    assert.equal(english.locale, "en")

    const jsonEn = JSON.parse(
      await readFile(join(root, ".opencode", "notes", "notes.json"), "utf8"),
    ) as { settings: { locale: string } }
    assert.equal(jsonEn.settings.locale, "en")

    const markdownEn = await readFile(
      join(root, ".opencode", "notes", "NOTES.md"),
      "utf8",
    )
    assert.match(markdownEn, /# Ideas & tasks/)
    assert.match(markdownEn, /created/)
    assert.match(markdownEn, /done/)

    await store.remove({ id: task.id })
    const after = await store.read()
    assert.equal(after.items.length, 1)
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

test("sorts open notes before done notes", () => {
  const base = {
    description: "",
    createdAt: "2026-01-01T00:00:00.000Z",
    doneAt: null,
  }

  const sorted = sortNotes([
    {
      ...base,
      id: "done",
      kind: "task",
      title: "Done",
      updatedAt: "2026-01-01T00:00:00.000Z",
      done: true,
      doneAt: "2026-01-03T00:00:00.000Z",
    },
    {
      ...base,
      id: "old",
      kind: "idea",
      title: "Old",
      updatedAt: "2026-01-02T00:00:00.000Z",
      done: false,
    },
    {
      ...base,
      id: "new",
      kind: "idea",
      title: "New",
      updatedAt: "2026-01-04T00:00:00.000Z",
      done: false,
    },
  ])

  assert.deepEqual(
    sorted.map((note) => note.id),
    ["new", "old", "done"],
  )
})
