#!/usr/bin/env node
import { defineCommand, runMain } from "citty"
import { deleteCommand } from "./commands/delete.js"
import { devCommand } from "./commands/dev.js"
import { exportCommand } from "./commands/export.js"
import { newCommand } from "./commands/new.js"
import { fail } from "./errors.js"

const NAME = "diapo"
const subCommands = {
  new: newCommand,
  dev: devCommand,
  export: exportCommand,
  delete: deleteCommand,
}

const main = defineCommand({
  meta: {
    name: NAME,
    description: "A Slidev workflow CLI: create, run, export and delete decks.",
  },
  subCommands,
  run: ({ rawArgs }) => {
    if (rawArgs.some((arg) => arg in subCommands)) return
    console.log(
      `Usage: ${NAME} <command>\nRun \`${NAME} --help\` to list commands.`,
    )
  },
})

process.on("unhandledRejection", fail)
runMain(main).catch(fail)
