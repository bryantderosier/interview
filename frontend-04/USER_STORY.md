# FE-104: Display Card Status Labels

## Story

As an online banking customer, I want each debit card status to be displayed in plain language so that I can quickly understand whether a card is ready to use.

## Background

The card list already renders card names and masked numbers. Card status values come from typed API data, but the UI currently shows raw status codes.

## Acceptance Criteria

- A card with status `active` shows `Ready to use`.
- A card with status `locked` shows `Locked`.
- A card with status `pending_activation` shows `Needs activation`.
- The status text is rendered inside the existing status badge.

## Implementation Notes

- Complete the TODO in `src/lib/getCardStatusLabel.ts`.
- Keep status values defined by `src/types.ts`.
- Do not change the card data.
- Do not use `any`.

## Test Notes

Run:

```bash
pnpm test
```

The relevant tests are in:

- `src/lib/getCardStatusLabel.test.ts`
- `src/components/CardList.test.tsx`

## Interviewer Notes

Expected coding time is 5-10 minutes.

Look for:

- Clear handling of a TypeScript union.
- Simple mapping logic.
- No duplicated label logic in the React component.

Follow-up questions:

- How would you make this exhaustive if another card status is added?
- Where would localization fit?
- How would visual badge styles map to these statuses?

