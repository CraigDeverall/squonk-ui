<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/squonk-ui-components-dark.svg">
    <img src="public/squonk-ui-components.svg" alt="SquonkUI" width="320">
  </picture>
</p>

<p align="center">
  Accessible React 19 components, a theme and patterns, in light and dark,<br>
  built on React Aria and ready for coding agents.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@squonkstack/ui"><img src="https://img.shields.io/npm/v/@squonkstack/ui?label=%40squonkstack%2Fui" alt="npm version"></a>
  <a href="https://github.com/squonkstack/ui/actions/workflows/ci.yml"><img src="https://github.com/squonkstack/ui/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/npm/l/@squonkstack/ui" alt="MIT licence"></a>
  <a href="https://ui.squonkstack.io/"><img src="https://img.shields.io/badge/docs-ui.squonkstack.io-0b5fff" alt="Documentation"></a>
</p>

# @squonkstack/ui

**Documentation, live examples and design guides: [ui.squonkstack.io](https://ui.squonkstack.io/)**

- **Accessible by default.** Interactive components are built on
  [React Aria](https://react-spectrum.adobe.com/react-aria/), so keyboard,
  focus and screen-reader behaviour come from a well-tested base.
- **Light and dark, themeable.** Every component and colour token supports both
  modes, and any subtree can switch. Styles are CSS Modules bound to purpose
  tokens exposed as `--squonk-*` CSS variables.
- **No styling runtime.** One static stylesheet, no CSS-in-JS and no style
  registry, so it works with server rendering and the Next.js App Router.
  `"use client"` boundaries are preserved in the build.
- **Import only what you use.** Every component is its own entry point
  (`@squonkstack/ui/button`), fully typed, with JSDoc on every public prop.
- **Forms and tables included.** Form fields on TanStack Form and data tables
  on TanStack Table, styled to match.
- **Ready for coding agents.** The package ships a skill and a machine-readable
  component catalog, and [`@squonkstack/ui-mcp`](./packages/ui-mcp/README.md)
  lets Claude Code, Codex, VS Code and Cursor look up components and show you
  live stories.

## Quick start

In your app's folder:

```sh
npx @squonkstack/ui
```

It asks before each step, then:

- installs `@squonkstack/ui` (and, unless you pass `--no-mcp`,
  [`@squonkstack/ui-mcp`](./packages/ui-mcp/README.md))
- connects the `squonk-ui` MCP server to Claude Code, Codex, VS Code or Cursor
- adds a short `@squonkstack/ui` section to `AGENTS.md` that points agents at
  the skill shipped in the package

Pass `--yes` to accept every default, or `--help` for the other options. It
only changes files in your app's folder. Claude Desktop's settings are
user-wide, so it sets that up only when you tick it in the list or pass
`--agents claude-desktop`, never under `--yes`.

Then import the styles once at your app root and wrap the app in the theme
provider:

```tsx
import { Button } from "@squonkstack/ui/button";
import "@squonkstack/ui/fonts.css";
import "@squonkstack/ui/styles.css";
import { SquonkThemeProvider } from "@squonkstack/ui/theme-provider";

export function App() {
  return (
    <SquonkThemeProvider mode="light" withGlobalStyles>
      <Button>Continue</Button>
    </SquonkThemeProvider>
  );
}
```

## Installing by hand

```sh
npm install @squonkstack/ui
```

**Requirements:** React and React DOM 19.2 or later within 19.x. The setup
commands need Node 22.14+ (22.x) or 24.10+.

**Styles.** Import the component stylesheet once at your app root. It declares
every `--squonk-*` theme variable; without it, components render unstyled.

```ts
import "@squonkstack/ui/styles.css";
```

**Fonts.** The theme uses Inter for text and Space Grotesk for display
headings, shipped as self-hosted variable fonts (SIL Open Font License 1.1),
so there is no font CDN. Without `fonts.css`, text falls back to Helvetica
Neue or Arial.

```ts
import "@squonkstack/ui/fonts.css";
```

**Theme provider.** Mount `SquonkThemeProvider` above library components.
`withGlobalStyles` is opt-in: it sets the body margin, background, text colour
and font family. It is not a CSS reset; omit it when your app owns those styles.

**Per-component imports** keep dependencies explicit. The root export
(`@squonkstack/ui`) is also supported.

```tsx
import { Button } from "@squonkstack/ui/button";
import { Card } from "@squonkstack/ui/card";
```

**Forms** are built on TanStack Form and validate with a
[Zod](https://zod.dev/) schema, which your app installs:

```sh
npm install zod
```

**Server rendering.** Import `styles.css` like any stylesheet; there is no
style collection step. Entry points keep their `"use client"` directive, so
pages and layouts can stay Server Components and render library components
directly. Two things need a `"use client"` file of your own, because they pass
functions or use hooks: forms (`useAppForm`), and table columns with a
`render` function.

**Size.** `styles.css` is one stylesheet for every component, about 230 kB
(29 kB gzipped). JavaScript is tree-shaken: an app pays for the components it
imports and their dependencies: the charts bring in Recharts, and the network
graph d3-force.

**Lint rules.** `@squonkstack/ui/eslint` warns when code rebuilds a control
the library already has, imports from internals or hard-codes a colour. It
needs ESLint 9 or later with a flat config (`eslint.config.js`); some app
templates now ship a different linter, so install ESLint first if yours has
none. Then add `...squonkUi.configs.recommended` to `eslint.config.js`.

## For coding agents

The package ships a skill for agents that build apps with it: setup, finding
components, composition rules, theme scoping, accessibility and what the
library doesn't provide. It lives in the installed package, so an agent always
reads the guidance for the version your project has, next to a catalog of
every component:

```sh
node -p "require.resolve('@squonkstack/ui/skill')"         # skills/use-squonk-ui/SKILL.md
node -p "require.resolve('@squonkstack/ui/catalog.json')"  # component catalog for this version
```

`npx @squonkstack/ui` sets this up for you. It runs
`npx @squonkstack/ui-mcp init` at the same version, which registers the
`squonk-ui` MCP server and adds the `AGENTS.md` section (imported into
`CLAUDE.md`). The MCP server looks components up in the catalog and shows the
library's **stories with live controls**, rendered with your app's installed
components: inside the chat in hosts that support MCP Apps, and at a local URL
elsewhere. See [Working with your agent](https://ui.squonkstack.io/?path=/docs/get-started-working-with-your-agent--docs).

To wire it up by hand, point your agent at the installed skill rather than
copying it, for example: "When the project depends on `@squonkstack/ui`, read
the skill at `require.resolve('@squonkstack/ui/skill')` and follow it."

## Versioning

`@squonkstack/ui` follows [semantic versioning](https://semver.org/).
`@squonkstack/ui` and `@squonkstack/ui-mcp` are released together at the same
version.

- Additive exports, optional props and new tokens are minor releases.
- Removing or renaming exports, props or tokens, narrowing accepted types,
  changing established default behaviour or raising a supported React or Node
  floor is a major release, with migration notes.

Release notes for every version are on
[GitHub Releases](https://github.com/squonkstack/ui/releases). Every version is
published from CI with
[npm provenance](https://docs.npmjs.com/generating-provenance-statements);
`npm audit signatures` verifies it.

## Contributing

Bug reports, accessibility reports, ideas and pull requests are welcome. Read
[CONTRIBUTING.md](CONTRIBUTING.md) to set up the repository and for how changes
are reviewed and released. This project follows a
[Code of Conduct](CODE_OF_CONDUCT.md).

- Questions: [GitHub Discussions](https://github.com/squonkstack/ui/discussions)
- Bugs and feature requests: [Issues](https://github.com/squonkstack/ui/issues/new/choose)
- Security: report privately, see [SECURITY.md](SECURITY.md)

## Licence

[MIT](./LICENSE). Bundled fonts and other third-party material are listed in
[THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
