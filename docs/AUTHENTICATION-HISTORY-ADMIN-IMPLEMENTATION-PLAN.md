# ClassFuse Authentication, Workspace History & Admin — Implementation Plan

**Document status:** Feature plan and current-state implementation record  
**Plan version:** 1.4  
**Target branch:** `feature/admin-page`  
**Current state review:** 23 November 2026  
**Repository:** https://github.com/VishalChoudhary01/classFuse  
**Production:** https://class-fuse.vercel.app  
**Protected formatter:** `/tool`

---

## 1. Objective and scope

Add multi-method authentication (email/password, GitHub OAuth, and Google OAuth), MongoDB-backed user accounts, private formatting history, user-submitted testimonials for the public homepage, an administrator workspace, and responsive optimistic interactions to the existing ClassFuse application.

This is an incremental enhancement, not a formatter rewrite or a landing-page redesign. The formatter must remain the same core product. Authentication, history persistence, and administration must be integrated around it without changing its existing formatting semantics or editor behavior.

### In scope

- Email/password registration, login, email verification, password reset, and secure sign-out.
- GitHub OAuth and Google OAuth sign-in/sign-up, with an extensible provider configuration for future providers.
- One consistent user identity/profile model across all authentication methods.
- Secure session handling, server-side route guards, account status, and role-based authorization.
- Login, create-account, and forgot-password experiences rendered as **modal dialogs over the current page**, not separate full-page screens.
- Server-protected `/tool` for active authenticated accounts.
- Explicit, user-initiated formatting-history saves.
- Maximum five saved histories per user, enforced safely on the server/database.
- User history list, restore, delete, and optimistic UI feedback using React 19 `useOptimistic` where appropriate.
- Authenticated users can submit and manage their own testimonials/feedback.
- Only approved testimonials render publicly on the landing page.
- Admin dashboard, user management, history inspection/deletion, testimonial moderation, and audit events.
- Setup, test, deployment, and implementation documentation.

### Out of scope for this milestone

- Billing, subscriptions, usage-based payments, or paid plans.
- Automatic saving of formatter input on every keystroke.
- Sharing formatting histories between users.
- Object-storage buckets, GridFS, or source-code execution.
- Rebuilding the formatter or redesigning the landing page.
- Public, unmoderated testimonial publishing.
- Additional OAuth providers beyond GitHub and Google for the first release. The provider setup must remain extensible for future providers without redesigning the account model.

---

## 2. Repository audit snapshot

The initial plan is based on repository inspection performed on **21 November 2026**.

### Current branch baseline

The active implementation and documentation work for this repository is on feature/admin-page. This branch is the working branch for the current milestone. Keep commits reviewable, do not force-push or reset shared branch history, and do not switch to main for feature implementation. Update this plan if the working branch is intentionally changed.

### Current stack

The current package.json contains:

- Next.js `^16.2.12`
- React / React DOM `19.2.4`
- JavaScript (not a TypeScript codebase)
- Tailwind CSS `^4`
- Motion `^12.43.0`
- Lenis `^1.3.25`
- Redux Toolkit `^2.12.0`
- React Redux `^9.3.0`
- Prettier `^3.9.6`
- prettier-plugin-tailwindcss `^0.8.1`
- tailwind-merge `^3.6.0`
- Biome `2.2.0`

The current application includes MongoDB, Auth.js, the Auth.js MongoDB adapter, Argon2, Nodemailer, and the formatter dependencies listed in package.json. The exact installed versions in the package manifest are authoritative; do not infer versions from this historical plan snapshot.

### Relevant source structure

```text
src/
├── app/
│   ├── Provider/
│   │   ├── AppProvider.js
│   │   ├── ThemeProvider.js
│   │   ├── TransitionProvider.js
│   │   └── scrollProvider/SmoothScroll.js
│   ├── api/format-tailwind/route.js
│   ├── components/
│   │   ├── InputEditor.js
│   │   ├── OutputEditor.js
│   │   ├── CopyToast.js
│   │   ├── HOC/motion/GeminiBorder.js
│   │   └── layout/Navbar.js
│   ├── lib/formatTailwindClasses.js
│   ├── tool/page.js
│   ├── layout.js
│   └── page.js
└── scripts/
```

### Existing formatter responsibilities

- `src/app/tool/page.js` is currently a client component containing formatter state and handlers.
- `InputEditor.js` owns multiline input editing and clear interactions.
- `OutputEditor.js` owns the one-line output, sorting/removal controls, and copy interaction.
- `CopyToast.js` provides clipboard feedback.
- `GeminiBorder.js` wraps the output editor with its animated border treatment.
- `src/app/api/format-tailwind/route.js` is the Node.js formatting endpoint.
- `src/app/lib/formatTailwindClasses.js` contains the formatter client helper.
- `AppProvider.js` wraps page transitions, themes, and Lenis smooth scrolling.
- `Navbar.js` is a client-side global navigation component.

### Formatter behavior that must remain intact

1. Multiline Tailwind input becomes a one-line result.
2. Plain Tailwind strings remain supported.
3. Static quoted HTML `class="..."` and JSX `className="..."` values can be formatted.
4. Motion tags and props (`initial`, `animate`, `exit`, `transition`, `whileHover`, `whileInView`, etc.) remain unchanged when a class attribute is formatted.
5. Only class attribute values are transformed in markup mode; surrounding source formatting and unrelated attributes are preserved.
6. Tailwind sorting remains optional.
7. Duplicate/conflicting utility removal remains optional and reports the correct removal count for the merge behavior used.
8. Copy, clear, double-click-to-clear, status feedback, GeminiBorder, theme switching, responsive layout, Motion interactions, and Lenis remain functional.

**Known regression risk:** the current `normalizeClasses()` implementation collapses all whitespace using `.replace(/\s+/g, " ")`. This is acceptable for a plain class string but can flatten formatting in a whole JSX/HTML source input before class-attribute extraction. Phase 1 must add regression fixtures and correct this boundary safely. Do not solve it by passing complete JSX source to the Tailwind sorter.

The currently inspected markup extraction targets static quoted `class` and `className` attributes. Dynamic JSX such as `className={condition ? "..." : "..."}`, template literals, `clsx()`, or `cn()` must not be modified by a naive regex. Assess these separately and either support them with a parser-safe strategy or explicitly keep them out of scope for this milestone. Never corrupt dynamic expressions.

### Current scripts

- npm test → node --test
- npm run lint → biome check
- npm run build → next build

The repository now has a Node test suite. New work must extend the existing test convention and keep the full-source Biome check enabled.

### Existing documentation and architecture alignment

The older backend-platform, backend API/database, and frontend/backend integration documents recommended Supabase Auth + PostgreSQL + Row Level Security. They have been superseded by the current MongoDB + Auth.js implementation and are being removed from the active documentation set.

For this milestone, the feature-specific architecture is **MongoDB + Auth.js**, as specified in this plan. MongoDB is the persistence source for application profiles, credential data, history, testimonials, and audit records; Auth.js manages the configured authentication providers and session integration. Do not introduce Supabase as a second identity, session, or history store, and do not build two parallel authorization systems.

The former Supabase/PostgreSQL planning documents have been removed from the active documentation set. Their current, repository-aligned replacements are:

- Overall system and flows: docs/architecture/SYSTEM_ARCHITECTURE.md
- Current backend implementation: docs/backend/BACKEND_ARCHITECTURE.md
- Implemented route contracts: docs/api/API_REFERENCE.md
- Product and formatter decisions: docs/CLASSFUSE_SOURCE_OF_TRUTH.md and docs/formatter/COMPONENT_FORMATTER_SPEC.md

This plan remains the feature-specific implementation record for authentication, persistence, history, testimonials, and admin behavior. The documentation index at docs/README.md is the entry point for maintained project references.

---

## 3. Product behavior and routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Landing page |
| `/tool` | Active authenticated user | Existing formatter |
| `/history` | Active authenticated user | Own saved formatting history |
| `/account` | Active authenticated user | Account/profile |
| `/admin` | Admin only | Admin overview |
| `/admin/users` | Admin only | User management |
| `/admin/history` | Admin only | Global saved-history management |
| `/admin/testimonials` | Admin only | Testimonial moderation queue |

The landing page stays public. Authentication must open in a modal over the current page. An anonymous visit to `/tool` should redirect to the public landing page with a login-modal state and a safe return destination (for example `/?auth=login&callbackUrl=%2Ftool`). After successful authentication, return to that safe destination or default to `/tool`. Do not create a standalone login or registration page as the primary experience. Suspended users are blocked from protected pages and APIs.

### Authentication methods

The first release supports three authentication methods in one auth modal:

1. **Email and password** — create account, sign in, verify email, request password reset, and set a new password.
2. **GitHub OAuth** — sign in or create an account using GitHub's immutable numeric account ID.
3. **Google OAuth** — sign in or create an account using Google's stable OpenID Connect subject (`sub`) as provider identity and require a verified email when email-based identity linking is considered.

The account system must support adding another OAuth provider later by adding a provider configuration and provider-specific identity metadata, not by changing history ownership or user authorization logic.

For email/password:

- Normalize email addresses consistently and enforce a unique index on the normalized email for password-based accounts.
- Hash passwords with Argon2id using a maintained Node-compatible implementation and reviewed parameters; never encrypt or store plaintext passwords. If Argon2id is not deployable in the selected Vercel runtime, use a documented, maintained alternative such as Node's built-in scrypt rather than weakening the hash parameters.
- Require email verification before granting protected workspace access.
- Provide a one-time, expiring, hashed verification token and a one-time, expiring, hashed password-reset token. Store only token hashes.
- Rate-limit registration, login, verification resend, and reset requests; use generic responses that do not reveal whether an email exists.
- Never log passwords, raw tokens, or verification/reset URLs.
- Send transactional messages through a configured email delivery service (Resend is the proposed first provider) with verified sender-domain setup.

For OAuth:

- GitHub: use the immutable numeric GitHub account ID as provider identity and request only basic identity/profile scopes. Do not request repository access.
- Google: use the provider's stable subject identifier and verify the provider's `email_verified` claim before relying on its email for any account-linking decision.
- Never automatically merge an existing email/password account with an OAuth account solely because the email strings match. Require the user to authenticate to the existing account and explicitly link the provider, or complete an equivalent verified ownership challenge.
- Never expose OAuth client secrets or provider tokens to browser code.

### User history

- Saving is explicit; do not save every keystroke or every formatter update.
- Each active user may have at most **five** saved records.
- A sixth save is rejected with a clear limit response. Do not silently overwrite or delete an existing record.
- Save the full original input source, formatted output snapshot, options, removed count, class counts, title, and timestamps.
- Users may only list, view, restore, and delete their own records.
- Restore should put the original input and saved options back through the existing formatter flow. Keep the saved formatted output as a historical preview/snapshot.
- If current editor content is non-empty, ask before replacing it with a restored history.

### Testimonials and public feedback

- Signed-in, active users can submit one testimonial per account in the first release. They can edit or withdraw their own submission.
- A testimonial has a moderation status: `pending`, `approved`, `rejected`, or `hidden`.
- A new submission is always `pending`; it must never appear on the public homepage immediately.
- Only `approved` testimonials may be returned by the public homepage query.
- If a user edits an already approved testimonial, the updated content returns to `pending` until reviewed again. This prevents a previously approved public quote from changing without moderation.
- The submission form should collect the feedback text and a clear public-attribution consent. Display name/avatar and optional role/company must only be shown publicly when the user explicitly consents.
- Users can see their own testimonial's moderation state, edit a pending/rejected item, and withdraw/delete their own item.
- The homepage renders a restrained testimonial section using approved records only. Use server-side retrieval/caching with deliberate revalidation after approval or withdrawal; do not expose pending/rejected records in HTML, client props, or public APIs.

### Admin

Administrators can view user totals/status, search users, inspect a user's saved records, suspend/reactivate accounts, search/filter histories, delete histories, moderate testimonials (approve/reject/hide), and delete accounts with explicit confirmation and a defined cleanup policy.

Admins may inspect saved records but must not silently impersonate users or edit the user's original source/output. Important admin actions, including testimonial moderation and removal, must create audit records.

---

## 4. Architecture decisions

### 4.1 Authentication framework

Use Auth.js (`next-auth`) with GitHub and Google OAuth providers, the Credentials provider for email/password, and the official MongoDB adapter, subject to a compatibility check against the installed Next.js 16 and React 19 versions.

Because Auth.js Credentials requires JWT sessions, use Auth.js JWT session strategy consistently across all three sign-in methods. The MongoDB adapter still persists OAuth user/account records; the application explicitly persists password credentials, verification/reset tokens, profiles, histories, testimonials, and audit records. Do not hand-roll OAuth or session signing, and do not claim Auth.js database-backed sessions are being used in this mixed-provider design. The server-side `sessionVersion` check described below provides revocation/status enforcement.

Official references to verify at implementation time:

- https://authjs.dev/getting-started/installation
- https://authjs.dev/guides/configuring-github
- https://authjs.dev/getting-started/providers/google
- https://authjs.dev/getting-started/authentication/credentials
- https://authjs.dev/reference/nextjs/adapters
- https://authjs.dev/reference/overview

### 4.2 Auth.js strategy when Credentials and OAuth coexist

The email/password flow uses Auth.js `Credentials` with an application-owned user/password verification service. Auth.js documents that the Credentials provider does not itself persist credential users and requires JWT sessions. This is an important architectural constraint: do not assume the MongoDB adapter will automatically create or persist a password account when `authorize()` succeeds.

Implementation requirements:

- Use the MongoDB adapter-compatible users/accounts collections for OAuth identity/account persistence where supported. Create/manage email/password users explicitly in the same canonical Auth.js user collection and store password hashes separately in a `password_credentials` collection keyed by Auth.js user ID.
- Use Auth.js JWT session strategy to support Credentials alongside OAuth. Do not promise database-backed Auth.js sessions in this mixed-provider configuration.
- Persist the canonical user, linked provider identities, and credentials in MongoDB; the JWT is the session transport, not the user database.
- Include a session-version/security-version value in the signed session token and authoritative app profile. Server guards must compare the current profile version/status to the token so password changes, account suspension, account deletion, and admin session revocation invalidate prior sessions.
- Re-check active status and session version in every protected server access path. Do not trust only client session context.
- Configure short, appropriate session/token lifetime and secure, HTTP-only, same-site cookies according to Auth.js and production HTTPS guidance.
- Credentials `authorize()` must validate input, perform constant-shape failure behavior, verify the password hash using a maintained algorithm, enforce verified-email and active-account policy, and return only the minimum safe user object.
- Do not place password hashes, reset tokens, verification tokens, or provider secrets into the Auth.js session/JWT or client session callback.

This changes the earlier database-session preference: **JWT sessions are selected for compatibility with Auth.js Credentials**, while all user, account, profile, verification, reset, history, testimonial, and audit data remains persisted in MongoDB. Confirm this against the installed Auth.js version before implementation.

References: https://authjs.dev/getting-started/authentication/credentials and https://authjs.dev/reference/core/providers/credentials

### 4.3 Modal-first authentication UX

Authentication UI must be a modal layer over the current route, not a separate login/create-account page.

- Add a global auth-modal controller/provider that can open `login`, `register`, `forgot-password`, and `verify-email` states from the Navbar, landing-page CTA, and protected-route redirect.
- Keep the current page mounted underneath the modal. Opening/closing should not reset landing-page scroll, section state, or formatter state when already on an accessible route.
- Reflect modal state in the URL (for example `?auth=login` or `?auth=register`) so it can be reopened by a link and dismissed with browser Back/Forward. Preserve and validate a safe local `callbackUrl`.
- On anonymous `/tool` access, show the public landing page with the login modal open and `callbackUrl=/tool`; after success, navigate to `/tool`.
- The modal contains GitHub and Google OAuth buttons plus email/password forms. Switching between Sign in, Create account, and Forgot password occurs inside the same modal shell.
- Include accessible focus trap, initial focus, Escape close when safe, focus restoration, keyboard navigation, loading/disabled states, field validation, generic errors, and screen-reader announcements.
- Avoid a full-page auth route. A URL state or Next.js parallel/intercepting route may be used only if the final UX keeps the underlying page context for normal client navigation and handles direct/reloaded URLs without unexpectedly rendering a separate auth page.

### 4.4 React 19 optimistic interactions (`useOptimistic`)

Use React 19's built-in `useOptimistic` for interaction feedback where it materially improves perceived responsiveness. Do not add a third-party optimistic-state library.

Approved initial use cases:

- History delete: remove the record from the visible list immediately; restore it if the server rejects the delete.
- History save: show a temporary pending/saving row and optimistic quota feedback, but mark it saved and count it against the real quota only after the server confirms it.
- History restore: show the selected source/options as pending while the authoritative record loads; do not overwrite current unsaved input until confirmation and successful fetch.
- Testimonial submission/edit: show the user's own item immediately as `Pending review`; never optimistically publish it to the public homepage.
- Admin moderation: optimistically update the admin list/status, then reconcile with the server response; roll back and show an error if the operation fails.

Rules:

- `useOptimistic` state is transient UI state, not persistence and not an authorization mechanism.
- Invoke optimistic setters inside React Actions / `startTransition` according to React's documented API.
- Always call the server and reconcile with its canonical response.
- Roll back visually on errors; do not display success before the server confirms it.
- The five-history limit, testimonial approval, role/status, and ownership remain server/database authoritative.
- Add tests for optimistic success, server rejection/rollback, overlapping actions, stale list refreshes, and quota boundary behavior.

Reference: https://react.dev/reference/react/useOptimistic

### 4.5 MongoDB access

Use one reusable MongoDB client/connection module. Prefer the official MongoDB Node.js driver for application collections and the MongoDB adapter's supported connection model. Do not add Mongoose by default or create an unnecessary second connection pool. If an ODM is proposed, document its concrete benefit and connection lifecycle impact before adding it.

Connection reuse must be safe for Next.js development hot reload and Vercel serverless execution. Use a single configured database name and environment-based connection details.

### 4.6 Application profile and authorization

Keep mutable application authorization data separate from adapter-managed OAuth/session records if the selected adapter does not safely support custom profile fields.

An application profile is keyed by Auth.js user ID and stores GitHub ID, display/profile fields, role, status, and timestamps. MongoDB is the authority for role and status. Never trust client state or stale role claims for authorization.

Shared server-only helpers should provide equivalents of:

- `getCurrentUser()`
- `requireUser()`
- `requireActiveUser()`
- `requireAdmin()`

Every protected Route Handler must independently validate session, account status, role, and ownership near the data operation.

### 4.7 Next.js 16 route protection

Next.js 16 uses the `proxy.js` convention (renamed from Middleware). A `src/proxy.js` may provide an optimistic cookie/session-presence redirect if useful. It must not be the sole authorization layer or perform unnecessary database work on every request. Protected server pages, Route Handlers, and data functions must still enforce authorization.

Reference: https://nextjs.org/docs/app/guides/authentication and https://nextjs.org/docs/app/api-reference/file-conventions/proxy

### 4.8 Protect `/tool` without rewriting the formatter

The current `src/app/tool/page.js` is a client component. Split route authorization from client formatter behavior:

- `src/app/tool/page.js`: server component; checks active session and renders the client workspace.
- `src/app/tool/FormatterClient.js`: holds the existing client formatter implementation with minimal changes.

This is a responsibility split, not a formatter rewrite. Verify formatter behavior after moving the component and before adding persistence.

### 4.9 Concurrency-safe five-history limit

A `countDocuments()` followed by `insertOne()` is unsafe: two concurrent requests can both see four records and create a sixth record.

Recommended database-enforced slot strategy:

- Each history has a `slot` integer from `0` through `4`.
- Add unique compound index `{ userId: 1, slot: 1 }`.
- On save, attempt an available slot; if a duplicate-key collision occurs because another request claimed it, retry the next slot.
- If all five slots are occupied, return the limit response.
- Deleting a history frees its slot.

The unique index is the final concurrency guarantee. Ensure index creation is complete before enabling history writes. A different design is acceptable only if it provides an equivalent database-level concurrency guarantee and documents its trade-offs.

---

## 5. Data model and indexes

The final Auth.js collections must follow the official MongoDB adapter conventions for the selected version. Do not duplicate adapter-managed user/account lifecycle data unnecessarily. With JWT sessions, do not create an unused Auth.js database sessions collection unless another feature requires it.

### Application user profile

Suggested canonical application profile document (linked to the Auth.js user ID):

```js
{
  _id: ObjectId,
  authUserId: ObjectId,         // canonical identity from Auth.js users collection
  emailNormalized: String | null,
  name: String | null,
  username: String | null,
  avatar: String | null,
  role: "user" | "admin",
  status: "active" | "suspended",
  emailVerifiedAt: Date | null,
  sessionVersion: Number,
  createdAt: Date,
  updatedAt: Date,
  lastLoginAt: Date
}
```

Provider identities (GitHub numeric ID, Google `sub`, and future providers) are kept in the Auth.js adapter's accounts collection using its provider + providerAccountId identity pair. Do not add a single-provider-only `githubId` field as the canonical account identity.

Suggested `password_credentials` document:

```js
{
  _id: ObjectId,
  authUserId: ObjectId,        // unique; one password credential per canonical user
  passwordHash: String,        // Argon2id PHC string or approved scrypt encoding
  passwordUpdatedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

Suggested `auth_action_tokens` document for email verification and password reset:

```js
{
  _id: ObjectId,
  authUserId: ObjectId,
  purpose: "verify-email" | "reset-password",
  tokenHash: String,           // never store the raw token
  expiresAt: Date,
  consumedAt: Date | null,
  createdAt: Date
}
```

Indexes:

- Unique `authUserId` in application profiles and `password_credentials`.
- Unique normalized email in the canonical Auth.js users collection (verify compatibility with adapter/index setup before creating the index).
- Unique `{ purpose: 1, tokenHash: 1 }` for action tokens and TTL/expiry cleanup where appropriate; expiry must still be checked during token consumption.
- Role/status indexes if query patterns justify them.

Do not store provider access/refresh tokens in application profiles or expose them to client sessions. Follow the adapter's storage and unlinking lifecycle.

### Formatting history

Suggested `formatting_histories` document:

```js
{
  _id: ObjectId,
  userId: ObjectId, // app_users._id; derived from server session
  slot: Number, // integer 0..4, unique per user
  title: String,
  originalInput: String, // complete original Tailwind/HTML/JSX/Motion source
  formattedOutput: String,
  options: {
    sortEnabled: Boolean,
    removeDuplicates: Boolean
  },
  removedCount: Number,
  inputClassCount: Number,
  outputClassCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

Indexes:

- Unique compound `{ userId: 1, slot: 1 }`.
- Listing `{ userId: 1, createdAt: -1 }`.
- Add global admin search indexes only when justified by measured queries.

### Testimonials

Suggested `testimonials` document:

```js
{
  _id: ObjectId,
  userId: ObjectId,          // derived from authenticated profile
  body: String,
  displayName: String | null,
  roleOrCompany: String | null,
  attributionConsent: Boolean,
  attributionConsentAt: Date | null,
  status: "pending" | "approved" | "rejected" | "hidden",
  submittedAt: Date,
  updatedAt: Date,
  reviewedAt: Date | null,
  reviewedBy: ObjectId | null,
  moderationNote: String | null,
  withdrawnAt: Date | null
}
```

Indexes:

- Unique `userId` for one active testimonial per account in the first release (decide whether soft-deleted submissions retain this slot).
- Public query index `{ status: 1, reviewedAt: -1 }` or a measured equivalent.
- Admin review queue index `{ status: 1, submittedAt: 1 }`.

Only approved and consented records are returned to public clients. Do not send pending/rejected records in the homepage response.

### Admin audit log

Suggested `admin_audit_logs` document:

```js
{
  _id: ObjectId,
  actorUserId: ObjectId,
  action: String,
  targetUserId: ObjectId | null,
  targetHistoryId: ObjectId | null,
  targetTestimonialId: ObjectId | null,
  metadata: Object,
  createdAt: Date
}
```

Record sensitive administrative actions such as suspend/reactivate, account deletion, history deletion, and testimonial moderation. Do not put OAuth secrets, access tokens, passwords, reset tokens, or full source code in audit metadata.

---

## 6. Proposed route and file structure

Adapt this proposal to discovered conventions. Avoid duplicate providers, models, database clients, or guards. The structure below deliberately has **no standalone `/login` or `/register` page**; auth views are states inside a globally mounted modal shell.

```text
src/
├── auth.js
├── proxy.js                         # optional optimistic redirects only
├── lib/
│   ├── mongodb.js                   # shared MongoDB client/database
│   ├── auth/
│   │   ├── session.js               # current user and guards
│   │   ├── credentials.js           # credential verification / password hash
│   │   ├── account-linking.js       # explicit safe OAuth linking
│   │   ├── email-tokens.js          # one-time verification/reset tokens
│   │   └── permissions.js           # role/status/session-version policy
│   ├── db/
│   │   ├── collections.js           # collection/index initialization
│   │   ├── history-repository.js    # ownership-safe history operations
│   │   └── testimonial-repository.js
│   ├── email/
│   │   └── send.js                  # transactional email provider adapter
│   └── validation/
│       ├── auth.js
│       ├── history.js
│       ├── testimonial.js
│       └── admin.js
└── app/
    ├── api/
    │   ├── auth/[...nextauth]/route.js
    │   ├── auth/register/route.js
    │   ├── auth/verify-email/route.js
    │   ├── auth/resend-verification/route.js
    │   ├── auth/forgot-password/route.js
    │   ├── auth/reset-password/route.js
    │   ├── auth/link-provider/route.js
    │   ├── user/me/route.js
    │   ├── history/route.js
    │   ├── history/[id]/route.js
    │   ├── testimonials/route.js
    │   ├── testimonials/[id]/route.js
    │   └── admin/
    │       ├── overview/route.js
    │       ├── users/route.js
    │       ├── users/[id]/route.js
    │       ├── history/route.js
    │       ├── history/[id]/route.js
    │       ├── testimonials/route.js
    │       └── testimonials/[id]/route.js
    ├── components/
    │   └── auth/
    │       ├── AuthModalProvider.js
    │       ├── AuthModal.js
    │       ├── LoginForm.js
    │       ├── RegisterForm.js
    │       ├── ForgotPasswordForm.js
    │       └── OAuthButtons.js
    ├── tool/
    │   ├── page.js                  # authenticated server entry
    │   └── FormatterClient.js       # existing client formatter
    ├── history/page.js
    ├── account/page.js
    └── admin/
        ├── page.js
        ├── users/page.js
        ├── history/page.js
        └── testimonials/page.js
```

Actual paths may be adjusted to the repository's current conventions. Auth modal provider must be mounted without breaking the existing ThemeProvider, TransitionProvider, SmoothScroll, or Navbar.

---

## 7. Phased implementation plan

Each phase has a scope, deliverables, and acceptance gate. Do not skip a gate to rush ahead.

### Phase 0 — Plan and working-branch setup

**Status:** Completed — the feature plan remains on feature/admin-page and is updated alongside implementation.

Tasks:

- Inspect the current feature/admin-page branch and confirm the repository structure, package versions, formatter entry points, and existing documentation.
- Consolidate the authentication/workspace plan into the canonical path `docs/AUTHENTICATION-HISTORY-ADMIN-IMPLEMENTATION-PLAN.md`.
- Keep all work on the existing feature/admin-page branch; do not create a new branch or modify `main`.
- Record the Supabase-versus-MongoDB documentation conflict and make the selected MongoDB + Auth.js architecture explicit.
- Do not add authentication dependencies or modify application source in this documentation-only phase.

Acceptance gate:

- The plan is committed at the canonical `docs/` path on feature/admin-page.
- The duplicate plan file is removed so there is one canonical authentication/workspace plan.
- No application source files are modified in this phase.

### Phase 1 — Baseline regression audit and test contract

Tasks:

- Record current formatter behavior with representative fixtures.
- Add or establish tests for plain Tailwind, multiline static `className`, HTML `class`, JSX, Motion props, arbitrary values, responsive/dark variants, sorting, conflict removal, and removal-count reporting.
- Verify the whitespace-normalization boundary and prevent markup mode from flattening unrelated JSX/HTML source.
- Confirm copy, clear, double-click-to-clear, GeminiBorder, theme switching, Lenis, and responsive behavior.
- Record existing defects separately rather than silently attributing them to authentication work.

Deliverables:

- Baseline test/verification results.
- Formatter preservation contract.
- Identified integration points and approved deviations.

Acceptance gate:

- Existing formatter behavior is protected by tests or repeatable fixtures.
- The markup/Motion preservation regression is resolved or has a safe, explicitly documented boundary before auth work touches `/tool`.
- Baseline lint/build status is recorded.

### Phase 2 — MongoDB and multi-method Auth.js foundation

Tasks:

- Verify current Auth.js, GitHub provider, Google provider, Credentials provider, MongoDB adapter, MongoDB driver, password-hashing implementation, email delivery package, and Next.js 16 compatibility.
- Reconcile the Auth.js Credentials requirement for JWT sessions with OAuth adapter persistence; do not assume database sessions are compatible with Credentials.
- Add only required dependencies.
- Implement one reusable MongoDB client/database module.
- Configure GitHub and Google OAuth providers and Auth.js Credentials.
- Configure one canonical application user model for all methods; persist OAuth provider/account identities and credentials user records without duplicate users.
- Implement registration with normalized unique email, Argon2id password hash, verification email, and one-time token lifecycle.
- Implement login with generic failure responses, rate limiting, verified-email enforcement, and suspended-account checks.
- Implement email verification, resend verification, forgot-password, and reset-password flows with hashed, expiring, single-use tokens.
- Define safe explicit OAuth account linking. Never auto-link solely by matching unverified email.
- Use JWT sessions for compatibility with Auth.js Credentials; persist `sessionVersion`/revocation state in the app profile and validate it in server guards.
- Configure the official MongoDB adapter for OAuth identity/account persistence where supported by the chosen version.
- Bootstrap the initial administrator from server-only immutable provider ID(s) or an explicitly provisioned admin record. Never allow registration payloads to set `role`.
- Add environment documentation without committing secrets.
- Keep provider scopes minimal; GitHub must not request repository access.

Deliverables:

- Working GitHub OAuth, Google OAuth, and email/password registration/login.
- Email verification and password reset.
- Consistent MongoDB identity/profile records and safe provider linking.
- Secure JWT session configuration with server-side revocation/status checks.
- Local OAuth and email-delivery setup instructions.

Acceptance gate:

- New users can register by email/password and must verify email before protected access.
- New users can sign in with GitHub or Google.
- Returning users resolve to the same canonical application account.
- Duplicate/unsafe account linking is rejected and provides a safe recovery path.
- Password hashes use the approved password hashing algorithm; plaintext passwords and raw tokens are never stored.
- Rate limits and generic auth errors work.
- Password reset tokens are single-use and expire.
- Sign-out, password change, suspension, and admin revocation invalidate/restrict existing sessions according to the documented session-version policy.
- Admin provisioning is server-controlled.
- No secret appears in browser bundles, logs, or committed files.

### Phase 3 — Modal authentication UX, server authorization, and protected workspace

Tasks:

- Implement a global AuthModalProvider/AuthModal available from the current Navbar and landing-page CTAs.
- Provide modal modes for Sign in, Create account, and Forgot password; show GitHub and Google OAuth options in the same shell.
- Keep the current route mounted behind the modal; do not navigate users to a separate full-page login or registration screen.
- Reflect modal mode in URL query state and support browser Back/Forward, refresh/deep-link behavior, Escape where safe, focus trap/restoration, keyboard access, and accessible validation/error states.
- Redirect anonymous `/tool` visits to the public landing page with the login modal open and a safely validated callback destination of `/tool`.
- Implement shared server-side session/profile/role/status/session-version guards.
- Split `/tool` into an authenticated server route entry and client formatter component.
- Preserve formatter state, props, and handlers with minimal movement.
- Keep the landing page public.
- Update Navbar for sign-in/create-account actions and authenticated avatar/profile menu.
- Add History, Account, and conditional Admin navigation.
- Preserve navbar motion, responsive behavior, theme toggle, page transitions, and Lenis.
- Add an optional Next.js 16 `proxy.js` only if useful for optimistic redirects; server checks remain authoritative.

Deliverables:

- Modal-first auth experience over the current page.
- Protected `/tool`.
- Auth-aware navigation and profile menu.
- Account linking and session policy reflected in the UI.

Acceptance gate:

- Login/create account/forgot password all render in the same modal shell.
- Opening/closing the modal does not unnecessarily reset underlying page context.
- Anonymous `/tool` access opens the login modal over the landing page; success returns to `/tool`.
- OAuth and email/password flows work from the modal.
- Active users retain all formatter interactions.
- Suspended users and stale/revoked session versions cannot access protected workspace/API operations.
- Landing page remains public.
- Admin navigation is not available to normal users.

### Phase 4 — History API and strict five-record quota

Tasks:

- Create history collection/index initialization.
- Implement authenticated list, create, detail, and delete operations.
- Derive ownership only from the validated server session/profile.
- Store full original source, formatted snapshot, options, counts, title, and timestamps.
- Implement database-enforced five-slot allocation with unique index and duplicate-key retry, or an equally safe alternative.
- Do not overwrite older records when the limit is reached.
- Validate payload size and fields.
- Return consistent errors for invalid IDs, missing records, limit reached, unauthenticated, and unauthorized requests.

Deliverables:

- History Route Handlers/repository.
- Five-history quota enforcement.
- Ownership-safe APIs.

Acceptance gate:

- Users can save zero to five records.
- Sixth save returns HTTP 409 and does not replace prior data.
- Concurrent save attempts cannot create more than five records for one user.
- Delete frees capacity.
- Guessing another user's record ID does not permit read/restore/delete.
- Invalid or empty input cannot create malformed history.

### Phase 5 — User history and account UI

Tasks:

- Build `/history` with saved count (e.g. `3 / 5`), previews, dates, formatting options, and removed-count metadata.
- Add explicit Save History action to the existing formatter.
- Guard save while formatting is incomplete.
- Keep any title entry flow compact and optional.
- Add restore flow with confirmation when current input is non-empty.
- Restore original source/options through existing formatter behavior.
- Add delete confirmation and empty/loading/error states.
- Use React 19 `useOptimistic` for history save/delete/restore interactions where useful: show pending save/delete/restore immediately, reconcile with canonical server responses, and roll back on failure.
- Keep server quota authoritative: optimistic UI must not claim a slot has been permanently saved until the server returns success.
- Build lightweight `/account` profile page.

Deliverables:

- User history list/actions.
- Explicit save flow and quota feedback.
- Account/profile screen.

Acceptance gate:

- Save/restore/delete works after refresh and a new session.
- History remains private to its owner.
- Restore does not silently replace unsaved current work.
- User sees a clear five-record limit state.
- Optimistic save/delete/restore states reconcile on success and roll back on API failure.
- Formatting behavior remains unchanged.

### Phase 6 — User testimonials, moderation workflow, and public homepage rendering

Tasks:

- Add a testimonial model/collection with user ownership, feedback text, attribution consent, moderation status, timestamps, and reviewer metadata.
- Allow authenticated, active users to submit one testimonial in the first release and edit/withdraw their own submission.
- Require explicit consent before displaying a public name, avatar, role, or company. Do not assume account profile visibility equals testimonial attribution consent.
- New and edited submissions enter `pending` status. An edit to an approved testimonial must return it to pending review.
- Add user-facing testimonial management/status UI, including pending, approved, rejected, and withdrawn states.
- Add a responsive testimonial section to the public landing page that fetches and renders only approved, consented testimonials.
- Ensure pending/rejected/hidden items are never returned from public queries or included in client page data.
- Add safe text rendering, content length limits, request validation, rate limits, and abuse-report/moderation affordances where appropriate.
- Plan cache/revalidation so admin approval or withdrawal updates the homepage without exposing unapproved content.
- Use `useOptimistic` for the signed-in user's own submission/edit status (show `Pending review`) while the request is in flight; public homepage must remain server-approved only.

Deliverables:

- User testimonial submission and management.
- Moderated testimonial API and persistence.
- Admin-ready moderation queue integration.
- Public homepage testimonial section backed exclusively by approved records.

Acceptance gate:

- Anonymous users can see approved testimonials but cannot submit feedback.
- Authenticated users can submit/edit/withdraw only their own testimonial.
- New or edited testimonials never appear publicly before approval.
- Public API/page output never includes pending/rejected/hidden records.
- Public attribution only appears when consent is recorded.
- Admin approval/rejection/withdrawal is reflected after safe cache revalidation.
- Optimistic feedback rolls back or displays an error when persistence fails.

### Phase 7 — Admin workspace and audit trail

Tasks:

- Build admin overview with users, active/suspended counts, and saved-history totals.
- Build user search/list/detail screens.
- Implement suspend/reactivate and account deletion with confirmation.
- Build global saved-history search/filter/detail/delete.
- Build a testimonial moderation queue with pending/approved/rejected/hidden filters, preview, approve, reject, hide, and delete actions.
- Admin inspection must not mutate user source/output or bypass testimonial consent.
- Record important admin actions in audit collection.
- Block suspended/deleted accounts on the next protected request and define session cleanup.
- Define user deletion cleanup across app profile, Auth.js identity/accounts, password credentials, action tokens, histories, and testimonials. Revoke JWT sessions by invalidating/deleting the authoritative profile/session version. Retain only minimal audit references required by policy.

Deliverables:

- `/admin`, `/admin/users`, `/admin/history`, and `/admin/testimonials`.
- Admin-only APIs.
- Audit log.

Acceptance gate:

- Normal user receives 403 for admin pages/APIs.
- Admin can inspect user and history data.
- Suspension blocks the next protected request, not merely after a UI refresh.
- Reactivation restores access.
- Destructive actions require confirmation and create audit entries.
- Browser-supplied user IDs/roles never grant authority.

### Phase 8 — Security, regression, and production verification

Tasks:

- Test authentication, sessions, route protection, and OAuth failure paths.
- Test history ownership isolation and IDOR attempts.
- Test concurrent quota enforcement.
- Test suspended/deleted users.
- Run every formatter regression fixture from Phase 1.
- Test mobile/tablet/desktop, dark/light theme, navigation, Motion, GeminiBorder, Lenis, and CopyToast.
- Run Biome checks and production build.
- Verify MongoDB Atlas indexes and connection reuse in deployment.
- Review logs for token/secret leakage.
- Verify production OAuth callback and Vercel environment variables.

Deliverables:

- Test matrix with actual pass/fail results.
- Production environment/deployment checklist.
- Known limitations and rollback notes.

Acceptance gate:

- No unresolved critical authentication, authorization, or data-isolation defect.
- Core formatter regression tests pass.
- `npm run lint` passes.
- `npm run build` passes.
- Production OAuth and database connectivity are verified before release.

### Phase 9 — Final documentation update and implementation record

Tasks:

- Update this document with actual implementation status and shipped architecture.
- Replace proposed paths/schema with actual paths/schema where they differ.
- Record actual installed package versions.
- Record actual environment variables and OAuth callback URLs (names/format only; never secret values).
- Record tests/builds actually run and their results.
- Document known limitations and deviations.
- Update README only where public product behavior has genuinely changed. Do not overstate capabilities.

Deliverables:

- Updated implementation plan and implementation record.
- Updated setup/deployment documentation where required.

Acceptance gate:

- Documentation matches shipped code.
- No secrets are committed.
- Local planning document is updated after implementation but remains outside the repository and Git history.

---

## 8. API contract proposal

All endpoints require server-side authentication/authorization appropriate to the resource.

### Authentication and account

- `POST /api/auth/register` — create email/password account and send verification email.
- Auth.js provider sign-in — GitHub, Google, and Credentials.
- `POST /api/auth/verify-email` — consume one-time email verification token.
- `POST /api/auth/resend-verification` — rate-limited verification resend.
- `POST /api/auth/forgot-password` — generic response and send reset email when eligible.
- `POST /api/auth/reset-password` — consume one-time reset token and update password/session version.
- `POST /api/auth/link-provider` or the provider's supported OAuth linking flow — require an authenticated account and explicit confirmation.
- `GET /api/user/me` — current profile and effective role/status.

### Testimonials

- `GET /api/testimonials` — public approved-and-consented records only.
- `GET /api/testimonials/me` — authenticated user's own testimonial and moderation status.
- `POST /api/testimonials` — submit testimonial; default status is pending.
- `PATCH /api/testimonials/[id]` — edit own testimonial; any content edit returns it to pending.
- `DELETE /api/testimonials/[id]` — withdraw/delete own testimonial.
- Admin testimonial endpoints are listed below.

### History

- `GET /api/history` — current user's saved records and quota count.
- `POST /api/history` — save record; server derives owner and slot.
- `GET /api/history/[id]` — retrieve one owned record.
- `DELETE /api/history/[id]` — delete one owned record.

### Admin

- `GET /api/admin/overview` — dashboard aggregates.
- `GET /api/admin/users` — paginated/searchable users.
- `GET /api/admin/users/[id]` — user details and history summary.
- `PATCH /api/admin/users/[id]` — permitted status changes only.
- `DELETE /api/admin/users/[id]` — confirmed account deletion and cleanup.
- `GET /api/admin/history` — paginated/searchable history records.
- `DELETE /api/admin/history/[id]` — admin deletion with audit event.
- `GET /api/admin/testimonials` — paginated moderation queue.
- `PATCH /api/admin/testimonials/[id]` — approve/reject/hide with reviewer metadata.
- `DELETE /api/admin/testimonials/[id]` — remove testimonial with audit event.

Suggested status mapping:

| Status | Meaning |
|---|---|
| 200 | Successful read/update |
| 201 | History saved |
| 400 | Invalid payload/validation failure |
| 401 | No valid authenticated session |
| 403 | Wrong role or suspended account |
| 404 | Record not found or not visible to caller |
| 409 | Five-history limit reached or conflicting account-link operation |
| 413 | Source exceeds configured request-size limit |
| 422 | Invalid or unverified credential/token state |
| 429 | Rate limit exceeded |
| 500 | Unexpected server error |

Do not leak stack traces, database internals, or OAuth secrets in API responses.

---

## 9. Environment and OAuth setup

Create `.env.example` with placeholders only. Expected variables:

```dotenv
MONGODB_URI=
MONGODB_DB=

AUTH_SECRET=
AUTH_GITHUB_ID=
AUTH_GITHUB_SECRET=
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=

# Email delivery (proposed: Resend)
RESEND_API_KEY=
AUTH_EMAIL_FROM=

# Initial admin bootstrap; store immutable provider account IDs
ADMIN_GITHUB_ID=
ADMIN_GOOGLE_SUB=
```

Only add `AUTH_URL`, `AUTH_TRUST_HOST`, or other variables if the selected Auth.js version/deployment configuration actually requires them. Document the exact variables used by implementation. Password hashing configuration should use safe reviewed defaults, not environment-controlled weak parameters.

OAuth callback URLs:

- GitHub local: `http://localhost:3000/api/auth/callback/github`
- GitHub production: `https://class-fuse.vercel.app/api/auth/callback/github`
- Google local: `http://localhost:3000/api/auth/callback/google`
- Google production: `https://class-fuse.vercel.app/api/auth/callback/google`

Create separate local and production OAuth applications where provider configuration or callback restrictions require them. Store credentials in local environment files and Vercel project environment settings; never commit them.

Email delivery setup must verify the sending domain and configure SPF/DKIM/DMARC as required by the chosen provider. MongoDB Atlas setup must use a dedicated least-privilege database user, appropriate network access rules, and verified production connectivity.

---

## 10. Security requirements

Non-negotiable requirements:

1. Never trust `userId`, `role`, `status`, or ownership sent by the browser.
2. Resolve identity from the validated Auth.js session and authoritative MongoDB profile.
3. Check account status and admin permission server-side on protected operations.
4. Scope user history operations by the authenticated profile ID.
5. Enforce the five-history cap with a database-level concurrency strategy.
6. Protect admin APIs independently of UI visibility.
7. Keep secrets/OAuth tokens out of client bundles, logs, and repository history.
8. Do not request GitHub repository scopes.
9. Validate IDs, payload shape, input length, pagination, and filter values.
10. Render saved source as escaped text; never execute it as HTML/JSX.
11. Do not execute user-supplied or restored code.
12. Define account-deletion cleanup across app profile, Auth.js identity/accounts, password credentials, action tokens, histories, testimonials, and audit references. Because sessions use JWTs, increment/revoke the profile session version and make guards reject deleted profiles; do not assume there is a database session row to delete.
13. Keep audit metadata minimal; exclude source code and secrets.
14. Rate-limit sensitive endpoints where appropriate.
15. Do not treat Proxy or client-side guards as the authorization boundary.
16. Store only Argon2id (or approved fallback) password hashes; never store plaintext passwords.
17. Require verified email for password accounts and use hashed, single-use, expiring verification/reset tokens.
18. Rate-limit login, registration, email resend, reset, and provider-linking operations; avoid account-enumeration responses.
19. Never auto-link OAuth identities solely because an email string matches. Require verified ownership and an explicit linking action.
20. Validate JWT session version against the authoritative user profile to support password-change, suspension, deletion, and admin revocation.
21. Require explicit public-attribution consent for testimonials; serve only approved testimonials from public endpoints and homepage data.
22. Escape/render testimonial text as text; do not interpret user feedback as HTML/MDX or executable content.
23. Optimistic UI is never authoritative: quota, moderation, ownership, and permissions are decided by the server/database.

---

## 11. Test matrix

### Authentication/account

- [ ] Email/password registration creates one canonical user record.
- [ ] Password is stored only as an Argon2id/approved password hash.
- [ ] Unverified email account cannot access protected workspace.
- [ ] Email verification token is hashed, single-use, and expires.
- [ ] Password reset uses a hashed, single-use, expiring token.
- [ ] Generic login/forgot-password responses do not reveal whether an email exists.
- [ ] Login/register/resend/reset endpoints are rate-limited.
- [ ] GitHub first login creates/reuses one linked identity/profile.
- [ ] Google first login creates/reuses one linked identity/profile and checks verified email as required.
- [ ] Returning OAuth login reuses the correct canonical account.
- [ ] OAuth collision with an existing email/password account requires explicit verified linking.
- [ ] Sign-out invalidates the client session.
- [ ] Password change, suspension, and admin revocation invalidate older session versions.
- [ ] Session persistence works after refresh/revisit.
- [ ] Invalid/cancelled OAuth flow displays a useful error.
- [ ] Missing GitHub email does not break provisioning.
- [ ] Admin bootstrap uses immutable provider identity.
- [ ] Suspended account cannot access protected pages/APIs.

### Authentication modal

- [ ] Sign in, create account, and forgot password display in one modal shell.
- [ ] Modal opens from Navbar and landing-page CTAs without navigating to a standalone auth page.
- [ ] Underlying page remains mounted and retains scroll/context when opened/closed.
- [ ] Modal URL state supports Back/Forward and safe callback URL handling.
- [ ] Anonymous `/tool` visit opens login modal over landing page and returns to `/tool` after success.
- [ ] OAuth buttons and email/password forms share consistent loading/error states.
- [ ] Keyboard focus trap, focus restore, Escape behavior, and screen-reader labels work.

### Route access

- [ ] Landing page remains public.
- [ ] Anonymous `/tool` redirects to login.
- [ ] Login returns to safe requested destination.
- [ ] Active user can access tool/history/account.
- [ ] Normal user cannot access admin pages/APIs.
- [ ] Admin can access admin pages/APIs.

### History/quota

- [ ] Save one record.
- [ ] Save five records.
- [ ] Sixth save returns 409 and does not replace prior data.
- [ ] Concurrent attempts cannot exceed five records.
- [ ] Deleting a record allows a replacement save.
- [ ] Restore reloads original source/options.
- [ ] Restore with non-empty current input requires confirmation.
- [ ] User cannot read/delete another user's record by changing ID.
- [ ] Quota count remains correct after deletion/refresh.

### Optimistic UI

- [ ] History save displays a pending row and reconciles with the server's canonical record.
- [ ] History save failure removes the optimistic row and preserves quota state.
- [ ] History delete hides the row immediately and restores it on failure.
- [ ] History restore does not replace input until confirmation and successful retrieval.
- [ ] Concurrent optimistic actions reconcile without stale list overwrites.
- [ ] Optimistic count never bypasses the server-enforced five-history limit.
- [ ] Testimonial submission appears as `Pending review` in the user's own UI but not publicly.
- [ ] Admin moderation optimistic state rolls back on failure.

### Testimonials

- [ ] Authenticated user can submit one testimonial.
- [ ] Anonymous user cannot submit.
- [ ] User can only edit/withdraw their own testimonial.
- [ ] New testimonial is pending by default.
- [ ] Editing approved testimonial returns it to pending.
- [ ] Public homepage/API returns approved testimonials only.
- [ ] Public attribution is hidden unless explicit consent was recorded.
- [ ] Admin approve/reject/hide/delete updates the public homepage after revalidation.
- [ ] Testimonial content limits, rate limits, and safe text rendering work.

### Admin

- [ ] Dashboard aggregates match stored records.
- [ ] Search/pagination work.
- [ ] Suspend blocks the next protected request.
- [ ] Reactivate restores access.
- [ ] History deletion creates audit event.
- [ ] Testimonial moderation/deletion creates audit event.
- [ ] User deletion follows documented cleanup policy.
- [ ] Normal user cannot promote self/another user.

### Formatter regression

- [ ] Plain Tailwind string.
- [ ] Multiline Tailwind string.
- [ ] HTML `class="..."`.
- [ ] JSX `className="..."`.
- [ ] `motion.div` with `initial`, `animate`, `exit`, `transition`, `whileHover`, and `whileInView`.
- [ ] Original non-class attributes remain unchanged.
- [ ] Multiline markup remains formatted outside class values.
- [ ] Responsive variants.
- [ ] Dark-mode variants.
- [ ] Arbitrary values and selectors.
- [ ] Sorting on/off.
- [ ] Duplicate/conflict removal on/off and accurate removed count.
- [ ] Copy, clear, double-click-to-clear, and CopyToast.
- [ ] GeminiBorder/editor interactions.
- [ ] Dark/light themes.
- [ ] Lenis/scroll behavior.
- [ ] Desktop/tablet/mobile.

### Build/deployment

- [ ] `npm run lint`.
- [ ] `npm run build`.
- [ ] Local OAuth callback verified.
- [ ] Production OAuth callback verified.
- [ ] MongoDB production indexes verified.
- [ ] Vercel environment variables configured.
- [ ] No secrets in Git history or client bundles.

---

## 12. Git and documentation workflow

All current feature work must stay on feature/admin-page unless the project owner explicitly changes the branch workflow. Do not modify main directly.

### Branch workflow

Start by synchronizing the existing branch:

```bash
git fetch origin
git switch feature/admin-page
git pull --ff-only origin feature/admin-page
```

Before each implementation session, confirm the current branch and working tree:

```bash
git branch --show-current
git status --short
```

The expected branch is feature/admin-page. Commit only the files related to the current phase. Do not force-push, reset shared history, or overwrite unrelated changes.

### Planning document handling

The canonical implementation plan is tracked at:

```text
docs/AUTHENTICATION-HISTORY-ADMIN-IMPLEMENTATION-PLAN.md
```

Keep this document in the repository during collaborative planning and implementation so the agreed scope, architecture decisions, acceptance gates, and progress remain visible on feature/admin-page. It is documentation only: do not import it into application code, include it in a client bundle, or treat it as runtime configuration.

If an app-only local source handoff is requested later, planning-only documents may be omitted from that handoff. Do not delete shared repository documentation or rewrite branch history as part of packaging unless explicitly requested.

### Implementation commits

Use small, reviewable commits on feature/admin-page as phases are completed. Suggested messages:

```text
docs(auth): align workspace implementation plan
test: add formatter regression coverage
docs: reconcile backend architecture references
feat(auth): add email password and OAuth authentication
feat(auth): add modal-first account flows and protect workspace
feat(history): add private history persistence and quota
feat(history): add optimistic save restore and delete interactions
feat(testimonials): add moderated user feedback and homepage section
feat(admin): add user history and testimonial management
test: verify auth history testimonials and formatter isolation
```

Adjust boundaries to actual changes. Do not make empty or misleading commits. Never commit `.env`, credentials, OAuth secrets, private tokens, or generated secrets.

### Final handoff

After implementation and verification:

1. Update the canonical plan with the actual architecture, file paths, dependency versions, data indexes, quota strategy, security behavior, and deployment setup.
2. Record only tests and build checks that were actually run, with their real results.
3. Reconcile or clearly supersede legacy Supabase-based backend documents so future contributors see one selected backend architecture.
4. Verify that no secrets are present in Git history or client bundles.
5. Keep the canonical documentation on feature/admin-page; exclude planning-only docs from an app-only local source handoff only when that packaging is requested.

Do not merge or cherry-pick this work into `main` unless explicitly requested.

## 13. Definition of done

The feature is complete only when:

- Email/password registration/login, email verification/reset, GitHub OAuth, and Google OAuth work locally and in production.
- OAuth account linking is explicit and verified; user identities are canonical across providers.
- Secure sessions support server-side revocation/status checks.
- Login, create-account, and forgot-password use an accessible modal over the current route, not standalone auth pages.
- `/tool` is server-protected for active authenticated users.
- Existing formatter functionality works without regression.
- Users can explicitly save, list, restore, and delete their own histories.
- React 19 `useOptimistic` improves history/testimonial/admin interactions with reliable rollback and server reconciliation.
- The five-record cap is database-enforced, including concurrent saves.
- Users can submit/edit/withdraw testimonials; only approved, consented testimonials render on the homepage.
- Users cannot access other users' records.
- Admin role is securely provisioned and cannot be self-assigned.
- Admins can manage users, saved histories, and testimonial moderation.
- Suspended accounts are blocked server-side.
- Sensitive admin actions are audited.
- Themes, responsiveness, Motion, GeminiBorder, and Lenis remain intact.
- Lint and production build pass.
- Documentation reflects shipped code.
- All current implementation commits for this milestone are on feature/admin-page.
- The canonical implementation plan is tracked at `docs/AUTHENTICATION-HISTORY-ADMIN-IMPLEMENTATION-PLAN.md` and kept out of the application runtime/client bundle.

---

## 14. External implementation references to verify

Use current official documentation during implementation rather than copying configuration from old tutorials:

- Auth.js Credentials provider: https://authjs.dev/getting-started/authentication/credentials — Credentials does not automatically persist users and requires JWT sessions; implement user/password persistence and security logic in the application repository.
- Auth.js GitHub provider: https://authjs.dev/getting-started/providers/github
- Auth.js Google provider: https://authjs.dev/getting-started/providers/google — Google provides an `email_verified` claim; verify it before using email in account-link decisions.
- Auth.js OAuth configuration: https://authjs.dev/guides/configuring-oauth-providers
- React `useOptimistic`: https://react.dev/reference/react/useOptimistic — optimistic state is temporary and must reconcile to the canonical state when an Action completes.
- Next.js Intercepting Routes: https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes
- Next.js Parallel Routes: https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes

The modal requirement is stricter than a conventional dedicated login page: the intended UX is a modal over the current page. Use query-backed global modal state or a carefully implemented parallel/intercepting route pattern only if it preserves that behavior on normal navigation and protected-route redirects.

---

## 15. Current phase status

Status reflects the repository implementation reviewed on 23 November 2026. It is a code-presence review; do not interpret it as a claim that every production environment variable or external provider is configured correctly.

| Phase | Current status | Evidence / note |
|---|---|---|
| Phase 0 — Plan and working-branch setup | Completed | Canonical plan retained on feature/admin-page |
| Phase 1 — Baseline regression audit | Completed for current implementation | Node test suite and full-source Biome workflow exist |
| Phase 2 — MongoDB and multi-method authentication | Implemented | Auth.js, MongoDB, Credentials, GitHub, Google, Argon2id, token and rate-limit repositories are present |
| Phase 3 — Modal auth and protected workspace | Implemented | Auth modal, active-user session guard, and protected /tool flow are present |
| Phase 4 — History API and quota | Implemented | Owner-scoped history APIs, five-record slot index and quota are present |
| Phase 5 — User history/account UI | Implemented | History list, restore, delete and formatter save interactions are present |
| Phase 6 — User testimonials and homepage display | Implemented | Owner APIs, moderation status, consent filter, public endpoint, and homepage section are present |
| Phase 7 — Admin workspace and moderation | Implemented | Overview, users, global history, testimonial moderation, and server-side requireAdmin guards are present |
| Phase 8 — Security and regression verification | Implemented; continue regression on changes | Auth guards, rate limits, token handling, ownership checks, audit records, Node tests, Biome and build checks exist |
| Phase 9 — Final documentation update | In progress | This documentation reorganization creates the maintained architecture/API/backend/design references |

### Current next work

The authentication/history/admin feature is implemented in the current branch. The next planned formatter work is to simplify the transitional dual-mode formatter workspace into the single component formatter. Track that separately in docs/plans/FORMATTER_SINGLE_WORKSPACE_IMPLEMENTATION_PLAN.md.

Do not use the original historical repository audit sections as the current package/file baseline if they conflict with the live source tree. The current package manifest and domain references linked from docs/README.md are authoritative.

---

## 16. Focused follow-up plan — account-existence feedback and compact auth motion

**Review baseline:** `main`, 27 November 2026  
**Scope:** email/password registration and login modal only. Implementation is on `feature/auth-feedback-motion`, created from `main`.

### 16.1 Main-branch audit findings

The current implementation already has duplicate-account and failed-login handling, but deliberately uses non-enumerating responses:

- `src/app/api/auth/register/route.js` normalizes the submitted email, looks up an existing user, and returns the same generic `202` response for an existing account and a newly accepted registration. A duplicate-key race also returns that same response.
- A successful new registration creates the user/profile/password records, issues an email-verification token, and sends the verification email. The response text is intentionally indistinguishable from the existing-account response.
- `src/app/components/auth/AuthModal.js` displays the same generic registration confirmation after any accepted registration request. The sign-in mode switch remains visible beneath the form; the UI does not disclose whether the email is already registered.
- Credential login in `src/auth.js` returns `null` for unknown email, unverified email, inactive/missing profile, missing credential, rate-limited attempt, and invalid password. The modal consequently displays one generic “Email or password is incorrect” message. This avoids exposing which part of the identity check failed.
- The login modal already offers “Create an account”; the registration modal already offers “Sign in”. Those links are always available and do not require a feedback message.
- Before this follow-up, error and success feedback was conditional but used padded bordered message panels that increased the modal's content height. The implementation below replaces those panels with a compact animated inline status row.

**Conclusion:** account-existence handling is implemented at the API/security layer, but the requested explicit “email already exists” and “account does not exist” messages are not present. That omission is intentional security behavior, not a missing database lookup.

### 16.2 Security decision: do not reveal whether an email is registered

Do not change registration or login into an account-enumeration oracle.

- Keep the registration response identical for an existing email and a newly accepted registration, including status code and user-visible wording.
- Do not show “This email already exists”, “No account found”, or a different response time/status for those cases. Such messages let an unauthenticated visitor test a list of email addresses against ClassFuse.
- Keep login failures generic for unknown email and wrong password. Do not reveal whether the email exists or whether the account is merely unverified/inactive in the credential error message.
- Preserve rate limiting, normalized email lookup, unique indexes, duplicate-key race handling, and verification requirements.
- A safe, helpful alternative is to keep the existing “Already have an account? Sign in” action visible on the registration form and “New to ClassFuse? Create an account” on login. After a generic registration response, show a short neutral next-step message and keep the sign-in action accessible.
- If a user requests account recovery, direct them to the existing forgot-password flow. Its response must remain generic as well.

The desired user experience is clear navigation without confirming private account existence. Do not weaken this security property merely to make the message more explicit.

### 16.3 Feedback copy and state behavior

Use concise, action-specific copy without disclosing account existence:

| Context | Required behavior and copy direction |
|---|---|
| Registration accepted | “If this email can be registered, we’ll send a verification link. Check your inbox.” |
| Login rejected | Keep one generic message: “Email or password is incorrect. Check your details and try again.” Preserve a separate, intentional verification-resend action. |
| Forgot-password accepted | Keep the generic “If an account matches that email…” response. |
| Network/server failure | Show a short actionable error; never imply that registration or login succeeded. |
| Rate limit | Show the server-provided safe retry guidance without exposing account state. |
| Existing account | Do not identify it. The always-visible “Already have an account? Sign in” action is the safe route. |

Only show feedback after an actual submit/action response. Initial render, switching between Login and Create account, typing, focusing, and blurring must not render an empty message container, placeholder panel, reserved feedback height, or stale message from the previous mode.

Clear old feedback when the user switches auth mode or begins a new submission. Do not clear feedback on every keystroke if that causes flicker or removes useful server guidance prematurely.

### 16.4 Motion and modal-height direction

Treat the auth modal as a compact interaction surface, not a content card that grows for decorative status panels.

- Keep the existing modal-first flow, field order, input heights, password-strength guidance, password visibility controls, OAuth providers, verification resend, forgot-password link, and callback behavior.
- Do not add persistent explanatory paragraphs beneath normal fields or buttons.
- Do not reserve vertical space for feedback when there is no feedback state.
- Replace the current large bordered/padded feedback panels with a compact inline status row: small status icon, concise text, restrained color, and tight vertical spacing. Use semantic `role="alert"` for errors and `aria-live="polite"` for success/informational responses.
- Animate feedback presence with Motion using a short opacity + small vertical reveal and a restrained height/layout transition. Animate only when a real response appears or is dismissed; do not animate the whole form or repeatedly reflow it while the user types.
- Use `AnimatePresence` with a stable feedback key and a small duration (approximately 140–180ms). Avoid spring overshoot, large y offsets, scale bounce, or decorative glow that draws attention away from the form.
- Let the modal content grow only by the compact feedback row when necessary. Do not set a large min-height to prevent layout movement; do not absolutely position feedback over fields or controls.
- On message exit, collapse its space smoothly. Respect `prefers-reduced-motion` by removing movement and using an immediate or near-immediate opacity change.
- Keep the submit button and mode-switch links reachable without scrolling on common mobile viewport heights. The modal itself may scroll on short screens; the page behind it must remain locked as it is today.
- Preserve current focus management, Escape handling, focus restoration, keyboard navigation, and screen-reader announcements.

### 16.5 Implementation boundaries

Expected primary files:

- `src/app/components/auth/AuthModal.js` — compact feedback presentation, mode/submission state cleanup, Motion presence behavior, and copy alignment.
- `src/app/api/auth/register/route.js` — inspect and preserve generic duplicate/new-registration response semantics; change only if a regression is discovered.
- `src/auth.js` — preserve generic Credentials authorization failures; no account-existence response should be added here.
- `docs/AUTHENTICATION-HISTORY-ADMIN-IMPLEMENTATION-PLAN.md` — update this plan with actual implementation details and verification results after the UI work.

Do not redesign the entire authentication modal, alter password validation/strength rules, change email delivery, change OAuth linking policy, add new routes, or modify account persistence as part of this focused UI task.

### 16.6 Acceptance criteria

- Existing email registration and newly accepted registration remain indistinguishable to an unauthenticated client by status, response shape, and message.
- Concurrent duplicate registration remains safe through the unique-index/duplicate-key path.
- Unknown email and incorrect password produce the same login failure message.
- No message panel or reserved feedback gap is visible on initial login/register render or after switching modes.
- Registration/login feedback appears only after a real response and is compact, accessible, and theme-correct.
- Feedback enters/exits with subtle Motion; no bounce, large layout jump, or overlay over form controls.
- Normal typing does not trigger feedback animation or unexpected modal-height changes.
- The existing password-strength guidance remains conditional and compact; this work must not reintroduce its previous excessive height.
- OAuth, verification resend, forgot/reset password, focus handling, reduced-motion behavior, and protected-route callback behavior remain unchanged.
- Verify with targeted tests for API response equivalence and UI state transitions, then run `npm test`, `npm run lint`, and `npm run build`. Record actual results; do not mark checks complete unless they were run.

### 16.7 Implementation completed on feature branch

**Branch:** `feature/auth-feedback-motion`  
**Base:** `main`  
**Runtime commit:** `77a68a1` — `feat(auth): animate compact inline form feedback`

Implemented in `src/app/components/auth/AuthModal.js`:

- Replaced the padded bordered error/success panels with one conditional inline feedback row. It renders only when a real response sets `error` or `message`; there is no empty placeholder or reserved feedback container.
- Added a small status icon, compact 11px copy, restrained light/dark semantic colors, and accessible `role="alert"` / `role="status"` announcements.
- Added `AnimatePresence` and a keyed `motion.div` with opacity, a 3px reveal, and height collapse. The transition is 160ms with no spring or scale bounce.
- Added Motion's `useReducedMotion` so reduced-motion users receive an opacity-only transition.
- Kept the feedback state mutually exclusive through the existing `clearFeedback` behavior and retained the existing mode-change cleanup.
- Updated the registration accepted copy to a shorter neutral verification instruction and changed login failure copy to the same generic message for unknown-email and incorrect-password cases.
- Preserved the visible “Already have an account? Sign in” / “New to ClassFuse? Create an account” links.

**Security files intentionally unchanged:** `src/app/api/auth/register/route.js` and `src/auth.js`. Existing-account and newly accepted registration continue to use the same generic `202` response; credential authorization still returns the same generic failure path. Rate limiting, unique-index handling, verification email, password-strength rules, OAuth, and account persistence were not changed.

| Area | Result |
|---|---|
| Duplicate email detection | Preserved; response remains intentionally generic |
| Registration accepted copy | Short neutral verification message |
| Login failure copy | Generic; does not disclose whether the email exists |
| Normal-state feedback | No rendered message and no reserved message panel |
| Feedback visual treatment | Compact inline icon + text, 160ms opacity/height transition |
| Reduced motion | Opacity-only feedback transition |
| Form/modal architecture | Existing modal, focus, keyboard, and scroll behavior preserved |

**Verification status:** source changes and documentation were committed to the feature branch. Automated tests, Biome lint, production build, and browser/device checks have not been run in this environment. Do not treat the acceptance criteria as fully verified until those checks pass.

---

## 17. Reusable password strength field

**Implementation branch:** `feature/auth-feedback-motion`  
**Scope:** new-password entry only (registration and password reset). Login intentionally has no strength indicator.

### 17.1 Shared architecture

```text
src/app/components/auth/PasswordField/
  PasswordField.js
  PasswordStrengthIndicator.js
  index.js
src/app/lib/auth/
  password-strength.mjs
  password-strength.test.mjs
```

- `password-strength.mjs` is framework-independent and returns the five individual requirement booleans, score, first unmet guidance, and `isStrong`.
- `PasswordField` owns focus/blur and visibility state, retains the existing input dimensions and theme tokens, and accepts controlled `value` / `onChange` props.
- `PasswordStrengthIndicator` renders five independent animated segments in the label row. `PasswordStrengthGuidance` renders exactly one priority message in a reserved 16px guidance row.
- The reusable component is exported through `components/auth/PasswordField/index.js`.

### 17.2 Validation contract

The actual password minimum is **8 characters**, consistent with the supplied examples and the requested distinction between registration requirements and strength recommendations. The five checks, in priority order, are:

1. Minimum 8 characters — actual requirement.
2. Uppercase letter — recommendation.
3. Lowercase letter — recommendation.
4. Number — recommendation.
5. Special character — recommendation.

The UI shows the first unmet check only. Passing all five displays “All strength checks passed”. Only the eight-character minimum blocks form submission. The other four checks are advisory.

**Actionable guidance copy:** the minimum-length message calculates the exact remaining character count (for example, “Add 3 more characters” or “Add 1 more character”). After the minimum is met, guidance advances one requirement at a time using “Add a capital letter”, “Add a lowercase letter”, “Add a number”, then “Add a special character”. The completion message appears only after all five segments are filled.

**Guidance-to-meter synchronization:** `getPasswordStrength()` evaluates each rule once and returns ordered `checks` plus `nextRequirement` (the first failed check's ID and exact message). The meter renders those `checks`; the guidance renders `nextRequirement`. Both therefore use the same computed result and priority order rather than maintaining separate validation logic. When every segment is filled, guidance switches to “All strength checks passed”.

The registration route, reset-password route, and Argon2 password-hashing helper all enforce the same 8-character minimum. The existing 1024-byte upper bound remains unchanged. Confirm-password matching remains separate.

### 17.3 Interaction and visual behavior

- Meter and label share one compact row; guidance is directly below the input.
- The indicator is visible only while the password field or its visibility control is focused and the password has a value.
- Empty focused input has no misleading message.
- Focus/blur and keyed guidance transitions use restrained opacity and approximately 4px translation with 160–180ms timing.
- Five meter segments animate independently as their matching checks pass.
- Reduced-motion preference removes translation and segment animation.
- The message row reserves a small consistent 16px height; no checklist/card is rendered and no input or toggle is covered.
- Login continues using the normal password field with no strength guidance. Registration and reset use the shared component. A future change-password or set-password form should import this same component.

### 17.5 Registration confirmation and existing-account next steps

- Registration API responses intentionally remain generic for both newly accepted and previously registered email addresses. The UI must not reveal whether a particular email exists.
- After a successful registration request, replace the form with a compact confirmation state: check the inbox for a new-account verification link, or sign in if the user already has an account.
- Provide two explicit actions: **Sign in** (switches the modal to login) and **Resend verification** (calls the existing resend-verification endpoint using the entered email).
- The resend endpoint remains generic: it sends a fresh verification link only when the matching account is eligible and unverified; verified or unknown addresses receive the same outward response.
- The verification email link continues to redirect to the login modal with a success/invalid status. The user can then sign in.
- Keep resend feedback inside the confirmation state, preserve rate limiting, and do not expose whether the address is registered or verified.

### 17.4 Runtime regression fix

- Restored the derived `passwordsMatch` boolean in `AuthModal.js`. The prior extraction of the shared strength component had removed this derived value while the submit handler and disabled state still referenced it, causing a render-time `ReferenceError`.
- The shared `PasswordField` is used for both registration (`Create password`) and reset (`New password`). It renders the same five-segment meter and synchronized inline guidance in both modes.
- Login deliberately retains the existing password field with no strength meter.
- Confirm-password visibility and equality validation remain in the modal. Submit is disabled until the password is at least 8 characters and the confirmation matches; both APIs and the Argon2 helper enforce the same minimum.
- Regression review verified one `passwordsMatch` declaration and all its references, both shared-field integrations, and 8-character validation in registration, reset, and hashing source files.

### 17.4 Tests and verification

Unit tests cover empty input, the 8-character minimum, each ordered guidance state, all five checks passing, independent score updates, and non-string input.

Automated repository tests, Biome lint, production build, and browser/device checks must be run before merge. Do not claim those checks passed unless executed.



---

## 18. Verification email delivery follow-up — 27 November 2026

**Baseline:** merged `main` commit `eadd2da`  
**Working branch:** `fix/verification-email-delivery`

### Audit findings

- `src/app/lib/email/gmail.js` constructs verification links at `/api/auth/verify-email?token=...` from `APP_BASE_URL`. It sends both plain-text and HTML bodies through Gmail SMTP over port 465/TLS.
- `src/app/api/auth/verify-email/route.js` consumes a 30-minute `verify-email` action token, updates the Auth.js user and application profile verification timestamps, then redirects to `/?auth=login&verified=1`. Missing/invalid/expired tokens redirect with `verified=0`.
- A newly created email/password account receives a token and verification email during registration.
- **Confirmed gap:** if registration is retried for an existing unverified user, the registration route returned the generic 202 response without sending a fresh verification email. The explicit resend endpoint was the only resend route.
- The resend endpoint previously deleted all still-valid unconsumed verification tokens *before* attempting SMTP delivery. If sending failed, it could invalidate the user's previously delivered link without successfully delivering a replacement.
- The production environment listing contains the required keys `GMAIL_SMTP_USER`, `GMAIL_SMTP_APP_PASSWORD`, `APP_BASE_URL`, and optional `AUTH_EMAIL_FROM` for Production. The Vercel API returns these as encrypted/sensitive values; the values were not exposed or independently validated. Presence of a variable does not prove its value is correct or Gmail accepts it.
- At audit time, production deployment was still on `481f0e9`, before merged `main` commit `eadd2da`. The current feature branch preview builds successfully, but an SMTP delivery was not performed as part of this audit.

### Implemented follow-up

- When a registration retry finds an existing **unverified password account**, the route now attempts to issue and send a fresh verification link while returning the same generic response as all registration submissions. It does not resend to verified users or accounts without a matching password credential.
- A resend attempt no longer deletes the previously issued, unconsumed tokens before SMTP succeeds. Existing links therefore remain usable if Gmail rejects the replacement email.
- Gmail App Password whitespace normalization now removes all whitespace.
- The cached SMTP transport is rebuilt when either the configured Gmail user or App Password changes, preventing a warm process from continuing to use a transporter authenticated with an older password.
- SMTP send operations now log accepted recipient count/message ID on success and a sanitized error record (error name/code/response code/command and scrubbed message) on failure. No recipient email, token, password or connection credential is logged.
- The SMTP helper treats a response with no accepted recipients as a delivery failure.

### Verification status

- Vercel preview for `fix/verification-email-delivery` reached **READY** at commit `0e8abdf`.
- The verification route and email URL construction were inspected in source. A live valid-token click was not attempted because no test verification token/account was generated.
- No live Gmail delivery test was performed. SMTP success must be confirmed by a real registration/resend and the sanitized Vercel runtime log entry; inbox delivery additionally depends on Gmail/mailbox filtering.
- Production deployment must be updated to the merged `main` commit before production behavior can reflect the merged authentication work.
- Run `npm test`, `npm run lint`, and `npm run build` from the checked-out branch before merging. Do not mark these checks as passed until they are actually run.


### Resend verification follow-up — UI and diagnostics

- The login and registration-confirmation resend actions both call `POST /api/auth/resend-verification` with the current email field value. After the verification redirect, users must enter their email address again before requesting a resend because the auth modal's local state is recreated on page load.
- The endpoint intentionally returns a generic message for unknown, already-verified, OAuth-only, or otherwise ineligible addresses so it does not disclose account state.
- A rate-limited resend previously returned the same generic 202 result without a visible indication that no send was attempted. The endpoint now includes a `retryAfter` value and `Retry-After` header for throttled requests; the modal displays the remaining wait in minutes.
- The resend control now displays a sending state while the request is pending.
- Server logs record only eligibility booleans (unverified user found, password credential found, credential/user IDs match) and SMTP send outcome. They do not include the email address or verification token.
- A successful HTTP response still does not guarantee mailbox delivery. Confirm with the SMTP accepted log and then check Inbox/Spam. Preview branch behavior should be tested using an account that is pending verification.


### Preserve pending registrations when SMTP is unavailable

- The registration API previously treated an SMTP delivery failure like a database-creation failure and deleted the new user, profile, password credential, and verification token.
- That rollback meant the resend endpoint had no pending unverified password account to find after an initial email failure.
- The registration flow now isolates email delivery from database setup. MongoDB/setup failures still roll back incomplete account records; SMTP failures are logged but retain the unverified account and its 30-minute token so the user can retry through the resend action.
- The registration response remains generic, and credential login continues to reject unverified users.
