# BE-101: Retrieve A Payee By Id

## Story

As an online banking customer, I want the payee details API to return one saved payee by id so that the application can show details before I send a payment.

## Background

The payee API already supports listing payees and creating a payee. The route for `GET /payees/:id` exists, but it currently returns `501 Not Implemented`.

## Acceptance Criteria

- Given a request for an existing payee id, `GET /payees/:id` returns `200`.
- The success response body is `{ "payee": ... }`.
- Given a request for a missing payee id, `GET /payees/:id` returns `404`.
- The missing response includes a useful JSON message.

## Implementation Notes

- Complete the TODO in `src/services/payeeService.ts`.
- Complete the TODO in `src/routes/payees.ts`.
- Keep route parameter validation in `src/schemas/payee.ts`.
- Use the existing `PayeeRepository`.
- Do not use `any`.

## Test Notes

Run:

```bash
pnpm test
```

The relevant tests are in:

- `src/services/payeeService.test.ts`
- `src/routes/payees.test.ts`

## Interviewer Notes

Expected coding time is 5-10 minutes.

Look for:

- Correct `200` and `404` behavior.
- A simple service lookup that uses the existing repository.
- Route code that stays readable and type-safe.

Follow-up questions:

- Where would authentication and authorization checks go?
- How would you validate route params with Zod?
- How would you swap the in-memory repository for Postgres?

