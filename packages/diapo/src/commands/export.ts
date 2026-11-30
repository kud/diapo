import { defineCommand } from "citty"
import { EXPORT_FORMATS, assertCanExport, exportDeck } from "../actions.js"
import { loadWorkspace } from "../config.js"
import { withErrors } from "../errors.js"
import { resolveDeck } from "../resolve-deck.js"

export const exportCommand = defineCommand({
  meta: { name: "export", description: "Export a deck with slidev export" },
  args: {
    deck: { type: "positional", description: "Deck name", required: false },
    format: {
      type: "string",
      alias: "f",
      description: EXPORT_FORMATS.join(", "),
      default: "pdf",
    },
  },
  run: withErrors(async ({ args }) => {
    const workspace = await loadWorkspace(process.cwd())
    assertCanExport(workspace)
    const deck = await resolveDeck(workspace, args.deck)
    const outDir = await exportDeck(workspace, deck, args.format)
    process.stdout.write(`Exported to ${outDir}\n`)
  }),
})
