import type { Workspace } from "./config.js"
import { DiapoError } from "./errors.js"
import { findDeck, listDecks } from "./decks.js"
import type { Deck } from "./decks.js"
import { pickDeck } from "./ui/deck-picker.js"

export const resolveDeck = async (
  workspace: Workspace,
  name: string | undefined,
): Promise<Deck> => {
  const { decksDir } = workspace.config
  if (name) {
    const deck = await findDeck(decksDir, name)
    if (!deck) throw new DiapoError(`No deck named "${name}" in ${decksDir}`)
    return deck
  }
  const decks = await listDecks(decksDir)
  if (decks.length === 0) throw new DiapoError(`No decks found in ${decksDir}`)
  if (!process.stdin.isTTY) {
    throw new DiapoError("Pass a deck name: no terminal to pick one in.")
  }
  const picked = await pickDeck(decks)
  if (!picked) throw new DiapoError("No deck chosen.")
  return picked
}
