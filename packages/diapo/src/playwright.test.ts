import { describe, expect, it } from "vitest"
import { hasPlaywright, playwrightInstallHint } from "./playwright.js"
import { makeTempDir, writeFileDeep } from "./test-workspace.js"
import { join } from "node:path"

describe("hasPlaywright", () => {
  it("is false when the workspace does not install it", async () => {
    const root = await makeTempDir()
    await writeFileDeep(join(root, "package.json"), "{}")
    expect(hasPlaywright(root)).toBe(false)
  })

  it("is true when the workspace resolves it", async () => {
    const root = await makeTempDir()
    await writeFileDeep(join(root, "package.json"), "{}")
    await writeFileDeep(
      join(root, "node_modules", "playwright-chromium", "package.json"),
      '{"name":"playwright-chromium","version":"1.0.0"}',
    )
    expect(hasPlaywright(root)).toBe(true)
  })
})

describe("playwrightInstallHint", () => {
  it("is a single line naming the package", () => {
    const hint = playwrightInstallHint()
    expect(hint).toContain("playwright-chromium")
    expect(hint).not.toContain("\n")
  })
})
