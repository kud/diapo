import { DiapoError } from "./errors.js"

export const slugify = (text: string): string =>
  text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

const VALID_NAME = /^[a-z0-9][a-z0-9._-]*$/i

export const validateDeckName = (name: string): string => {
  const trimmed = name.trim()
  if (trimmed === "") throw new DiapoError("A deck name is required.")
  if (!VALID_NAME.test(trimmed) || trimmed.includes("..")) {
    throw new DiapoError(
      `Invalid deck name "${trimmed}": use letters, digits, dots, dashes or underscores.`,
    )
  }
  return trimmed
}

export const resolveDeckName = (
  name: string | undefined,
  title: string | undefined,
): string => {
  if (name) return validateDeckName(name)
  const fromTitle = title ? slugify(title) : ""
  if (!fromTitle) {
    throw new DiapoError("Pass a deck name, or a --title to derive one from.")
  }
  return validateDeckName(fromTitle)
}
