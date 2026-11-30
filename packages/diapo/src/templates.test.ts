import { existsSync } from "node:fs"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import {
  builtInTemplateDir,
  copyTemplate,
  fillPlaceholders,
  resolveTemplateDir,
  templateNames,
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
    await copyTemplate(builtInTemplateDir(), target, { name: "demo" })
    const slides = await readFile(join(target, "slides.md"), "utf8")
    expect(slides).toContain('title: "demo"')
    expect(slides).toContain("@kud/slidev-addon-diapo")
    expect(slides).not.toContain("{{")
  })

  it("copies a custom template directory", async () => {
    const root = await makeTempDir()
    const template = join(root, "tpl")
    await writeFileDeep(join(template, "slides.md"), "# {{name}}\n")
    await writeFileDeep(join(template, "public", "logo.svg"), "<svg/>")
    const target = join(root, "decks", "talk")
    await copyTemplate(template, target, { name: "talk" })
    expect(await readFile(join(target, "slides.md"), "utf8")).toBe("# talk\n")
    expect(existsSync(join(target, "public", "logo.svg"))).toBe(true)
  })

  it("refuses to overwrite an existing deck", async () => {
    const root = await makeTempDir()
    const target = join(root, "decks", "demo")
    await copyTemplate(builtInTemplateDir(), target, { name: "demo" })
    await expect(
      copyTemplate(builtInTemplateDir(), target, { name: "demo" }),
    ).rejects.toThrow(/already exists/)
  })
})

describe("resolveTemplateDir overrides", () => {
  it("lets the config replace the built-in default", () => {
    expect(resolveTemplateDir(undefined, { default: "/tpl/house" })).toBe(
      "/tpl/house",
    )
  })
})

describe("templateNames", () => {
  it("lists the built-in first, without duplicating an override", () => {
    expect(templateNames({ default: "/a", dark: "/b" })).toEqual([
      "default",
      "dark",
    ])
  })
})

describe("fillPlaceholders", () => {
  it("fills every known placeholder and falls back on the name", () => {
    const filled = fillPlaceholders(
      "{{ title }} by {{author}} on {{date}} ({{name}}) {{other}}",
      { name: "talk", author: "Ada", date: "2026-01-02" },
    )
    expect(filled).toBe("talk by Ada on 2026-01-02 (talk) {{other}}")
  })
})

describe("copyTemplate placeholders", () => {
  it("fills placeholders in every text file, leaving binaries alone", async () => {
    const root = await makeTempDir()
    const template = join(root, "tpl")
    await writeFileDeep(join(template, "slides.md"), "# {{title}}\n")
    await writeFileDeep(
      join(template, "setup", "shiki.ts"),
      "// {{name}} by {{author}}\n",
    )
    await writeFileDeep(join(template, "logo.png"), "{{name}}")
    const target = join(root, "decks", "talk")
    await copyTemplate(template, target, {
      name: "talk",
      title: "A Talk",
      author: "Ada",
    })
    expect(await readFile(join(target, "slides.md"), "utf8")).toBe("# A Talk\n")
    expect(await readFile(join(target, "setup", "shiki.ts"), "utf8")).toBe(
      "// talk by Ada\n",
    )
    expect(await readFile(join(target, "logo.png"), "utf8")).toBe("{{name}}")
  })
})

describe("placeholder edge cases", () => {
  it("escapes values inside double-quoted strings", () => {
    const filled = fillPlaceholders('title: "{{title}}"\n# {{title}}', {
      name: "talk",
      title: 'The "new" API \\ v2',
    })
    expect(filled).toBe(
      'title: "The \\"new\\" API \\\\ v2"\n# The "new" API \\ v2',
    )
  })

  it("ignores template names that only exist on the prototype", () => {
    expect(() => resolveTemplateDir("constructor", {})).toThrow(
      /Unknown template/,
    )
  })

  it("leaves Vue interpolation in .vue files alone", async () => {
    const root = await makeTempDir()
    const template = join(root, "tpl")
    await writeFileDeep(join(template, "slides.md"), "# {{title}}\n")
    await writeFileDeep(
      join(template, "components", "Cover.vue"),
      "<template>{{ title }}</template>\n",
    )
    const target = join(root, "decks", "talk")
    await copyTemplate(template, target, { name: "talk", title: "A Talk" })
    expect(
      await readFile(join(target, "components", "Cover.vue"), "utf8"),
    ).toBe("<template>{{ title }}</template>\n")
  })
})
