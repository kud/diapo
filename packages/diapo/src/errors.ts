import chalk from "chalk"

export class DiapoError extends Error {}

export const fail = (error: unknown): never => {
  const message = error instanceof Error ? error.message : String(error)
  process.stderr.write(`${chalk.red("error:")} ${message}\n`)
  process.exit(1)
}

export const withErrors =
  <Args>(run: (context: { args: Args }) => Promise<void>) =>
  async (context: { args: Args }): Promise<void> => {
    try {
      await run(context)
    } catch (error) {
      fail(error)
    }
  }
