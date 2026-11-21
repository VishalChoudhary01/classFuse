# ClassFuse — Frontend + Backend Integration Master Plan
## UI/UX, Authentication, Formatter Modes, History, Analytics, States, APIs, and Staged Implementation

**Document purpose:** Provide a complete frontend implementation plan that connects the existing ClassFuse UI to the planned backend platform without breaking the current Tailwind workflow.

**Current product:** Next.js + Tailwind formatter  
**Planned platform:** Next.js server/API + Supabase Auth/Postgres/RLS + PostHog + Sentry + rate limiting  
**UI foundation:** Existing ClassFuse dark/light visual language, compact developer-tool layout, two-pane formatter, technical monospace metadata, lime/green status accents.

---

# 1. Product Objective

ClassFuse should evolve from:

```text
Tailwind formatter
```

into:

```text
React / JSX / TS / TSX component formatter
        +
Tailwind-aware cleanup engine
        +
optional user workspace
```

The frontend must evolve gradually.

The core experience remains:

```text
Paste
  ↓
Format
  ↓
Review
  ↓
Copy
```

Authentication, history, saved work, analytics, settings, and account functionality should remain secondary layers around that core workflow.

---

# 2. Frontend Architecture

Target:

```text
Next.js
│
├── Marketing
│   ├── Landing
│   ├── Feature sections
│   └── FAQ
│
├── Formatter
│   ├── Tailwind mode
│   └── Component mode
│
├── Account
│   ├── Login
│   ├── Signup
│   ├── Profile
│   └── Settings
│
├── Workspace
│   ├── History
│   └── Saved
│
└── Admin
    ├── Overview
    ├── Users
    ├── Formatter health
    └── Errors
```

Client/server boundary:

```text
React UI
   ↓
typed client service layer
   ↓
Next.js API / server actions
   ↓
application services
   ↓
Supabase / formatter / analytics
```

Do not put database logic directly inside individual UI components.

---

# 3. Existing UI to Preserve

The existing screenshots establish a coherent visual identity.

Preserve:

- dark mode
- light mode
- near-black/dark surfaces
- light neutral surfaces
- lime/green accent
- thin borders
- compact technical labels
- monospace code
- strong sans-serif marketing typography
- two-pane formatter
- status-dot language
- restrained motion
- GitHub and theme controls

The new authenticated experience must look like the same ClassFuse product.

Do not create a generic SaaS dashboard aesthetic.

---

# 4. Design Tokens

Use semantic tokens across all screens.

Core:

```text
background
surface
surface-muted
border
border-strong
foreground
foreground-secondary
foreground-muted
accent
accent-soft
success
success-soft
danger
danger-soft
warning
warning-soft
```

The exact current CSS variable names should be reused where possible.

Do not introduce page-specific hard-coded colors unless a new semantic token is truly required.

---

# 5. Typography System

## Marketing

Use the current large editorial heading style.

## Application headings

Use a smaller hierarchy than landing-page heroes.

Suggested:

```text
Page title: 28–36px
Section title: 18–24px
Body: 14–16px
Metadata: 11–12px monospace
Code: monospace
```

## Technical metadata

Continue using:

```text
uppercase
monospace
tracking
small size
```

for:

```text
READY
FORMATTING
CLEAN
COMPONENT
TAILWIND
```

---

# 6. Motion Design System

## Marketing

Keep the current scroll-driven storytelling language.

Use:

- staged reveals
- subtle code transitions
- panel transitions
- slow ambient motion

## Application

Use restrained motion.

Only animate:

- copy confirmation
- save confirmation
- status change
- history row insertion/removal
- modal open/close
- account menu
- error transition

Avoid continuous decorative animation inside the formatter.

---

# 7. Page Structure

Target routes:

```text
/
    Landing

/tool
    Formatter

/login
    Authentication

/signup
    Authentication

/history
    User history

/saved
    Saved documents

/settings
    User settings

/admin
    Admin overview
```

Potential dynamic routes later:

```text
/saved/[id]
```

---

# 8. Stage 0 — Protect Existing Frontend

Before adding auth or Component mode:

1. Freeze the existing Tailwind dashboard.
2. Add regression screenshots if useful.
3. Add existing behavior tests.
4. Confirm current copy flow.
5. Confirm clear behavior.
6. Confirm Tailwind ordering.
7. Confirm duplicate removal.
8. Confirm light/dark theme.
9. Confirm responsive layout.

### Acceptance gate

Nothing visually or functionally changes in Tailwind mode.

---

# 9. Stage 1 — Create Frontend Service Layer

Create:

```text
app/lib/api/
    formatter.ts
    auth.ts
    history.ts
    saved.ts
    settings.ts
```

The purpose is to keep `fetch()` calls out of presentational components.

## Formatter API

```ts
formatTailwindClasses(input, options)
formatComponent(code, options)
```

## Authentication API

```ts
getCurrentUser()
signIn()
signUp()
signOut()
```

## History API

```ts
getHistory()
deleteHistory()
```

## Saved API

```ts
getSavedDocuments()
getSavedDocument(id)
saveDocument()
updateDocument()
deleteDocument()
```

## Settings API

```ts
getSettings()
updateSettings()
```

---

# 10. Stage 2 — Authentication Foundation

The frontend must support:

```text
AUTH_UNKNOWN
AUTH_GUEST
AUTH_AUTHENTICATED
AUTH_ERROR
```

## `AUTH_UNKNOWN`

Use a small header skeleton.

Do not block the entire formatter.

## `AUTH_GUEST`

Header:

```text
GitHub
Theme
Sign in
```

## `AUTH_AUTHENTICATED`

Header:

```text
GitHub
Theme
Account ▾
```

## `AUTH_ERROR`

Display:

```text
We couldn't verify your session.
Try again.
```

---

# 11. Authentication Screens

## Login

Structure:

```text
ClassFuse

Sign in to ClassFuse

Email
[________________]

Password
[________________]

[ Sign in ]

──────── or ────────

[ Continue with Google ]

Don't have an account?
Sign up
```

Keep the visual style identical to the rest of the product.

## Signup

Use the same structure.

Do not make signup look like a separate application.

---

# 12. Authentication Behavior

After login:

```text
Auth
 ↓
session established
 ↓
redirect to previous intended location
```

Example:

```text
guest
 ↓
click Save
 ↓
login
 ↓
return to formatter
 ↓
Save action continues
```

Do not discard the component the user was working on.

---

# 13. Auth Modal vs Dedicated Page

Use dedicated pages for the primary auth flows.

Use a compact modal or sheet for contextual actions such as:

```text
Save
```

when a guest clicks Save.

This preserves workflow context.

---

# 14. Stage 3 — Formatter Mode Switcher

Add:

```text
[ Tailwind ] [ Component ]
```

Default:

```text
Tailwind
```

This protects current behavior.

The switch should be compact and visually consistent with existing dashboard controls.

---

# 15. Tailwind Mode

The existing UI remains essentially unchanged.

Current:

```text
Multi-line
One-line
```

Controls remain:

```text
Tailwind order
Remove duplicates
Copy
Clear
```

The implementation must continue using the current Tailwind client/server pipeline.

Do not move the old workflow into the new component formatter.

---

# 16. Component Mode

Change labels to:

```text
Component input
Formatted component
```

Helper text:

```text
Paste React, JSX, TS, or TSX.
```

Output status:

```text
● Ready
```

or:

```text
● Formatting
```

Controls should initially be minimal.

Do not expose every future formatter option immediately.

---

# 17. Component Formatter Frontend State

Use explicit state:

```ts
type FormatterStatus =
  | "empty"
  | "ready"
  | "formatting"
  | "success"
  | "error";
```

Separate:

```ts
componentOutput
componentChanges
componentError
componentStatus
```

from the existing Tailwind state during migration.

Do not refactor all current formatter state into a new abstraction during the first implementation.

---

# 18. Empty State — Tailwind

Current pattern can remain:

```text
Paste Tailwind classes here...
```

---

# 19. Empty State — Component

Use:

```text
Paste a React, JSX, TS, or TSX component here...
```

Optional small metadata:

```text
Supports imports · JSX · Motion · Tailwind
```

Do not use large onboarding artwork.

---

# 20. Loading State

Never replace the editor with a full-screen spinner.

Use:

```text
● Formatting...
```

in the output header.

Keep the previous output visible if available unless the new request invalidates it.

Disable destructive actions during formatting.

Copy should be disabled if there is no valid current output.

---

# 21. Success State

Result header:

```text
● Formatted
```

Optional summary:

```text
3 imports
8 JSX tags
12 Tailwind changes
```

Copy button remains prominent.

Save button appears in Component mode.

---

# 22. Error State

Keep user input intact.

Example:

```text
● Couldn't format component

The code could not be parsed safely.

[ Try again ]
```

Different backend errors should map to friendly frontend messages:

```text
PARSER_ERROR
VALIDATION_ERROR
RATE_LIMITED
SERVICE_UNAVAILABLE
UNKNOWN_ERROR
```

Do not expose internal stack traces.

---

# 23. Error Message Rules

### Parser error

```text
Couldn't parse this component.
Check the syntax and try again.
```

### Validation

```text
This input is too large to format.
```

### Rate limited

```text
You've reached the current formatting limit.
Try again shortly.
```

### Service failure

```text
Formatting is temporarily unavailable.
Your input is still here.
```

---

# 24. Never Lose User Input

If:

```text
formatting fails
```

then:

```text
input remains unchanged
```

The frontend must not:

- clear the input
- replace it with the error
- reload the page
- navigate away

---

# 25. Copy Interaction

Reuse the current `handleCopy()` behavior.

State:

```text
Copy
```

then:

```text
Copied ✓
```

then return to:

```text
Copy
```

The same behavior works for:

- Tailwind output
- Component output

---

# 26. Stage 4 — Save Action

Component output:

```text
[ Copy ] [ Save ]
```

Guest:

```text
Save
 ↓
Sign-in prompt
```

Authenticated:

```text
Save
 ↓
Save dialog
```

Dialog:

```text
Save component

Name
[ ProductComparison.tsx ]

[ Cancel ] [ Save ]
```

Default name may be inferred from the component export/file context only when reliable.

Do not guess aggressively.

---

# 27. Save Loading

Button:

```text
Saving...
```

After success:

```text
Saved ✓
```

Keep the confirmation short.

---

# 28. Save Failure

Keep the formatted result on screen.

Show:

```text
Couldn't save this component.

[ Try again ]
```

Do not invalidate the formatter result.

---

# 29. Stage 5 — History Page

Route:

```text
/history
```

Page:

```text
History

Recent formatting
```

Rows:

```text
ProductComparison.tsx
Component
2 minutes ago

Hero.tsx
Component
Yesterday

flex items-center gap-4
Tailwind
Aug 20
```

Use compact cards/rows consistent with the current developer-tool aesthetic.

---

# 30. History Loading

Skeleton rows:

```text
████████████
████████
```

Use a small number of skeleton rows.

No giant spinner.

---

# 31. History Empty State

```text
No formatting history yet.

Format something and your recent activity
will appear here.

[ Open Formatter ]
```

---

# 32. History Error

```text
Couldn't load your history.

[ Try again ]
```

The formatter remains accessible through the main navigation.

---

# 33. History Privacy

The history list should initially show metadata:

```text
name
mode
time
change count
```

Do not expose raw source in the list.

Clicking a history item can open details only if the product's retention policy and backend model support it.

---

# 34. Stage 6 — Saved Page

Route:

```text
/saved
```

Page:

```text
Saved components
```

Card:

```text
ProductComparison.tsx
TSX · Component
Updated 8 minutes ago

Open     ⋯
```

Actions:

```text
Open
Rename
Delete
```

---

# 35. Saved Empty State

```text
Nothing saved yet.

Save components you want to keep
working on later.

[ Format a component ]
```

---

# 36. Saved Document Open Flow

```text
Saved
 ↓
Open
 ↓
Load document
 ↓
Formatter
 ↓
Input populated
```

Do not automatically reformat it on open.

Show the saved source first.

User may choose:

```text
Format
```

This avoids unexpected changes.

---

# 37. Stage 7 — User Settings

Route:

```text
/settings
```

Sections:

```text
Appearance
Formatter
History
Account
```

### Appearance

```text
Theme
Dark
Light
System
```

### Formatter

```text
Default mode
Print width
Tailwind order
Remove duplicates
```

### History

```text
Save history
```

### Account

```text
Email
Sign out
Delete account
```

---

# 38. Settings Save Behavior

Use explicit Save where multiple settings are grouped.

For simple toggles:

```text
toggle
 ↓
save
 ↓
small "Saved ✓"
```

Do not use large toast notifications for every setting change.

---

# 39. Stage 8 — Account Menu

Header account menu:

```text
user@example.com

Formatter
History
Saved
Settings

Sign out
```

Admin users may additionally see:

```text
Admin
```

Only if authorized.

---

# 40. Stage 9 — Analytics Integration

Frontend analytics wrapper:

```text
app/lib/analytics.ts
```

Example:

```ts
track("mode_changed", {
  from: "tailwind",
  to: "component",
});
```

Track:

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
history_opened
saved_opened
```

Do not send source code.

---

# 41. Server-Side Formatter Analytics

Frontend should not be the authority for formatter success.

The server records:

```text
format_started
format_succeeded
format_failed
```

with:

```text
mode
inputChars
outputChars
durationMs
success
errorCode
change counts
user/anonymous identity
request ID
```

Frontend may also track user interaction events.

---

# 42. Stage 10 — Request/Loading Lifecycle

Every formatter request:

```text
READY
  ↓
FORMATTING
  ↓
SUCCESS
```

or:

```text
FORMATTING
  ↓
ERROR
```

Request cancellation:

```text
Input changes
  ↓
cancel stale request
  ↓
new format request
```

Continue using the existing debounce approach where appropriate.

---

# 43. Stage 11 — Rate Limit Integration

Backend returns:

```text
429
```

Frontend maps it to:

```text
You've reached the current formatting limit.

Try again later.
```

For authenticated users later:

```text
You've used your current plan's formatting allowance.

[ View usage ]
```

Do not mention provider-specific infrastructure.

---

# 44. Stage 12 — Authenticated Formatter Flow

Complete flow:

```text
User logged in
      ↓
Formatter
      ↓
format component
      ↓
server identifies user
      ↓
rate limit
      ↓
formatter
      ↓
analytics
      ↓
result
      ↓
Copy / Save
```

No additional UI complexity is required during normal formatting.

---

# 45. Stage 13 — Guest Formatter Flow

```text
Guest
 ↓
Formatter
 ↓
anonymous_id
 ↓
rate limit
 ↓
formatter
 ↓
analytics
 ↓
output
```

No signup required.

---

# 46. Stage 14 — Guest → Account Conversion

High-value conversion point:

```text
Guest
 ↓
format
 ↓
Save
 ↓
Sign in
```

After login:

```text
return to formatter
 ↓
restore current component
 ↓
continue Save
```

The user should not lose their work.

---

# 47. Stage 15 — User Workspace Navigation

After authentication, the header can evolve to:

```text
ClassFuse

Formatter
History
Saved

GitHub
Theme
Account
```

On smaller screens:

```text
ClassFuse
Menu
```

Use the same header styling as the current site.

---

# 48. Stage 16 — Admin UI

Route:

```text
/admin
```

Separate from user workspace.

Initial navigation:

```text
Overview
Users
Formatter
Errors
```

## Overview

Metrics:

```text
Users
Active users
Formatter runs
Success rate
```

## Users

```text
Email
Created
Last active
Runs
Plan
```

## Formatter

```text
Tailwind runs
Component runs
Latency
Failure rate
Feature usage
```

## Errors

```text
Top errors
Recent errors
Parser errors
API failures
```

---

# 49. Admin Loading / Empty / Error

Same component patterns as user pages.

### Loading

Skeleton tables.

### Empty

```text
No data for this period.
```

### Error

```text
Couldn't load analytics.

[ Try again ]
```

Never show raw database/API errors.

---

# 50. Stage 17 — Responsive Design

Desktop:

```text
Input | Output
```

Mobile:

```text
Input
 ↓
Output
```

History:

```text
single-column
```

Saved:

```text
single-column
```

Settings:

```text
stacked sections
```

Auth:

```text
centered form
```

Admin:

```text
desktop-first
```

---

# 51. Accessibility

All interactive components must support:

- keyboard navigation
- visible focus
- disabled states
- loading states
- error states
- semantic labels

Status updates:

```text
aria-live="polite"
```

Errors:

```text
role="alert"
```

Dialogs:

- focus trap
- Escape closes
- focus returns to trigger

---

# 52. Stage 18 — Frontend/Backend Testing

Test each frontend feature with its backend contract.

## Auth

```text
guest
login
signup
logout
session restore
session failure
```

## Formatter

```text
Tailwind success
Component success
parser error
server error
rate limit
```

## History

```text
loading
success
empty
error
delete
```

## Saved

```text
save
load
rename
delete
failure
```

## Account

```text
settings
signout
delete account
```

---

# 53. End-to-End Formatter Test

Example:

```text
Open landing
 ↓
Open ClassFuse
 ↓
Select Component
 ↓
Paste TSX
 ↓
Formatting
 ↓
Formatted output
 ↓
Copy
```

Authenticated variant:

```text
Login
 ↓
Paste component
 ↓
Format
 ↓
Save
 ↓
History
 ↓
Open saved component
```

---

# 54. Frontend/Backend Integration Contracts

### Formatter

```text
POST /api/format-tailwind
POST /api/format-component
```

### History

```text
GET /api/history
DELETE /api/history/:id
```

### Saved

```text
GET /api/saved
POST /api/saved
GET /api/saved/:id
PATCH /api/saved/:id
DELETE /api/saved/:id
```

### Account

```text
GET /api/account
PATCH /api/account
```

### Settings

```text
GET /api/settings
PATCH /api/settings
```

The exact routes can change to match repository conventions, but the responsibilities should remain distinct.

---

# 55. Backend Failure Independence

Important:

### Analytics fails

Formatter still succeeds.

### History fails

Formatter still succeeds.

### Saved fails

Formatter result remains.

### Sentry fails

Application still works.

### Auth fails for guest

Guest formatter still works.

This makes the formatter resilient.

---

# 56. UI Data Ownership

### Formatter UI owns

```text
current input
current output
current status
current local controls
```

### Backend owns

```text
user
history
saved documents
usage
authorization
analytics
```

### Supabase owns

```text
authentication
persistent database
RLS
```

This prevents state confusion.

---

# 57. Stage 19 — Future Landing Page Integration

Do this only after the Component formatter is stable.

Current hero:

```text
Turn scattered classes
into clean Tailwind.
```

Future:

```text
Messy component in.
Clean component out.
```

Supporting:

```text
Format React, JSX, Motion, imports,
and Tailwind without changing
what your component does.
```

Primary CTA:

```text
Format a component →
```

Secondary:

```text
Clean Tailwind only →
```

Do not remove Tailwind messaging completely.

Tailwind remains the differentiator.

---

# 58. Future Landing Page Demo

Show actual product transformation:

```text
AI-generated TSX
      ↓
ClassFuse
      ↓
clean TSX
```

Visual stages:

```text
Imports
JSX
Motion
Tailwind
Expressions
```

The result should look like the actual formatter UI, not a fake unrelated animation.

---

# 59. Stage 20 — Product Motion

Landing:

```text
scroll-driven
cinematic
slow
```

Application:

```text
small
fast
functional
```

Example result transition:

```text
Formatting
   ↓
Formatted ✓
```

Duration target:

```text
150–300ms
```

Save:

```text
Saving
   ↓
Saved ✓
```

No large page transition.

---

# 60. Stage 21 — Final Application Information Architecture

After all stages:

```text
ClassFuse
│
├── Formatter
│   ├── Tailwind
│   └── Component
│
├── History
│
├── Saved
│
├── Settings
│
└── Account
```

Admin remains separate:

```text
/admin
```

---

# 61. Full User Journey

## New visitor

```text
Landing
 ↓
Open ClassFuse
 ↓
Tailwind / Component
 ↓
Format
 ↓
Copy
```

## Returning guest

```text
Landing
 ↓
Open ClassFuse
 ↓
Format
```

## New account user

```text
Formatter
 ↓
Save
 ↓
Sign up
 ↓
Return to Formatter
 ↓
Save
 ↓
History
```

## Returning authenticated user

```text
Open ClassFuse
 ↓
session restored
 ↓
Formatter
 ↓
History
 ↓
Open saved component
 ↓
Continue editing
```

---

# 62. Full Backend-Frontend Request Flow

```text
                 USER
                   |
                   v
              React UI
                   |
              API client
                   |
                   v
           Next.js Route Handler
                   |
        +----------+----------+
        |          |          |
      Auth      Validate    Rate Limit
        |          |          |
        +----------+----------+
                   |
                   v
              Formatter
                   |
         +---------+---------+
         |                   |
      Component           Tailwind
         |                   |
         +---------+---------+
                   |
                   v
              Format result
                   |
        +----------+----------+
        |                     |
   Save metrics         History optional
        |                     |
     PostHog               Supabase
        |
      Sentry on error
                   |
                   v
                 JSON
                   |
                   v
                React UI
```

---

# 63. Implementation Staging

Use the following order.

## Stage 0

Freeze existing UI.

## Stage 1

Frontend API/service layer.

## Stage 2

Auth UI + backend auth.

## Stage 3

User profile/settings.

## Stage 4

Component formatter UI mode.

## Stage 5

Component formatter backend.

## Stage 6

Formatter analytics/Sentry.

## Stage 7

Save.

## Stage 8

History.

## Stage 9

Saved workspace.

## Stage 10

Admin.

## Stage 11

Landing-page product-positioning update.

The exact formatter implementation can follow the separate component formatter implementation plan.

---

# 64. Per-Stage Acceptance Gate

Every stage must satisfy:

```text
New feature works
AND
Existing Tailwind workflow works
AND
Existing copy flow works
AND
Theme works
AND
Responsive layout works
AND
No input loss
AND
Errors are recoverable
```

Authenticated stages additionally require:

```text
Unauthorized access blocked
Correct user's data only
Session restore
Logout
```

---

# 65. Visual Regression

Before major frontend changes:

Capture baseline screenshots for:

```text
Landing dark
Landing light
Dashboard dark
Dashboard light
Empty formatter
Formatted formatter
Loading
Error
```

After each major stage, compare.

Do not allow backend integration work to silently change:

- spacing
- colors
- typography
- button states
- editor height
- responsive behavior

unless that change is intentional.

---

# 66. Final Definition of Done

The frontend/backend integration is complete when:

### Formatter

- Tailwind mode unchanged.
- Component mode available.
- Existing output behavior remains valid.
- Copy works for both modes.

### Authentication

- Guest formatter works.
- Signup works.
- Login works.
- Logout works.
- Session persists.
- Save triggers auth only when needed.

### History

- Recent runs load.
- Empty state exists.
- Loading state exists.
- Error state exists.
- Delete works.

### Saved

- Save works.
- Load works.
- Rename works.
- Delete works.
- RLS protects documents.

### Settings

- User preferences load/save.
- Theme remains consistent.
- Default formatter mode can eventually be stored.

### Analytics

- Formatter runs tracked.
- Success/failure tracked.
- Copy tracked.
- Signup tracked.
- Component mode usage tracked.

### Monitoring

- Sentry receives errors.
- Request IDs exist.
- API latency visible.

### Security

- No secret keys client-side.
- Input validation.
- Rate limits.
- RLS.
- Admin authorization.

### UX

- No input lost on errors.
- Loading states are local.
- Empty states have actions.
- Error states explain next steps.
- Auth does not block the core formatter.

---

# 67. Final Product Principle

The application should become more capable without becoming heavier.

The user should still feel:

```text
Paste
 ↓
Format
 ↓
Copy
```

while the platform quietly adds:

```text
Auth
History
Saved
Analytics
Security
Usage
Admin
```

The sophisticated backend should make the product **more reliable and more useful**, not make the basic formatter harder to use.

