# AGENTS.md

## Objective

Write clean, readable, and maintainable code. Prioritize simplicity and consistency over clever or complex implementations.

## General Guidelines

* Write code that is easy to understand.
* Keep functions and components small and focused on a single responsibility.
* Avoid unnecessary complexity.
* Reuse existing components and utilities whenever possible.
* Do not duplicate code.
* Follow the existing project structure and coding patterns.
* Do not introduce new dependencies unless required.

## Components

* Create reusable components under the `components/` directory.
* Use PascalCase for component names.
* Keep UI components focused on presentation.
* Move reusable logic into custom hooks or utility functions.

Example:

```text
components/
  Button/
    Button.tsx
    Button.test.tsx
    index.ts
```

## TypeScript

* Use strict TypeScript.
* Avoid using `any`.
* Define interfaces for component props.
* Use meaningful variable and function names.

## Validation

* Store reusable validation functions and regular expressions in the `utils/` directory.
* Do not duplicate validation logic across pages or components.

## Styling

* Use module scss.
* Keep styling consistent with the application's design system.
* Avoid inline styles unless absolutely necessary.

## Error Handling

* Handle errors gracefully.
* Validate user input before processing.
* Display user-friendly error messages.

## Testing

Every reusable component should include a corresponding test file.

Write tests for:

* Component rendering
* User interactions
* Input validation
* Conditional rendering
* Edge cases

## Before Completing a Task

Ensure that:

* Code is readable and well-structured.
* There are no unused imports or variables.
* Components are reusable where appropriate.
* Linting passes.
* Type checking passes.
* All tests pass.
* Existing functionality is not broken.
