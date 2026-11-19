import { join } from "node:path"

const pad = (value: number): string => String(value).padStart(2, "0")

export const formatTimestamp = (date: Date): string => {
  const day = `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}`
  const time = `${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}`
  return `${day}-${time}`
}

export const buildExportDir = (
  exportsDir: string,
  deck: string,
  date: Date = new Date(),
): string => join(exportsDir, deck, formatTimestamp(date))
