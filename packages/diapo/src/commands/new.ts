import { defineCommand } from "citty"
import { loadWorkspace } from "../config.js"
import { createDeck } from "../create-deck.js"
import { withErrors } from "../errors.js"

export const newCommand = defineCommand({
  meta: { name: "new", description: "Create a deck from a template" },
  args: {
    name: {
      type: "positional",
      description: "Deck name (derived from --title when omitted)",
      required: false,
    },
    title: {
      type: "string",
      description: "Deck title, {{title}} in templates",
    },
    author: {
      type: "string",
      alias: "a",
      description: "Author, {{author}} in templates",
    },
    template: {
      type: "string",
      alias: "t",
      description: "Template name (built-in or from diapo.config.ts)",
    },
  },
  run: withErrors(async ({ args }) => {
    const workspace = await loadWorkspace(process.cwd())
    const targetDir = await createDeck(workspace, {
      name: args.name,
      title: args.title,
      author: args.author,
      template: args.template,
    })
    process.stdout.write(`Created ${targetDir}\n`)
  }),
})
