# ESLint Rules Justification

This document explains the intent behind the ESLint flat config used by this project.
See `eslint.config.cjs:1` for the source configuration.

## Scope & Philosophy

- Favor practical, readable TypeScript with a small set of widely adopted conventions.
- Keep linting fast by avoiding type-aware linting during regular development; rely on `tsc` and tests for type safety.
- Enforce formatting via Prettier to eliminate style bikeshedding.

## Targeting and Parsing

- Files: `**/*.ts` — only TypeScript files are linted.
- `ecmaVersion: 2021` and `sourceType: module` — aligns with modern ESM usage in this project (`package.json:type` is `module`).
- Parser: `@typescript-eslint/parser` with `parserOptions.project: false` — disables type-aware rules for speed and simpler setup; revisit if you want type-aware linting in CI.

## Plugins and Settings

- Plugins: `@typescript-eslint`, `import`, `prettier` — provide TypeScript best practices, import hygiene, and formatting enforcement.
- Import resolver: Node with `extensions: ['.ts', '.js']` — lets `eslint-plugin-import` correctly resolve TypeScript and JavaScript files without explicit extensions.

## Included Rule Sets

- Airbnb Base (`eslint-config-airbnb-base`) — establishes a consistent, well-understood baseline for JS/TS style and best practices. In flat config, its `rules` are merged directly.
- `@typescript-eslint` recommended — applies TypeScript-aware lint rules that don’t require type information.
- Prettier recommended — turns off stylistic rules that conflict with Prettier and integrates formatting checks.

## Project-Specific Overrides and Rationale

- `prettier/prettier: 'error'`
  - Why: Treat formatting drift as a CI-failing error to keep the codebase consistently formatted.
  - Impact: Developers fix formatting locally (or via pre-commit hooks/IDE) instead of debating style.

- `import/extensions: ['error', 'ignorePackages', { ts: 'never', js: 'never' }]`
  - Why: Prefer extensionless local imports for TS/ESM ergonomics; packages are ignored to avoid false positives.
  - Impact: Keeps imports clean and plays well with bundlers/resolvers that understand `.ts`.

- `no-restricted-syntax: 'off'`
  - Why: Airbnb restricts several syntaxes (e.g., `for..of`) that are perfectly reasonable in modern TS. Disabling avoids unnecessary friction.
  - Trade‑off: If specific patterns become problematic, re-enable targeted restrictions rather than the broad rule.

- Test override (`files: ['**/*.test.ts']`): `no-new: 'off'`
  - Why: Tests often instantiate classes purely for side effects or to assert constructor behavior; `no-new` would otherwise flag these.
  - Scope: Limited strictly to test files.

- Ignores: `node_modules`, `dist`
  - Why: Don’t lint third-party code or build artifacts.

## When to Revisit

- Enable type-aware linting in CI: set `parserOptions.project` to a tsconfig (e.g., `tsconfig.eslint.json`) and adopt `@typescript-eslint` rules that require type info.
- If ESM/TS resolution changes: update `import/resolver` extensions accordingly.
- If formatting policy changes: adjust `prettier/prettier` severity or the Prettier config in `/.prettierrc.json:1`.

