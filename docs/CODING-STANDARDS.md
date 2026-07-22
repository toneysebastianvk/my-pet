# Coding Standards

## General
- Write clean, readable, and maintainable code.
- Prefer simplicity over cleverness.
- Follow the DRY (Don't Repeat Yourself) principle.
- Keep functions small and focused on a single responsibility.
- Avoid premature optimization.
- Remove unused code, imports, variables, and dependencies.
- Do not introduce technical debt for short-term fixes.

## TypeScript
- Use strict TypeScript.
- Avoid `any`; prefer `unknown` or explicit types.
- Prefer interfaces for object shapes and type aliases for unions.
- Use discriminated unions where appropriate.
- Enable exhaustive type checking.
- Export shared types from dedicated files.

## React / Next.js
- Prefer Server Components by default.
- Use Client Components only when necessary.
- Keep components small and composable.
- Extract reusable UI into shared components.
- Avoid prop drilling; use Context only when appropriate.
- Prefer hooks over class components.
- Keep business logic outside UI components.
- Use async Server Components whenever possible.
- Use the App Router conventions.

## File Organization
- One primary responsibility per file.
- Group related files together.
- Use feature-based folder structure.
- Keep imports organized:
  1. React/Next
  2. External libraries
  3. Internal modules
  4. Relative imports

## Naming
- PascalCase for components.
- camelCase for variables and functions.
- UPPER_SNAKE_CASE for constants.
- Use descriptive names.
- Avoid abbreviations unless widely understood.

## Functions
- Prefer pure functions.
- Keep functions under ~50 lines where practical.
- Avoid deeply nested logic.
- Return early instead of nesting conditions.
- Write reusable utility functions.

## Error Handling
- Never swallow errors.
- Provide meaningful error messages.
- Log unexpected errors.
- Validate inputs before processing.

## Async Code
- Prefer async/await.
- Avoid nested promises.
- Handle loading and error states.
- Use `Promise.all()` where appropriate.

## Styling
- Use module SCSS.
- Avoid inline styles.
- Reuse utility classes.
- Extract repeated class names into reusable components.

## Performance
- Avoid unnecessary re-renders.
- Memoize only when beneficial.
- Lazy load heavy components.
- Optimize images.
- Avoid unnecessary client-side JavaScript.

## Accessibility
- Use semantic HTML.
- Add aria attributes when required.
- Ensure keyboard accessibility.
- Maintain sufficient color contrast.

## Testing
- Write unit tests for business logic.
- Prefer React Testing Library.
- Mock external services.
- Keep tests deterministic.

## Git
- Keep commits small and focused.
- Write meaningful commit messages.
- Do not commit commented-out code.
- Do not commit secrets or credentials.

## Documentation
- Document complex business logic.
- Keep README updated.
- Add comments only when they explain "why", not "what".

## AI Agent Expectations
- Do not modify unrelated files.
- Preserve existing project architecture.
- Reuse existing utilities before creating new ones.
- Follow existing coding patterns.
- Ask for clarification when requirements are ambiguous.
- Do not introduce new dependencies unless necessary.
- Ensure code passes linting and type checking before completion.