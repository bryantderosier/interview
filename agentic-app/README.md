# Agentic Banking App

This is the shared app for the agentic coding interview exercises.

## Candidate Instructions

You may use an AI coding agent for this exercise. The interviewer will assign one feature from `features/`.

During the exercise:

- Read the assigned feature's `USER_STORY.md`.
- Write the prompt you will give the AI agent.
- Review the agent's proposed code before applying it.
- Apply only changes you understand and can explain.
- Run the focused test for the assigned feature.

The interviewer is evaluating how you turn the user story into a prompt, how you inspect the agent's output, and how you decide whether the implementation is ready.

## Setup

Install dependencies from the repository root:

```bash
pnpm install
```

Start the app:

```bash
pnpm --dir agentic-app dev
```

Run all tests:

```bash
pnpm --dir agentic-app test
```

Run a focused feature test:

```bash
pnpm --dir agentic-app test src/components/AccountSummary.test.tsx
pnpm --dir agentic-app test src/components/TransferForm.test.tsx
pnpm --dir agentic-app test src/components/AlertList.test.tsx
```

Run TypeScript checks:

```bash
pnpm --dir agentic-app typecheck
```

## Current State

The app compiles, but the three feature areas are intentionally incomplete:

- `features/account-summary/USER_STORY.md`: Account summary totals and labels.
- `features/transfer-scheduling/USER_STORY.md`: Transfer form validation and payload shaping.
- `features/alert-filters/USER_STORY.md`: Alert unread filtering and read-state actions.
