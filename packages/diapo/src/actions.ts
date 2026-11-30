import { mkdir } from "node:fs/promises"
import { join } from "node:path"
import trash from "trash"
import type { Workspace } from "./config.js"
import type { Deck } from "./decks.js"
import { deleteDeck } from "./delete-deck.js"
import { DiapoError } from "./errors.js"
import { buildExportDir } from "./exports-path.js"
import { hasPlaywright, playwrightInstallHint } from "./playwright.js"
import { runSlidev } from "./slidev.js"

export const EXPORT_FORMATS = ["pdf", "png", "pptx", "md"] as const

export type ExportFormat = (typeof EXPORT_FORMATS)[number]

export const isExportFormat = (value: string): value is ExportFormat =>
  (EXPORT_FORMATS as readonly string[]).includes(value)

export const presentDeck = (
  workspace: Workspace,
  deck: Deck,
  open: boolean,
): Promise<void> =>
  runSlidev(workspace.root, [deck.entry, ...(open ? ["--open"] : [])])

export const assertCanExport = (workspace: Workspace): void => {
  if (!hasPlaywright(workspace.root)) {
    throw new DiapoError(playwrightInstallHint())
  }
}

export const exportDeck = async (
  workspace: Workspace,
  deck: Deck,
  format: string,
): Promise<string> => {
  if (!isExportFormat(format)) {
    throw new DiapoError(
      `Unknown format "${format}". Use one of: ${EXPORT_FORMATS.join(", ")}`,
    )
  }
  assertCanExport(workspace)
  const outDir = buildExportDir(workspace.config.exportsDir, deck.name)
  await mkdir(outDir, { recursive: true })
  await runSlidev(workspace.root, [
    "export",
    deck.entry,
    "--format",
    format,
    "--output",
    join(outDir, deck.name),
  ])
  return outDir
}

export const trashDeck = (deck: Deck): Promise<void> => deleteDeck(deck, trash)
