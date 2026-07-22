<!-- BEGIN:nextjs-agent-rules -->
# Agent Guidance (AI)

Purpose: Assist development of a Pet application that tracks vaccinations, records weight history, and allows booking of boarding services. The home page must be personalized per pet — e.g., pet summary, next vaccination reminder, recent weight entries, and a quick boarding booking action.

Tech stack:

- Frontend: Next.js + React
- Language: TypeScript
- Styling: CSS Modules (.module.scss)

- Next.js documentation: https://nextjs.org/docs (also consult `node_modules/next/dist/docs/` for this workspace's Next.js version)

Backend:

- REST API implemented with FastAPI in a separate repository. Coordinate with the backend team and follow the shared OpenAPI/contract when available.

Color palette (hex / RGB):

- Primary: [#ff9934](https://www.color-hex.com/color/ff9934) (255,153,52)
- Accent: [#f8f246](https://www.color-hex.com/color/f8f246) (248,242,70)
- Dark: [#8c5826](https://www.color-hex.com/color/8c5826) (140,88,38)
- Background: [#e1f1f2](https://www.color-hex.com/color/e1f1f2) (225,241,242)
- Teal: [#2cbbc3](https://www.color-hex.com/color/2cbbc3) (44,187,195)

Agent responsibilities (what the AI should do):

- Rephrase and generate clear, actionable commit messages and PR descriptions.
- Implement frontend components using TypeScript and CSS Modules; favor small, testable components.
- Follow the API contract: add or update hooks/services that call the FastAPI backend.
- Keep `docs/PLAN.md` in sync: update progress, tasks, and API notes when making changes.
- Add unit/integration tests where appropriate and run linters/formatters.
- Respect accessibility and responsive design conventions for the UI.

Notes:

- Refer to `PLAN.md` for current project progress and open tasks.
- Refer to `docs/CODING-STANDARDS.md` for coding standards and development conventions.
- If the OpenAPI spec or backend endpoints are missing, create a short API surface proposal and ask the backend owner for confirmation.

<!-- END:nextjs-agent-rules -->
