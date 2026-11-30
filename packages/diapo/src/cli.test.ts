import { spawnSync } from "node:child_process"
import { readFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { runCli } from "@kud/cli-testing"
import { describe, expect, it } from "vitest"
import { makeTempDir } from "./test-workspace.js"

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

  it("prints the package version with --version", async () => {
    const { version } = JSON.parse(
      await readFile(join(packageRoot, "package.json"), "utf8"),
    ) as { version: string }
    const result = diapo("--version")
    expect(result.status).toBe(0)
    expect(result.stdout.trim()).toBe(version)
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

describe("diapo new", () => {
  it("derives the deck name from --title and fills it in", async () => {
    const cwd = await makeTempDir()
    const result = spawnSync(
      tsx,
      [entry, "new", "--title", "Board Update", "--author", "Ada"],
      { cwd, encoding: "utf8", timeout: 30_000 },
    )
    expect(result.status).toBe(0)
    const slides = await readFile(
      join(cwd, "decks", "board-update", "slides.md"),
      "utf8",
    )
    expect(slides).toContain('title: "Board Update"')
  })

  it("asks for a name or title without a terminal", () => {
    const result = diapo("new")
    expect(result.status).toBe(1)
    expect(result.stderr).toContain("--title")
  })

  it("refuses a name that escapes the decks folder", () => {
    const result = diapo("new", "../escape")
    expect(result.status).toBe(1)
    expect(result.stderr).toContain("Invalid deck name")
  })
})
