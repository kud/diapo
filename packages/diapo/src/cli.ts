#!/usr/bin/env node
// Run React in production mode unless the caller chose otherwise; the app is
// imported afterwards so ink and react see the value when they load.
process.env.NODE_ENV ??= "production"

await import("./main.js")
export {}
