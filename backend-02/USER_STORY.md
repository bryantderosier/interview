# BE-102: Enforce A Transfer Amount Limit

## Story

As an online banking customer, I want transfer requests above the daily limit to be rejected so that the system does not create transfers that exceed policy limits.

## Background

The transfer API already validates the shape of a transfer request. The service creates an approved decision for every valid request, but it does not enforce the daily transfer amount limit yet.

## Acceptance Criteria

- Given a transfer amount of `$1,000.00` or less, `POST /transfers` returns `201`.
- The success response includes a transfer with status `created`.
- Given a transfer amount greater than `$1,000.00`, `POST /transfers` returns `422`.
- The rejected response message says `Transfer amount exceeds the daily limit.`

## Implementation Notes

- Complete the TODO in `src/services/transferService.ts`.
- Keep request body validation in `src/schemas/transfer.ts`.
- Keep HTTP status handling in `src/routes/transfers.ts`.
- Compare amounts in cents.
- Do not use `any`.

## Test Notes

Run:

```bash
pnpm test
```

The relevant tests are in:

- `src/services/transferService.test.ts`
- `src/routes/transfers.test.ts`

## Interviewer Notes

Expected coding time is 5-10 minutes.

Look for:

- A small, readable business rule.
- No floating point dollar comparisons.
- Clear separation between service decision and route response.

Follow-up questions:

- Where would account ownership checks go?
- How would the daily limit be loaded from configuration?
- What additional tests would you add for accumulated daily transfer totals?

