import { existsSync } from "node:fs"
import { readFile, readdir } from "node:fs/promises"
import { join } from "node:path"

export const DECK_ENTRY = "slides.md"

export type Deck = {
  name: string
  dir: string
  entry: string
  title?: string
  description?: string
}

export type Headmatter = {
  title?: string
  description?: string
}

const unquote = (value: string): string =>
  value.replace(/^(["'])(.*)\1$/, "$2").trim()

// Only the headmatter block is read: a per-slide `title:` further down the
// deck must not become the deck's label.
export const parseHeadmatter = (source: string): Headmatter => {
  const block = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ""
  const read = (key: string): string | undefined => {
    const raw = block.match(new RegExp(`^${key}:[ \\t]*(.+)$`, "m"))?.[1]
    const value = raw ? unquote(raw.trim()) : ""
    return value === "" ? undefined : value
  }
  return { title: read("title"), description: read("description") }
}

const toDeck = async (decksDir: string, name: string): Promise<Deck> => {
  const dir = join(decksDir, name)
  const entry = join(dir, DECK_ENTRY)
  const headmatter = existsSync(entry)
    ? parseHeadmatter(await readFile(entry, "utf8"))
    : {}
  return { name, dir, entry, ...headmatter }
}

export const listDecks = async (decksDir: string): Promise<Deck[]> => {
  if (!existsSync(decksDir)) return []
  const items = await readdir(decksDir, { withFileTypes: true })
  const names = items
    .filter((item) => item.isDirectory())
    .map((item) => item.name)
    .filter((name) => existsSync(join(decksDir, name, DECK_ENTRY)))
    .sort((a, b) => a.localeCompare(b))
  return Promise.all(names.map((name) => toDeck(decksDir, name)))
}

export const findDeck = async (
  decksDir: string,
  name: string,
): Promise<Deck | null> => {
  const decks = await listDecks(decksDir)
  return decks.find((deck) => deck.name === name) ?? null
}

export const deckLabel = (deck: Deck): string =>
  deck.title && deck.title !== deck.name
    ? `${deck.title} (${deck.name})`
    : deck.name
