import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

// src/ in development and dist/ once built both sit one level under the
// package root, so package.json is the single source of the version.
const PACKAGE_JSON = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "package.json",
)

export const packageVersion = (): string =>
  (JSON.parse(readFileSync(PACKAGE_JSON, "utf8")) as { version: string })
    .version
