import { hasPackage } from "./slidev.js"

export const PLAYWRIGHT_PACKAGE = "playwright-chromium"

export const playwrightInstallHint = (): string =>
  `${PLAYWRIGHT_PACKAGE} is needed to export. Install it: pnpm add -D ${PLAYWRIGHT_PACKAGE}`

export const hasPlaywright = (root: string): boolean =>
  hasPackage(root, PLAYWRIGHT_PACKAGE)
