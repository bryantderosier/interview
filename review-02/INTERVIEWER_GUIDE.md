# Review Test 02 Interviewer Guide

## Scenario

The candidate is reviewing a React transfer form.

## Expected Red Flags

1. The form converts dollars to cents with `parseInt(amount) * 100`, losing cents for inputs like `25.50`.
2. Validation allows `0`, negative values, and non-numeric strings to proceed because the checks are incomplete.
3. The submit button is disabled when `balanceInCents < Number(amount)`, comparing cents to dollars.
4. The form stores an error but never clears it after a successful valid input.
5. The component uses array index as React keys for accounts, which can cause incorrect UI state if accounts reorder.
6. The account selector has no accessible label, making it hard for assistive tech users to understand.
7. The test only verifies that a button exists and does not cover amount conversion, validation, or submit payload.

## Strong Candidate Signals

- Spots the cents/dollars mismatch and the decimal parsing bug.
- Mentions validation should be explicit and shared with backend expectations.
- Notes accessible labeling, not just visual layout.
- Suggests behavior-focused tests around payload and invalid states.

## Acceptable Fix Direction

- Parse currency input carefully into cents.
- Reject blank, invalid, zero, and negative amounts.
- Compare `amountInCents` to `balanceInCents`.
- Clear stale errors on valid submit or input change.
- Use stable account ids as keys and label the select.
- Add tests for conversion, disabled state, and invalid input.

