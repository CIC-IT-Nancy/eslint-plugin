# @cic-it-nancy ESLint Packages

A pnpm monorepo containing ESLint 9 presets and custom rules maintained by **CIC-IT Nancy**.

## Packages

This repository publishes three packages:

| Package                                                                         | Description                                              |
|---------------------------------------------------------------------------------|----------------------------------------------------------|
| [`@cic-it-nancy/eslint-plugin`](./packages/eslint-plugin)                       | ESLint plugin containing custom rules                    |
| [`@cic-it-nancy/eslint-config-base`](./packages/eslint-config-base)             | Base ESLint shared configuration for JavaScript projects |
| [`@cic-it-nancy/eslint-config-typescript`](./packages/eslint-config-typescript) | ESLint shared configuration for TypeScript projects      |

---

### [`@cic-it-nancy/eslint-plugin`](./packages/eslint-plugin)

ESLint plugin containing custom rules:

- [`require-error-cause`](./docs/require-error-cause.md) — requires a `cause` property to be defined when throwing error
  instances, to preserve the original error context for debugging.

Requires ESLint 9 (`eslint ^9.0.0`) and `@typescript-eslint/utils ^8.0.0` as peer dependencies.

### [`@cic-it-nancy/eslint-config-base`](./packages/eslint-config-base)

Base shared ESLint configuration built on top of `@eslint/js`, `eslint-plugin-import` and `eslint-plugin-prettier`. It
enforces JavaScript best practices (strict equality, no `var`, mandatory curly braces, semicolons, import ordering) and
integrates Prettier formatting as an ESLint rule.

Exports two configurations:

- `@cic-it-nancy/eslint-config-base/recommended` — the recommended baseline configuration.
- `@cic-it-nancy/eslint-config-base/strict` — a stricter variant with additional rules enabled.

### [`@cic-it-nancy/eslint-config-typescript`](./packages/eslint-config-typescript)

TypeScript shared ESLint configuration built on top of `@cic-it-nancy/eslint-config-base` and `typescript-eslint`. It
adds TypeScript-specific rules such as `no-floating-promises`, `no-misused-promises`, `await-thenable` and
`no-unsafe-return`.

Exports two configurations:

- `@cic-it-nancy/eslint-config-typescript/recommended` — the recommended baseline configuration for TypeScript projects.
- `@cic-it-nancy/eslint-config-typescript/strict` — a stricter variant with additional rules enabled.

## Usage

Install the packages in your project:

```sh
# Plugin only
pnpm add -D @cic-it-nancy/eslint-plugin

# TypeScript projects
pnpm add -D @cic-it-nancy/eslint-config-typescript
```

Then extend the configuration in your `eslint.config.mjs`:

```js
import tsEslint from './path/to/eslint-config-typescript';

export default tsEslint.recommended;
```

Or use the configuration pieces manually:

```js
import {defineConfig} from 'eslint/config';
import plugin from '@cic-it-nancy/eslint-plugin';

export default defineConfig({
  plugins: {
    '@cic-it-nancy': plugin,
  },
  rules: {
    '@cic-it-nancy/require-error-cause': 'error',
  },
});
```

See the [docs](./docs) folder for the detailed documentation of each rule.

## Development

This repository uses [pnpm workspaces](./pnpm-workspace.yaml).

```sh
# Install dependencies
pnpm install

# Build all packages (CJS + ESM + types)
pnpm build
```

Each package is published in three formats: CommonJS (`lib/cjs`), ESM (`lib/esm`) and TypeScript declarations
(`lib/types`).

## License

This project is licensed under the **LGPL-3.0** license (GNU Lesser General Public License v3.0 only).

## AI Assistance

Some of the ESLint rules, readme and docs in this project were created with the assistance of AI.
