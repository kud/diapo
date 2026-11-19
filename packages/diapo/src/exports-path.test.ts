import { join } from "node:path"
import { describe, expect, it } from "vitest"
import { buildExportDir, formatTimestamp } from "./exports-path.js"

const moment = new Date(Date.UTC(2026, 10, 19, 9, 5, 7))

describe("formatTimestamp", () => {
  it("formats a UTC date as sortable digits", () => {
    expect(formatTimestamp(moment)).toBe("20261119-090507")
  })
})

describe("buildExportDir", () => {
  it("nests the timestamp under the deck under the exports directory", () => {
    expect(buildExportDir("/work/exports", "demo", moment)).toBe(
      join("/work/exports", "demo", "20261119-090507"),
    )
  })
})
