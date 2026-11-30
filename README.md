<div align="center">

🎞️

# Diapo

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![npm](https://img.shields.io/badge/npm-CB3837?style=flat-square&logo=npm&logoColor=white)](https://www.npmjs.com/package/@kud/diapo)
[![MIT](https://img.shields.io/badge/MIT-22C55E?style=flat-square)](LICENSE)

**A Slidev workflow CLI: create, run, export and delete decks, with a neutral component addon that brand themes build on.**

[Features](#-features) • [Quick Start](#-quick-start) • [CLI Reference](#-cli-reference) • [Configuration](#-configuration) • [Brand themes](#-brand-themes) • [Development](#-development)

</div>

&nbsp;

## 🌟 Features

- 🆕 **Decks from templates** — `diapo new` copies a template into your decks folder and fills in its name, title, author and date, asking for what you left out
- 🧭 **An interactive menu** — run `diapo` on its own to pick a deck, or make one, then present, export or trash it
- ▶️ **One command to present** — `diapo dev` runs a deck in the Slidev dev server
- 🖨️ **Timestamped exports** — PDF, PNG, PPTX or Markdown, each run written to its own dated folder
- 🗂️ **A deck picker** — leave the name off and choose from an interactive list, labelled with each deck's title
- 🗑️ **Safe deletes** — `diapo delete` moves a deck to the trash, after a confirmation
- ⚙️ **Typed config** — `diapo.config.ts` with `defineConfig`, found by walking up from the current directory
- 🧩 **A neutral addon** — design tokens, base styles, a mermaid setup and eight presentation components, ready for a brand theme to layer over

## 🚀 Quick Start

The workspace is two packages:

| Package                                                  | What it is                                            |
| -------------------------------------------------------- | ----------------------------------------------------- |
| [`@kud/diapo`](packages/diapo)                           | The `diapo` CLI                                       |
| [`@kud/slidev-addon-diapo`](packages/slidev-addon-diapo) | The Slidev addon: tokens, styles, mermaid, components |

Install both in the project that will hold your decks. Requires Node.js 22.22.0 or newer.

```sh
pnpm add -D @kud/diapo @kud/slidev-addon-diapo
```

Create a deck, then run it:

```sh
pnpm exec diapo new quarterly-review
pnpm exec diapo dev quarterly-review
```

`new` prints the folder it created:

```
Created /path/to/project/decks/quarterly-review
```

The deck is a `slides.md` that already lists the addon in its headmatter:

```md
---
theme: default
title: "quarterly-review"
addons:
  - "@kud/slidev-addon-diapo"
---
```

A deck must name the addon by its full scoped name, `@kud/slidev-addon-diapo`. Slidev does not follow an `addons` list declared in a theme's `package.json`, so a theme cannot pull the addon in for you.

### Exporting

Export runs through Playwright, which is an optional peer dependency. Install it alongside the CLI before the first export:

```sh
pnpm add -D playwright-chromium
pnpm exec diapo export quarterly-review --format pdf
```

Without it, `diapo export` stops with an install hint rather than failing inside Slidev.

## 📖 CLI Reference

Every command that takes a `[deck]` argument opens the deck picker when the name is omitted. The picker needs a terminal: in a script, always pass the name.

| Command               | Flags                                               | Description                                           |
| --------------------- | --------------------------------------------------- | ----------------------------------------------------- |
| `diapo`               |                                                     | Interactive menu: pick or create a deck, then act     |
| `diapo new [name]`    | `--title`, `-a, --author`, `-t, --template <name>`  | Create a deck from a template                         |
| `diapo dev [deck]`    | `--open`                                            | Run a deck in the Slidev dev server                   |
| `diapo export [deck]` | `-f, --format <pdf\|png\|pptx\|md>` (default `pdf`) | Export a deck with `slidev export`                    |
| `diapo delete [deck]` | `-y, --yes`                                         | Move a deck to the trash, asking first unless `--yes` |

How the details behave:

- **Templates** — `diapo new` uses the `default` template unless `--template` names one registered under `templates` in your config; registering your own `default` replaces the built-in one. An unknown name lists the ones available. It refuses to overwrite an existing deck.
- **Names** — with no name, `diapo new` derives one from `--title` (`"Board Update"` becomes `board-update`). In a terminal it asks for the title, the author and, when several are registered, the template. A name may only hold letters, digits, dots, dashes and underscores.
- **Exports** — files land in `<exportsDir>/<deck>/<YYYYMMDD-HHMMSS>/`, with the timestamp in UTC, so repeated exports never overwrite each other.
- **Decks** — a deck is any folder directly inside `decksDir` that contains a `slides.md`.

## ⚙️ Configuration

`diapo` looks for `diapo.config.ts` (or `.mjs`, `.js`) in the current directory and each parent in turn. The folder holding it becomes the workspace root, and every relative path below resolves from there. With no config file, the current directory is the root and the defaults apply.

```ts
import { defineConfig } from "@kud/diapo"

export default defineConfig({
  decksDir: "decks",
  exportsDir: "exports",
  templates: {
    acme: "./templates/acme",
  },
})
```

| Option       | Type                     | Default     | Description                                                       |
| ------------ | ------------------------ | ----------- | ----------------------------------------------------------------- |
| `decksDir`   | `string`                 | `"decks"`   | Where decks live, one folder each                                 |
| `exportsDir` | `string`                 | `"exports"` | Where exports are written                                         |
| `templates`  | `Record<string, string>` | `{}`        | Template name to directory, used by `diapo new --template <name>` |

A template is a folder with a `slides.md`, plus anything else the deck needs (a `setup/` folder, images). When it is copied, these placeholders are filled in every text file:

| Placeholder  | Value                                   |
| ------------ | --------------------------------------- |
| `{{name}}`   | The deck folder name                    |
| `{{title}}`  | `--title`, or the deck name without one |
| `{{author}}` | `--author`, or empty                    |
| `{{date}}`   | Today, as `YYYY-MM-DD`                  |

## 🎨 Brand themes

The addon is deliberately neutral. A brand theme is an ordinary Slidev theme layered over it: it overrides the design tokens, adds its own layouts or components, and leaves the addon's components alone.

An invented example, `acme`, as a theme package:

```
slidev-theme-acme/
├── package.json
└── styles/
    ├── index.ts
    └── acme.css
```

```json
{
  "name": "slidev-theme-acme",
  "version": "0.1.0",
  "keywords": ["slidev-theme", "slidev"],
  "engines": { "slidev": ">=53.0.0" }
}
```

```css
:root {
  --diapo-color-accent: #e4572e;
  --diapo-color-accent-soft: #fde8e1;
  --diapo-font-sans: "Acme Sans", system-ui, sans-serif;
}

.dark {
  --diapo-color-accent: #ff8a65;
  --diapo-color-accent-soft: #3a2018;
}
```

```ts
import "./acme.css"
```

The deck then names both the theme and the addon. The addon is listed explicitly, by full scoped name, because Slidev does not follow an `addons` list in a theme's `package.json`:

```md
---
theme: acme
addons:
  - "@kud/slidev-addon-diapo"
---
```

Register a deck template that already carries that headmatter, and new decks start branded:

```ts
export default defineConfig({
  templates: { acme: "./templates/acme" },
})
```

```sh
pnpm exec diapo new board-update --template acme
```

The full list of tokens and components is in the [addon README](packages/slidev-addon-diapo/README.md).

## 🔧 Development

```
.
├── packages/
│   ├── diapo/                  # the CLI
│   │   ├── src/
│   │   │   ├── cli.ts          # entry point and command wiring
│   │   │   ├── commands/       # new, dev, export, delete
│   │   │   ├── menu.ts         # the bare `diapo` interactive menu
│   │   │   ├── config.ts       # defineConfig and workspace loading
│   │   │   ├── decks.ts        # deck discovery
│   │   │   ├── templates.ts    # template resolution and copying
│   │   │   └── ui/             # deck picker and delete confirmation
│   │   └── templates/default/  # the built-in deck template
│   └── slidev-addon-diapo/
│       ├── components/         # SlideHeader, Quote, StatCard, Steps, Callout, KeyValue, Timeline, Badge
│       ├── setup/              # mermaid configuration
│       └── styles/             # tokens and base styles
├── eslint.config.js
├── pnpm-workspace.yaml
└── package.json
```

```sh
git clone https://github.com/kud/diapo.git
cd diapo
pnpm install
pnpm build
```

| Script              | Description                        |
| ------------------- | ---------------------------------- |
| `pnpm build`        | Build every package                |
| `pnpm typecheck`    | Type-check every package           |
| `pnpm test`         | Run the Vitest suites              |
| `pnpm lint`         | Lint the workspace with ESLint     |
| `pnpm format`       | Format the workspace with Prettier |
| `pnpm format:check` | Check formatting without writing   |

Inside `packages/diapo`, `pnpm dev` runs the CLI straight from source with `tsx`, and `pnpm build:watch` rebuilds on change.

## 🏗 Tech Stack

| Layer           | Technology                                             |
| --------------- | ------------------------------------------------------ |
| Slides          | [Slidev](https://sli.dev) 53                           |
| CLI framework   | [citty](https://github.com/unjs/citty)                 |
| Interactive UI  | [Ink](https://github.com/vadimdemedes/ink) 8, React 19 |
| Config loading  | [jiti](https://github.com/unjs/jiti)                   |
| Subprocesses    | [execa](https://github.com/sindresorhus/execa)         |
| Trash           | [trash](https://github.com/sindresorhus/trash)         |
| Export          | playwright-chromium (optional peer)                    |
| Build and tests | tsup, Vitest, TypeScript 6                             |
| Workspace       | pnpm, ESLint, Prettier                                 |

---

MIT © [kud](https://github.com/kud) — Made with ❤️
