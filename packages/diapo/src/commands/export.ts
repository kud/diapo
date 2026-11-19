import { mkdir } from "node:fs/promises"
import { join } from "node:path"
import { defineCommand } from "citty"
import { loadWorkspace } from "../config.js"
import { withErrors } from "../errors.js"
import { buildExportDir } from "../exports-path.js"
import { DiapoError } from "../errors.js"
import { resolveDeck } from "../resolve-deck.js"
import { hasPlaywright, playwrightInstallHint } from "../playwright.js"
import { runSlidev } from "../slidev.js"

export const exportCommand = defineCommand({
  meta: { name: "export", description: "Export a deck with slidev export" },
  args: {
    deck: { type: "positional", description: "Deck name", required: false },
    format: {
      type: "string",
      alias: "f",
      description: "pdf, png, pptx or md",
      default: "pdf",
    },
  },
  run: withErrors(async ({ args }) => {
    const workspace = await loadWorkspace(process.cwd())
    if (!hasPlaywright(workspace.root)) {
      throw new DiapoError(playwrightInstallHint())
    }
    const deck = await resolveDeck(workspace, args.deck)
    const outDir = buildExportDir(workspace.config.exportsDir, deck.name)
    await mkdir(outDir, { recursive: true })
    const output = join(outDir, deck.name)
    await runSlidev(workspace.root, [
      "export",
      deck.entry,
      "--format",
      args.format,
      "--output",
      output,
    ])
    process.stdout.write(`Exported to ${outDir}\n`)
  }),
})
