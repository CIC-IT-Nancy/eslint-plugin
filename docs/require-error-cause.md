# Rule `require-error-cause`

## Description

The `require-error-cause` rule requires a `cause` property to be defined when throwing Error instances. This allows
providing more context about the original cause of an error, improving debugging and understanding of errors in
JavaScript/TypeScript applications.

## How it works

This rule verifies that when an instance of an error class is thrown with `throw`, an object containing a `cause`
property is passed as the second argument. It applies to the following default error classes:

- `Error`
- `TypeError`
- `RangeError`
- `ReferenceError`
- `SyntaxError`
- `URIError`
- `EvalError`

## Configuration

The rule can be configured with an `errorClasses` array to specify which error classes to check:

```json
{
  "rules": {
    "@cic-it-nancy/require-error-cause": [
      "error",
      {
        "errorClasses": [
          "Error",
          "TypeError",
          "CustomError"
        ]
      }
    ]
  }
}
```

## Examples

### ❌ Incorrect

```javascript
throw new Error("Something went wrong");
// Rule violation: error is thrown without cause
```

### ✅ Correct

```javascript
throw new Error("Something went wrong", {cause: originalError});
// Correct: cause property is defined
```

## Error Messages

- `missingCause`: "Thrown '{{name}}' must define a 'cause' property."

## Notes

- The rule only applies to error instances created with `new` and passed to `throw`.
- The second argument of the `new Error(...)` call must be an object containing the `cause` property.
- If you use custom error classes, add them to the `errorClasses` option.