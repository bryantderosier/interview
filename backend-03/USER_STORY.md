# BE-103: Summarize Transactions

## Story

As an online banking customer, I want to see credit, debit, and net totals for recent transactions so that I can quickly understand account activity.

## Background

The transaction API already returns a seeded list of recent transactions. The summary endpoint is wired to a service, but the service currently returns zero totals.

## Acceptance Criteria

- `GET /transactions/summary` returns a `summary` object.
- `creditTotalInCents` is the sum of all credit transaction amounts.
- `debitTotalInCents` is the sum of all debit transaction amounts as a positive number.
- `netTotalInCents` is credits minus debits.

## Implementation Notes

- Complete the TODO in `src/services/transactionSummaryService.ts`.
- Use the existing transaction repository.
- Keep the response shape defined in `src/schemas/transaction.ts`.
- Compare and sum amounts in cents.
- Do not use `any`.

## Test Notes

Run:

```bash
pnpm test
```

The relevant tests are in:

- `src/services/transactionSummaryService.test.ts`
- `src/routes/transactions.test.ts`

## Interviewer Notes

Expected coding time is 5-10 minutes.

Look for:

- A simple aggregation over typed data.
- Clear handling of debit amounts.
- No unnecessary database or framework changes.

Follow-up questions:

- How would this change for paginated transactions?
- Where would date range filtering belong?
- What would you test if transactions came from a database?

