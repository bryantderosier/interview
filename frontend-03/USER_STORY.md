# FE-103: Convert Transfer Amount Input

## Story

As an online banking customer, I want the transfer form to convert the amount I type into cents so that the app can send a precise amount to the API.

## Background

The transfer form already has a controlled amount input and a submit handler. The form calls a helper before building the transfer payload, but the helper does not parse dollar input yet.

## Acceptance Criteria

- Given the customer enters `25.50`, the submitted transfer amount is `2550` cents.
- Given the customer enters whole dollars like `25`, the submitted transfer amount is `2500` cents.
- Given the input is blank or not a valid positive amount, the form shows `Enter a valid transfer amount.`
- The form does not submit invalid amounts.

## Implementation Notes

- Complete the TODO in `src/lib/parseTransferAmount.ts`.
- Keep the form state in `src/components/TransferForm.tsx`.
- Keep the transfer payload type in `src/types.ts`.
- Do not use floating point dollars in the final payload.
- Do not use `any`.

## Test Notes

Run:

```bash
pnpm test
```

The relevant tests are in:

- `src/lib/parseTransferAmount.test.ts`
- `src/components/TransferForm.test.tsx`

## Interviewer Notes

Expected coding time is 5-10 minutes.

Look for:

- Clear handling of string input.
- Basic invalid input handling.
- A typed payload passed from the form callback.

Follow-up questions:

- What edge cases would you add around currency parsing?
- Where should server-side validation happen?
- How would you avoid locale-specific parsing bugs?

