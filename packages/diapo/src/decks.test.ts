import { mkdir } from "node:fs/promises"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import { deckLabel, findDeck, listDecks, parseHeadmatter } from "./decks.js"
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

describe("parseHeadmatter", () => {
  it("reads title and description from the headmatter only", () => {
    const source = [
      "---",
      'title: "Board Update"',
      "description: Quarterly numbers",
      "---",
      "",
      "---",
      "title: Not this one",
      "---",
    ].join("\n")
    expect(parseHeadmatter(source)).toEqual({
      title: "Board Update",
      description: "Quarterly numbers",
    })
  })

  it("returns nothing when there is no headmatter", () => {
    expect(parseHeadmatter("# Just a slide\n")).toEqual({
      title: undefined,
      description: undefined,
    })
  })
})

describe("deck metadata", () => {
  it("carries the headmatter title into the list and the label", async () => {
    const root = await makeTempDir()
    await writeFileDeep(
      join(root, "q3", "slides.md"),
      "---\ntitle: Q3 Review\n---\n",
    )
    await writeFileDeep(join(root, "plain", "slides.md"), "# plain\n")
    const decks = await listDecks(root)
    expect(decks.map(deckLabel)).toEqual(["plain", "Q3 Review (q3)"])
  })
})
