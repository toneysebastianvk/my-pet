## Objective

Create reusable, readable, and maintainable React components.

## Guidelines

* Each component should have a single responsibility.
* Keep components small and easy to understand.
* Prefer composition over large, complex components.
* Reuse existing components instead of creating duplicates.
* Keep business logic outside UI components whenever possible.
* Use meaningful and descriptive names for components, props, and variables.
* Avoid using `any`; define proper TypeScript interfaces for props.
* Remove unused imports, variables, and code.
* Keep components focused on presentation.

## Folder Structure

Each reusable component should have its own folder.

```text
components/
└── Button/
    ├── Button.tsx
    ├── Button.test.tsx
    ├── Button.types.ts (optional)
```

## Component Rules

* Export components as named exports.
* Use PascalCase for component names.
* Keep props minimal and well-defined.
* Provide sensible default values for optional props.
* Do not hardcode reusable values.
* Extract repeated logic into custom hooks or utility functions.
* Add comments only when explaining complex logic.

## Styling

* Use module SCSS.
* Keep class names organized and readable.
* Reuse shared UI styles where possible.
* Avoid inline styles.

## Accessibility

* Use semantic HTML.
* Add appropriate ARIA attributes when needed.
* Ensure components are keyboard accessible.

## Testing

Use jest framework

Every reusable component **must** include a test file.

Minimum required test cases:

* Component renders successfully.
* Required props render correctly.
* Optional props behave correctly.
* User interactions (click, input, etc.) work as expected.
* Disabled/loading/error states render correctly.
* Accessibility checks (labels, roles, ARIA attributes).
* Edge cases for empty or invalid props.

## Before Completing

Before marking the component as complete, ensure:

* Component is reusable.
* Code is clean and easy to read.
* No duplicated logic.
* No unused imports or variables.
* TypeScript has no errors.
* Linting passes.
* All component tests pass.
