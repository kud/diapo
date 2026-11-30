// Both packages are released together under one v* tag, so they share one
// version. `pnpm bump <version>` sets it; `pnpm bump --check <version>` fails
// unless every package already carries it (release.yml runs this on the tag).
import { readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"
import console from "node:console"
import process from "node:process"

const PACKAGES = ["packages/diapo", "packages/slidev-addon-diapo"]
const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/

const root = join(import.meta.dirname, "..")

const fail = (message) => {
  console.error(`bump: ${message}`)
  process.exit(1)
}

const readManifest = async (dir) => {
  const file = join(root, dir, "package.json")
  return { file, manifest: JSON.parse(await readFile(file, "utf8")) }
}

const args = process.argv.slice(2)
const check = args[0] === "--check"
const version = (check ? args[1] : args[0])?.replace(/^v/, "")

if (!version || !SEMVER.test(version)) {
  fail("usage: pnpm bump <x.y.z> | pnpm bump --check <x.y.z or vx.y.z>")
}

const manifests = await Promise.all(PACKAGES.map(readManifest))

if (check) {
  const wrong = manifests.filter(({ manifest }) => manifest.version !== version)
  for (const { manifest } of wrong) {
    console.error(
      `bump: ${manifest.name} is ${manifest.version}, tag is ${version}`,
    )
  }
  if (wrong.length > 0) process.exit(1)
  console.log(`bump: every package is at ${version}`)
} else {
  for (const { file, manifest } of manifests) {
    manifest.version = version
    await writeFile(file, `${JSON.stringify(manifest, null, 2)}\n`)
    console.log(`bump: ${manifest.name} → ${version}`)
  }
}
