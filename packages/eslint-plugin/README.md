# eslint-plugin-require-error-cause

Require a `cause` property on thrown Error instances.

## Installation

npm install --save-dev eslint-plugin-require-error-cause

## Usage

```js
import plugin from 'plugin';

export default [
  {
    plugins: {
      'require-error-cause': plugin,
    },
    rules: {
      'require-error-cause/require-error-cause': 'error',
    },
  },
];
```

## Valid

```ts
throw new Error('Failure', {
  cause: error,
});
```

## Invalid

```ts
throw new Error('Failure');
```
