# Review Test 01 Interviewer Guide

## Scenario

The candidate is reviewing a Fastify endpoint that returns recent account activity.

## Expected Red Flags

1. `customerId` is accepted from query string instead of being derived from the authenticated session, allowing a caller to request another customer's activity.
2. The route returns `internalAccountId`, exposing an internal identifier.
3. `limit` is parsed with `Number(...)` but not validated for `NaN`, negative values, zero, or excessive size.
4. `includePending` treats any provided value other than exactly `'false'` as true, including invalid values like `includePending=no`.
5. The repository builds SQL with string interpolation, creating SQL injection risk.
6. The route logs the full activity payload, including transaction descriptions and internal account ids.
7. The test only checks the happy path and does not cover authorization, bad query params, or exclusion of internal fields.

## Strong Candidate Signals

- Prioritizes the authorization issue and SQL injection risk first.
- Mentions that query params should be validated with a schema before use.
- Notices data minimization concerns, not just code style.
- Suggests deriving customer identity from auth context and parameterizing database queries.

## Acceptable Fix Direction

- Read `customerId` from authenticated request context.
- Validate query params with Zod.
- Clamp or cap `limit`.
- Use parameterized queries or ORM query builder.
- Map repository rows to a public DTO before returning.
- Remove sensitive payload logging.

