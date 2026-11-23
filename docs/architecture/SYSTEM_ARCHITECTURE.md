# ClassFuse system architecture

## 1. Architecture at a glance

ClassFuse is a single Next.js application with a browser UI, server route handlers, server-side formatting services, Auth.js, and MongoDB.

~~~text
Browser
  |
  +-- Marketing pages
  +-- Formatter workspace
  |     |-- Source editor
  |     |-- JSX / TSX selector
  |     |-- Formatted output
  |     +-- Copy / Save
  +-- Account / History / Settings
  +-- Admin workspace
         |
         v
Next.js App Router
  |
  +-- Route pages and layouts
  +-- API Route Handlers
  |     |-- Component formatter
  |     |-- Auth actions and Auth.js handler
  |     |-- User history
  |     |-- Testimonials
  |     +-- Admin APIs
  +-- Server-side libraries
        |-- Formatter engine
        |     |-- Babel AST inspection
        |     |-- Safe static class normalization
        |     |-- Optional Tailwind sorter / twMerge
        |     +-- Prettier source formatting
        |-- Auth.js / session guards
        |-- MongoDB repositories
        |-- Gmail SMTP mailer
        +-- Admin audit operations
              |
              v
           MongoDB
              |-- Auth.js users / accounts
              |-- app_profiles
              |-- password_credentials
              |-- auth_action_tokens
              |-- auth_rate_limits
              |-- formatting_histories
              |-- testimonials
              +-- admin_audit_logs
~~~

The formatter is a server-side source transformation. It does not render or execute user code.

## 2. Frontend composition

The root application layout mounts shared providers and Navbar. The provider layer currently includes session/auth state, formatter draft state, auth modal state, navigation transitions, theme handling, and smooth scrolling.

Current formatter components:

- FormatterClient: owns the formatter request lifecycle, source, output, copy feedback, and history save action.
- InputEditor: source input, current parser/mode presentation, class count, and clear interaction.
- OutputEditor: formatted output, processing feedback, Tailwind sorting/conflict controls, save and copy actions.
- CopyToast: copy confirmation.
- GeminiBorder: animated wrapper around the output panel.

Agreed target UX: one component formatting workspace. The temporary Tailwind/Component mode switch is to be removed. JSX and TSX remain parser choices, not separate product modes. The single-workspace plan tracks the code changes required to reach that target.

## 3. Component formatting request flow

~~~text
User pastes source
      |
      v
Choose JSX or TSX
      |
      v
POST /api/format-component
      |
      v
Read request body and enforce byte limit
      |
      v
Validate code, parser, and boolean options
      |
      v
Parse source with Babel
      |
      v
Inspect JSX class / className attributes
      |
      v
Normalize safe static string / template quasis
      |
      +---- sortEnabled? ---- no ----+
      |                              |
     yes                             |
      |                              |
      v                              |
Tailwind sorter + optional twMerge   |
      |                              |
      +---------------+--------------+
                      |
                      v
             Prettier source format
                      |
                      v
          Compact safe import declarations
                      |
                      v
          Parse final source for validation
                      |
                      v
          Return source + metrics + changes
~~~

Key rules:

- The formatter accepts complete source, not a list of Tailwind words.
- Only JSX class/className literals and safe template-literal static segments are eligible for Tailwind operations.
- Dynamic template expressions remain in place and are not evaluated.
- Sorting and conflict removal operate on safe static segments only; they must not cross a dynamic interpolation boundary.
- Import declarations are compacted only when the source can be preserved safely. Comments and unsupported import attributes prevent unsafe compaction.
- A failed parse or format returns a structured error and no partial output.

## 4. Account and session flow

~~~text
Guest
  |
  +-- Format component (no account required)
  |
  +-- Save / private workspace action
         |
         v
     Auth modal
         |
         +-- Email + password
         |     |-- Register
         |     |-- Verify email link
         |     +-- Credentials sign-in
         |
         +-- GitHub OAuth (when configured)
         |
         +-- Google OAuth (when configured and email verified)
                |
                v
           Auth.js session (JWT)
                |
                v
           app_profiles lookup
                |
                +-- active user: owner-scoped access
                +-- suspended / stale sessionVersion: rejected
                +-- role admin: protected admin APIs
~~~

The application profile is separate from Auth.js identity records. Server-side active-user/admin guards live in src/app/lib/auth/session.js.

## 5. User history flow

~~~text
Authenticated user
      |
      v
POST /api/history
      |
      v
Validate body, size, mode metadata, and parser
      |
      v
Compute class metrics (AST for component source)
      |
      v
Insert owner-scoped MongoDB history record
      |
      v
GET /api/history
      |
      v
Private list (maximum five records)
      |
      +-- GET /api/history/:id
      +-- DELETE /api/history/:id
~~~

History is private and owner-scoped. The formatter does not automatically save every request; the user explicitly chooses Save.

The current history schema accepts legacy Tailwind records and component records. The target single-workspace formatter must keep old records accessible through a clear restore strategy.

## 6. Testimonial flow

~~~text
Authenticated user
      |
      v
Submit / edit testimonial
      |
      v
Persist as pending
      |
      v
Administrator reviews
      |
      +-- approve
      +-- reject
      +-- hide
      +-- delete
      |
      v
Public API exposes only:
approved + attribution consent + not withdrawn
~~~

The user owns their submission. Editing sends it back to pending. Withdrawal removes it from public eligibility.

## 7. Admin flow

All /api/admin routes use the server-side requireAdmin guard.

- Overview reads profile, history, and testimonial collections.
- User management supports search/filter/pagination, detail, suspend/reactivate, and deletion.
- Global history supports search/filter/pagination, detail, and audited deletion.
- Testimonial moderation supports queue filtering, status changes, and audited deletion.
- Audit records are written for destructive/moderation operations where implemented.

Browser navigation visibility is not an authorization boundary.

## 8. Server/data ownership

| Layer | Owns |
|---|---|
| UI | Draft source, parser choice, visible controls, pending/success/error presentation |
| Route handler | Request parsing, size limits, validation, auth guard, HTTP status/response |
| Formatter library | Parsing, safe source edits, formatting, Tailwind-aware class processing |
| Repository | MongoDB queries, ownership filters, indexes, transactions, persistence |
| Auth.js | OAuth/Credentials sign-in flow and JWT session |
| Application profile | Role, active/suspended status, sessionVersion, profile metadata |
| MongoDB | Persistent identity references and application data |

## 9. Reliability and performance boundaries

- Formatting does not require a database lookup or authenticated session.
- Saving history is separate from formatting. A history outage must not corrupt or clear editor source.
- Auth/history/admin operations require MongoDB availability.
- The MongoDB client is cached per server runtime and configured with a bounded pool.
- The component formatter has explicit request byte and source-character limits.
- Formatting failures preserve the user's input.
- Analytics and billing are not currently separate runtime services in this repository; do not add assumptions about them to the architecture.

## 10. Architecture ownership map

See ClassFuse source of truth for product-wide decisions and Backend architecture for database/auth details. The API reference is the source of truth for route contracts.
