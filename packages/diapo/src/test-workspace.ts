import { mkdir, mkdtemp, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"

export const makeTempDir = (): Promise<string> =>
  mkdtemp(join(tmpdir(), "diapo-test-"))

export const writeFileDeep = async (
  path: string,
  content: string,
): Promise<void> => {
  await mkdir(join(path, ".."), { recursive: true })
  await writeFile(path, content)
}
