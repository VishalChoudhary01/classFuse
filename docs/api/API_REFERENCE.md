# ClassFuse API reference

**Base URL:** current Next.js application origin  
**Implementation:** src/app/api  
**Last reviewed:** 25 November 2026

This reference lists routes currently present in the branch. Request details are authoritative only where the route and client code implement them. The formatter single-workspace UI refactor does not remove the existing legacy Tailwind endpoint unless a separate deprecation is approved.

## 1. Access categories

- Public: no authenticated session required.
- Active user: Auth.js session plus active MongoDB application profile/sessionVersion.
- Admin: active session and server-side requireAdmin().
- Auth callback: handled by Auth.js provider/handler configuration.

Errors should use an appropriate HTTP status. Do not return passwords, token hashes, MongoDB internals, or other private account data.

## 2. Formatter

### POST /api/format-component

**Access:** Public; formatting does not require an authenticated user.  
**Runtime:** Node.js  
**Primary client:** src/app/tool/FormatterClient.js

This is the only formatting endpoint called by the current /tool workspace. Source edits and changes to the parser or Tailwind options automatically trigger this endpoint after the client-side 300 ms debounce.

Request:

~~~json
{
  "code": "complete JSX or TSX component source",
  "parser": "jsx",
  "sortEnabled": false,
  "removeDuplicates": false
}
~~~

Request validation:

| Field | Type | Rule |
|---|---|---|
| code | string | Required; maximum 160,000 characters |
| parser | string | jsx or tsx; defaults to jsx |
| sortEnabled | boolean | Optional; defaults to false |
| removeDuplicates | boolean | Optional; defaults to false and is effective only when sortEnabled is true |

The full JSON request body is limited to 512 KiB. The route returns an empty successful result for empty/whitespace-only source. Responses use Cache-Control: no-store.

Success response:

~~~json
{
  "output": "complete formatted source",
  "classCount": 12,
  "removedCount": 0,
  "changes": {
    "classAttributesCompacted": 0,
    "templateLiteralsCompacted": 0,
    "templateQuasisCompacted": 0,
    "skippedDynamicAttributes": 0,
    "skippedUnsafeAttributes": 0,
    "staticClassSegmentsSorted": 0,
    "duplicatesRemoved": 0,
    "skippedUnsafeSegments": 0,
    "importsCompacted": 0
  }
}
~~~

classCount is computed from supported AST-discovered class/className values in the final output. removedCount reports Tailwind conflicts/duplicates removed by the optional tailwind-merge pass. The changes object reports which safe formatting operations were applied or skipped.

Error responses:

| HTTP | Code | Meaning |
|---|---|---|
| 400 | INVALID_REQUEST | Malformed JSON, missing/non-string code, or invalid option type |
| 400 | UNSUPPORTED_PARSER | Parser value is not jsx or tsx |
| 413 | SOURCE_TOO_LARGE | Source exceeds 160,000 characters or raw body exceeds 512 KiB |
| 422 | INVALID_COMPONENT_SYNTAX | Source is invalid for the selected JSX/TSX parser; line/column are included when available |
| 500 | COMPONENT_FORMAT_FAILED | Unexpected formatting pipeline failure |

**JSX/TSX mismatch behavior:** If JSX parsing fails but the same source parses as TSX, the API returns 422 with a message telling the user to select TSX. It does not change the parser automatically and does not return partial output. The browser keeps the original source. When the user switches to TSX, the client invalidates/aborts prior work, clears stale formatted output and diagnostics, keeps the source and current Tailwind preferences, and submits a new request using parser=tsx. Switching back to JSX follows the same non-destructive behavior.

**Failure boundary:** Formatting never executes pasted source. On a failure, the API does not return partial transformed source; the client retains the source input and shows the returned error.

### Formatter pipeline notes

- JSX is parsed using Babel's JSX plugin; TSX uses Babel's JSX and TypeScript plugins.
- Safe static whitespace inside supported class/className values is normalized on every format request.
- Tailwind sorting is optional and processes safe static values/template quasis only.
- Duplicate/conflict cleanup is optional and requires sorting. The twMerge pass resolves conflicts in source order before each segment is sorted.
- Prettier formats the complete source using the Babel parser for JSX and Babel TypeScript parser for TSX. The Babel and Estree Prettier plugins are explicitly registered for serverless execution.
- The Tailwind v4 sorter reads src/app/globals.css; next.config.mjs traces this stylesheet into the /api/format-component function bundle.

### POST /api/format-tailwind

**Access:** Public  
**Status:** Legacy compatibility route; not called by the current /tool workspace.

Request:

~~~json
{
  "classes": "multiline classes or supported markup",
  "removeDuplicates": false
}
~~~

Success:

~~~json
{
  "output": "formatted result",
  "removedCount": 0
}
~~~

Keep this route's compatibility contract separate from the primary complete-component formatter. Do not wire it back into the current /tool client as a second formatter mode without an explicit product decision.

## 3. Authentication

### GET /api/auth/config

**Access:** Public

Returns provider availability booleans for GitHub and Google based on the server environment. It must not expose OAuth client secrets.

### POST /api/auth/register

**Access:** Public; rate-limited.

Creates an email/password account, application profile, Argon2id credential record, and email-verification action token. Sends a verification email. Responses intentionally avoid confirming whether an address already exists.

Input includes name, email, and password. Validation currently requires a valid email, name length 2–80, password minimum 12 characters and maximum 1024 UTF-8 bytes. Request body maximum is 8 KiB.

### POST /api/auth/forgot-password

**Access:** Public; rate-limited.

Accepts an email address. Uses a generic accepted response to avoid account enumeration. If a verified account exists, it creates a reset token and sends a reset email.

### POST /api/auth/resend-verification

**Access:** Public; rate-limited.

Accepts an email address and may issue a new verification link for an unverified account. Response uses a generic message.

### POST /api/auth/reset-password

**Access:** Public with a valid action token; rate-limited.

Accepts token and new password. Password must be at least 12 characters and within the configured UTF-8 byte limit. Token is purpose-scoped, unexpired, and single-use. A successful reset increments the profile sessionVersion, invalidating existing sessions.

### GET /api/auth/verify-email

**Access:** Public token callback.

Consumes a verify-email token, marks the Auth.js user email as verified, updates app_profiles verification timestamp, and redirects to the login modal state.

### /api/auth/[...nextauth]

Auth.js handler for configured provider callbacks, credentials sign-in, session, signout, and related Auth.js actions.

## 4. User history

All user history endpoints require an active authenticated user and derive owner identity from the server session.

### GET /api/history

Returns the current user's latest saved history records and quota metadata. Formatted source may be excluded from the list response to keep it compact.

Response shape includes items and:

~~~json
{
  "quota": {
    "used": 1,
    "limit": 5,
    "remaining": 4
  }
}
~~~

### POST /api/history

Accepts:

~~~json
{
  "originalInput": "source before formatting",
  "formattedOutput": "formatted source",
  "options": {
    "mode": "component",
    "parser": "jsx",
    "sortEnabled": false,
    "removeDuplicates": false
  },
  "removedCount": 0
}
~~~

Compatibility: records without options.mode are treated as legacy Tailwind records. The server validates mode/parser and computes component class counts using the AST parser. The five-record limit is enforced by a unique user/slot index and insert retry, not count-then-insert.

### GET /api/history/:id

Returns a full record only when it belongs to the authenticated user.

### DELETE /api/history/:id

Deletes only the authenticated user's matching record.

## 5. User testimonials

### GET /api/testimonials

**Access:** Public.

Returns only records with status approved, attributionConsent true, and withdrawnAt null. Private moderation metadata and owner email are not exposed.

### POST /api/testimonials

**Access:** Active user.

Creates a testimonial owned by the current profile. Content constraints are 20–1,200 characters. A new record starts pending. Attribution data is stored only with explicit attribution consent.

### GET /api/testimonials/me

**Access:** Active user.

Returns the authenticated user's own testimonial/moderation status.

### PATCH /api/testimonials/:id

**Access:** Active user, owner-only.

Updates the authenticated user's own non-withdrawn testimonial. Editing returns it to pending review and resets review metadata.

### DELETE /api/testimonials/:id

**Access:** Active user, owner-only.

Withdraws the user's own testimonial and removes it from public eligibility.

## 6. Admin APIs

All routes below require requireAdmin() server-side. A normal authenticated user receives 403; an unauthenticated/inactive user receives 401 according to the route guard.

### GET /api/admin/overview

Returns aggregate profile, history, and testimonial metrics. Current windows:

- New users: rolling seven days.
- Recent sign-ins: rolling 30 days based on the profile's lastLoginAt field (not DAU/MAU and not login-event count).
- Saved histories: rolling seven days.

### GET /api/admin/users

Searches and filters users by status/role with pagination. Returns summary/data-quality fields and activity counts where available.

### GET /api/admin/users/:id

Returns user detail and related account/activity metadata.

### PATCH /api/admin/users/:id

Accepts an allowed account status (active or suspended). Self-change restrictions and optimistic concurrency checks are enforced server-side. Session version invalidation blocks prior sessions after status change.

### DELETE /api/admin/users/:id

Requires explicit deletion confirmation. Deletes the selected account's data according to repository cleanup logic and audits the operation.

### GET /api/admin/history

Searchable, paginated global history list with owner metadata.

### GET /api/admin/history/:id

Returns global history detail to admin.

### DELETE /api/admin/history/:id

Deletes a global history record and records an audit event.

### GET /api/admin/testimonials

Returns a filterable, searchable, paginated moderation queue.

### PATCH /api/admin/testimonials/:id

Accepts moderation status (approve/reject/hide as supported by repository) and optional moderation note. The action records reviewer/time and an audit entry.

### DELETE /api/admin/testimonials/:id

Deletes a testimonial and records an audit event.

## 7. Common security rules

- Owner IDs come from the authenticated profile, not request JSON.
- Admin role checks occur inside the server route.
- Public testimonial serialization filters approved+consented+not withdrawn records.
- Source text and formatted output are size-limited on formatter/history endpoints.
- Action tokens are random, hashed at rest, purpose-scoped, expiry-checked, and single-use.
- Generic registration/forgot-password messages reduce account enumeration.
- Do not expose raw MongoDB error messages or internal stack traces to clients.

## 8. Route inventory

| Route | Methods |
|---|---|
| /api/format-component | POST |
| /api/format-tailwind | POST (legacy) |
| /api/auth/config | GET |
| /api/auth/register | POST |
| /api/auth/forgot-password | POST |
| /api/auth/resend-verification | POST |
| /api/auth/reset-password | POST |
| /api/auth/verify-email | GET |
| /api/auth/[...nextauth] | Auth.js handler |
| /api/history | GET, POST |
| /api/history/:id | GET, DELETE |
| /api/testimonials | GET, POST |
| /api/testimonials/me | GET |
| /api/testimonials/:id | PATCH, DELETE |
| /api/admin/overview | GET |
| /api/admin/users | GET |
| /api/admin/users/:id | GET, PATCH, DELETE |
| /api/admin/history | GET |
| /api/admin/history/:id | GET, DELETE |
| /api/admin/testimonials | GET |
| /api/admin/testimonials/:id | PATCH, DELETE |
