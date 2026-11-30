import { describe, expect, it } from "vitest"
import { EXPORT_FORMATS, isExportFormat } from "./actions.js"

describe("isExportFormat", () => {
  it("accepts the formats slidev exports", () => {
    expect(EXPORT_FORMATS.every(isExportFormat)).toBe(true)
  })

  it("rejects anything else", () => {
    expect(isExportFormat("docx")).toBe(false)
  })
})
