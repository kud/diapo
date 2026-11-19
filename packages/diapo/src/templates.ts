import { existsSync } from "node:fs"
import { cp, readFile, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { DECK_ENTRY } from "./decks.js"

export const BUILT_IN_TEMPLATE = "default"

const PACKAGE_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")

export const builtInTemplateDir = (): string =>
  join(PACKAGE_ROOT, "templates", BUILT_IN_TEMPLATE)

export const resolveTemplateDir = (
  name: string | undefined,
  templates: Record<string, string>,
): string => {
  if (!name || name === BUILT_IN_TEMPLATE) return builtInTemplateDir()
  const dir = templates[name]
  if (dir) return dir
  const known = [BUILT_IN_TEMPLATE, ...Object.keys(templates)].join(", ")
  throw new Error(`Unknown template "${name}". Available: ${known}`)
}

export const copyTemplate = async (
  templateDir: string,
  targetDir: string,
  deckName: string,
): Promise<void> => {
  if (!existsSync(templateDir)) {
    throw new Error(`Template directory not found: ${templateDir}`)
  }
  if (existsSync(targetDir)) {
    throw new Error(`Deck already exists: ${targetDir}`)
  }
  await cp(templateDir, targetDir, { recursive: true })
  const entry = join(targetDir, DECK_ENTRY)
  if (!existsSync(entry)) return
  const source = await readFile(entry, "utf8")
  await writeFile(entry, source.replaceAll("{{name}}", deckName))
}
