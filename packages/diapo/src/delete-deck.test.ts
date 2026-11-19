import { describe, expect, it, vi } from "vitest"
import { deleteDeck } from "./delete-deck.js"

describe("deleteDeck", () => {
  it("moves the deck directory to the trash, never deleting it directly", async () => {
    const trash = vi.fn().mockResolvedValue(undefined)
    const deck = {
      name: "demo",
      dir: "/work/decks/demo",
      entry: "/work/decks/demo/slides.md",
    }
    await deleteDeck(deck, trash)
    expect(trash).toHaveBeenCalledTimes(1)
    expect(trash).toHaveBeenCalledWith("/work/decks/demo")
  })
})
