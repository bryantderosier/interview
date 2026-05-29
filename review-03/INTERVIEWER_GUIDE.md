# Review Test 03 Interviewer Guide

## Scenario

The candidate is reviewing a client module that fetches customer profile preferences and caches them.

## Expected Red Flags

1. The API response is cast with `as Preferences` instead of being validated at runtime, despite crossing a network boundary.
2. The cache key is global (`preferences`) and does not include the customer id, so one customer's preferences can be returned for another customer.
3. Failed HTTP responses are not checked; `response.json()` is called even for `401`, `404`, or `500`.
4. The function swallows all errors and returns default preferences, hiding real outages and potentially showing incorrect opt-in state.
5. The request URL interpolates `customerId` without `encodeURIComponent`, which can break the route or change query semantics.
6. Preferences are cached forever with no expiry or invalidation, creating stale data risk.
7. The test mocks a perfect API response only and does not cover invalid payloads, non-OK responses, cache isolation, or fallback behavior.

## Strong Candidate Signals

- Prioritizes cross-customer cache leakage and swallowed errors.
- Mentions Zod or equivalent runtime validation at the API boundary.
- Understands that defaults can be dangerous for customer communication preferences.
- Suggests tests around customer-specific cache keys and error paths.

## Acceptable Fix Direction

- Validate JSON with a schema before returning it.
- Use a customer-specific cache key.
- Check `response.ok` and surface or classify errors intentionally.
- Avoid silent fallback for sensitive preferences.
- Encode URL path or query values.
- Add cache expiry or invalidation.

