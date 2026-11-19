import { join } from "node:path"
import { defineCommand } from "citty"
import { loadWorkspace } from "../config.js"
import { withErrors } from "../errors.js"
import { copyTemplate, resolveTemplateDir } from "../templates.js"

export const newCommand = defineCommand({
  meta: { name: "new", description: "Create a deck from a template" },
  args: {
    name: { type: "positional", description: "Deck name", required: true },
    template: {
      type: "string",
      alias: "t",
      description: "Template name (built-in or from diapo.config.ts)",
    },
  },
  run: withErrors(async ({ args }) => {
    const workspace = await loadWorkspace(process.cwd())
    const templateDir = resolveTemplateDir(
      args.template,
      workspace.config.templates,
    )
    const targetDir = join(workspace.config.decksDir, args.name)
    await copyTemplate(templateDir, targetDir, args.name)
    process.stdout.write(`Created ${targetDir}\n`)
  }),
})
