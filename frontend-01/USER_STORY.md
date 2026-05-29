# FE-101: Search Account Transactions By Merchant

## Story

As an online banking customer, I want to search my recent account transactions by merchant name so that I can quickly find a specific purchase or deposit.

## Background

The account activity screen already displays a checking account, a search input, and a list of recent transactions. The search input is wired into React state, but the filtering helper does not apply the search term yet.

## Acceptance Criteria

- Given the search field is empty, all transactions are shown.
- Given a customer types part of a merchant name, only transactions whose merchant name contains that text are shown.
- Matching is case-insensitive.
- If no transactions match, the existing empty state is shown.

## Implementation Notes

- Complete the TODO in `src/lib/filterTransactions.ts`.
- Keep filtering logic in `src/lib/filterTransactions.ts`.
- Do not change the transaction data model in `src/types.ts`.
- Do not use `any`.

## Test Notes

Run:

```bash
pnpm test
```

The relevant tests are in `src/lib/filterTransactions.test.ts`.

## Interviewer Notes

Expected coding time is 5-10 minutes.

Look for:

- A simple implementation that passes the existing filter tests.
- Clear reasoning about where the search state lives.
- Type-safe code without unnecessary abstractions.

Follow-up questions:

- Where would loading and error states go if transactions came from an API?
- How would you expand this to search by category too?
- What UI behavior would you test with Playwright?

