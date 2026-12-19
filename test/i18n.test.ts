import { test } from "node:test"
import assert from "node:assert/strict"
import {
  detectLocale,
  translate,
  translatePlural,
} from "../src/shared/i18n"

test("detects supported locales and falls back to English", () => {
  assert.equal(detectLocale("fr-FR"), "fr")
  assert.equal(detectLocale("en-US"), "en")
  assert.equal(detectLocale("es-ES"), "es")
  assert.equal(detectLocale("it-IT"), "it")
  assert.equal(detectLocale("vi-VN"), "vi")
  assert.equal(detectLocale("de-DE"), "en")
})

test("translates UI and Markdown labels", () => {
  assert.equal(translate("fr", "column.ideas"), "Idées")
  assert.equal(translate("en", "column.ideas"), "Ideas")
  assert.equal(translate("es", "column.ideas"), "Ideas")
  assert.equal(translate("it", "column.ideas"), "Idee")
  assert.equal(translate("vi", "column.ideas"), "Ý tưởng")
  assert.equal(translate("en", "markdown.title"), "# Ideas & tasks")
  assert.equal(translate("fr", "markdown.created", { date: "01/01/2026" }), "créée le 01/01/2026")
})

test("pluralizes counts for each language", () => {
  assert.equal(translatePlural("fr", "ideas", 1), "1 idée")
  assert.equal(translatePlural("fr", "ideas", 2), "2 idées")
  assert.equal(translatePlural("en", "ideas", 1), "1 idea")
  assert.equal(translatePlural("en", "ideas", 2), "2 ideas")
  assert.equal(translatePlural("es", "tasks", 1), "1 tarea")
  assert.equal(translatePlural("it", "tasks", 2), "2 attività")
  assert.equal(translatePlural("vi", "ideas", 3), "3 ý tưởng")
})
