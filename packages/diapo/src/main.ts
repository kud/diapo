import { defineCommand, runMain } from "citty"
import { deleteCommand } from "./commands/delete.js"
import { devCommand } from "./commands/dev.js"
import { exportCommand } from "./commands/export.js"
import { newCommand } from "./commands/new.js"
import { fail } from "./errors.js"
import { runMenu } from "./menu.js"
import { packageVersion } from "./version.js"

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
    version: packageVersion(),
    description: "A Slidev workflow CLI: create, run, export and delete decks.",
  },
  subCommands,
  run: async ({ rawArgs }) => {
    if (rawArgs.some((arg) => arg in subCommands)) return
    if (process.stdin.isTTY && process.stdout.isTTY) {
      await runMenu(process.cwd()).catch(fail)
      return
    }
    console.log(
      `Usage: ${NAME} <command>\nRun \`${NAME} --help\` to list commands.`,
    )
  },
})

process.on("unhandledRejection", fail)
runMain(main).catch(fail)
