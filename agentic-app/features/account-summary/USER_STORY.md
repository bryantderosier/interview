# AG-A101: Show Account Summary Totals

## Story

As an online banking customer, I want to see the total available balance across my accounts so that I can quickly understand my available funds.

## Background

The dashboard already renders a list of accounts and balances. The account type values are raw API-style values, and the total available balance is not shown.

## Acceptance Criteria

- The account summary displays a `Total available` label.
- The total is the sum of all `availableBalanceCents` values.
- The total is formatted as US currency.
- Each account type is shown as a customer-friendly label: `checking` becomes `Checking`, and `savings` becomes `Savings`.
- Keep the existing account names and balances visible.
- Do not use `any`.

## Test Notes

Run:

```bash
pnpm --dir agentic-app test src/components/AccountSummary.test.tsx
```
