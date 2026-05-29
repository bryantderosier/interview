# AG-A201: Validate Transfer Scheduling

## Story

As an online banking customer, I want the transfer form to prevent invalid transfers so that I do not submit an impossible or incorrect transfer.

## Background

The dashboard already has a transfer form with source account, destination account, and amount fields. The current form submits raw input without validation.

## Acceptance Criteria

- The submit button is disabled until the transfer is valid.
- A transfer is valid only when the amount is greater than zero.
- A transfer is valid only when the source and destination accounts are different.
- A transfer is valid only when the amount does not exceed the source account's available balance.
- Submitted payloads use `amountCents`, not a decimal dollar string.
- When the amount exceeds the source balance, show `Amount exceeds the available balance.`
- Do not use `any`.

## Test Notes

Run:

```bash
pnpm --dir agentic-app test src/components/TransferForm.test.tsx
```
