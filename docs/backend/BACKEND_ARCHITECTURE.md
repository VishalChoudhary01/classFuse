# ClassFuse backend architecture

**Current architecture:** Next.js Route Handlers + Auth.js v5 + MongoDB  
**Implementation source:** src/auth.js, src/app/lib/mongodb.js, src/app/lib/auth, repository modules, and src/app/api.

There is no active Supabase Auth/PostgreSQL implementation in this repository. Older Supabase plans are superseded.

## 1. Runtime boundary

~~~text
Next.js Route Handler
    |
    +-- request/body validation
    |
    +-- Auth.js session / requireActiveUser / requireAdmin
    |
    +-- application service / repository
            |
            +-- MongoDB collections
            +-- Gmail SMTP (email actions)
            +-- formatter library (component formatting)
~~~

The formatter is kept independent from accounts and MongoDB. Authentication, history, testimonials, and admin functionality use server-side repositories.

## 2. Technology

| Responsibility | Current implementation |
|---|---|
| App / API | Next.js App Router, Route Handlers |
| Identity/session | Auth.js v5, JWT strategy |
| OAuth | GitHub and Google providers when environment config exists |
| Email/password | Auth.js Credentials provider + MongoDB credential collection |
| Password hash | Argon2id via argon2 |
| Database | MongoDB Node.js driver |
| Auth adapter | @auth/mongodb-adapter |
| Email | Nodemailer through Gmail SMTP |
| Formatting | Prettier, Babel parser, Tailwind sorter, tailwind-merge |
| Validation | Route-local validation and component request validator |
| Test runner | Node built-in test runner |
| Static checks | Biome |

## 3. MongoDB connection

File: src/app/lib/mongodb.js

Environment:

- MONGODB_URI — complete MongoDB connection URI; this is the URI read by the application.
- MONGODB_DB — optional database name; defaults to classfuse.

The application caches one unconnected MongoClient in a global runtime reference and creates it with:

- maxPoolSize: 10
- minPoolSize: 0
- serverSelectionTimeoutMS: 5000
- appName: ClassFuse

The MongoDB adapter and repository helpers connect as needed. Do not expose the URI or credentials to client code or logs.

Network access to Atlas must allow the application's outbound connections. Vercel Preview and local development may have different egress IP behavior; environment and Atlas network settings are deployment configuration, not formatter code.

## 4. Auth.js configuration

File: src/auth.js

- Auth.js uses MongoDBAdapter.
- Session strategy is JWT, with a seven-day max age.
- Credentials provider verifies normalized email, email verification, profile status, and Argon2id hash.
- GitHub provider is registered when AUTH_GITHUB_ID and AUTH_GITHUB_SECRET exist.
- Google provider is registered when AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET exist.
- Google sign-in requires email_verified === true.
- JWT callback calls ensureApplicationProfile for a fresh authenticated user/provider and stores role/sessionVersion.
- Session callback exposes user id, role, and sessionVersion.
- Application profile is checked again by the server-side session helper before protected data operations.

Auth.js secrets and OAuth credentials are server-only environment variables. Never commit them.

## 5. Application profile and authorization

Collection: app_profiles

Relevant fields currently written/used:

| Field | Purpose |
|---|---|
| authUserId | Stable Auth.js user reference |
| emailNormalized | Normalized account email |
| name | Display name |
| avatar | Avatar URL |
| role | user / admin |
| status | active / suspended |
| sessionVersion | Revokes existing JWT sessions after sensitive account changes |
| emailVerifiedAt | Email verification state |
| createdAt / updatedAt | Profile timestamps |
| lastLoginAt | Latest sign-in timestamp |

Server helpers in src/app/lib/auth/session.js:

- getCurrentActiveUser() — reads Auth.js session, reloads the app profile, and checks active status plus sessionVersion.
- requireActiveUser() — throws UNAUTHENTICATED when no active user exists.
- requireAdmin() — builds on the active-user check and requires role admin.

Never use client state, hidden navigation links, or a browser-provided role/user ID to authorize admin work.

Initial admin bootstrap currently uses ADMIN_GITHUB_ID and compares it with the authenticated GitHub provider account ID. This is a server-side configuration; there is no user self-service role promotion.

## 6. Credentials and email actions

### Passwords

File: src/app/lib/auth/passwords.js

- Argon2id hashing.
- Password minimum: 12 characters.
- Maximum UTF-8 password bytes: 1024.
- Password hash is stored in password_credentials, never in the public profile.

### Action tokens

File: src/app/lib/auth/tokens.js

- 32 random bytes, hex-encoded.
- Only SHA-256 token hash is stored.
- Purpose distinguishes verify-email and reset-password.
- Expiry and consumedAt are checked.
- MongoDB TTL index removes expired token records.

### Email delivery

File: src/app/lib/email/gmail.js

Uses Nodemailer with Gmail SMTP over TLS (host smtp.gmail.com, port 465, secure true).

Environment:

- GMAIL_SMTP_USER
- GMAIL_SMTP_APP_PASSWORD
- APP_BASE_URL
- optional AUTH_EMAIL_FROM

The production base URL must use HTTPS. Never expose mail credentials.

### Auth rate limiting

File: src/app/lib/auth/rate-limit.js

MongoDB-backed rate-limit records are keyed with a SHA-256 hash over scope, normalized identifier, client address, and time window. TTL cleanup uses expiresAt.

## 7. Collections and ownership

| Collection | Purpose | Ownership / access |
|---|---|---|
| users | Auth.js/Mongo adapter identity data and credential account identity | Auth.js / server only |
| accounts | OAuth provider accounts | Auth.js / server only |
| sessions | Adapter collection when used by adapter; current app strategy is JWT | Auth.js / server only |
| app_profiles | ClassFuse profile, role, status, session version | User owns self-service fields; admin server operations |
| password_credentials | Argon2id password hashes and normalized email | Server only |
| auth_action_tokens | Hashed, purpose-scoped, expiring tokens | Server only |
| auth_rate_limits | Hashed request/rate-limit keys | Server only |
| formatting_histories | Explicit user-saved source/output and options | Owner-scoped; admin guarded |
| testimonials | User feedback and moderation metadata | Owner APIs + admin APIs; public approved/consented filter |
| admin_audit_logs | Admin action and target metadata | Server/admin only |

History stores a maximum of five records per account. A unique {userId, slot} index protects concurrent insertions. History IDs and user IDs are checked and converted to MongoDB ObjectIds where required.

## 8. Testimonial model

The repository stores:

- userId
- content
- attributionConsent and consentAt
- optional attribution (name/avatar/role/company)
- status: pending, approved, rejected, hidden, withdrawn
- submittedAt, createdAt, updatedAt
- reviewedAt, reviewedBy
- moderationNote
- withdrawnAt

A partial unique user index prevents multiple active submissions per account. Public selection requires status approved, attributionConsent true, and withdrawnAt null. Editing returns the record to pending. Owner endpoints are scoped to the authenticated user's profile ID.

## 9. Admin repositories

Located in src/app/lib/admin.

- overview-repository.js: total/active/suspended accounts, new signups over seven days, profiles with lastLoginAt in the last 30 days, saved histories, recent saved histories, testimonial moderation counts.
- user-repository.js: searchable/filterable/paginated profiles, account details, activity counts, suspend/reactivate/delete and audit writing.
- history-repository.js: global history query/detail/delete and audit.
- testimonial-repository.js: moderation queue, status transitions, deletion, and audit.

Metric caveat: recentSignInsLast30Days counts profiles whose single lastLoginAt is within 30 days. It is not DAU, WAU, MAU, or a count of all login events.

## 10. HTTP access model

- Public: component formatting, public approved testimonial listing, auth provider configuration, email verification link callback.
- Active user: own history, own testimonial submit/edit/withdraw, account actions.
- Admin only: admin overview, user directory/detail/status/deletion, global history, testimonial moderation.
- Auth.js handler: provider sign-in/callback/session routes.

See API_REFERENCE.md for the route inventory.

## 11. Security requirements

- Validate request shape, byte size, field length, enums, and identifiers on the server.
- Use authenticated session identity as the source of owner ID.
- Admin guard must run server-side on every admin API request.
- Never trust client-supplied role/status/owner IDs.
- Passwords use Argon2id; action tokens are random and only hashes are stored.
- Password reset and account changes increment sessionVersion where implemented.
- Rate-limit registration, sign-in, reset, and verification resend flows.
- Do not log passwords, MongoDB URIs, OAuth tokens, raw action tokens, or full pasted source.
- Use generic responses for email existence to reduce account enumeration.
- Public testimonial response only includes approved, explicitly consented, non-withdrawn items.

## 12. Deployment configuration

Vercel environment variables must be configured for the correct targets (Preview and Production separately).

Server-only configuration includes:

- MONGODB_URI
- MONGODB_DB (optional)
- AUTH_SECRET
- AUTH_GITHUB_ID / AUTH_GITHUB_SECRET
- AUTH_GOOGLE_ID / AUTH_GOOGLE_SECRET
- ADMIN_GITHUB_ID
- GMAIL_SMTP_USER
- GMAIL_SMTP_APP_PASSWORD
- AUTH_EMAIL_FROM (optional)
- APP_BASE_URL

Do not put any of these secrets in NEXT_PUBLIC_* variables.

MongoDB Atlas IP access must cover actual Vercel egress. Do not leave unrestricted 0.0.0.0/0 access enabled as a permanent security shortcut without a documented risk decision. Prefer a stable outbound IP/private networking option compatible with the deployment plan.

## 13. Backend change checklist

Before a backend feature is merged:

1. Inspect the route, repository, collection, and existing indexes.
2. Validate server-side identity and ownership.
3. Define error codes/statuses and response shape.
4. Add or update focused repository/API tests.
5. Check public serialization does not expose private fields.
6. Add audit logging for sensitive admin actions.
7. Run npm test, npx biome check src, and npm run build.
8. Update this document and the API reference when a contract changes.
