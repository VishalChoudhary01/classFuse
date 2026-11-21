# ClassFuse — Backend API + Database + Business Logic Specification
## Canonical Backend Contract and Relationship to Existing ClassFuse Documentation

**Status:** Implementation-ready backend contract  
**Product:** ClassFuse  
**Application:** Next.js  
**Platform:** Supabase Auth + PostgreSQL + RLS  
**Observability:** PostHog + Sentry  
**Core formatter:** Existing Tailwind engine + planned AST component formatter

---

# 1. Purpose

This is the canonical backend contract for ClassFuse. It connects the existing product/UX, formatter, backend-platform, and frontend-integration plans into concrete implementation responsibilities.

It defines:

- API routes
- request/response contracts
- validation
- business rules
- database tables
- relationships
- RLS/authorization
- service-layer responsibilities
- analytics events
- error codes
- rate limits
- frontend integration points
- migration and testing order

It does **not** replace the existing documents. It makes their relationships explicit.

---

# 2. Relationship to Existing Documentation

The ClassFuse plan is layered:

```text
Product / Brand / UX
        ↓
Formatter architecture
        ↓
Backend platform
        ↓
API + DB + business contracts
        ↓
Frontend integration
        ↓
Implementation + regression testing
```

## 2.1 Product / Brand / UX Master Plan

Defines:

- product positioning
- brand evolution
- landing page direction
- dashboard direction
- visual system
- motion language
- content strategy

It answers:

> What should ClassFuse become for the user?

This document answers:

> What backend contracts must exist to support that experience?

## 2.2 Safe Component Formatter Implementation Plan

Defines:

- AST parsing
- imports
- JSX
- attributes
- Motion
- objects
- arrays
- expressions
- printWidth
- Tailwind integration
- formatter regression testing

It answers:

> How does ClassFuse safely format source?

This document exposes that formatter through backend APIs and services.

## 2.3 Backend Platform Documentation

Defines:

- Supabase
- authentication
- profiles
- history
- saved documents
- analytics
- Sentry
- rate limiting
- admin

It answers:

> What platform capabilities surround the formatter?

This document turns those concepts into exact API/database/business contracts.

## 2.4 Frontend + Backend Integration Master Plan

Defines:

- Component mode
- Tailwind mode
- auth UI
- history UI
- saved UI
- settings
- loading/error/empty states
- frontend API service layer

It answers:

> What does the frontend call, and how should the user experience behave?

This document defines the server contract those screens consume.

---

# 3. Target Architecture

```text
                         USER
                           |
                           v
                    Next.js Frontend
                           |
                  typed client services
                           |
                           v
                    Next.js Server/API
                           |
       +-------------------+-------------------+
       |                   |                   |
      Auth             Formatter           User Data
       |                   |                   |
       |            +------+-------+      +----+----+
       |            |              |      |         |
       |        Component       Tailwind History   Saved
       |            |              |
       |            +------+-------+
       |                   |
       |               Formatter
       |                   |
       +-------------------+-------------------+
                           |
                        Supabase
                           |
             +-------------+-------------+
             |             |             |
            Auth        PostgreSQL     Storage
```

External observability:

```text
Next.js server
   ├── PostHog
   └── Sentry
```

---

# 4. Core Principles

1. The formatter remains independently testable.
2. API routes stay thin.
3. Authentication does not block guest formatting.
4. Authorization is enforced server-side and by RLS.
5. Analytics never blocks formatting.
6. History persistence never blocks formatting.
7. Existing Tailwind API behavior remains compatible.
8. Raw source is not sent to analytics/logging by default.
9. User ownership comes from the authenticated session, not request body.
10. New features are introduced one at a time with regression tests.

---

# 5. API Route Inventory

## Existing

```text
POST /api/format-tailwind
```

Must remain compatible with the current frontend.

## New formatter

```text
POST /api/format-component
```

## Account

```text
GET   /api/account
PATCH /api/account
```

## Settings

```text
GET   /api/settings
PATCH /api/settings
```

## History

```text
GET    /api/history
DELETE /api/history/:id
```

## Saved documents

```text
GET    /api/saved
POST   /api/saved
GET    /api/saved/:id
PATCH  /api/saved/:id
DELETE /api/saved/:id
```

## Admin

```text
GET /api/admin/overview
GET /api/admin/users
GET /api/admin/formatter
GET /api/admin/errors
```

---

# 6. Standard Error Contract

Use a consistent error structure for new APIs:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Unable to process this request."
  }
}
```

Standard codes:

```text
VALIDATION_ERROR
UNAUTHORIZED
FORBIDDEN
NOT_FOUND
RATE_LIMITED
PAYLOAD_TOO_LARGE
PARSER_ERROR
FORMAT_ERROR
FORMAT_TIMEOUT
DATABASE_ERROR
SERVICE_UNAVAILABLE
UNKNOWN_ERROR
```

The API must not return stack traces or sensitive internals to the browser.

---

# 7. Existing Tailwind API Contract

Endpoint:

```text
POST /api/format-tailwind
```

Current conceptual request:

```json
{
  "classes": "flex items-center gap-4",
  "removeDuplicates": true
}
```

Current response:

```json
{
  "output": "flex items-center gap-4",
  "removedCount": 0
}
```

Do not change the contract as part of component formatting.

The existing client function:

```text
sortTailwindClasses()
```

must continue to work.

---

# 8. Component Formatter API

Endpoint:

```text
POST /api/format-component
```

Authentication:

```text
optional
```

Guest formatting is allowed.

Request:

```json
{
  "code": "import {...}",
  "removeDuplicates": true
}
```

Future options:

```json
{
  "code": "...",
  "options": {
    "printWidth": 100,
    "removeDuplicates": true,
    "tailwindOrder": false
  }
}
```

Response:

```json
{
  "output": "...",
  "changes": {
    "imports": 3,
    "jsx": 8,
    "tailwind": 12,
    "expressions": 2
  }
}
```

---

# 9. Component Request Lifecycle

```text
POST /api/format-component
        |
        v
request ID
        |
        v
validate body
        |
        v
resolve guest/user identity
        |
        v
rate limit
        |
        v
formatComponent()
        |
        +--> imports
        +--> JSX
        +--> attributes
        +--> expressions
        +--> existing Tailwind engine
        |
        v
collect metrics
        |
        +--> PostHog
        +--> Sentry on failure
        |
        v
response
```

---

# 10. Account API

## GET /api/account

Authentication:

```text
required
```

Response:

```json
{
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "displayName": "User",
    "avatarUrl": null,
    "plan": "free"
  }
}
```

## PATCH /api/account

Request:

```json
{
  "displayName": "New Name",
  "avatarUrl": null
}
```

Rules:

- authenticated users only
- ownership comes from session
- never accept client-provided `user_id` as authority

---

# 11. Settings API

## GET /api/settings

Returns:

```json
{
  "data": {
    "defaultMode": "component",
    "printWidth": 100,
    "tailwindOrderEnabled": false,
    "removeDuplicatesEnabled": true,
    "theme": "system",
    "historyEnabled": false
  }
}
```

## PATCH /api/settings

Only allowed settings may be modified.

Validate all values before writing.

---

# 12. History API

## GET /api/history

Authentication:

```text
required
```

Use pagination.

Example:

```json
{
  "data": {
    "items": [
      {
        "id": "uuid",
        "mode": "component",
        "name": "ProductComparison.tsx",
        "inputChars": 18420,
        "outputChars": 17102,
        "durationMs": 182,
        "success": true,
        "createdAt": "..."
      }
    ],
    "nextCursor": null
  }
}
```

Do not automatically return raw source.

## DELETE /api/history/:id

Requirements:

- authenticated
- item belongs to current user
- RLS protects ownership

---

# 13. Saved Documents API

## GET /api/saved

Returns current user's saved documents.

## POST /api/saved

Request:

```json
{
  "name": "ProductComparison.tsx",
  "language": "tsx",
  "mode": "component",
  "source": "..."
}
```

Ownership is derived from the session.

## GET /api/saved/:id

Returns a document only when the current user is authorized.

## PATCH /api/saved/:id

May update allowed fields such as:

```text
name
source
```

Do not permit client overwrite of:

```text
user_id
created_at
```

## DELETE /api/saved/:id

Deletes only the current user's document.

---

# 14. Database Schema

## `profiles`

```text
id uuid primary key
display_name text
avatar_url text
plan text
role text default 'user'
created_at timestamptz
updated_at timestamptz
```

Relationship:

```text
auth.users.id → profiles.id
```

## `user_settings`

```text
id uuid primary key
user_id uuid unique
default_mode text
print_width integer
tailwind_order_enabled boolean
remove_duplicates_enabled boolean
theme text
history_enabled boolean
created_at timestamptz
updated_at timestamptz
```

## `formatter_runs`

```text
id uuid primary key
user_id uuid nullable
anonymous_id text nullable
mode text
input_chars integer
output_chars integer
duration_ms integer
success boolean
error_code text nullable
imports_changed integer default 0
jsx_changed integer default 0
tailwind_changed integer default 0
expressions_changed integer default 0
created_at timestamptz
```

## `saved_documents`

```text
id uuid primary key
user_id uuid
name text
language text
mode text
source text
created_at timestamptz
updated_at timestamptz
```

## Optional `analytics_events`

```text
id uuid primary key
user_id uuid nullable
anonymous_id text nullable
event_name text
properties jsonb
created_at timestamptz
```

Use this only if first-party event persistence is actually needed in addition to PostHog.

---

# 15. Database Relationships

```text
auth.users
     |
     v
profiles
     |
     +----------------------+
     |                      |
     v                      v
user_settings         saved_documents

profiles
     |
     v
formatter_runs

anonymous_id/user_id
     |
     v
analytics_events
```

---

# 16. RLS Rules

## Profiles

User can:

```text
SELECT own
UPDATE own
```

## Settings

User can:

```text
SELECT own
INSERT own
UPDATE own
```

## Formatter runs

User can read only own authenticated runs.

Anonymous rows can remain server-write only unless a future anonymous history feature explicitly needs them.

## Saved documents

User can:

```text
SELECT own
INSERT own
UPDATE own
DELETE own
```

The database must enforce ownership.

---

# 17. Ownership Rule

Never use this as the authorization source:

```json
{
  "userId": "client-provided-id"
}
```

Instead:

```text
request
 ↓
Supabase session
 ↓
authenticated user ID
 ↓
business logic
 ↓
database
```

---

# 18. Services

Recommended service modules:

```text
services/
├── formatter/
│   ├── tailwind.ts
│   └── component.ts
├── auth/
│   └── user.ts
├── history/
│   └── history.ts
├── saved/
│   └── saved.ts
├── settings/
│   └── settings.ts
├── analytics/
│   └── analytics.ts
├── usage/
│   └── usage.ts
└── admin/
    └── admin.ts
```

Existing project modules should be reused instead of duplicating functionality.

---

# 19. Service Responsibilities

## Tailwind service

Owns:

- normalization
- sorting
- `twMerge`
- removed count

## Component formatter service

Owns:

- AST
- imports
- JSX
- attributes
- expressions
- Motion through JSX
- Tailwind integration

## History service

Owns:

- retrieval
- pagination
- deletion

## Saved service

Owns:

- create
- read
- update
- delete
- ownership validation

## Settings service

Owns:

- defaults
- validation
- updates

## Analytics service

Owns:

- event formatting
- server-side event emission
- failure isolation

## Usage service

Owns:

- limits
- counters
- future plan entitlements

## Admin service

Owns:

- admin authorization
- aggregate metrics
- user metrics
- platform health data

---

# 20. Validation

Use schema validation for:

```text
formatTailwindRequest
formatComponentRequest
updateAccountRequest
updateSettingsRequest
createSavedDocumentRequest
updateSavedDocumentRequest
historyQuery
```

Validation happens before service logic.

---

# 21. Rate Limiting

Initial model:

```text
Guest
  ↓
strict

Authenticated
  ↓
higher

Paid later
  ↓
plan-defined
```

Candidate identity signals:

```text
anonymous_id
user_id
IP where appropriate
```

Also enforce:

```text
maximum input size
request frequency
format timeout
```

---

# 22. Input Limits

Expose configuration:

```text
MAX_COMPONENT_INPUT_CHARS
MAX_TAILWIND_INPUT_CHARS
MAX_REQUEST_BODY_BYTES
FORMAT_TIMEOUT_MS
```

Do not scatter numeric constants across the codebase.

Actual production values must come from load testing.

---

# 23. Analytics Events

Core:

```text
landing_viewed
dashboard_opened
format_started
format_succeeded
format_failed
mode_changed
copy_clicked
save_started
save_succeeded
save_failed
signup_started
signup_completed
login_completed
logout_completed
history_opened
history_deleted
saved_opened
saved_deleted
settings_updated
```

Safe formatter properties:

```text
mode
inputChars
outputChars
durationMs
success
errorCode
importsChanged
jsxChanged
tailwindChanged
expressionsChanged
formatterVersion
appVersion
```

Never send raw source to analytics.

---

# 24. Error Monitoring

Sentry context should include:

```text
requestId
mode
route
formatterVersion
appVersion
userId when appropriate
```

Do not attach source code by default.

---

# 25. Request ID

Each API request should have a unique identifier:

```text
CF-8A32F1
```

Use it in:

```text
server logs
Sentry
formatter metrics
optional response header
```

This enables cross-system diagnosis without storing source.

---

# 26. Frontend Integration Mapping

## Tailwind

```text
Formatter.tsx
  ↓
sortTailwindClasses()
  ↓
POST /api/format-tailwind
```

## Component

```text
Formatter.tsx
  ↓
formatComponent()
  ↓
POST /api/format-component
```

## History

```text
History UI
  ↓
getHistory()
  ↓
GET /api/history
```

## Save

```text
Save dialog
  ↓
saveDocument()
  ↓
POST /api/saved
```

## Settings

```text
Settings UI
  ↓
getSettings()
updateSettings()
  ↓
/api/settings
```

---

# 27. Frontend State Contracts

## Auth

```text
unknown
guest
authenticated
error
```

## Formatter

```text
empty
ready
formatting
success
error
```

## Save

```text
idle
saving
saved
error
```

## History

```text
loading
ready
empty
error
```

The frontend document maps these states to UI.

---

# 28. Error-to-UX Contract

```text
VALIDATION_ERROR
→ Check your input.

PARSER_ERROR
→ Couldn't parse this component.

RATE_LIMITED
→ You've reached the current formatting limit.

PAYLOAD_TOO_LARGE
→ This component is too large to format.

FORMAT_TIMEOUT
→ Formatting took too long.

UNAUTHORIZED
→ Please sign in.

FORBIDDEN
→ You don't have permission.

NOT_FOUND
→ We couldn't find that item.

SERVICE_UNAVAILABLE
→ Formatting is temporarily unavailable.

UNKNOWN_ERROR
→ Something went wrong. Try again.
```

---

# 29. API and Frontend Separation

Frontend should use typed client functions:

```text
app/lib/api/
├── formatter.ts
├── auth.ts
├── history.ts
├── saved.ts
└── settings.ts
```

Components should not contain random fetch/database logic.

Recommended:

```ts
const result = await formatComponent(code);
```

instead of:

```ts
fetch("/api/format-component", ...)
```

scattered across multiple components.

---

# 30. Auth Flow

```text
Guest
 ↓
Formatter available
 ↓
Click Save
 ↓
Auth prompt
 ↓
Login/signup
 ↓
session
 ↓
return to formatter
 ↓
continue Save
```

The current component/input must not be lost through login.

---

# 31. Guest Formatter Flow

```text
Landing
 ↓
Open ClassFuse
 ↓
anonymous ID
 ↓
Formatter
 ↓
Validate
 ↓
Rate limit
 ↓
Format
 ↓
Analytics
 ↓
Output
 ↓
Copy
```

No account is required.

---

# 32. Authenticated Formatter Flow

```text
Authenticated user
 ↓
Formatter
 ↓
Validate
 ↓
Session/user
 ↓
Rate limit
 ↓
Format
 ↓
formatter run metadata
 ↓
Analytics
 ↓
Output
```

Save is explicit.

---

# 33. History Flow

```text
Format succeeds
 ↓
formatter_runs metadata
 ↓
History available
```

Do not save full source automatically.

---

# 34. Save Flow

```text
User clicks Save
 ↓
Authentication check
 ↓
Save dialog
 ↓
POST /api/saved
 ↓
authorization
 ↓
RLS
 ↓
saved_documents
 ↓
Saved ✓
```

---

# 35. Admin Flow

```text
/admin
 ↓
authenticate
 ↓
requireAdmin()
 ↓
aggregate/query
 ↓
return metrics
```

Normal users receive:

```text
403 FORBIDDEN
```

---

# 36. Migration Order

```text
001_profiles
002_user_settings
003_formatter_runs
004_saved_documents
005_analytics_events (only if needed)
006_roles
007_usage_daily (when needed)
```

Migrations live in source control.

---

# 37. Testing Matrix

Each new backend feature gets:

```text
unit test
service test
API test
authorization test
error test
frontend integration test
```

Formatter also gets:

```text
golden fixtures
idempotency
invalid input
large input
performance
```

---

# 38. Regression Rule

Every new formatter/backend feature must run:

```text
new tests
+
all existing Tailwind tests
+
existing API tests
+
existing frontend flow tests
```

If any existing test breaks:

```text
stop
fix regression
rerun
continue only when green
```

---

# 39. Security Test Matrix

Required before production:

```text
User A cannot read User B history
User A cannot edit User B saved document
Guest cannot access protected routes
Normal user cannot access admin
Service key never reaches client
Malformed request rejected
Oversized request rejected
Rate limit enforced
Expired session handled
RLS blocks cross-user access
```

---

# 40. Performance Test Matrix

Component formatter sizes:

```text
1 KB
10 KB
50 KB
100 KB
250 KB
500 KB
```

Measure:

```text
parse time
format time
memory
API latency
failure rate
```

Use the data to define final production limits.

---

# 41. Staging and Production

Environments:

```text
local
staging
production
```

New:

```text
component_formatter
history
saved_documents
```

can be enabled in staging first using feature flags.

---

# 42. Release Sequence

```text
Release 1
Backend foundation
 ↓
Release 2
Authentication
 ↓
Release 3
Observability
 ↓
Release 4
Component formatter
 ↓
Release 5
History
 ↓
Release 6
Saved workspace
 ↓
Release 7
Settings
 ↓
Release 8
Admin
 ↓
Release 9
Landing/product positioning
```

The exact formatter implementation order remains governed by the separate formatter implementation document.

---

# 43. Cross-Document Dependency Map

```text
Product / Brand / UX
        ↓
defines user-facing goals
        ↓
Formatter Plan
        ↓
defines formatting behavior
        ↓
Backend Platform Plan
        ↓
defines infrastructure
        ↓
THIS API/DB/BUSINESS CONTRACT
        ↓
defines exact server boundaries
        ↓
Frontend + Backend Integration Plan
        ↓
defines how UI consumes those boundaries
        ↓
Implementation
        ↓
Regression testing
```

No document should silently override another.

If two documents conflict, resolve the conflict explicitly before coding.

---

# 44. Implementation Checklist

## Backend foundation

```text
[ ] Supabase project
[ ] environment variables
[ ] browser/server/admin clients
[ ] migrations
```

## Auth

```text
[ ] signup
[ ] login
[ ] logout
[ ] auth callback
[ ] session handling
[ ] verification/reset
```

## Database

```text
[ ] profiles
[ ] user_settings
[ ] formatter_runs
[ ] saved_documents
[ ] roles
[ ] analytics_events if required
```

## Security

```text
[ ] RLS
[ ] validation
[ ] authorization
[ ] rate limits
[ ] input size limits
[ ] timeouts
```

## Formatter

```text
[ ] existing Tailwind unchanged
[ ] component endpoint
[ ] AST formatter integration
[ ] metrics
[ ] errors
```

## User platform

```text
[ ] history API
[ ] saved API
[ ] settings API
[ ] account API
```

## Observability

```text
[ ] PostHog
[ ] Sentry
[ ] request IDs
[ ] formatter version
```

## Admin

```text
[ ] admin auth
[ ] overview
[ ] users
[ ] formatter metrics
[ ] errors
```

---

# 45. Definition of Done

The backend platform is ready when:

- existing Tailwind endpoint remains compatible
- component formatter endpoint works
- auth works
- sessions work
- RLS protects user data
- history works
- saved documents work
- settings work
- rate limits work
- analytics works
- Sentry captures failures
- APIs have stable validation/error contracts
- frontend service functions map cleanly to APIs
- formatter remains independent of persistence
- existing formatter regression suite remains green
- security tests pass
- performance limits are documented
- staging validation passes

---

# 46. Final Relationship Rule

ClassFuse has one core engine and multiple platform layers around it:

```text
                PURE FORMATTER
                     |
          +----------+----------+
          |                     |
       Tailwind             Component
          |                     |
          +----------+----------+
                     |
                  API layer
                     |
          +----------+----------+
          |          |          |
         Auth      Usage    Analytics
          |
       Supabase
          |
       History
       Saved
       Settings
```

The frontend then consumes those capabilities through typed API/service functions.

The formatter remains the center of the product; authentication, history, analytics, and admin become supporting platform services rather than dependencies that complicate the basic paste → format → copy workflow.
