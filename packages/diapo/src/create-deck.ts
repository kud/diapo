import { join } from "node:path"
import type { Workspace } from "./config.js"
import { resolveDeckName } from "./deck-name.js"
import { DiapoError } from "./errors.js"
import { copyTemplate, resolveTemplateDir, templateNames } from "./templates.js"
import { ask, choose } from "./ui/prompts.js"

export type CreateOptions = {
  name?: string
  title?: string
  author?: string
  template?: string
}

const isInteractive = (): boolean => Boolean(process.stdin.isTTY)

const askOrCancel = async (
  message: string,
  defaultValue?: string,
): Promise<string> => {
  const answer = await ask(message, defaultValue)
  if (answer === null) throw new DiapoError("Cancelled.")
  return answer.trim()
}

const chooseTemplate = async (names: string[]): Promise<string | undefined> => {
  if (names.length < 2) return undefined
  const picked = await choose(
    "Template",
    names.map((name) => ({ label: name, value: name })),
  )
  if (picked === null) throw new DiapoError("Cancelled.")
  return picked
}

// Fills in what the flags left out, by prompting when there is a terminal.
// Without one, the flags must be enough on their own.
const completeOptions = async (
  workspace: Workspace,
  options: CreateOptions,
): Promise<CreateOptions> => {
  if (!isInteractive() || options.name) return options
  const title = options.title ?? (await askOrCancel("Deck title"))
  const author = options.author ?? (await askOrCancel("Author (optional)"))
  const names = templateNames(workspace.config.templates)
  const template = options.template ?? (await chooseTemplate(names))
  return { ...options, title, author: author || undefined, template }
}

export const createDeck = async (
  workspace: Workspace,
  options: CreateOptions,
): Promise<string> => {
  const complete = await completeOptions(workspace, options)
  const name = resolveDeckName(complete.name, complete.title)
  const templateDir = resolveTemplateDir(
    complete.template,
    workspace.config.templates,
  )
  const targetDir = join(workspace.config.decksDir, name)
  await copyTemplate(templateDir, targetDir, {
    name,
    title: complete.title,
    author: complete.author,
  })
  return targetDir
}
