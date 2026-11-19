import { mkdir } from "node:fs/promises"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import { findDeck, listDecks } from "./decks.js"
import { makeTempDir, writeFileDeep } from "./test-workspace.js"

describe("listDecks", () => {
  it("returns an empty list when the directory is missing", async () => {
    const root = await makeTempDir()
    expect(await listDecks(join(root, "nope"))).toEqual([])
  })

  it("lists only directories holding slides.md, sorted by name", async () => {
    const root = await makeTempDir()
    await writeFileDeep(join(root, "beta", "slides.md"), "# b\n")
    await writeFileDeep(join(root, "alpha", "slides.md"), "# a\n")
    await mkdir(join(root, "empty"))
    await writeFileDeep(join(root, "notes.md"), "loose file\n")
    const decks = await listDecks(root)
    expect(decks.map((deck) => deck.name)).toEqual(["alpha", "beta"])
    expect(decks[0]?.entry).toBe(join(root, "alpha", "slides.md"))
  })
})

describe("findDeck", () => {
  it("finds a deck by name and returns null otherwise", async () => {
    const root = await makeTempDir()
    await writeFileDeep(join(root, "alpha", "slides.md"), "# a\n")
    expect((await findDeck(root, "alpha"))?.dir).toBe(join(root, "alpha"))
    expect(await findDeck(root, "ghost")).toBeNull()
  })
})
