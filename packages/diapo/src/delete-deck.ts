import type { Deck } from "./decks.js"

export type TrashFn = (paths: string | string[]) => Promise<void>

export const deleteDeck = async (deck: Deck, trash: TrashFn): Promise<void> => {
  await trash(deck.dir)
}
