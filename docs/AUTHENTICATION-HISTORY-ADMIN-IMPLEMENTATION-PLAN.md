# ClassFuse Authentication, Workspace History & Admin — Implementation Plan

**Document status:** Implementation plan (application changes not started)  
**Plan version:** 1.0  
**Target branch:** `develop`  
**Repository:** https://github.com/VishalChoudhary01/classFuse  
**Production:** https://class-fuse.vercel.app  
**Protected formatter:** `/tool`

---

## 1. Objective and scope

Add GitHub OAuth authentication, MongoDB-backed user accounts, private formatting history, and an administrator workspace to the existing ClassFuse application.

This is an incremental enhancement, not a formatter rewrite or a landing-page redesign. The formatter must remain the same core product. Authentication, history persistence, and administration must be integrated around it without changing its existing formatting semantics or editor behavior.

### In scope

- GitHub OAuth sign-in and sign-out.
- Persisted users and secure sessions using MongoDB.
- Server-protected `/tool` for active authenticated accounts.
- Explicit, user-initiated formatting-history saves.
- Maximum five saved histories per user, enforced safely on the server/database.
- User history list, restore, and delete.
- Account/profile page and authenticated navigation.
- Admin dashboard, user management, history inspection/deletion, and audit events.
- Setup, test, deployment, and implementation documentation.

### Out of scope for this milestone

- Email/password login or additional OAuth providers.
- Billing, subscriptions, usage-based payments, or paid plans.
- Automatic save on every keystroke.
- Sharing histories publicly or between users.
- Object-storage buckets, GridFS, or source-code execution.
- Rebuilding the formatter or redesigning the landing page.

---

## 2. Repository audit snapshot

The initial plan is based on repository inspection performed on **21 November 2026**.

### Branch baseline

The repository already contains a `develop` branch. At inspection, `develop`, `main`, and `ui_code_optimize` all pointed to:

`e6c2b668b39e2b0f0a0ac44f7b0878bc70a61c56`

All feature work for this project must stay on `develop`. Do not merge into or modify `main` without a separate explicit request.

### Existing stack

The inspected `package.json` contains:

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

No MongoDB, Mongoose, Auth.js, or authentication adapter dependency was present in the inspected package manifest. Confirm current package compatibility before installing anything; do not follow outdated framework tutorials blindly.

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

### Existing scripts

- `npm run lint` → `biome check`
- `npm run build` → `next build`

No dedicated test script was present in the inspected package manifest. Phase 1 must establish an appropriate test approach or use a test convention discovered during the deeper audit.

---

## 3. Product behavior and routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Landing page |
| `/login` | Public | GitHub sign-in |
| `/tool` | Active authenticated user | Existing formatter |
| `/history` | Active authenticated user | Own saved formatting history |
| `/account` | Active authenticated user | Account/profile |
| `/admin` | Admin only | Admin overview |
| `/admin/users` | Admin only | User management |
| `/admin/history` | Admin only | Global saved-history management |

The landing page stays public. An anonymous visit to `/tool` redirects to `/login` with a safe return destination. After sign-in, return to that destination or default to `/tool`. Suspended users are blocked from protected pages and APIs.

### GitHub OAuth

- GitHub OAuth is the only provider in this milestone.
- Use the immutable GitHub numeric account ID as the external identity key. Username, email, and avatar are profile attributes, not authorization keys.
- Request only the scopes needed for basic identity/profile. Do not request repository access.
- Persist identities and sessions through the selected authentication adapter.
- Never expose OAuth client secrets or provider tokens to browser code.

### User history

- Saving is explicit; do not save every keystroke or every formatter update.
- Each active user may have at most **five** saved records.
- A sixth save is rejected with a clear limit response. Do not silently overwrite or delete an existing record.
- Save the full original input source, formatted output snapshot, options, removed count, class counts, title, and timestamps.
- Users may only list, view, restore, and delete their own records.
- Restore should put the original input and saved options back through the existing formatter flow. Keep the saved formatted output as a historical preview/snapshot.
- If current editor content is non-empty, ask before replacing it with a restored history.

### Admin

Administrators can view user totals/status, search users, inspect a user's saved records, suspend/reactivate accounts, search/filter histories, delete histories, and delete accounts with explicit confirmation and a defined cleanup policy.

Admins may inspect saved records but must not silently impersonate users or edit the user's original source/output. Important admin actions must create audit records.

---

## 4. Architecture decisions

### 4.1 Authentication framework

Use Auth.js (`next-auth`) with the GitHub provider and the official MongoDB adapter, subject to a compatibility check against the installed Next.js 16 and React 19 versions.

Prefer persisted database sessions for this MongoDB-backed account system unless the selected compatible Auth.js version provides a concrete reason to use another strategy. Do not hand-roll OAuth, token signing, or browser-managed authentication tokens.

Official references to verify at implementation time:

- https://authjs.dev/getting-started/installation
- https://authjs.dev/guides/configuring-github
- https://authjs.dev/reference/nextjs/adapters
- https://authjs.dev/reference/overview

### 4.2 MongoDB access

Use one reusable MongoDB client/connection module. Prefer the official MongoDB Node.js driver for application collections and the MongoDB adapter's supported connection model. Do not add Mongoose by default or create an unnecessary second connection pool. If an ODM is proposed, document its concrete benefit and connection lifecycle impact before adding it.

Connection reuse must be safe for Next.js development hot reload and Vercel serverless execution. Use a single configured database name and environment-based connection details.

### 4.3 Application profile and authorization

Keep mutable application authorization data separate from adapter-managed OAuth/session records if the selected adapter does not safely support custom profile fields.

An application profile is keyed by Auth.js user ID and stores GitHub ID, display/profile fields, role, status, and timestamps. MongoDB is the authority for role and status. Never trust client state or stale role claims for authorization.

Shared server-only helpers should provide equivalents of:

- `getCurrentUser()`
- `requireUser()`
- `requireActiveUser()`
- `requireAdmin()`

Every protected Route Handler must independently validate session, account status, role, and ownership near the data operation.

### 4.4 Next.js 16 route protection

Next.js 16 uses the `proxy.js` convention (renamed from Middleware). A `src/proxy.js` may provide an optimistic cookie/session-presence redirect if useful. It must not be the sole authorization layer or perform unnecessary database work on every request. Protected server pages, Route Handlers, and data functions must still enforce authorization.

Reference: https://nextjs.org/docs/app/guides/authentication and https://nextjs.org/docs/app/api-reference/file-conventions/proxy

### 4.5 Protect `/tool` without rewriting the formatter

The current `src/app/tool/page.js` is a client component. Split route authorization from client formatter behavior:

- `src/app/tool/page.js`: server component; checks active session and renders the client workspace.
- `src/app/tool/FormatterClient.js`: holds the existing client formatter implementation with minimal changes.

This is a responsibility split, not a formatter rewrite. Verify formatter behavior after moving the component and before adding persistence.

### 4.6 Concurrency-safe five-history limit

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

The final Auth.js collections must follow the official MongoDB adapter conventions for the selected version. Do not duplicate adapter-managed user/account/session lifecycle data unnecessarily.

### Application user profile

Suggested `app_users` document:

```js
{
  _id: ObjectId,
  authUserId: ObjectId,
  githubId: String, // immutable GitHub numeric ID stored as string
  username: String,
  name: String,
  email: String | null,
  avatar: String | null,
  role: "user" | "admin",
  status: "active" | "suspended",
  createdAt: Date,
  updatedAt: Date,
  lastLoginAt: Date
}
```

Indexes:

- Unique `authUserId`.
- Unique `githubId`.
- Role/status indexes if query patterns justify them.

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

### Admin audit log

Suggested `admin_audit_logs` document:

```js
{
  _id: ObjectId,
  actorUserId: ObjectId,
  action: String,
  targetUserId: ObjectId | null,
  targetHistoryId: ObjectId | null,
  metadata: Object,
  createdAt: Date
}
```

Record sensitive administrative actions such as suspend/reactivate, account deletion, and admin history deletion. Do not put OAuth secrets, access tokens, or full source code in audit metadata.

---

## 6. Proposed route and file structure

Adapt this proposal to discovered conventions. Avoid duplicate providers, models, database clients, or guards.

```text
src/
├── auth.js
├── proxy.js                         # optional optimistic redirects only
├── lib/
│   ├── mongodb.js                   # shared MongoDB client/database
│   ├── auth/
│   │   ├── session.js               # current user and guards
│   │   └── permissions.js           # role/status policy
│   ├── db/
│   │   ├── collections.js           # collection/index initialization
│   │   └── history-repository.js    # ownership-safe history operations
│   └── validation/
│       ├── history.js
│       └── admin.js
└── app/
    ├── api/
    │   ├── auth/[...nextauth]/route.js
    │   ├── user/me/route.js
    │   ├── history/route.js
    │   ├── history/[id]/route.js
    │   └── admin/
    │       ├── overview/route.js
    │       ├── users/route.js
    │       ├── users/[id]/route.js
    │       ├── history/route.js
    │       └── history/[id]/route.js
    ├── login/page.js
    ├── tool/
    │   ├── page.js                  # authenticated server entry
    │   └── FormatterClient.js       # existing client formatter
    ├── history/page.js
    ├── account/page.js
    └── admin/
        ├── page.js
        ├── users/page.js
        └── history/page.js
```

---

## 7. Phased implementation plan

Each phase has a scope, deliverables, and acceptance gate. Do not skip a gate to rush ahead.

### Phase 0 — Plan and working-branch setup

**Initial status:** documentation plan prepared; GitHub write/commit access still needs to be confirmed.

Tasks:

- Confirm `develop` branch and starting commit.
- Add this plan document.
- Commit the plan to `develop` before application implementation.
- Do not add auth dependencies or change application source in the plan commit.

Acceptance gate:

- Plan is in the repository.
- Plan commit is on `develop`.
- No application source files or dependencies are changed in that commit.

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

### Phase 2 — MongoDB and Auth.js foundation

Tasks:

- Verify Auth.js, GitHub provider, MongoDB adapter, MongoDB driver, and Next.js 16 compatibility.
- Add only required dependencies.
- Implement one reusable MongoDB client/database module.
- Configure GitHub provider and official MongoDB adapter.
- Add the Auth.js catch-all Route Handler.
- Configure secure persisted sessions.
- Create/sync the application profile with immutable GitHub ID, role, status, and timestamps.
- Bootstrap the initial administrator from server-only `ADMIN_GITHUB_ID`.
- Add environment documentation without committing secrets.
- Ensure OAuth scopes do not include repository permissions.

Deliverables:

- Working GitHub sign-in/sign-out.
- Persisted identity/account/session records.
- Application profile and initial admin provisioning.
- Local GitHub OAuth setup instructions.

Acceptance gate:

- New user is persisted on first sign-in.
- Returning user reuses the same account.
- Sign-out invalidates the session.
- GitHub IDs match consistently.
- Admin provisioning is server-controlled.
- No secret appears in browser bundles or committed files.

### Phase 3 — Server authorization and protected workspace

Tasks:

- Implement shared server-side session/profile/role/status guards.
- Split `/tool` into an authenticated server route entry and client formatter component.
- Preserve formatter state, props, and handlers with minimal movement.
- Keep the landing page public.
- Add login page and safe post-login return handling.
- Update Navbar for signed-out and authenticated states.
- Add History, Account, and conditional Admin navigation.
- Preserve navbar motion, responsive behavior, theme toggle, page transitions, and Lenis.
- Add an optional Next.js 16 `proxy.js` only if useful for optimistic redirects; server checks remain authoritative.

Deliverables:

- Protected `/tool`.
- Branded login page.
- Auth-aware navigation and profile menu.

Acceptance gate:

- Anonymous `/tool` visit redirects to login.
- Successful login returns to the intended safe destination or `/tool`.
- Active users retain all formatter interactions.
- Suspended users cannot access protected workspace/API operations.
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
- Formatting behavior remains unchanged.

### Phase 6 — Admin workspace and audit trail

Tasks:

- Build admin overview with users, active/suspended counts, and saved-history totals.
- Build user search/list/detail screens.
- Implement suspend/reactivate and account deletion with confirmation.
- Build global saved-history search/filter/detail/delete.
- Admin inspection must not mutate user source/output.
- Record important admin actions in audit collection.
- Block suspended/deleted accounts on the next protected request and define session cleanup.
- Define user deletion cleanup across app profile, Auth.js records, sessions, and history. Retain only minimal audit references required by policy.

Deliverables:

- `/admin`, `/admin/users`, and `/admin/history`.
- Admin-only APIs.
- Audit log.

Acceptance gate:

- Normal user receives 403 for admin pages/APIs.
- Admin can inspect user and history data.
- Suspension blocks the next protected request, not merely after a UI refresh.
- Reactivation restores access.
- Destructive actions require confirmation and create audit entries.
- Browser-supplied user IDs/roles never grant authority.

### Phase 7 — Security, regression, and production verification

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

### Phase 8 — Final documentation update and implementation record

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
- Documentation update is committed to `develop` after implementation.

---

## 8. API contract proposal

All endpoints require server-side authentication/authorization appropriate to the resource.

### User

- `GET /api/user/me` — current profile and effective role/status.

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

Suggested status mapping:

| Status | Meaning |
|---|---|
| 200 | Successful read/update |
| 201 | History saved |
| 400 | Invalid payload/validation failure |
| 401 | No valid authenticated session |
| 403 | Wrong role or suspended account |
| 404 | Record not found or not visible to caller |
| 409 | Five-history limit reached |
| 413 | Source exceeds configured request-size limit |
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

ADMIN_GITHUB_ID=
```

Only add `AUTH_URL`, `AUTH_TRUST_HOST`, or other variables if the selected Auth.js version/deployment configuration actually requires them. Document the exact variables used by implementation.

GitHub OAuth callback URLs for the Auth.js GitHub provider:

- Local: `http://localhost:3000/api/auth/callback/github`
- Production: `https://class-fuse.vercel.app/api/auth/callback/github`

Use separate GitHub OAuth applications for local and production if one app cannot accommodate both callback URLs. Store credentials in local environment files and Vercel project environment settings; never commit them.

MongoDB Atlas setup must use a dedicated least-privilege database user, appropriate network access rules, and verified production connectivity.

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
12. Define account-deletion cleanup across app profile, Auth.js identity/accounts/sessions, histories, and audit references.
13. Keep audit metadata minimal; exclude source code and secrets.
14. Rate-limit sensitive endpoints where appropriate.
15. Do not treat Proxy or client-side guards as the authorization boundary.

---

## 11. Test matrix

### Authentication/account

- [ ] GitHub first login creates one linked identity/profile.
- [ ] Returning login reuses the same account.
- [ ] Sign-out invalidates the session.
- [ ] Session persistence works after refresh/revisit.
- [ ] Invalid/cancelled OAuth flow displays a useful error.
- [ ] Missing GitHub email does not break provisioning.
- [ ] Admin bootstrap uses immutable GitHub ID.
- [ ] Suspended account cannot access protected pages/APIs.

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

### Admin

- [ ] Dashboard aggregates match stored records.
- [ ] Search/pagination work.
- [ ] Suspend blocks the next protected request.
- [ ] Reactivate restores access.
- [ ] History deletion creates audit event.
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

All feature work stays on `develop`.

### Commit 1 — plan only

Add this document and commit it before application implementation:

```text
docs: add auth and history implementation plan
```

This commit must contain documentation only. No application code, dependencies, environment files, or UI changes.

### Implementation commits

Use small, reviewable commits as phases are completed. Suggested messages:

```text
test: add formatter regression coverage
feat(auth): add GitHub OAuth and MongoDB sessions
feat(auth): protect workspace and add account navigation
feat(history): add private history persistence and quota
feat(history): add save restore and delete workspace
feat(admin): add user and history management
test: verify auth history and formatter isolation
```

Adjust boundaries to actual changes. Do not make empty or misleading commits.

### Final documentation commit

After implementation and verification:

1. Update this document with actual status and architecture.
2. Replace proposed paths/schema with shipped details where they differ.
3. Record real dependency versions, environment requirements, OAuth callback formats, tests/build results, and known limitations.
4. Update README/setup documentation only where necessary.
5. Commit documentation after implementation, for example:

```text
docs: record auth and history implementation results
```

Do not merge `develop` into `main` unless explicitly requested.

---

## 13. Definition of done

The feature is complete only when:

- GitHub OAuth works locally and in production.
- User identities and sessions are safely persisted.
- `/tool` is server-protected for active authenticated users.
- Existing formatter functionality works without regression.
- Users can explicitly save, list, restore, and delete their own histories.
- The five-record cap is database-enforced, including concurrent saves.
- Users cannot access other users' records.
- Admin role is securely provisioned and cannot be self-assigned.
- Admins can manage users and saved histories.
- Suspended accounts are blocked server-side.
- Sensitive admin actions are audited.
- Themes, responsiveness, Motion, GeminiBorder, and Lenis remain intact.
- Lint and production build pass.
- Documentation reflects shipped code.
- Feature commits and final documentation update are on `develop`.

---

## 14. Current phase status

| Phase | Status | Notes |
|---|---|---|
| Phase 0 — Plan and branch setup | Pending commit | Plan document prepared; repository write permission must be available to commit it |
| Phase 1 — Baseline regression audit | Not started | |
| Phase 2 — MongoDB/Auth.js foundation | Not started | |
| Phase 3 — Protected workspace | Not started | |
| Phase 4 — History API and quota | Not started | |
| Phase 5 — User history/account UI | Not started | |
| Phase 6 — Admin workspace | Not started | |
| Phase 7 — Security and regression verification | Not started | |
| Phase 8 — Final documentation update | Not started | Commit after implementation |

**Current boundary:** this first change is documentation only. Application implementation starts after the plan is committed and reviewed.
