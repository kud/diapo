import { describe, expect, it } from "vitest"
import { resolveDeckName, slugify, validateDeckName } from "./deck-name.js"

describe("slugify", () => {
  it("lowercases, strips accents and joins words with dashes", () => {
    expect(slugify("  Café Q3: Review & Plan! ")).toBe("cafe-q3-review-plan")
  })
})

describe("validateDeckName", () => {
  it("accepts a plain folder name", () => {
    expect(validateDeckName(" q3-review ")).toBe("q3-review")
  })

  it.each(["", "../escape", "a/b", "a\\b", ".hidden", "a..b"])(
    "rejects %j",
    (name) => {
      expect(() => validateDeckName(name)).toThrow()
    },
  )
})

describe("resolveDeckName", () => {
  it("prefers the explicit name", () => {
    expect(resolveDeckName("talk", "Something Else")).toBe("talk")
  })

  it("derives the name from the title", () => {
    expect(resolveDeckName(undefined, "Board Update")).toBe("board-update")
  })

  it("asks for a name or title when given neither", () => {
    expect(() => resolveDeckName(undefined, undefined)).toThrow(/--title/)
    expect(() => resolveDeckName(undefined, "!!!")).toThrow(/--title/)
  })
})
