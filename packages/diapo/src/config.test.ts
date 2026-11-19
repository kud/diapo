import { join } from "node:path"
import { describe, expect, it } from "vitest"
import { defineConfig, findConfigFile, loadWorkspace } from "./config.js"
import { makeTempDir, writeFileDeep } from "./test-workspace.js"

describe("defineConfig", () => {
  it("returns the config untouched", () => {
    const config = { decksDir: "talks" }
    expect(defineConfig(config)).toBe(config)
  })
})

describe("loadWorkspace", () => {
  it("falls back to defaults rooted at the start directory", async () => {
    const root = await makeTempDir()
    const workspace = await loadWorkspace(root)
    expect(workspace.configFile).toBeNull()
    expect(workspace.root).toBe(root)
    expect(workspace.config.decksDir).toBe(join(root, "decks"))
    expect(workspace.config.exportsDir).toBe(join(root, "exports"))
    expect(workspace.config.templates).toEqual({})
  })

  it("loads a TypeScript config and resolves paths against its directory", async () => {
    const root = await makeTempDir()
    await writeFileDeep(
      join(root, "diapo.config.ts"),
      `export default { decksDir: "talks", templates: { pitch: "./tpl/pitch" } }\n`,
    )
    const nested = join(root, "talks", "demo")
    await writeFileDeep(join(nested, "slides.md"), "# demo\n")
    const workspace = await loadWorkspace(nested)
    expect(workspace.root).toBe(root)
    expect(workspace.config.decksDir).toBe(join(root, "talks"))
    expect(workspace.config.exportsDir).toBe(join(root, "exports"))
    expect(workspace.config.templates["pitch"]).toBe(join(root, "tpl", "pitch"))
  })
})

describe("findConfigFile", () => {
  it("returns null when no config exists above the directory", async () => {
    const root = await makeTempDir()
    expect(findConfigFile(root)).toBeNull()
  })
})
