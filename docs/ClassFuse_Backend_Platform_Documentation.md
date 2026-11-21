# ClassFuse Backend Platform Documentation
## Backend Foundation, Auth, History, Analytics, Observability, Security, and Frontend Integration Contract

**Document type:** Backend architecture and implementation blueprint  
**Product:** ClassFuse  
**Current application:** Next.js frontend + Next.js API formatter routes  
**Recommended platform foundation:** Supabase + Next.js server/API layer  
**Primary objective:** Evolve ClassFuse from a stateless formatter into a secure, observable, user-aware platform without breaking the existing formatter or forcing authentication on basic formatting.

---

# 1. Executive Architecture

ClassFuse should remain a **single Next.js application** for the current stage.

Do not create a separate backend application yet.

The architecture should become:

```text
                         CLASSFUSE
                            |
              +-------------+-------------+
              |                           |
          Next.js UI                 Next.js Server
              |                           |
              |                  +--------+---------+
              |                  |        |         |
              |                Auth    Formatter  Platform
              |                  |        |         |
              |                  |        |      Analytics
              |                  |        |      Rate limit
              |                  |        |      Validation
              |                  |        |         |
              +------------------+--------+---------+
                                       |
                                    Supabase
                                       |
                       +---------------+---------------+
                       |               |               |
                     Auth          PostgreSQL        Storage
                       |               |
                   identities      application data
```

External observability:

```text
Next.js / Server
       |
       +---- Product Analytics → PostHog
       |
       +---- Errors / Performance → Sentry
```

The formatter itself remains independent:

```text
formatComponent()
formatTailwind()
```

must be testable without an authenticated user, database, or analytics service.

---

# 2. Current System Baseline

The existing ClassFuse formatter is primarily a Tailwind formatter.

Current flow:

```text
Frontend Formatter
    ↓
normalizeClasses()
    ↓
sortTailwindClasses()
    ↓
POST /api/format-tailwind
    ↓
formatMarkup()
    ↓
formatClassValue()
    ↓
Tailwind sorter
    ↓
optional twMerge()
    ↓
JSON response
    ↓
OutputEditor
```

The backend expansion must preserve:

- `/api/format-tailwind`
- current request/response contract
- Tailwind sorting
- duplicate/conflict removal behavior
- current dashboard behavior
- current anonymous formatter experience

The platform layer is additive.

---

# 3. Backend Goals

## 3.1 Immediate goals

Build:

- authentication
- user profiles
- sessions
- anonymous usage identity
- formatter run tracking
- error monitoring
- product analytics
- rate limiting
- user history
- saved documents
- user settings
- protected admin area

## 3.2 Non-goals for the first backend release

Do not build yet:

- microservices
- Kubernetes
- separate Node backend
- custom authentication
- custom analytics engine
- custom billing engine
- team workspaces
- enterprise SSO
- real-time collaboration

These can be added later when real product usage justifies them.

---

# 4. Technology Decisions

| Responsibility | Technology |
|---|---|
| Application | Next.js |
| Server/API | Next.js Route Handlers / Server Components |
| Authentication | Supabase Auth |
| Database | Supabase PostgreSQL |
| Authorization | PostgreSQL Row Level Security |
| Storage | Supabase Storage later if needed |
| Product analytics | PostHog |
| Error monitoring | Sentry |
| Formatter | Existing ClassFuse + new AST formatter |
| Tailwind | Existing Tailwind sorter + `twMerge` |
| Rate limiting | Redis-compatible service or platform-native rate limiter |
| Deployment | Existing Next.js deployment |

### Why Supabase

Supabase provides the platform foundation around PostgreSQL:

- Auth
- Postgres
- Row Level Security
- Storage
- server/client integration

This avoids building and maintaining separate identity, database, and authorization infrastructure at the current ClassFuse stage.

---

# 5. Core Architectural Principle

## Formatting and platform services must remain separate

The formatter should not know about:

- users
- cookies
- sessions
- database rows
- analytics
- billing

Instead:

```text
HTTP request
    ↓
validation
    ↓
authentication/identity
    ↓
rate limit
    ↓
formatter
    ↓
analytics
    ↓
response
```

The formatter itself remains:

```ts
formatComponent(source, options)
formatTailwindValue(value, options)
```

This allows:

```text
unit test
CLI later
VS Code extension later
API
dashboard
```

to all use the same formatting core.

---

# 6. Environment Configuration

Use server/client separation.

Recommended variables:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

SUPABASE_SERVICE_ROLE_KEY

POSTHOG_KEY
POSTHOG_HOST

SENTRY_DSN

RATE_LIMIT_URL
RATE_LIMIT_TOKEN
```

Rules:

- `NEXT_PUBLIC_*` values may be available to the browser when intended.
- service-role/secret keys must remain server-side.
- analytics secrets must remain server-side.
- never put the Supabase service-role key into client code.
- never expose database secrets through `NEXT_PUBLIC_*`.

---

# 7. Supabase Project Setup

Create one Supabase project for the application.

Enable:

```text
Auth
Database
Row Level Security
Storage only when needed
```

Do not create separate databases for development features yet.

Recommended environments later:

```text
local
staging
production
```

If the product is still early, one production Supabase project plus a separate staging project is enough.

---

# 8. Supabase Client Architecture

Use separate clients:

```text
lib/supabase/
    browser.ts
    server.ts
    admin.ts
```

### Browser client

Used by client components when direct Supabase client functionality is needed.

### Server client

Used by:

- Server Components
- Route Handlers
- server-side application logic

It uses the current authenticated session/cookies.

### Admin client

Used only on the server for privileged operations.

Examples:

- admin dashboard queries
- internal maintenance
- system actions

The admin/service-role key must never reach the browser.

---

# 9. Authentication Architecture

Authentication has three states:

```text
Guest
    ↓
Authenticated user
    ↓
Admin user
```

## Guest

Can:

- use Tailwind formatter
- use Component formatter
- copy output
- optionally receive anonymous usage tracking

Cannot:

- access protected history
- access saved documents
- access settings
- access admin

## Authenticated

Can:

- use all formatter features
- access history
- save documents
- manage preferences
- manage account

## Admin

Can:

- view platform metrics
- inspect usage metadata
- inspect error metrics
- manage platform-level operations

Admin must be an explicit authorization role, not simply “any authenticated user.”

---

# 10. Authentication Rollout

Initial auth should be simple.

Recommended first methods:

```text
Email + password
```

Optionally:

```text
Google
```

Later:

```text
GitHub
Magic link
```

Do not ship many authentication providers simultaneously.

---

# 11. Auth Routes

Suggested structure:

```text
app/
  auth/
    login/
      page.tsx

    signup/
      page.tsx

    callback/
      route.ts

    logout/
      route.ts
```

The exact structure can match the current project conventions.

---

# 12. Session Handling

The browser should not manually manage access tokens as application state.

Use server-aware cookie sessions.

Concept:

```text
login
  ↓
Supabase Auth
  ↓
session cookie
  ↓
Next.js server
  ↓
get current user
```

The frontend can ask the server for the current authenticated user when required.

---

# 13. User Database Model

Supabase Auth owns identity.

ClassFuse owns application profile.

## `profiles`

```sql
profiles
--------
id uuid primary key
display_name text
avatar_url text
plan text
created_at timestamptz
updated_at timestamptz
```

`id` maps to the authenticated Supabase user.

Do not duplicate passwords or authentication credentials into `profiles`.

---

# 14. User Settings

Create:

```text
user_settings
```

Suggested fields:

```text
id
user_id
default_mode
print_width
tailwind_order_enabled
remove_duplicates_enabled
theme
history_enabled
created_at
updated_at
```

Example:

```json
{
  "default_mode": "component",
  "print_width": 100,
  "tailwind_order_enabled": false,
  "remove_duplicates_enabled": true
}
```

Keep these settings separate from formatter implementation code.

---

# 15. Anonymous Identity

ClassFuse should remain usable without login.

On first visit, create a first-party anonymous identifier:

```text
anonymous_id
```

Store it in a secure cookie.

Do not store source code inside the anonymous identifier.

The anonymous identity exists for:

- usage measurement
- conversion analysis
- rate limiting
- anonymous session correlation

---

# 16. Anonymous-to-Account Conversion

Recommended flow:

```text
Guest
  ↓
uses formatter
  ↓
copies result
  ↓
uses again
  ↓
opens History
  ↓
"Sign in to keep history"
  ↓
account created
```

Authentication should be introduced at the moment it provides value.

Do not force:

```text
Landing
  ↓
Sign up
  ↓
Formatter
```

as the only path.

---

# 17. Session Model

Do not build a custom `sessions` table unless a real requirement appears.

Use Supabase Auth session handling.

Application tables should reference:

```text
user_id
```

when persistent ownership is needed.

---

# 18. Formatter Run History

Create:

```text
formatter_runs
```

Purpose:

- recent activity
- usage statistics
- formatter performance analysis
- future history UI

Suggested schema:

```sql
formatter_runs
--------------
id uuid primary key
user_id uuid null
anonymous_id text null
mode text
input_chars integer
output_chars integer
duration_ms integer
success boolean
error_code text null
imports_changed integer default 0
jsx_changed integer default 0
tailwind_changed integer default 0
expressions_changed integer default 0
created_at timestamptz
```

Do not store full source by default.

---

# 19. Why Formatter Runs Should Not Automatically Store Source

ClassFuse handles potentially private developer code.

Users may paste:

- private components
- internal product code
- unreleased features
- proprietary UI
- company logic

Therefore:

### Automatically retain

```text
metadata
usage statistics
performance
success/failure
change counts
```

### Do not automatically retain

```text
full input source
full output source
```

unless the user has explicitly chosen to save it.

---

# 20. Saved Documents

Create:

```text
saved_documents
```

Suggested schema:

```sql
saved_documents
---------------
id uuid primary key
user_id uuid not null
name text
language text
mode text
source text
created_at timestamptz
updated_at timestamptz
```

This table is user-owned content.

It must have strict RLS.

---

# 21. History vs Saved

These are different concepts.

### History

```text
What did I format recently?
```

Primarily metadata.

### Saved

```text
I want to keep this component.
```

Contains actual source.

Dashboard navigation can eventually be:

```text
Formatter
History
Saved
Settings
```

---

# 22. Row Level Security

All user-owned tables should use RLS.

Examples:

```text
profiles
user_settings
formatter_runs
saved_documents
```

A user's rows must be accessible only to that user unless an explicit server/admin policy allows otherwise.

Conceptual rule:

```text
authenticated user
      ↓
auth.uid()
      ↓
row.user_id
```

must match for user-owned operations.

Never rely solely on frontend filtering.

---

# 23. Admin Authorization

Create a simple role model.

For example:

```text
profiles
    role
```

with:

```text
user
admin
```

Later:

```text
owner
support
analyst
```

For now:

```text
user
admin
```

is enough.

Admin routes must verify the role server-side.

---

# 24. Product Analytics Architecture

Use a product analytics platform rather than building charts from scratch.

Recommended:

```text
PostHog
```

Track events such as:

```text
landing_viewed
dashboard_opened

format_started
format_succeeded
format_failed

mode_changed
component_mode_used

copy_clicked

signup_started
signup_completed
login_completed

history_opened
history_saved
history_deleted
```

Do not track full source code as event properties.

---

# 25. Server-Side Formatter Analytics

The server should produce authoritative formatter events.

For each formatting request:

```text
request
 ↓
start timer
 ↓
format
 ↓
success/failure
 ↓
measure
 ↓
event
 ↓
response
```

Suggested event payload:

```json
{
  "mode": "component",
  "inputChars": 18420,
  "outputChars": 17102,
  "durationMs": 182,
  "success": true,
  "changes": {
    "imports": 4,
    "jsx": 8,
    "tailwind": 13,
    "expressions": 3
  }
}
```

Never put the full source code into analytics.

---

# 26. Analytics Identity

Use:

```text
anonymous_id
```

for guests.

Use:

```text
user_id
```

for authenticated users.

When a guest signs up, the analytics identity can be associated with the authenticated account where appropriate.

The purpose is to measure:

```text
anonymous usage
    ↓
signup
    ↓
repeat usage
```

without requiring authentication at the start.

---

# 27. Error Monitoring

Use:

```text
Sentry
```

for:

- formatter exceptions
- parser errors
- API exceptions
- frontend crashes
- slow server operations
- unexpected production failures

This is separate from product analytics.

### Product analytics asks:

> What did users do?

### Error monitoring asks:

> What broke?

---

# 28. Request IDs

Every formatter API request should receive a request ID.

Example:

```text
CF-8A32F1
```

Use it in:

- logs
- Sentry metadata
- server events
- response headers when useful

This allows debugging without storing source code.

Example:

```text
request_id: CF-8A32F1
mode: component
error_code: PARSER_ERROR
duration_ms: 87
```

---

# 29. Rate Limiting

As component formatting launches, API abuse becomes more important.

Introduce:

```text
Guest
  ↓
strict limit

Authenticated
  ↓
higher limit

Paid plan later
  ↓
higher limit
```

Rate limits should be based on:

- anonymous identity
- authenticated user
- IP when necessary
- request rate
- payload size

Avoid treating IP address as the only identity.

---

# 30. Input Validation

Every API route must validate:

```text
mode
code/classes
input length
options
```

Never trust request JSON types.

For component mode:

```text
code must be a string
code must be below configured size
```

For Tailwind mode:

```text
classes must be a string
```

Use a schema validation library such as Zod if it is not already present in the project.

---

# 31. Formatter API Architecture

Keep current route:

```text
POST /api/format-tailwind
```

for compatibility.

Add:

```text
POST /api/format-component
```

for component formatting.

The APIs should internally call the same formatter services.

Conceptually:

```text
/api/format-tailwind
      ↓
formatTailwindValue()

/api/format-component
      ↓
formatComponent()
      ↓
formatTailwindValue()
```

The component formatter should not make internal HTTP calls to `/api/format-tailwind`.

---

# 32. Complete Component Request Lifecycle

Authenticated example:

```text
Browser
  ↓
POST /api/format-component
  ↓
Next.js Route Handler
  ↓
Validate request
  ↓
Read Supabase session
  ↓
Identify user
  ↓
Rate-limit
  ↓
Generate request ID
  ↓
formatComponent()
  ├── imports
  ├── JSX
  ├── attributes
  ├── expressions
  └── existing Tailwind engine
  ↓
Record formatter metrics
  ↓
Return output
```

Guest example:

```text
Browser
  ↓
POST
  ↓
Validate
  ↓
anonymous identity
  ↓
rate limit
  ↓
format
  ↓
analytics
  ↓
response
```

---

# 33. Frontend Integration Contract

The frontend should not need to know how the backend is implemented.

The frontend sees simple APIs.

## Existing Tailwind

```ts
formatTailwindClasses(input, options)
```

continues to call:

```text
/api/format-tailwind
```

## New Component

```ts
formatComponent(code, options)
```

calls:

```text
/api/format-component
```

## History

```ts
getHistory()
saveDocument()
deleteHistoryItem()
```

## User

```ts
getCurrentUser()
updateProfile()
updateSettings()
```

The frontend should not directly manipulate:

```text
formatter_runs
saved_documents
```

by writing arbitrary database rows.

Use controlled application operations and RLS.

---

# 34. Recommended Frontend/Backend Boundary

The boundary should be:

```text
Frontend
    ↓
typed client utilities
    ↓
Next.js APIs / server actions
    ↓
application services
    ↓
Supabase
```

Not:

```text
Frontend
    ↓
random SQL/database calls
```

unless there is a carefully designed use case and RLS protection.

This makes the application easier to maintain and gives one place for:

- validation
- authorization
- rate limiting
- business rules
- analytics

---

# 35. Suggested Code Organization

Target structure:

```text
app/
├── api/
│   ├── format-tailwind/
│   │   └── route.ts
│   ├── format-component/
│   │   └── route.ts
│   ├── history/
│   │   └── route.ts
│   ├── saved/
│   │   └── route.ts
│   └── account/
│       └── route.ts
│
├── auth/
├── dashboard/
├── history/
├── saved/
├── settings/
└── admin/

lib/
├── supabase/
│   ├── browser.ts
│   ├── server.ts
│   └── admin.ts
│
├── auth/
│   ├── getCurrentUser.ts
│   └── requireUser.ts
│
├── formatter/
│   ├── tailwind/
│   ├── component/
│   └── layout/
│
├── analytics/
│   ├── events.ts
│   └── server.ts
│
├── rate-limit/
├── validation/
└── errors/
```

Use existing project structure when equivalent modules already exist.

Do not create duplicate utilities.

---

# 36. History API

Suggested API surface:

```text
GET    /api/history
DELETE /api/history/:id
```

For saved documents:

```text
GET    /api/saved
POST   /api/saved
GET    /api/saved/:id
PATCH  /api/saved/:id
DELETE /api/saved/:id
```

All user-owned APIs must verify the current account and rely on RLS.

---

# 37. Do Not Automatically Save Every Format Result

Recommended UX/backend contract:

```text
Format
   ↓
result returned
   ↓
not saved unless user chooses Save
```

History metadata can still record:

```text
formatter run happened
```

without retaining source.

---

# 38. User Deletion

A proper platform needs account deletion.

Flow:

```text
Settings
  ↓
Delete account
  ↓
re-authentication/confirmation
  ↓
delete user-owned data
  ↓
delete auth account
```

Data that belongs exclusively to the user should be removed.

Aggregate analytics may be retained only when it cannot reasonably identify the user/source.

Define the retention policy before launch.

---

# 39. Data Retention

Suggested initial policy:

### Formatter metadata

Retain for product analysis.

### Raw source

Only retain when user explicitly saves.

### Error data

Retain according to monitoring provider policy.

### Anonymous analytics

Retain for product analysis, but avoid source-code payloads.

Exact retention durations should be finalized before production launch.

---

# 40. Database Migration Strategy

Use migrations from the beginning.

Suggested sequence:

```text
001_profiles.sql
002_user_settings.sql
003_formatter_runs.sql
004_saved_documents.sql
005_analytics_events.sql
006_roles.sql
```

Never manually edit production schema without recording the change in migrations.

---

# 41. Backup / Recovery

At minimum:

- use managed database backups
- test restoring a backup
- keep migrations in source control

For saved source code, determine whether additional retention/versioning is required later.

Do not wait for a production incident to think about recovery.

---

# 42. Local Development

Developers should be able to run:

```text
Next.js
+
Supabase local/dev environment
```

or connect safely to a dedicated development Supabase project.

Never point local experiments at production user data.

---

# 43. Staging Environment

Before changing:

- formatter architecture
- auth
- history
- database
- dashboard

test in staging.

Recommended:

```text
Development
    ↓
Staging
    ↓
Production
```

The new component formatter should be enabled in staging before production.

---

# 44. Deployment Safety

Every production formatter release should include:

```text
existing Tailwind regression
component formatter regression
auth tests
history authorization tests
API tests
performance check
Sentry check
analytics event check
```

The formatter must remain usable even if analytics temporarily fails.

---

# 45. Analytics Must Never Block Formatting

This is important.

Bad:

```text
format
 ↓
analytics call fails
 ↓
formatter fails
```

Correct:

```text
format
 ↓
result
 ↓
best-effort analytics
 ↓
return result
```

Product analytics is secondary to the core formatting function.

---

# 46. History Must Never Block Formatting

Similarly:

```text
format succeeds
 ↓
history write fails
 ↓
still return formatted result
```

The user should not lose the formatter result because a history insert failed.

---

# 47. Supabase Should Not Be Required for Guest Formatting

A guest should be able to:

```text
open ClassFuse
↓
paste
↓
format
↓
copy
```

even if no account exists.

That keeps the current product experience intact.

---

# 48. Platform Monitoring Dashboard

The first internal admin dashboard should focus on four sections.

## Overview

```text
Daily users
Formatter runs
Success rate
Error rate
```

## Users

```text
Total users
New users
Returning users
```

## Formatter

```text
Tailwind runs
Component runs
Latency
Failure rate
```

## Errors

```text
Top error codes
Parser errors
API errors
Recent failures
```

Do not build billing dashboards yet.

---

# 49. Product Metrics

Track the funnel:

```text
Landing visit
   ↓
Formatter opened
   ↓
First format
   ↓
Successful format
   ↓
Copy
   ↓
Return
   ↓
Sign up
   ↓
History/Saved
```

This will tell you where ClassFuse is actually valuable.

---

# 50. Formatter-Specific Metrics

Once component formatting launches, track:

```text
component_runs
import_changes
jsx_changes
motion_usage
tailwind_changes
expression_changes
parse_failures
average_duration
p95_duration
input_size
```

This becomes extremely useful for determining which formatter feature needs improvement next.

---

# 51. Security Review Checklist

Before production:

```text
□ RLS enabled on every user-owned table
□ Admin authorization server-side
□ Service-role key never exposed
□ API inputs validated
□ Input size limited
□ Rate limiting enabled
□ No user source in analytics events
□ No user source in normal logs
□ Error payloads reviewed
□ Saved documents protected
□ Account deletion implemented or documented
□ Database migrations version-controlled
□ Production/secrets separated from development
```

---

# 52. UX Contract for Future Frontend Work

The backend should support a frontend that follows these user principles:

### Principle 1

Formatter works immediately without login.

### Principle 2

Login appears when it creates value.

### Principle 3

History feels like a personal workspace, not a database table.

### Principle 4

Save is explicit.

### Principle 5

Formatting remains the primary action.

### Principle 6

Authentication should not interrupt the core paste → format → copy loop.

### Principle 7

Errors should be human-readable and never expose internal implementation details.

These principles should guide the future UI/UX design.

---

# 53. Frontend Integration Sequence

Do backend first, then connect UI in this order:

```text
Backend
  ↓
Auth APIs
  ↓
Current-user API/helper
  ↓
History APIs
  ↓
Saved APIs
  ↓
Formatter telemetry
  ↓
Admin metrics

Then frontend
  ↓
Auth UI
  ↓
Account menu
  ↓
History screen
  ↓
Saved screen
  ↓
Settings
  ↓
Admin
```

Do not redesign the entire dashboard before the backend contracts are stable.

---

# 54. Recommended Implementation Releases

## Release A — Backend foundation

```text
Supabase
Auth
profiles
RLS
session handling
```

No product formatter behavior changes.

## Release B — Observability

```text
PostHog
Sentry
request IDs
formatter metrics
basic rate limits
```

## Release C — Component formatter

```text
imports
JSX
Motion
objects
Tailwind integration
full component
```

## Release D — History / Saved

```text
formatter_runs
saved_documents
history API
save API
```

## Release E — User workspace

```text
profile
settings
history UI
saved UI
```

## Release F — Admin

```text
users
usage
formatter health
errors
```

## Release G — Monetization

Only after usage validates the need:

```text
plans
usage limits
subscriptions
billing
```

---

# 55. Definition of Backend Done

The first full backend platform milestone is complete when:

### Auth

- Guest formatter works.
- Sign up works.
- Login works.
- Logout works.
- Sessions persist correctly.
- Protected resources reject unauthorized users.

### Database

- User profile exists.
- Settings exist.
- Formatter runs can be recorded.
- Saved documents can be stored.
- RLS protects user-owned data.

### Formatter

- Existing Tailwind API unchanged.
- Component API works.
- Formatter does not depend on database persistence.

### Analytics

- Format success tracked.
- Format failure tracked.
- Copy tracked.
- Component vs Tailwind usage tracked.
- Signup tracked.

### Monitoring

- Sentry captures production errors.
- Request IDs exist.
- Formatter latency is measurable.

### Security

- Secrets remain server-side.
- Input validated.
- Rate limiting works.
- Source code is not accidentally sent to analytics/logs.

---

# 56. Final Backend Architecture

The long-term ClassFuse backend should look like:

```text
                         USER
                           |
                     Next.js UI
                           |
                     typed client
                           |
                    Next.js Server
                           |
         +-----------------+------------------+
         |                 |                  |
       Auth              APIs              Admin
         |                 |                  |
         |          +------+-------+          |
         |          |              |          |
         |       Formatter       History      |
         |          |              |          |
         |          ▼              ▼          |
         |      AST/Tailwind     Supabase     |
         |      formatter         DB          |
         |                 \       /          |
         |                  \     /           |
         +-------------------Supabase---------+
                            |
                  +---------+---------+
                  |                   |
             PostgreSQL             Auth
                  |
             RLS protected
                  |
        +---------+-----------+
        |                     |
 formatter_runs        saved_documents

Observability:
Next.js → PostHog
Next.js → Sentry
```

---

# 57. Most Important Engineering Rule

Do not build the backend as a prerequisite for the formatter.

Build it as a **platform envelope around the formatter**.

The formatter remains pure and testable:

```text
source
  ↓
formatter
  ↓
output
```

The platform adds:

```text
user
session
rate limit
analytics
history
saved
```

around that operation:

```text
request
  ↓
platform checks
  ↓
pure formatter
  ↓
platform records
  ↓
response
```

That architecture lets ClassFuse grow from the current Next.js formatter into a real developer SaaS while preserving the fast, low-friction experience that the current UI already establishes.

---

# 58. First Engineering Sprint

Do not implement the entire plan at once.

The first backend sprint should be:

```text
1. Create Supabase project
2. Configure env variables
3. Add Supabase browser/server clients
4. Add Auth
5. Add profiles table
6. Enable RLS
7. Implement current-user helper
8. Add login/signup/logout
9. Verify existing formatter still works anonymously
10. Verify authenticated users also use formatter normally
```

Then stop and test.

The second sprint:

```text
1. PostHog
2. Sentry
3. request IDs
4. formatter events
5. basic rate limiting
```

Then stop and test.

The third sprint can align directly with the component formatter implementation.

This staged approach keeps the backend, formatter, and future frontend redesign independently testable and avoids turning one feature into a risky all-at-once rewrite.
