# @kud/slidev-addon-diapo

A neutral Slidev addon: design tokens, base styles, a mermaid setup and eight presentation components. It is the base that brand themes layer over, and the one the [`diapo`](../diapo) CLI's decks use by default.

Requires Slidev 53 or newer.

## Use it

Install it next to `@slidev/cli`:

```sh
pnpm add -D @kud/slidev-addon-diapo
```

List it in the deck's headmatter by its full scoped name:

```md
---
addons:
  - "@kud/slidev-addon-diapo"
---
```

The full scoped name is required. Slidev does not follow an `addons` list declared in a theme's `package.json`, so a brand theme cannot bring the addon in on a deck's behalf: the deck has to name both.

## Components

Components are registered globally, so use them in any slide without importing.

### `SlideHeader`

A title row with an accent rule beneath it and a slot for a logo.

| Prop       | Type     | Required | Description       |
| ---------- | -------- | -------- | ----------------- |
| `title`    | `string` | yes      | The slide heading |
| `subtitle` | `string` | no       | A line beneath it |

```md
<SlideHeader title="Where we are" subtitle="Q3 in one slide">
  <template #logo>
    <img src="/logo.svg" alt="Acme" />
  </template>
</SlideHeader>
```

### `Quote`

A pull quote with an accent bar. The quote is the slot content.

| Prop     | Type     | Required | Description          |
| -------- | -------- | -------- | -------------------- |
| `author` | `string` | no       | Attribution, beneath |

```md
<Quote author="Someone thoughtful">
Make the point once, then stop.
</Quote>
```

### `StatCard`

A single large figure with a label.

| Prop    | Type     | Required | Description              |
| ------- | -------- | -------- | ------------------------ |
| `value` | `string` | yes      | The figure, shown large  |
| `label` | `string` | yes      | What the figure measures |
| `note`  | `string` | no       | A smaller line beneath   |

```md
<StatCard value="42%" label="Faster builds" note="Against last quarter" />
```

### `Steps`

A numbered list with round markers.

| Prop    | Type       | Required | Description        |
| ------- | ---------- | -------- | ------------------ |
| `items` | `string[]` | yes      | One entry per step |

```md
<Steps :items="['Say the point', 'Show the evidence', 'Ask for the decision']" />
```

### `Callout`

A boxed aside with a tone marker. The content is the slot.

| Prop    | Type                           | Required | Description              |
| ------- | ------------------------------ | -------- | ------------------------ |
| `type`  | `"info" \| "tip" \| "warning"` | no       | The tone, `info` default |
| `title` | `string`                       | no       | A bold line above        |

```md
<Callout type="warning" title="Before you export">
Install playwright-chromium first.
</Callout>
```

### `KeyValue`

A definition list: keys in small capitals beside their values.

| Prop       | Type                               | Required | Description                 |
| ---------- | ---------------------------------- | -------- | --------------------------- |
| `items`    | `{ key: string; value: string }[]` | yes      | One entry per row           |
| `vertical` | `boolean`                          | no       | Stack each key above values |

```md
<KeyValue :items="[{ key: 'Owner', value: 'Platform' }, { key: 'Due', value: 'Q4' }]" />
```

### `Timeline`

A vertical sequence of events joined by a rule.

| Prop    | Type                                                       | Required | Description         |
| ------- | ---------------------------------------------------------- | -------- | ------------------- |
| `items` | `{ title: string; description?: string; when?: string }[]` | yes      | One entry per event |

```md
<Timeline :items="[{ title: 'Kick-off', when: 'March' }, { title: 'Launch', when: 'June', description: 'Public release' }]" />
```

### `Badge`

A small pill label, inline with text.

| Prop    | Type     | Required | Description     |
| ------- | -------- | -------- | --------------- |
| `label` | `string` | yes      | The pill's text |

```md
Status: <Badge label="Beta" />
```

## Design tokens

Tokens are CSS custom properties on `:root`, with dark-mode values under `.dark`. Override them in a theme to rebrand every component at once.

| Token                       | Light default                                   | Purpose                       |
| --------------------------- | ----------------------------------------------- | ----------------------------- |
| `--diapo-color-bg`          | `#ffffff`                                       | Slide background              |
| `--diapo-color-fg`          | `#1c1f26`                                       | Body text                     |
| `--diapo-color-muted`       | `#5d6573`                                       | Secondary text                |
| `--diapo-color-accent`      | `#2f6fed`                                       | Accent colour                 |
| `--diapo-color-accent-soft` | `#e6eefe`                                       | Tinted accent backgrounds     |
| `--diapo-color-surface`     | `#f4f6fa`                                       | Cards and panels              |
| `--diapo-color-border`      | `#d9dee7`                                       | Hairlines and card borders    |
| `--diapo-color-success`     | `#1f8a5b`                                       | Positive tone (`Callout` tip) |
| `--diapo-color-warning`     | `#b26a00`                                       | Warning tone                  |
| `--diapo-font-sans`         | Inter, system sans-serif stack                  | Body font                     |
| `--diapo-font-mono`         | JetBrains Mono, system monospace stack          | Code font                     |
| `--diapo-space-1` to `-5`   | `0.25rem`, `0.5rem`, `1rem`, `1.5rem`, `2.5rem` | Spacing scale                 |
| `--diapo-radius`            | `0.75rem`                                       | Corner radius                 |

## Layering a brand theme

A brand theme is an ordinary Slidev theme. It overrides tokens in its own stylesheet and leaves the addon's components as they are. Here, for an invented brand called `acme`:

```css
:root {
  --diapo-color-accent: #e4572e;
  --diapo-color-accent-soft: #fde8e1;
}
```

The deck then lists both:

```md
---
theme: acme
addons:
  - "@kud/slidev-addon-diapo"
---
```

## Mermaid

`setup/mermaid.ts` configures mermaid with the `base` theme and the addon's blue accent, so diagrams match the components without further setup.

## Licence

MIT © [kud](https://github.com/kud)
