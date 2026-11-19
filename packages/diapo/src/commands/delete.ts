import { defineCommand } from "citty"
import trash from "trash"
import { loadWorkspace } from "../config.js"
import { withErrors } from "../errors.js"
import { deleteDeck } from "../delete-deck.js"
import { resolveDeck } from "../resolve-deck.js"
import { confirmDelete } from "../ui/deck-picker.js"

export const deleteCommand = defineCommand({
  meta: { name: "delete", description: "Move a deck to the trash" },
  args: {
    deck: { type: "positional", description: "Deck name", required: false },
    yes: {
      type: "boolean",
      alias: "y",
      description: "Skip the confirmation",
      default: false,
    },
  },
  run: withErrors(async ({ args }) => {
    const workspace = await loadWorkspace(process.cwd())
    const deck = await resolveDeck(workspace, args.deck)
    const confirmed = args.yes || (await confirmDelete(deck.name))
    if (!confirmed) {
      process.stdout.write("Cancelled.\n")
      return
    }
    await deleteDeck(deck, trash)
    process.stdout.write(`Moved ${deck.name} to the trash\n`)
  }),
})
