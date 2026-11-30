import { describe, expect, it } from "vitest"
import { slidevEnv } from "./slidev.js"

describe("slidevEnv", () => {
  it("drops the NODE_ENV diapo set for itself", () => {
    const env = slidevEnv({
      NODE_ENV: "production",
      DIAPO_OWNS_NODE_ENV: "1",
      PATH: "/bin",
    })
    expect(env).toEqual({ PATH: "/bin" })
  })

  it("keeps a NODE_ENV the caller chose", () => {
    expect(slidevEnv({ NODE_ENV: "development", PATH: "/bin" })).toEqual({
      NODE_ENV: "development",
      PATH: "/bin",
    })
  })
})
