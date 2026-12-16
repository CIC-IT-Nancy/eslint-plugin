# @cic-it-nancy/eslint-config-base

## Installation

Install the package as a development dependency:

```bash
npm install -D @cic-it-nancy/eslint-config-base
```

Or with pnpm:

```bash
pnpm add -D @cic-it-nancy/eslint-config-base
```

## Usage

### Recommended Configuration

Add to your eslint config file:

```javascript
export default defineConfig({
    extends: ['@cic-it-nancy/eslint-config-base/recommended'],
});
```

### Strict Configuration

For stricter rules, use the strict configuration:

```javascript
export default defineConfig({
  extends: ['@cic-it-nancy/eslint-config-base/strict'],
});
```

## Included Rules

### JavaScript Best Practices

- Enforce curly braces for all control flow statements (`curly`)
- Require the use of `===` and `!==` for comparisons (`eqeqeq`)
- Disallow variable shadowing (`no-shadow`)
- Require `let` or `const` instead of `var` (`no-var`)
- Require `radix` parameter when using `parseInt()` (`radix`)
- Require semicolons at the end of statements (`semi`)

### Console and Debugging

- Warn about console usage, but allow `warn` and `error` methods (`no-console`)

### Error Prevention

- Disallow assignment to import declarations (`no-import-assign`)
- Disallow unexpected multiline expressions (`no-unexpected-multiline`)
- Disallow self-assignment (`no-self-assign`)
- Disallow unreachable code (`no-unreachable`)
- Disallow unreachable loop code (`no-unreachable-loop`)
- Disallow unsafe optional chaining (`no-unsafe-optional-chaining`)

### Import/Export Rules

- Ensure imports are listed before other statements (`import/first`)
- Require a newline after each import statement (`import/newline-after-import`)
- Disallow empty named blocks in import declarations (`import/no-empty-named-blocks`)
- Disallow unnecessary path segments in import declarations (`import/no-useless-path-segments`)

### Prettier Integration

- Enforce prettier formatting rules (`prettier/prettier`)

### Strict Rules

The strict configuration includes all recommended rules plus:

#### Type Checking

- Enforce valid `typeof` comparisons (`valid-typeof`)

#### Undefined Variable Handling

- Enforce no use of undefined variables, but allow `typeof` checks (`no-undef`)

#### Variable Usage

- Disallow use of variables before they are defined (`no-use-before-define`)
- Disallow useless backreferences in regular expressions (`no-useless-backreference`)

#### Import/Export Rules (Strict)

- Disallow namespace imports (`import/no-namespace`)
- Enforce consistent type specifier style for imports (`import/consistent-type-specifier-style`)

#### Import Ordering

- Enforce consistent ordering of import statements with specific groupings:
    - Index files
    - Sibling files
    - Parent directory files
    - Internal modules
    - External modules (node_modules)
    - Built-in Node.js modules
    - Object imports
    - Type-only imports

#### Custom Rules
- Require a cause property when throwing Error instances (`cic-it-nancy-eslint-plugin/require-error-cause`)


## License

LGPL-3.0
