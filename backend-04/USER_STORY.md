# BE-104: Filter Alerts By Severity

## Story

As an online banking customer, I want the alerts API to support filtering by severity so that the app can show only the alerts that need attention.

## Background

The alerts API already returns seeded alerts. The route validates query params with Zod, but the service currently ignores the parsed severity filter.

## Acceptance Criteria

- `GET /alerts` returns all alerts.
- `GET /alerts?severity=high` returns only high severity alerts.
- `GET /alerts?severity=medium` returns only medium severity alerts.
- Invalid severity query values return `400`.

## Implementation Notes

- Complete the TODO in `src/services/alertService.ts`.
- Keep query param validation in `src/schemas/alert.ts`.
- Keep HTTP status handling in `src/routes/alerts.ts`.
- Do not use `any`.

## Test Notes

Run:

```bash
pnpm test
```

The relevant tests are in:

- `src/services/alertService.test.ts`
- `src/routes/alerts.test.ts`

## Interviewer Notes

Expected coding time is 5-10 minutes.

Look for:

- Correct use of already-validated query params.
- Simple filtering logic.
- Keeping validation, route handling, and service logic separated.

Follow-up questions:

- Where would pagination belong?
- How would you add a date range filter?
- What should the API return if no alerts match?

