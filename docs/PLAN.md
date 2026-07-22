# PLAN
Keep in sync: update progress, tasks, and API notes when making changes.

## Step 1: Set Up the UI Template — Done

* Create the base UI template using the color palette and design guidelines defined in `AGENTS.md`.
* Implemented: design tokens (`app/styles/variables.scss`), global styles (`app/globals.scss`), and a themed home page placeholder (`app/page.tsx`, `app/page.module.scss`). Added `sass` as a dev dependency to support `.module.scss`.

## Step 2: Create the Application Layout — Done

* Create a reusable `Header` and `Footer`.
* Integrate both components into the application's main layout.
* Keep all route pages blank for now.
* Store reusable UI components under the `components/` directory.
* Implemented: shared `Button` component (`components/Button/`) extracted for reuse across the app; `Header` (`components/Header/`) with brand + Login/Sign Up nav; `Footer` (`components/Footer/`) with copyright + placeholder legal links; both wired into `app/layout.tsx`. Home page placeholder from Step 1 kept as-is.

## Step 3: Create the Login Page — Done

* Build a login page containing:

  * Email
  * Password
* Include appropriate client-side input validation.
* Implemented: `/login` page (`app/login/`) with client `LoginForm`; reusable `Input` (`components/Input/`); shared validators in `utils/validation.ts`; Jest + RTL setup (`jest.config.ts`, `jest.setup.ts`) with component and validation tests.

## Step 4: Create the Signup Page — Done

* Build a signup page containing:

  * Email
  * Password
  * Confirm Password
  * Age Group
  * Phone Number
* Implement proper input validation for all fields.
* Store reusable validation functions and regular expressions in the `utils/` directory.
* Note: email/password validators already live in `utils/validation.ts` from Step 3; extend for confirm password, age group, and phone.
* Implemented: `/signup` page (`app/signup/`) with client `SignupForm`; reusable `Select` (`components/Select/`); extended validators in `utils/validation.ts` (`validateConfirmPassword`, `AGE_GROUPS` / `validateAgeGroup`, `PHONE_REGEX` / `validatePhone`); Jest + RTL tests for validators, Select, and SignupForm.
