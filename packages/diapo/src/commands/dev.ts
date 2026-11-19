import { defineCommand } from "citty"
import { loadWorkspace } from "../config.js"
import { withErrors } from "../errors.js"
import { resolveDeck } from "../resolve-deck.js"
import { runSlidev } from "../slidev.js"

export const devCommand = defineCommand({
  meta: { name: "dev", description: "Run a deck in the Slidev dev server" },
  args: {
    deck: { type: "positional", description: "Deck name", required: false },
    open: { type: "boolean", description: "Open the browser", default: false },
  },
  run: withErrors(async ({ args }) => {
    const workspace = await loadWorkspace(process.cwd())
    const deck = await resolveDeck(workspace, args.deck)
    const flags = args.open ? ["--open"] : []
    await runSlidev(workspace.root, [deck.entry, ...flags])
  }),
})
