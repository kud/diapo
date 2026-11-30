import { existsSync, readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { execa } from "execa"

type SlidevPackage = { bin: string | Record<string, string> }

export const resolveSlidevBin = (root: string): string => {
  const fromRoot = createRequire(join(root, "package.json"))
  const fromSelf = createRequire(import.meta.url)
  const manifestPath = [fromRoot, fromSelf]
    .map((req) => {
      try {
        return req.resolve("@slidev/cli/package.json")
      } catch {
        return null
      }
    })
    .find((path): path is string => path !== null)
  if (!manifestPath) {
    throw new Error("Could not find @slidev/cli. Install it in the workspace.")
  }
  const manifest = JSON.parse(
    readFileSync(manifestPath, "utf8"),
  ) as SlidevPackage
  const bin =
    typeof manifest.bin === "string" ? manifest.bin : manifest.bin.slidev
  return join(dirname(manifestPath), bin)
}

export const hasPackage = (root: string, name: string): boolean => {
  const manifest = join(root, "node_modules", name, "package.json")
  if (existsSync(manifest)) return true
  const parent = dirname(root)
  return parent === root ? false : hasPackage(parent, name)
}

// Slidev must not inherit the NODE_ENV diapo set for its own UI: in production
// mode its dev and export servers render a blank page.
export const slidevEnv = (env: NodeJS.ProcessEnv): NodeJS.ProcessEnv => {
  const { DIAPO_OWNS_NODE_ENV: owns, ...rest } = env
  if (owns !== "1") return rest
  const withoutNodeEnv = { ...rest }
  delete withoutNodeEnv.NODE_ENV
  return withoutNodeEnv
}

export const runSlidev = async (
  root: string,
  args: string[],
): Promise<void> => {
  const bin = resolveSlidevBin(root)
  if (process.env["DIAPO_DEBUG"] === "1") {
    process.stderr.write(
      `diapo: ${process.execPath} ${bin} ${args.join(" ")}\n`,
    )
  }
  await execa(process.execPath, [bin, ...args], {
    cwd: root,
    stdio: "inherit",
    env: slidevEnv(process.env),
    extendEnv: false,
  })
}
