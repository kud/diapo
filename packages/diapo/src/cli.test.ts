import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { runCli } from "@kud/cli-testing"
import { describe, expect, it } from "vitest"

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..")
const tsx = join(packageRoot, "node_modules", ".bin", "tsx")
const entry = join(packageRoot, "src", "cli.ts")

const diapo = (...args: string[]) =>
  runCli(tsx, [entry, ...args], { timeout: 30_000 })

describe("diapo cli", () => {
  it("prints a usage line on bare invocation", () => {
    const result = diapo()
    expect(result.status).toBe(0)
    expect(result.stdout).toContain("Usage: diapo <command>")
  })

  it("creates a deck from the built-in template", () => {
    const result = diapo("new", "demo")
    expect(result.status).toBe(0)
    expect(result.stdout).toMatch(/Created .*demo\n/)
  })

  it("rejects an unknown template with the available names", () => {
    const result = diapo("new", "demo", "--template", "ghost")
    expect(result.status).toBe(1)
    expect(result.stderr).toContain('Unknown template "ghost"')
  })

  it("prints the install hint when playwright-chromium is missing", () => {
    const result = diapo("export", "demo")
    expect(result.status).toBe(1)
    expect(result.stderr).toContain("pnpm add -D playwright-chromium")
  })
})
