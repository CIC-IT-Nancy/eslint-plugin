# @cic-it-nancy/eslint-config-typescript

## Installation

Install the package as a development dependency:

```bash
npm install -D @cic-it-nancy/eslint-config-typescript
```

Or with pnpm:

```bash
pnpm add -D @cic-it-nancy/eslint-config-typescript
```

## Usage

### Recommended Configuration

Add to your eslint config file:

```javascript
export default defineConfig({
  extends: ['@cic-it-nancy/eslint-config-typescript/recommended'],
});
```

### Strict Configuration

For stricter rules, use the strict configuration:

```javascript
export default defineConfig({
  extends: ['@cic-it-nancy/eslint-config-typescript/strict'],
});
```

## Included Rules

> **Note:** This configuration extends the [
`@cic-it-nancy/eslint-config-base`](https://www.npmjs.com/package/@cic-it-nancy/eslint-config-base) rules (JavaScript
> best practices, prettier integration, import rules, etc.) and adds TypeScript-specific rules on top of
> `typescript-eslint`.

### TypeScript Recommended Rules

The recommended configuration includes all recommended base rules plus:

#### Promise Handling

- Disallow awaiting a value that is not a thenable (`@typescript-eslint/await-thenable`)
- Disallow floating promises (`@typescript-eslint/no-floating-promises`)
- Disallow misuse of promises (`@typescript-eslint/no-misused-promises`)

#### Type Safety

- Disallow unnecessary type assertions (`@typescript-eslint/no-unnecessary-type-assertion`)
- Disallow unnecessary type constraints (`@typescript-eslint/no-unnecessary-type-constraint`)
- Disallow returning an unsafe value (`@typescript-eslint/no-unsafe-return`)
- Disallow unnecessary boolean literal comparisons (`@typescript-eslint/no-unnecessary-boolean-literal-compare`)
- Use `unknown` in catch callback variables (`@typescript-eslint/use-unknown-in-catch-callback-variable`)

### Strict Rules

The strict configuration includes all recommended and strict base rules plus:

#### Type Definitions

- Enforce consistent type definitions, requiring `interface` (`@typescript-eslint/consistent-type-definitions`)
- Enforce consistent array type style (`@typescript-eslint/array-type`)
- Enforce sorted type constituents (`@typescript-eslint/sort-type-constituents`)
- Enforce a consistent member ordering in classes and interfaces (`@typescript-eslint/member-ordering`)

#### JavaScript Best Practices

- Prefer a `for-of` loop over a standard `for` loop (`@typescript-eslint/prefer-for-of`)
- Prefer `String#startsWith()`, `String#endsWith()` and `String#includes()` over other equivalent methods
  (`@typescript-eslint/prefer-string-starts-ends-with`)
- Prefer regexp `.exec()` over string `.match()` when a capture is needed (`@typescript-eslint/prefer-regexp-exec`)
- Require switch statements to be exhaustive (`@typescript-eslint/switch-exhaustiveness-check`)

## License

LGPL-3.0
