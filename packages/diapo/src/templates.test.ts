import { existsSync } from "node:fs"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import {
  builtInTemplateDir,
  copyTemplate,
  resolveTemplateDir,
} from "./templates.js"
import { makeTempDir, writeFileDeep } from "./test-workspace.js"

describe("resolveTemplateDir", () => {
  it("uses the built-in template by default", () => {
    expect(resolveTemplateDir(undefined, {})).toBe(builtInTemplateDir())
    expect(resolveTemplateDir("default", {})).toBe(builtInTemplateDir())
  })

  it("resolves a configured template by name", () => {
    expect(resolveTemplateDir("pitch", { pitch: "/tpl/pitch" })).toBe(
      "/tpl/pitch",
    )
  })

  it("lists the available names for an unknown template", () => {
    expect(() => resolveTemplateDir("ghost", { pitch: "/tpl/pitch" })).toThrow(
      /Available: default, pitch/,
    )
  })
})

describe("copyTemplate", () => {
  it("copies the built-in template and fills in the deck name", async () => {
    const root = await makeTempDir()
    const target = join(root, "decks", "demo")
    await copyTemplate(builtInTemplateDir(), target, "demo")
    const slides = await readFile(join(target, "slides.md"), "utf8")
    expect(slides).toContain('title: "demo"')
    expect(slides).toContain("@kud/slidev-addon-diapo")
    expect(slides).not.toContain("{{name}}")
  })

  it("copies a custom template directory", async () => {
    const root = await makeTempDir()
    const template = join(root, "tpl")
    await writeFileDeep(join(template, "slides.md"), "# {{name}}\n")
    await writeFileDeep(join(template, "public", "logo.svg"), "<svg/>")
    const target = join(root, "decks", "talk")
    await copyTemplate(template, target, "talk")
    expect(await readFile(join(target, "slides.md"), "utf8")).toBe("# talk\n")
    expect(existsSync(join(target, "public", "logo.svg"))).toBe(true)
  })

  it("refuses to overwrite an existing deck", async () => {
    const root = await makeTempDir()
    const target = join(root, "decks", "demo")
    await copyTemplate(builtInTemplateDir(), target, "demo")
    await expect(
      copyTemplate(builtInTemplateDir(), target, "demo"),
    ).rejects.toThrow(/already exists/)
  })
})
