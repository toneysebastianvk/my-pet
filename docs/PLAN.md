# PLAN
Keep in sync: update progress, tasks, and API notes when making changes.

## Step 1: Set Up the UI Template — Done

* Create the base UI template using the color palette and design guidelines defined in `AGENTS.md`.
* Implemented: design tokens (`src/app/styles/variables.scss`), global styles (`src/app/globals.scss`), and a themed home page placeholder (`src/app/page.tsx`, `src/app/page.module.scss`). Added `sass` as a dev dependency to support `.module.scss`.

## Step 2: Create the Application Layout — Done

* Create a reusable `Header` and `Footer`.
* Integrate both components into the application's main layout.
* Keep all route pages blank for now.
* Store reusable UI components under the `src/components/` directory.
* Implemented: shared `Button` component (`src/components/Button/`) extracted for reuse across the app; `Header` (`src/components/Header/`) with brand + Login/Sign Up nav; `Footer` (`src/components/Footer/`) with copyright + placeholder legal links; both wired into `src/app/layout.tsx`. Home page placeholder from Step 1 kept as-is.

## Step 3: Create the Login Page — Done

* Build a login page containing:

  * Email
  * Password
* Include appropriate client-side input validation.
* Implemented: `/login` page (`src/app/login/`) with client `LoginForm`; reusable `Input` (`src/components/Input/`); shared validators in `src/utils/validation.ts`; Jest + RTL setup (`jest.config.ts`, `jest.setup.ts`) with component and validation tests.

## Step 4: Create the Signup Page — Done

* Build a signup page containing:

  * Email
  * Password
  * Confirm Password
  * Age Group
  * Phone Number
* Implement proper input validation for all fields.
* Store reusable validation functions and regular expressions in the `src/utils/` directory.
* Note: email/password validators already live in `src/utils/validation.ts` from Step 3; extend for confirm password, age group, and phone.
* Implemented: `/signup` page (`src/app/signup/`) with client `SignupForm`; reusable `Select` (`src/components/Select/`); extended validators in `src/utils/validation.ts` (`validateConfirmPassword`, `AGE_GROUPS` / `validateAgeGroup`, `PHONE_REGEX` / `validatePhone`); Jest + RTL tests for validators, Select, and SignupForm.
* Signup now captures required first and last names using `given-name` and `family-name` autocomplete metadata, with shared name validation and test coverage.

## Project Structure — Done

* Moved the application source to the standard Next.js `src/` layout: `src/app/`, `src/components/`, and `src/utils/`.
* Updated the `@/*` TypeScript import alias to resolve from `src/`.

## Utility Organization — Done

* Moved reusable email and phone regular expressions to `src/utils/regex.ts` and added dedicated unit tests.
* Kept validation functions pure in `src/utils/validation.ts` and updated the Jest configuration and `@/*` mapping for the `src/` source layout.

## Brand Asset Update — Done

* Replaced `src/app/favicon.ico` with a multi-size pet-care favicon featuring a white paw, teal badge, and orange accent from the application palette.
