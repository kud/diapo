import { existsSync } from "node:fs"
import { readdir } from "node:fs/promises"
import { join } from "node:path"

export const DECK_ENTRY = "slides.md"

export type Deck = {
  name: string
  dir: string
  entry: string
}

const toDeck = (decksDir: string, name: string): Deck => {
  const dir = join(decksDir, name)
  return { name, dir, entry: join(dir, DECK_ENTRY) }
}

export const listDecks = async (decksDir: string): Promise<Deck[]> => {
  if (!existsSync(decksDir)) return []
  const items = await readdir(decksDir, { withFileTypes: true })
  return items
    .filter((item) => item.isDirectory())
    .map((item) => toDeck(decksDir, item.name))
    .filter((deck) => existsSync(deck.entry))
    .sort((a, b) => a.name.localeCompare(b.name))
}

export const findDeck = async (
  decksDir: string,
  name: string,
): Promise<Deck | null> => {
  const decks = await listDecks(decksDir)
  return decks.find((deck) => deck.name === name) ?? null
}
