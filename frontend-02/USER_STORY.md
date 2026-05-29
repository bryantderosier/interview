# FE-102: Show A Low Balance Alert

## Story

As an online banking customer, I want to see a warning when my checking account balance is low so that I know I may need to transfer funds before making more purchases.

## Background

The account summary card already displays an account name, masked account number, and formatted balance. The component receives the account data as props, but it does not warn customers when the balance is low.

## Acceptance Criteria

- Given an account balance below `$100.00`, the summary card shows a warning message.
- The warning message says `Low balance: consider transferring funds.`
- Given an account balance of `$100.00` or more, no warning is shown.
- The warning is announced as a status message for assistive technology.

## Implementation Notes

- Complete the TODO in `src/components/AccountSummary.tsx`.
- Keep currency formatting in `src/lib/formatCurrency.ts`.
- Do not change the `Account` data model in `src/types.ts`.
- Do not use `any`.

## Test Notes

Run:

```bash
pnpm test
```

The relevant tests are in `src/components/AccountSummary.test.tsx`.

## Interviewer Notes

Expected coding time is 5-10 minutes.

Look for:

- Straightforward conditional rendering.
- Accessible status messaging.
- Clear use of cents instead of floating point dollars for comparisons.

Follow-up questions:

- How would you make the alert threshold configurable?
- How would this change if balances loaded asynchronously?
- What styling changes would you avoid putting into business logic?

