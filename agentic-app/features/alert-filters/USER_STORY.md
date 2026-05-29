# AG-A301: Filter And Mark Alerts

## Story

As an online banking customer, I want to focus on unread alerts and mark them as read so that I can keep track of what still needs attention.

## Background

The dashboard already renders alerts and has filter buttons. The unread filter does not currently change the list, and the heading does not show unread count.

## Acceptance Criteria

- The heading shows the unread count in the format `Alerts (2 unread)`.
- Selecting the `Unread` filter shows only unread alerts.
- Selecting `All` shows all alerts.
- The `Mark read` button calls `onMarkRead` with the selected alert id.
- Read alerts should not show a `Mark read` button.
- Do not use `any`.

## Test Notes

Run:

```bash
pnpm --dir agentic-app test src/components/AlertList.test.tsx
```
