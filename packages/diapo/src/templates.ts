import { existsSync } from "node:fs"
import { cp, readFile, readdir, writeFile } from "node:fs/promises"
import { dirname, extname, join } from "node:path"
import { fileURLToPath } from "node:url"

export const BUILT_IN_TEMPLATE = "default"

const PACKAGE_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")

export type TemplateVars = {
  name: string
  title?: string
  author?: string
  date?: string
}

// .vue is left out: `{{ title }}` there is Vue interpolation, not ours.
const TEXT_EXTENSIONS = new Set([
  ".md",
  ".ts",
  ".mts",
  ".js",
  ".mjs",
  ".css",
  ".json",
  ".yaml",
  ".yml",
  ".html",
  ".txt",
])

export const builtInTemplateDir = (): string =>
  join(PACKAGE_ROOT, "templates", BUILT_IN_TEMPLATE)

export const templateNames = (templates: Record<string, string>): string[] => [
  BUILT_IN_TEMPLATE,
  ...Object.keys(templates).filter((name) => name !== BUILT_IN_TEMPLATE),
]

export const resolveTemplateDir = (
  name: string | undefined,
  templates: Record<string, string>,
): string => {
  const key = name ?? BUILT_IN_TEMPLATE
  const configured = Object.hasOwn(templates, key) ? templates[key] : undefined
  if (configured) return configured
  if (!name || name === BUILT_IN_TEMPLATE) return builtInTemplateDir()
  const known = templateNames(templates).join(", ")
  throw new Error(`Unknown template "${name}". Available: ${known}`)
}

const today = (): string => new Date().toISOString().slice(0, 10)

export const fillPlaceholders = (
  source: string,
  vars: TemplateVars,
): string => {
  const values: Record<string, string> = {
    name: vars.name,
    title: vars.title ?? vars.name,
    author: vars.author ?? "",
    date: vars.date ?? today(),
  }
  // Inside a double-quoted string (YAML headmatter, JSON) the value is escaped,
  // so a title holding quotes or backslashes keeps the file valid.
  return source
    .replace(/"\{\{\s*(name|title|author|date)\s*\}\}"/g, (_, key: string) =>
      JSON.stringify(values[key]),
    )
    .replace(/\{\{\s*(name|title|author|date)\s*\}\}/g, (_, key: string) =>
      String(values[key]),
    )
}

const listTextFiles = async (dir: string): Promise<string[]> => {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true })
  return entries
    .filter((entry) => entry.isFile())
    .filter((entry) => TEXT_EXTENSIONS.has(extname(entry.name)))
    .map((entry) => join(entry.parentPath, entry.name))
}

export const copyTemplate = async (
  templateDir: string,
  targetDir: string,
  vars: TemplateVars,
): Promise<void> => {
  if (!existsSync(templateDir)) {
    throw new Error(`Template directory not found: ${templateDir}`)
  }
  if (existsSync(targetDir)) {
    throw new Error(`Deck already exists: ${targetDir}`)
  }
  await cp(templateDir, targetDir, { recursive: true })
  const files = await listTextFiles(targetDir)
  await Promise.all(
    files.map(async (file) => {
      const source = await readFile(file, "utf8")
      const filled = fillPlaceholders(source, vars)
      if (filled !== source) await writeFile(file, filled)
    }),
  )
}
