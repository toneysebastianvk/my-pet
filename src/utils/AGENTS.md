## Objective

The `utils/` directory should contain reusable, pure utility functions that can be shared across the application.

## Guidelines

* Keep utility functions pure and free of side effects.
* Each function should have a single responsibility.
* Write reusable logic that can be shared across multiple features.
* Do not include UI or React-specific code.
* Do not perform API calls or database operations.
* Avoid duplicating existing utility functions.
* Use descriptive function and variable names.
* Avoid using `any`; define proper TypeScript types.
* Keep functions small, readable, and easy to maintain.

## Folder Structure

Organize utilities by purpose.

```text
utils/
├── validation.ts
├── regex.ts
├── format.ts
├── date.ts
├── string.ts
├── number.ts
└── index.ts
```

## Validation

* Store reusable validation functions in `validation.ts`.
* Store reusable regular expressions in `regex.ts`.
* Never duplicate regex patterns across the project.
* Return meaningful validation results or error messages.

Example:

```ts
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email);
}
```

## Code Quality

* Keep functions concise and easy to understand.
* Handle edge cases gracefully.
* Add comments only for complex business logic.
* Remove unused functions and imports.

## Testing

Every utility function should have corresponding unit tests.

Minimum required test cases:

* Valid input
* Invalid input
* Edge cases
* Null or undefined handling (if applicable)
* Boundary values (if applicable)

Example:

```text
utils/
├── validation.ts
├── validation.test.ts
```

## Before Completing

Before marking the task as complete, ensure:

* Functions are reusable.
* No duplicated logic exists.
* TypeScript has no errors.
* Linting passes.
* All unit tests pass.
* Functions are documented with clear names and type definitions.
