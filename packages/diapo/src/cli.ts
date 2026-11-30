#!/usr/bin/env node
// Run React in production mode unless the caller chose otherwise; the app is
// imported afterwards so ink and react see the value when they load. The
// marker lets child processes (Slidev) get the caller's environment back.
if (process.env.NODE_ENV === undefined) {
  process.env.NODE_ENV = "production"
  process.env.DIAPO_OWNS_NODE_ENV = "1"
}

await import("./main.js")
export {}
