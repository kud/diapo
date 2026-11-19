import { existsSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { createJiti } from "jiti"

export type DiapoConfig = {
  decksDir: string
  exportsDir: string
  templates: Record<string, string>
}

export type DiapoUserConfig = Partial<DiapoConfig>

export type Workspace = {
  root: string
  configFile: string | null
  config: DiapoConfig
}

export const CONFIG_FILE_NAMES = [
  "diapo.config.ts",
  "diapo.config.mjs",
  "diapo.config.js",
]

export const defaultConfig: DiapoConfig = {
  decksDir: "decks",
  exportsDir: "exports",
  templates: {},
}

export const defineConfig = (config: DiapoUserConfig): DiapoUserConfig => config

export const findConfigFile = (startDir: string): string | null => {
  const current = resolve(startDir)
  const match = CONFIG_FILE_NAMES.map((name) => join(current, name)).find(
    existsSync,
  )
  if (match) return match
  const parent = dirname(current)
  return parent === current ? null : findConfigFile(parent)
}

const readUserConfig = async (file: string): Promise<DiapoUserConfig> => {
  const jiti = createJiti(import.meta.url, { interopDefault: true })
  const loaded = await jiti.import<DiapoUserConfig | undefined>(file, {
    default: true,
  })
  return loaded ?? {}
}

const resolveTemplates = (
  templates: Record<string, string>,
  root: string,
): Record<string, string> =>
  Object.fromEntries(
    Object.entries(templates).map(([name, path]) => [
      name,
      resolve(root, path),
    ]),
  )

export const loadWorkspace = async (startDir: string): Promise<Workspace> => {
  const configFile = findConfigFile(startDir)
  const root = configFile ? dirname(configFile) : resolve(startDir)
  const user = configFile ? await readUserConfig(configFile) : {}
  const merged = {
    ...defaultConfig,
    ...user,
    templates: { ...defaultConfig.templates, ...user.templates },
  }
  return {
    root,
    configFile,
    config: {
      decksDir: resolve(root, merged.decksDir),
      exportsDir: resolve(root, merged.exportsDir),
      templates: resolveTemplates(merged.templates, root),
    },
  }
}
