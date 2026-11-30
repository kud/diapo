import { loadWorkspace } from "./config.js"
import { createDeck } from "./create-deck.js"
import { deckLabel, listDecks } from "./decks.js"
import type { Deck } from "./decks.js"
import {
  EXPORT_FORMATS,
  exportDeck,
  presentDeck,
  trashDeck,
} from "./actions.js"
import type { ExportFormat } from "./actions.js"
import { confirmDelete } from "./ui/deck-picker.js"
import { choose } from "./ui/prompts.js"

const NEW_DECK = "\0new"

type DeckAction = "dev" | "export" | "delete"

const pickDeckOrNew = async (decks: Deck[]): Promise<Deck | "new" | null> => {
  const picked = await choose("Pick a deck", [
    ...decks.map((deck) => ({ label: deckLabel(deck), value: deck.name })),
    { label: "+ New deck", value: NEW_DECK },
  ])
  if (picked === null) return null
  if (picked === NEW_DECK) return "new"
  return decks.find((deck) => deck.name === picked) ?? null
}

// Bare `diapo` in a terminal: choose a deck (or make one), then what to do
// with it. Each step can be quit with `q`, which ends the session.
export const runMenu = async (cwd: string): Promise<void> => {
  const workspace = await loadWorkspace(cwd)
  const decks = await listDecks(workspace.config.decksDir)
  const picked = await pickDeckOrNew(decks)
  if (picked === null) return
  if (picked === "new") {
    const dir = await createDeck(workspace, {})
    process.stdout.write(`Created ${dir}\n`)
    return
  }
  const action = await choose<DeckAction>(deckLabel(picked), [
    { label: "Present (dev server)", value: "dev" },
    { label: "Export", value: "export" },
    { label: "Move to trash", value: "delete" },
  ])
  if (action === "dev") return presentDeck(workspace, picked, true)
  if (action === "export") {
    const format = await choose<ExportFormat>(
      "Format",
      EXPORT_FORMATS.map((value) => ({ label: value, value })),
    )
    if (!format) return
    const outDir = await exportDeck(workspace, picked, format)
    process.stdout.write(`Exported to ${outDir}\n`)
    return
  }
  if (action === "delete" && (await confirmDelete(picked.name))) {
    await trashDeck(picked)
    process.stdout.write(`Moved ${picked.name} to the trash\n`)
  }
}
