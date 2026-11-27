# Reusable Authentication System — Complete Beginner-to-Builder Guide

> **Purpose:** A practical blueprint for recreating the ClassFuse authentication system in another application, understanding every moving part, or building a stronger version. It explains the database, API contracts, business rules, React UI state, hooks, security decisions, failure cases, and an implementation order.
>
> **Source of truth:** The implementation on the **main** branch, inspected on **27 November 2026**. This describes current behavior, not an imagined product. Current limitations and trade-offs are identified so a new application does not accidentally inherit them.

## 1. What this system gives a user

The system supports:

1. Email/password registration.
2. Email verification before email/password login is allowed.
3. Resending a verification link.
4. Email/password sign-in.
5. Google OAuth sign-in when configured.
6. GitHub OAuth sign-in when configured.
7. Forgot-password email.
8. Password reset using a one-time token.
9. JWT sessions with a seven-day maximum age.
10. Application profile, active/inactive status, and user/admin roles.
11. Server-side helpers for checking an active user and an administrator.
12. Rate limits for registration, login, verification resend, forgot password, and reset password.
13. A modal UI whose current mode is reflected in the URL, with keyboard/focus handling and reduced-motion support.

First, separate two concepts:

- **Authentication:** Who has signed in, and can we trust this identity?
- **Authorization:** What is this signed-in person allowed to do?

A visible logged-in header is not authorization. Every protected API or server page must independently validate the session and the user's current application profile.

## 2. System architecture in plain English

Think of authentication as five cooperating parts:

- **React UI:** collects input, shows progress/errors/success, and calls the correct endpoint.
- **Next.js route handlers:** validate input, apply rate limits, and run business rules.
- **Auth.js (NextAuth v5):** handles provider login, OAuth callbacks, cookies, and JWT sessions.
- **MongoDB:** stores users, OAuth identities, application profiles, password hashes, action-token hashes, and rate-limit counters.
- **Email provider:** sends verification and reset links through Gmail SMTP.

The browser must never decide whether an account is verified, active, or an administrator. The server and database decide that.

~~~mermaid
flowchart TD
  UI[React Auth Modal] -->|Register / resend / verify / forgot / reset| ROUTES[Custom Next.js Auth Routes]
  UI -->|Credentials / Google / GitHub| AUTH[Auth.js]
  ROUTES --> DB[(MongoDB)]
  ROUTES --> MAIL[Gmail SMTP]
  AUTH --> DB
  AUTH --> PROFILE[Application Profile]
  AUTH --> JWT[Signed JWT Session]
  JWT --> GUARD[Server Auth Helpers]
  PROFILE --> GUARD
  GUARD --> APP[Protected Pages and APIs]
~~~

ClassFuse does **not** store a plaintext password or a plaintext verification/reset token. It stores a password hash and a hash of each action token. The actual random token is sent to the user's email and is presented back when the user clicks the link.

## 3. Current source-code map

| Responsibility | Current file |
|---|---|
| Auth.js providers, Credentials authorization, JWT/session callbacks | **src/auth.js** |
| Auth.js catch-all Route Handler | **src/app/api/auth/[...nextauth]/route.js** |
| MongoDB connection and client reuse | **src/app/lib/mongodb.js** |
| Collection names, email normalization, indexes, profile upsert | **src/app/lib/auth/auth-data.js** |
| Argon2id password hashing and verification | **src/app/lib/auth/passwords.js** |
| Random action tokens, hashing, lookup, one-time consumption | **src/app/lib/auth/tokens.js** |
| Authentication rate limiting | **src/app/lib/auth/rate-limit.js** |
| Current-user and admin server helpers | **src/app/lib/auth/session.js** |
| Password strength rules | **src/app/lib/auth/password-strength.mjs** |
| Gmail SMTP and email templates | **src/app/lib/email/gmail.js** |
| OAuth provider availability | **src/app/api/auth/config/route.js** |
| Registration | **src/app/api/auth/register/route.js** |
| Verification resend | **src/app/api/auth/resend-verification/route.js** |
| Email verification link | **src/app/api/auth/verify-email/route.js** |
| Forgot password | **src/app/api/auth/forgot-password/route.js** |
| Reset password | **src/app/api/auth/reset-password/route.js** |
| Auth modal URL/context state | **src/app/components/auth/AuthModalProvider.js** |
| Form, login, registration, forgot/reset and feedback UI | **src/app/components/auth/AuthModal.js** |
| Reusable password field | **src/app/components/auth/PasswordField/PasswordField.js** |
| Password meter and guidance animation | **src/app/components/auth/PasswordField/PasswordStrengthIndicator.js** |
| Session and application providers | **src/app/Provider/AppProvider.js** |

The app uses Next.js Route Handlers and the Node.js runtime for auth routes. Argon2 and Nodemailer run on the server. Do not move secrets, password hashing, database calls, or email sending into a Client Component.

## 4. Data model — collections and why they exist

The database name comes from **MONGODB_DB**, defaulting to **classfuse**. Collection names are centralized in **AUTH_COLLECTIONS**.

### 4.1 users — identity understood by Auth.js

This is the primary Auth.js user record. A newly registered email/password user is inserted here directly; OAuth users are created/managed through the Auth.js MongoDB adapter.

Representative email/password user:

~~~json
{
  "_id": "Mongo ObjectId",
  "name": "Alex Example",
  "email": "alex@example.com",
  "emailVerified": null,
  "image": null
}
~~~

Meaning:

- **_id:** permanent internal identity.
- **name:** display name.
- **email:** canonical email used for identity.
- **emailVerified:** null until verification; a Date after successful verification.
- **image:** optional avatar URL.

Do not use the email address as the permanent foreign key for related records. Use the user's stable ID.

### 4.2 accounts — OAuth provider identity

The Auth.js MongoDB adapter manages this collection. It connects a ClassFuse user to an external identity such as GitHub or Google.

The important identity fields are the user reference, provider name, and provider account ID. The adapter may also store provider-issued tokens and metadata. Let the matching version of the Auth.js adapter own this schema; do not hand-roll or casually rename its fields.

Treat access tokens, refresh tokens, and ID tokens in this collection as secrets. Never return them to the browser or write them to logs.

### 4.3 app_profiles — application-specific profile and permissions

Auth.js identity and application permissions are deliberately separate. This collection stores details owned by the application.

Representative document:

~~~json
{
  "authUserId": "the Auth.js user ID as a string",
  "emailNormalized": "alex@example.com",
  "name": "Alex Example",
  "avatar": null,
  "role": "user",
  "status": "active",
  "emailVerifiedAt": null,
  "sessionVersion": 0,
  "createdAt": "Date",
  "updatedAt": "Date",
  "lastLoginAt": null
}
~~~

Fields:

- **authUserId:** unique reference to the Auth.js user.
- **emailNormalized, name, avatar:** application-facing profile values.
- **role:** user by default; admin only for the configured administrator identity.
- **status:** active is required for access. Other values can represent suspended/disabled accounts.
- **emailVerifiedAt:** application copy of the verification timestamp.
- **sessionVersion:** integer used to invalidate older application sessions.
- **createdAt, updatedAt, lastLoginAt:** lifecycle dates.

Why separate this from users? Auth.js tells the app who the user is. The application profile tells the app whether that user is active and what permissions they have.

### 4.4 password_credentials — email/password credential

Representative document:

~~~json
{
  "authUserId": "the Auth.js user ID as a string",
  "emailNormalized": "alex@example.com",
  "passwordHash": "Argon2id encoded hash",
  "passwordUpdatedAt": "Date",
  "createdAt": "Date",
  "updatedAt": "Date"
}
~~~

One record belongs to one user. A unique email index prevents two password credentials for the same normalized email. A unique user ID index prevents multiple password credentials for one user.

A Google-only/GitHub-only user may not have this record. “Account exists” and “password login is available” are different questions.

### 4.5 auth_action_tokens — verification and reset tokens

Representative document:

~~~json
{
  "authUserId": "the Auth.js user ID as a string",
  "purpose": "verify-email",
  "tokenHash": "SHA-256 hash of the random token",
  "expiresAt": "Date",
  "consumedAt": null,
  "createdAt": "Date"
}
~~~

Purposes used by this system:

- **verify-email**
- **reset-password**

The token sent by email is 32 cryptographically random bytes represented as 64 hexadecimal characters. MongoDB stores only its SHA-256 hash.

A token is usable only when all of these are true:

1. The token format is valid.
2. The stored hash matches the presented token's hash.
3. The purpose matches the operation.
4. **expiresAt** is in the future.
5. **consumedAt** is still null.

The token is consumed with a single database update. That makes it one-time-use even when two requests arrive close together.

### 4.6 auth_rate_limits — request counters

The document ID is a SHA-256 hash of the rate-limit scope, normalized identifier, client IP, and time window. The record stores a counter and **expiresAt**.

The raw email/IP combination is not used as the visible document ID. A TTL index allows expired records to be cleaned up by MongoDB.

### 4.7 Indexes that must exist

**ensureAuthIndexes()** creates these indexes and caches the creation promise per warm server instance.

| Collection | Index | Why |
|---|---|---|
| users | Unique email (partial for string emails) | Prevent duplicate accounts |
| accounts | Unique provider + providerAccountId | Prevent duplicate external identities |
| app_profiles | Unique authUserId | Exactly one profile per user |
| password_credentials | Unique authUserId | Exactly one password credential per user |
| password_credentials | Unique emailNormalized | One password identity per email |
| auth_action_tokens | Unique purpose + tokenHash | Prevent duplicate token hashes for a purpose |
| auth_action_tokens | TTL on expiresAt | Clean expired action tokens |
| auth_rate_limits | TTL on expiresAt | Clean expired rate-limit windows |

The application still checks expiry in its token queries. TTL cleanup is asynchronous database maintenance, not the security check.

## 5. Password rules and storage

### 5.1 What is mandatory and what is guidance?

The current system's actual blocking requirement is:

- At least **8 characters**.
- Maximum request size is **1024 UTF-8 bytes** at the API/hash layer.

The password UI also recommends four additional qualities:

1. One uppercase letter.
2. One lowercase letter.
3. One number.
4. One special character.

These four checks are **advisory** in the current implementation. The form blocks submit for a password shorter than eight characters or when the confirmation does not match; it does not reject a password merely because one of the four advisory checks is absent.

The shared password-strength function evaluates all five rules once and returns:

- **checks:** ordered rule objects with id, message, and passed.
- **score:** number of passed requirements out of five.
- **nextRequirement:** first unmet rule and its message.
- **isStrong:** true only when all five checks pass.

The meter and guidance both consume the same result. This prevents progress segments and text guidance from disagreeing.

### 5.2 Server-side hashing

ClassFuse uses Argon2id through the **argon2** package with:

- **memoryCost: 65536**
- **timeCost: 3**
- **parallelism: 1**

Registration and reset hash the password on the server. Login verifies the submitted password against the stored hash with **argon2.verify()**.

Never store the password itself. Never encrypt a password with a reversible encryption key as a substitute for password hashing. Never return a password hash to the client.

### 5.3 Password confirmation

**confirmPassword** is a UI-only field. It is checked in the browser before the form is sent. The server receives only **password**, because matching is not an authentication secret and the server needs only one new password value.

A new implementation may also check confirmation in the client for better feedback, but must still enforce password policy on the server.

## 6. Numbered API reference — every custom authentication endpoint

All custom endpoints live under **/api/auth**. JSON endpoints should be called with **Content-Type: application/json**. The server validates input even when the UI already validates it.

### API 1 — Read available OAuth providers

**Endpoint:** GET /api/auth/config

**When the UI calls it:** Once when AuthModal mounts.

**Why:** The browser should only display Google/GitHub buttons when both required environment values for that provider are configured. The endpoint does not expose the client secret.

**Request:** No body and no query parameters.

**Success response (200):**

~~~json
{
  "providers": {
    "github": true,
    "google": false
  }
}
~~~

The booleans mean the provider ID and provider secret both exist in the server environment. They do not prove that the external provider credentials are valid.

**Headers:** Cache-Control: no-store, max-age=0.

**UI behavior:** Show buttons whose value is true. If the request fails, both providers are hidden and email/password remains available.

### API 2 — Create an account

**Endpoint:** POST /api/auth/register

**When the UI calls it:** The user submits the Create account form.

**Request body:**

~~~json
{
  "name": "Alex Example",
  "email": "Alex@Example.com",
  "password": "example-password"
}
~~~

**Server processing, in order:**

1. Read the raw request body and reject bodies larger than 8192 bytes.
2. Parse JSON; reject malformed JSON.
3. Trim and lowercase the email.
4. Validate email syntax and maximum length of 320 characters.
5. Validate name length from 2 through 80 characters.
6. Validate a password of at least 8 characters and no more than 1024 UTF-8 bytes.
7. Apply the registration rate limit: 5 attempts per email/IP/window, with a one-hour window.
8. Ensure MongoDB indexes exist.
9. Check whether the email already exists.
10. If it exists and is unverified, look for the matching password credential. If present, issue a new 30-minute verification token and attempt to send it. Do not update the existing user's name or password from this duplicate registration request.
11. If it exists and is already verified, do not create a duplicate account or send another verification email.
12. If it is a new email, hash the password, create the Auth.js user, create the application profile, create the password credential, issue a verification token, and attempt delivery.
13. If email delivery fails for a newly created account, retain the pending account and token so the user can retry through Resend verification. Database/setup failures trigger cleanup of partially created records.
14. Return the same generic accepted message for new and already-existing addresses.

**Accepted response (202):**

~~~json
{
  "message": "If this email can be registered, a verification link will be sent."
}
~~~

**Other responses:**

| Status | Meaning |
|---|---|
| 400 | Invalid email, name, password, or JSON |
| 413 | Request body is too large |
| 429 | Too many registration attempts; includes retryAfter seconds and Retry-After header |
| 503 | Database/setup or other registration operation is temporarily unavailable |

A duplicate-key race (MongoDB error code 11000) is intentionally converted to the same generic 202 response.

**Why the response is generic:** It prevents an unauthenticated person from testing an email address and learning whether it already has an account. The UI must not turn the generic response into “Your account was definitely created.”

**UI after 202:** Replace the form with a confirmation state:
- “Continue with your email”
- Explain that a new account should check the inbox for a verification link.
- Explain that an existing user should sign in.
- Offer Sign in and Resend verification.

**Important scenario — a verified user clicks Create account:** The endpoint returns 202, does not create another account, and does not send a verification email. The same confirmation is shown. The user should choose Sign in. If the password is forgotten, use Forgot password.

### API 3 — Resend email verification

**Endpoint:** POST /api/auth/resend-verification

**When the UI calls it:**
- From the registration confirmation screen.
- From the login screen's Resend verification action.

**Request body:**

~~~json
{
  "email": "alex@example.com"
}
~~~

**Server processing:**

1. Validate JSON, body size (maximum 4096 bytes), and email format.
2. Apply the resend rate limit: 4 attempts per email/IP/window, one-hour window.
3. Find a user whose emailVerified is null.
4. Find a password credential for the normalized email.
5. Confirm that the credential's authUserId matches the unverified user's ID.
6. If eligible, issue a new 30-minute verification token and send a fresh email.
7. Do not delete previously issued, unconsumed verification tokens before SMTP succeeds. An earlier link remains usable until it expires or is consumed.
8. Return a generic response whether or not an eligible account was found.

**Generic response (202):**

~~~json
{
  "message": "If the account needs verification, a new link will be sent."
}
~~~

**Rate-limited response (also 202):**

~~~json
{
  "message": "If the account needs verification, a new link will be sent.",
  "retryAfter": 900
}
~~~

The actual retryAfter is calculated in seconds and a matching Retry-After header is set. The number above is an example only.

**Other responses:** 400 for invalid input; 413 for an oversized body; 503 when the route/database/SMTP operation fails.

**Eligibility rules:**

- Pending email/password user: sends a link.
- Verified user: does not send.
- Unknown email: does not send.
- OAuth-only user without a password credential: does not send.
- User/credential ID mismatch: does not send.

All ineligible cases receive the same outward generic 202 message.

**UI behavior:** Show a sending state while the request is pending. On a normal 202, say that a link will be sent if the address still needs verification and recommend checking Inbox/Spam. If retryAfter is returned, show the wait in rounded-up minutes. Do not say an email definitely arrived.

### API 4 — Verify an email address

**Endpoint:** GET /api/auth/verify-email?token=ONE_TIME_TOKEN

**When the browser calls it:** The user clicks the verification link in the email. The email helper builds this URL from APP_BASE_URL.

**Request:** Query parameter token. No JSON body.

**Server processing:**

1. Reject a missing or malformed token.
2. Find and atomically consume an unexpired token whose purpose is verify-email.
3. Update users.emailVerified only when it is still null.
4. If the user was already verified, treat the state as successful rather than undoing it.
5. Update app_profiles.emailVerifiedAt and updatedAt.
6. Redirect to the home route with a status query parameter.

**Success redirect:** /?auth=login&verified=1

**Invalid/expired/missing token redirect:** /?auth=login&verified=0

The endpoint responds with an HTTP redirect rather than a JSON object.

**UI behavior:**
- verified=1: open login mode and show “Your email is verified. You can sign in now.”
- verified=0: open login mode and show that the link is invalid or expired, with a resend action.

**Token lifetime:** 30 minutes.

**Important hardening note for a new application:** This implementation consumes a token on a GET request. Some email-security scanners automatically open links before the human does. A stronger design can use GET to show a confirmation page and require a deliberate POST/button click to consume the token. Also set a restrictive Referrer-Policy and avoid analytics/logging of token-bearing URLs.

### API 5 — Request a password reset

**Endpoint:** POST /api/auth/forgot-password

**When the UI calls it:** The user selects Forgot password, enters an email, and submits.

**Request body:**

~~~json
{
  "email": "alex@example.com"
}
~~~

**Server processing:**

1. Validate JSON, body size (maximum 4096 bytes), and normalized email.
2. Apply rate limit: 5 attempts per email/IP/window, one hour.
3. Find a user whose email is already verified.
4. Find a password credential for that normalized email.
5. Confirm the credential belongs to the same user.
6. Only when all checks pass, create a reset-password token with a 20-minute lifetime and send the reset email.
7. For unknown email, unverified email, or OAuth-only account, do not send an email but return the same generic message.

**Generic response (202):**

~~~json
{
  "message": "If an account matches that email, password reset instructions will be sent."
}
~~~

**Other responses:** 400 for invalid input; 413 for an oversized body; 503 if the reset email cannot be sent or the operation fails. Rate-limited requests currently receive the same generic 202 response.

**UI behavior:** Show the same confirmation copy regardless of whether an eligible account was found. Do not reveal account existence or verification state.

**Current implementation detail to know:** If SMTP fails, the route deletes all unconsumed reset tokens for that user and returns 503. A new implementation may choose a different retry strategy, but it must never accidentally leave an invalid or confusing reset-link state.

### API 6 — Set a new password from a reset link

**Endpoint:** POST /api/auth/reset-password

**When the UI calls it:** The user opens the email link, enters a new password twice, and submits the form.

**Reset email URL:** /?auth=reset&token=ONE_TIME_TOKEN

**Request body:**

~~~json
{
  "token": "64-character-hex-token",
  "password": "new-example-password"
}
~~~

confirmPassword is not sent to this API. It is only used by the UI to prevent accidental mismatches.

**Server processing:**

1. Validate JSON and body size (maximum 4096 bytes).
2. Validate the password length (at least 8 characters; maximum 1024 UTF-8 bytes).
3. Apply rate limit: 8 attempts per token/IP/window, 15 minutes.
4. Find a valid, unexpired, unconsumed reset-password token.
5. Hash the new password with Argon2id.
6. Start a MongoDB transaction.
7. Consume the token again inside the transaction; this prevents two concurrent requests from using the same token.
8. Update the password credential and password timestamps.
9. Increment app_profiles.sessionVersion.
10. Mark all other unconsumed reset tokens for the same user as consumed.
11. Commit the transaction.

**Success response (200):**

~~~json
{
  "message": "Your password has been updated. Sign in with your new password."
}
~~~

**Other responses:**

| Status | Meaning |
|---|---|
| 400 | Invalid JSON, password, or invalid/expired/already-used token |
| 413 | Request body is too large |
| 429 | Too many attempts; request a new reset link |
| 503 | A server/database/transaction failure prevented completion |

**Why the transaction matters:** Consuming the token, updating the password, changing the session version, and invalidating other reset tokens are one logical operation. A partial success could otherwise leave the user in a confusing or unsafe state.

**Database requirement:** MongoDB transactions require a transaction-capable deployment (for example, a replica set). Confirm this before copying the endpoint to a standalone local MongoDB server.

**Session effect:** Incrementing sessionVersion makes previously issued application sessions fail the ClassFuse active-user check. The user must sign in again.

### API 7 — Auth.js catch-all: sign-in, OAuth, and sessions

**Route file:** src/app/api/auth/[...nextauth]/route.js

**Exports:** GET and POST from Auth.js handlers.

This is not a hand-written endpoint with one fixed request/response schema. Auth.js dispatches requests below /api/auth/* to the appropriate built-in action. The most relevant built-in routes include:

| Auth.js action | Why it is used |
|---|---|
| /api/auth/providers | Discover providers registered in Auth.js |
| /api/auth/csrf | Obtain the CSRF token required by Auth.js flows |
| /api/auth/session | Read the current session |
| /api/auth/signin | Start the sign-in flow |
| /api/auth/signin/credentials | Submit email/password credentials |
| /api/auth/signin/google | Start Google OAuth when configured |
| /api/auth/signin/github | Start GitHub OAuth when configured |
| /api/auth/callback/google | Receive Google's OAuth callback |
| /api/auth/callback/github | Receive GitHub's OAuth callback |
| /api/auth/signout | End the Auth.js session |

Auth.js can also use internal error and callback actions. Exact methods and response shapes are framework-version behavior; do not duplicate these routes with custom handlers.

**How the ClassFuse UI uses Auth.js:**

- Credentials sign-in uses signIn("credentials", { email, password, redirect: false, callbackUrl }).
- OAuth uses signIn("google", { callbackUrl }) or signIn("github", { callbackUrl }).
- The full app is wrapped in Auth.js SessionProvider, so other Client Components can use Auth.js session APIs where appropriate.

Use Auth.js client functions for these actions rather than manually constructing OAuth redirects, cookies, CSRF fields, or callback payloads.

## 7. Business logic — what happens during each user journey

### 7.1 New email/password registration

1. User opens Register.
2. User enters name, email, password, and confirmation.
3. UI checks the eight-character minimum and password confirmation.
4. UI sends API 2.
5. Server normalizes the email, validates input, and checks rate limit.
6. Server creates the user, profile, password credential, and verification token.
7. Server attempts to send a 30-minute verification link.
8. UI displays the generic registration confirmation.
9. User opens the email and clicks the link.
10. API 4 verifies the address and redirects to login with verified=1.
11. User signs in using credentials.

Registration does **not** create an authenticated session. Verification and login are separate steps.

### 7.2 Existing unverified user tries Create account again

1. Server finds the existing unverified user.
2. Server checks that the password credential belongs to that user.
3. It attempts to send a fresh verification email.
4. It returns the same 202 response as a new registration.
5. No duplicate user/profile/password record is created and the submitted password does not overwrite the existing password.

If SMTP fails, the API logs a sanitized failure and still returns the generic accepted response. The user can use Resend verification again.

### 7.3 Existing verified user tries Create account

1. Server finds the verified user.
2. It does not create another user or send another verification link.
3. It returns the same generic 202 response.
4. UI says an existing user should sign in.
5. If the user forgot the password, use Forgot password.

This is deliberate account-enumeration protection. Do not change the UI to reveal “This email already exists.”

### 7.4 Login with email and password

1. UI submits to Auth.js using the Credentials provider.
2. Auth.js calls the authorize() function in src/auth.js.
3. Server normalizes the email and validates the input shape.
4. Server rate-limits the login attempt.
5. Server finds the user and rejects missing/unverified users.
6. Server finds the matching password credential and application profile.
7. Server rejects missing credentials or inactive profiles.
8. Argon2 verifies the password.
9. On success, Auth.js creates a JWT session.
10. The JWT callback ensures/updates the application profile and copies role and sessionVersion into the JWT.
11. The session callback exposes only the needed user ID, role, and session version to the session object.

On failure, the UI displays the same generic “Email or password is incorrect” message. This avoids distinguishing wrong password, unknown email, unverified email, inactive profile, or rate-limited credentials.

### 7.5 Google or GitHub login

1. The UI only displays a button if API 1 says the provider is configured.
2. The UI calls Auth.js signIn(provider, { callbackUrl }).
3. Auth.js redirects to the provider and receives the callback.
4. The signIn callback rejects Google when profile.email_verified is not true.
5. Auth.js adapter persists the provider user/account.
6. The JWT callback upserts an application profile.
7. The user is redirected to the sanitized callback URL.

GitHub and Google credentials are not required to use email/password. Configure only the OAuth providers the application actually supports.

**Account linking:** Do not enable unrestricted automatic account linking by matching email alone. The ClassFuse configuration deliberately avoids dangerous automatic linking. A safe account-link flow should require the user to be signed into the existing account before connecting another provider.

### 7.6 Forgot password and reset

1. User chooses Forgot password from login.
2. User enters email and calls API 5.
3. The server sends a reset email only for a verified user with a matching password credential.
4. The UI always shows generic confirmation.
5. User opens the 20-minute reset link.
6. The URL opens Reset mode and the token is held in UI state.
7. User enters password and confirmation.
8. UI validates matching passwords and minimum length.
9. UI calls API 6.
10. Server atomically consumes the reset token, updates the password, increments sessionVersion, and invalidates remaining reset tokens.
11. UI shows success and asks the user to sign in with the new password.

A password reset is not the same as an authenticated change-password flow. This project currently implements password recovery from email, not a separate change-password endpoint for a user who is already signed in.

## 8. React UI — modes, state, and why each hook exists

The UI is split into two layers:

- **AuthModalProvider** owns URL synchronization and global open/close/mode state.
- **AuthModal** owns form fields, pending request state, error/success messages, and modal interactions.

This separation prevents every Navbar, page, or button from reimplementing modal URL logic.

### 8.1 URL modes

| Mode | Meaning |
|---|---|
| null | Modal closed |
| login | Sign in |
| register | Create account |
| forgot | Request reset email |
| reset | Choose new password from a reset link |

Relevant query parameters:

| Query parameter | Meaning |
|---|---|
| auth=login | Open login |
| auth=register | Open registration |
| auth=forgot | Open forgot password |
| auth=reset | Open reset form |
| token=... | Reset token used only in reset mode |
| verified=1 | Show verification success in login |
| verified=0 | Show invalid/expired verification notice in login |
| callbackUrl=... | Where to go after a successful login |
| error=... | Auth.js provider error code |

callbackUrl is sanitized before use. Only a same-origin relative path is accepted; values such as //external-site.com, paths containing backslashes, and other-origin URLs fall back to /tool. Do not redirect to an arbitrary URL supplied by the browser.

### 8.2 Provider context state

AuthModalProvider uses these state values:

| State | Purpose |
|---|---|
| mode | Whether the modal is closed and which form is active |
| callbackUrl | Safe destination after login |
| resetToken | Token parsed from the reset URL |
| verificationStatus | success, invalid, or null |
| authError | Error code returned by Auth.js OAuth flow |

It exposes openAuth, closeAuth, and mode through React Context.

### 8.3 Provider hooks — exact reason

| Hook | Where | Why it is used |
|---|---|---|
| useState | Provider | Store mode, callback URL, reset token, verification status, and provider error because these values change over time and affect rendering |
| useCallback | Provider | Keep URL synchronization and open/change/close actions stable between renders |
| useEffect | Provider | Read the initial URL and listen to browser popstate so Back/Forward navigation updates the modal |
| useMemo | Provider | Keep the Context value object stable unless its exposed values/actions change |
| useContext | useAuthModal() | Let components access shared modal controls without prop-drilling |

The custom useAuthModal() hook throws a helpful error when used outside AuthModalProvider. This catches incorrect provider placement early.

### 8.4 URL synchronization behavior

- openAuth(mode, callbackUrl) uses history.pushState; opening the modal creates a navigable browser-history entry.
- changeMode(mode) uses history.replaceState; switching Login/Register/Forgot does not add one Back-button entry per mode.
- closeAuth() removes auth-related query parameters and closes the modal.
- The provider listens for popstate; browser Back/Forward can reopen or close the modal based on the URL.
- A reset token is read only when the active URL mode is reset.
- Invalid mode values are ignored.

### 8.5 Auth modal local state

AuthModal currently stores:

| State | Why it exists |
|---|---|
| name | Registration name field |
| email | Email field shared by login/register/forgot/resend |
| password | Login, registration, or new password input |
| confirmPassword | Second entry for registration/reset typo prevention |
| confirmPasswordVisible | Show/hide confirm-password text |
| isSubmitting | Disable duplicate submissions and display progress |
| error | Current error copy |
| message | Current success/informational copy |
| isResetComplete | Replace the reset form after success |
| isRegistrationAccepted | Replace registration form with confirmation state after 202 |
| oauthProviders | Determine whether Google/GitHub buttons can be displayed |

Derived values such as isLogin, isRegister, isForgot, isReset, passwordsMatch, and hasOAuthProviders are calculated from current props/state. They are **not** separately stored in state because storing derived values creates a second source of truth.

### 8.6 Modal hooks — exact reason

| Hook/API | Why the modal uses it |
|---|---|
| useState | Controlled inputs and UI states listed above |
| useEffect | Load provider availability once; reset transient form feedback/password values when mode changes; manage focus, Escape key, and body scroll while open |
| useCallback | Keep the feedback-clearing function stable for the mode-reset effect |
| useRef | Hold the dialog DOM node for focus management without causing renders |
| useRouter | Navigate to the safe callback URL after credentials sign-in |
| useReducedMotion | Respect the user's operating-system reduced-motion preference |
| Browser focus APIs | Focus the first input, trap Tab focus inside the dialog, and restore focus to the previously active element after close |

The provider-availability effect uses a local “still current” flag so a late network response does not update state after the component is unmounted.

The focus effect:
- remembers the previously focused element,
- locks page scrolling while the dialog is open,
- focuses the first input,
- closes on Escape,
- loops Tab/Shift+Tab within the dialog,
- restores scroll and focus on cleanup.

### 8.7 Password field hooks

PasswordField uses:

| Hook | Reason |
|---|---|
| useId | Generate a unique accessible input ID when the caller does not supply one |
| useState for visible | Toggle between password and text input types |
| useState for isFocused | Show the strength meter only while the field is focused and has a value |

The strength calculation is derived from the input value. It does not need another useState or useEffect.

PasswordStrengthIndicator and PasswordStrengthGuidance use Motion's useReducedMotion hook so the meter/guidance animation becomes minimal when the user prefers reduced motion.

### 8.8 Should every state use useState?

No. Choose the hook based on the problem:

- Use useState for independent values that directly affect the UI: email, password, loading, feedback.
- Use derived variables for simple values that can be calculated from props/state: passwordsMatch, isLogin, isStrong.
- Use useRef for values that should persist across renders but do not need to trigger a render: a DOM node, an abort controller, or a timer ID.
- Use useEffect only to synchronize with something outside React: browser history, event listeners, network requests, document focus, or body styles. Do not use it to copy one React state value into another when a calculation would do.
- Use useCallback when a stable callback is useful for dependencies or child props. It is not required for every function.
- Use useMemo when a derived value is expensive or when stable object identity matters, such as the Context value. Do not memoize every string or boolean.
- Use useContext for app-wide modal/session/theme values instead of passing them through many component layers.
- Consider useReducer when a form has many tightly related transitions (for example, idle → submitting → success/error) and scattered setters become difficult to reason about. The current modal does not need a reducer for its present complexity, but a future multi-step/MFA flow might.

### 8.9 UI state transition map

| User action | State change | Visible result |
|---|---|---|
| Open Sign in | mode = login | Login form |
| Choose Create account | mode = register | Name, email, password, confirmation |
| Submit valid registration | isSubmitting = true then isRegistrationAccepted = true | Confirmation content, not a claimed logged-in state |
| Click Sign in from confirmation | mode = login | Login form |
| Click Resend verification | isSubmitting = true; then message/error | Sending label, then generic resend feedback |
| Choose Forgot password | mode = forgot | Email-only form |
| Submit forgot request | isSubmitting = true; then message | Generic “instructions will be sent if an account matches” |
| Open reset link | URL changes to auth=reset; provider sets resetToken | New-password form |
| Submit successful reset | isResetComplete = true | Success content and sign-in action |
| Verify email link succeeds | URL has verified=1 | Login opens with verified notice |
| Verify email link fails | URL has verified=0 | Login opens with invalid/expired notice |
| Login succeeds | Auth.js creates session; modal closes; router navigates | Destination page |
| Login fails | error is set | Generic invalid-credentials message |

### 8.10 What each form sends

| UI mode | Request/action | Payload |
|---|---|---|
| Login | Auth.js signIn("credentials") | email, password, redirect: false, callbackUrl |
| Register | API 2 | name, email, password |
| Forgot | API 5 | email |
| Reset | API 6 | token, password |
| Resend | API 3 | email |
| Google/GitHub | Auth.js signIn(provider) | callbackUrl |

Do not send passwords, reset tokens, OAuth secrets, or provider tokens to analytics.

## 9. Auth.js configuration and session lifecycle

### 9.1 Providers

The app conditionally registers Google/GitHub only when both the provider ID and secret exist. Credentials is always registered.

Credentials authorization performs these checks before returning a user:

1. Email and password have valid types and lengths.
2. Login rate limit allows the attempt.
3. User exists.
4. Email is verified.
5. Password credential exists.
6. Application profile exists and is active.
7. Argon2 password verification succeeds.

Returning null rejects sign-in. The browser should not be told which internal check failed.

### 9.2 JWT session

Current configuration:

- Strategy: JWT
- Maximum age: 7 days
- Secret: AUTH_SECRET
- Host trust: enabled for the deployment environment

The JWT callback stores:
- sub: Auth.js user ID.
- role: application role from app_profiles.
- sessionVersion: current application session version.

The session callback makes a limited subset available to the client:
- session.user.id
- session.user.role
- session.user.sessionVersion

Never expose secrets or OAuth tokens in the session callback.

### 9.3 Session version and forced invalidation

At login, the JWT receives the current sessionVersion from the application profile.

At password reset, the profile's sessionVersion is incremented. The server helper compares the session's version against the current database profile. A mismatch means that application request is no longer authorized.

This only protects routes that actually call the server-side active-user helper. Do not assume changing a database field automatically makes every already-rendered Client Component disappear. Enforce the check in protected server pages and APIs, and refresh/sign out the browser session as part of the user experience where appropriate.

### 9.4 Server-side authorization helpers

Use the helpers from **src/app/lib/auth/session.js** in server-only code:

- **getCurrentActiveUser()** returns a limited current-user object or null.
- **requireActiveUser()** returns the user or throws an error with code UNAUTHENTICATED.
- **requireAdmin()** first requires an active user, then checks role === admin; otherwise it throws FORBIDDEN.

Every protected endpoint should call an appropriate helper. Hiding an Admin button is only UI behavior, not an access-control check.

### 9.5 Role assignment

The application profile defaults to role=user.

The configured administrator is identified by a GitHub account whose provider account ID matches ADMIN_GITHUB_ID. The profile is then marked admin.

Do not use a user-controlled request field such as { "role": "admin" } to grant admin privileges. Admin assignment must come from trusted server-side configuration or a separately audited administrator workflow.

## 10. Token lifecycle and email delivery

### 10.1 Verification token

- Random source: Node.js cryptographic random bytes.
- Raw representation: 64 hex characters.
- Stored representation: SHA-256 hash only.
- Purpose: verify-email.
- Expiry: 30 minutes.
- Consumption: atomic one-time update.
- Email action: GET /api/auth/verify-email?token=...

### 10.2 Password reset token

- Same cryptographic token generation and hash storage.
- Purpose: reset-password.
- Expiry: 20 minutes.
- Consumption: inside the password-reset transaction.
- Other outstanding reset tokens are marked consumed after a successful reset.

### 10.3 Gmail SMTP configuration

Required server-side environment variables:

| Variable | Required? | Purpose |
|---|---|---|
| GMAIL_SMTP_USER | Yes for email features | Gmail account used for SMTP authentication |
| GMAIL_SMTP_APP_PASSWORD | Yes for email features | Gmail App Password; whitespace is removed before use |
| APP_BASE_URL | Yes for email features | Absolute application URL used to build email links |
| AUTH_EMAIL_FROM | Optional | Friendly/from address; defaults to GMAIL_SMTP_USER |

The mail helper uses smtp.gmail.com, port 465, secure TLS. Production APP_BASE_URL must use HTTPS.

The transport is cached per warm server instance and rebuilt if the configured Gmail user or App Password changes. Timeouts are configured for connection, greeting, and socket operations.

### 10.4 Email contents

Verification email:
- Link to /api/auth/verify-email?token=...
- States the link expires in 30 minutes.
- Explains that an unrequested registration can be ignored.

Password reset email:
- Link to /?auth=reset&token=...
- States the link expires in 20 minutes.
- Explains that an unrequested reset can be ignored.

The HTML email escapes the display name before inserting it into markup. Keep this escaping when changing templates.

### 10.5 SMTP acceptance is not inbox delivery

A successful SMTP response means Gmail accepted the outgoing message for processing. It does not prove the message appeared in Inbox. The user may need to check Spam/Promotions, and the recipient provider can still filter it.

The helper logs:
- SMTP success: message ID, accepted recipient count, subject.
- SMTP failure: sanitized error name/code/response code/command/message.

It does not log the recipient address, password, App Password, or raw action token. Preserve that privacy boundary in any additional diagnostics.

## 11. Rate limits — current values

The rate limiter creates a fixed time window using the operation scope, normalized identifier, client address, and window number. It increments a MongoDB counter and returns whether the count is within the configured maximum plus the number of seconds until the window ends.

| Operation | Maximum | Window | When blocked |
|---|---:|---:|---|
| Registration | 5 | 1 hour | HTTP 429 + retryAfter + Retry-After header |
| Credentials login | 8 | 15 minutes | Credentials authorize returns null; login stays generic |
| Verification resend | 4 | 1 hour | Generic HTTP 202 + retryAfter + Retry-After header |
| Forgot password | 5 | 1 hour | Generic HTTP 202 |
| Reset password | 8 | 15 minutes | HTTP 429 |

The key combines both an account identifier and client IP so repeated attempts from one email or one IP are constrained. These are current ClassFuse defaults, not universal values for every product.

For a larger application:
- Consider a shared rate-limit service when serverless instances/regions scale.
- Consider per-IP, per-account, and global abuse controls.
- Trust forwarding headers only when they are set by your deployment proxy.
- Add monitoring for repeated failures without logging credentials or raw tokens.
- Consider progressive delays and abuse detection for credential stuffing.

## 12. Environment variables and deployment checklist

Required for the database and Auth.js session:

| Variable | Required | Notes |
|---|---|---|
| MONGODB_URI | Yes | MongoDB connection string; never expose to client |
| MONGODB_DB | Optional | Database name; defaults to classfuse |
| AUTH_SECRET | Yes | Strong random Auth.js secret; keep identical across instances/environments that must share sessions |

OAuth, optional by provider:

| Variable | Required | Notes |
|---|---|---|
| AUTH_GOOGLE_ID | Only for Google | Google OAuth client ID |
| AUTH_GOOGLE_SECRET | Only for Google | Google OAuth client secret |
| AUTH_GITHUB_ID | Only for GitHub | GitHub OAuth client ID |
| AUTH_GITHUB_SECRET | Only for GitHub | GitHub OAuth client secret |
| ADMIN_GITHUB_ID | Optional | Trusted GitHub provider account ID granted admin role |

Email, required only for verification/reset email delivery:
- GMAIL_SMTP_USER
- GMAIL_SMTP_APP_PASSWORD
- APP_BASE_URL
- Optional AUTH_EMAIL_FROM

Deployment checklist:
- Configure correct keys for the intended Production/Preview environments.
- Use the correct public origin in APP_BASE_URL; production must be HTTPS.
- Ensure OAuth redirect/callback URLs exactly match the deployed app's Auth.js callback URLs.
- Ensure the MongoDB deployment supports transactions for reset-password.
- Confirm the MongoDB user can create/use the required indexes.
- Keep all secrets in server environment settings, never in NEXT_PUBLIC_*.
- After changing secrets, redeploy so new server instances receive them.
- Test a real email delivery in the intended environment; a green build is not proof of SMTP delivery.

## 13. Error and edge-case behavior matrix

| Scenario | Server behavior | Expected user-facing behavior |
|---|---|---|
| New valid registration | Create records, issue token, attempt email, return 202 | Generic registration confirmation |
| Duplicate verified email tries registering | No new user; no verification email; return 202 | Same generic confirmation; user chooses Sign in |
| Duplicate unverified password account registers again | Attempt fresh verification email; return 202 | Same generic confirmation |
| Duplicate OAuth-only user tries registering | No duplicate; no verification resend because no password credential; return 202 | Same generic confirmation |
| Initial verification email fails | Keep pending account/token; log sanitized delivery failure; return generic 202 | Ask user to resend/check inbox and Spam |
| Resend unknown email | Do not send; return generic 202 | Generic resend confirmation |
| Resend already-verified email | Do not send; return generic 202 | Generic resend confirmation |
| Resend rate limit reached | Do not send; return generic 202 with wait information | Show wait in minutes |
| Verification token missing/invalid/expired/used | Redirect with verified=0 | Show invalid/expired link notice |
| Verification succeeds | Mark user/profile verified; redirect with verified=1 | Show verified notice and login form |
| Login with wrong password | Reject Credentials authorization | Generic incorrect email/password |
| Login before email verification | Reject Credentials authorization | Generic incorrect email/password; user can resend |
| Login when profile inactive | Reject Credentials authorization | Generic incorrect email/password |
| OAuth provider not configured | Config endpoint returns false | Hide that OAuth button |
| Google says email is not verified | Auth.js sign-in callback rejects | Provider sign-in error |
| Forgot password for unknown email | Do not send; return generic 202 | Same generic reset confirmation |
| Forgot password for unverified/OAuth-only user | Do not send; return generic 202 | Same generic reset confirmation |
| Reset token expired/used/wrong purpose | Reject with 400 | Ask user to request a new link |
| Reset token valid | Transaction updates password, increments session version, consumes reset tokens | Success state; sign in with new password |
| Reset requests exceed limit | Reject with 429 | Request a fresh reset link later |
| Database unavailable | Return safe temporary error; log safe diagnostic | Try again later |
| Email provider unavailable | Email-specific operation fails safely | Do not claim an email was sent |

## 14. A beginner-friendly implementation order for another application

Do not start by building the modal. Build the security/data foundation first, then connect the UI.

### Step 1 — Install compatible dependencies

The current ClassFuse implementation uses Next.js, React, Auth.js v5, the Auth.js MongoDB adapter, MongoDB driver, Argon2, and Nodemailer.

Use versions compatible with the target Next.js/Node.js runtime. Do not blindly copy old version numbers from another project. Confirm that the Argon2 native package can install and run in your deployment environment.

### Step 2 — Set up MongoDB and its connection helper

Create one shared MongoDB client per server process/warm instance. Avoid creating a new connection for every request. Provide:
- a connected client promise for Auth.js adapter operations,
- a database getter for route handlers,
- environment validation for the URI.

Never import this module into a Client Component.

### Step 3 — Define collection contracts and unique indexes

Create:
- users,
- accounts (adapter-managed),
- app_profiles,
- password_credentials,
- auth_action_tokens,
- auth_rate_limits.

Create unique and TTL indexes before enabling live registration. Decide how partial registration rollback works. MongoDB transactions are preferred for multi-document operations where supported.

### Step 4 — Implement password and token utilities

Implement and test:
- normalized email function,
- Argon2id hash and verify helpers,
- cryptographically random token generator,
- SHA-256 token hashing,
- token lookup with purpose/expiry/unused checks,
- atomic token consumption.

Do not copy raw tokens into the database. Do not use Math.random() for authentication tokens.

### Step 5 — Configure Auth.js

Register:
- Credentials,
- Google only when configured,
- GitHub only when configured.

Implement the Credentials authorize() checks in this order: validate input, rate limit, verified user, credential, active profile, password verification. Configure JWT sessions and minimal session fields. Avoid unsafe automatic account linking.

### Step 6 — Implement the email helper

Create a server-only mail module. Validate required environment variables, use TLS, build links from one trusted absolute base URL, escape HTML values, configure timeouts, and sanitize logs.

Test actual delivery using a test account before relying on the feature.

### Step 7 — Build the custom route handlers

Implement in this order:
1. OAuth-provider availability.
2. Registration.
3. Verification email delivery.
4. Verification link consumption.
5. Verification resend.
6. Forgot-password email.
7. Reset-password transaction.

Keep validation and policy on the server even when the UI has matching validation.

### Step 8 — Add server-side authorization helpers

Implement:
- current user lookup,
- active-user requirement,
- admin requirement.

Call these helpers from protected server pages and API handlers. Never treat the client session alone as permission to perform an admin action.

### Step 9 — Build the modal provider and form

Add:
- valid modes,
- URL parser and callback URL sanitizer,
- Context provider,
- controlled form state,
- API/Auth.js actions,
- visible pending/error/success feedback,
- keyboard focus management,
- reduced-motion behavior.

Keep isSubmitting reset in finally for asynchronous actions so errors do not leave the form permanently disabled. Prevent duplicate submissions.

### Step 10 — Test journeys, not just individual endpoints

Use the test matrix in the next section. Verify database state and email/log behavior as well as the UI. A 200/202 alone is not proof that the whole journey works.

## 15. Minimum automated and manual test plan

Before shipping another application's auth system, test all of these:

### Registration tests
- Valid first registration creates exactly one user, profile, and password credential.
- Password is stored as an Argon2 hash, never plaintext.
- Email is normalized consistently.
- Invalid email/name/password/body are rejected.
- Duplicate verified email does not create another user.
- Duplicate unverified email can request a new verification link.
- Concurrent duplicate registrations do not produce duplicate records.
- SMTP failure retains a pending account in the current design.
- Rate limit is enforced.

### Verification tests
- Correct token and purpose succeeds.
- Wrong token fails.
- Expired token fails.
- Consumed token cannot be reused.
- A reset token cannot be used as a verification token.
- Verified user's state is not reverted.
- UI shows the correct success/invalid notice.

### Login and OAuth tests
- Correct password for verified active user succeeds.
- Wrong password fails generically.
- Unverified user is rejected.
- Inactive profile is rejected.
- Unknown email does not reveal whether it exists.
- Login rate limit works.
- Provider button is hidden when provider config is incomplete.
- Google callback with unverified email is rejected.
- Linking an OAuth account requires a safe authenticated process.
- Callback URLs cannot redirect off-site.

### Forgot/reset tests
- Unknown, unverified, and OAuth-only email addresses get the same outward forgot-password response.
- Verified password account receives a reset link.
- Reset token expires and is single-use.
- Wrong-purpose token is rejected.
- Reset password updates the hash.
- Reset increments sessionVersion.
- Other pending reset tokens are invalidated after success.
- Transaction failure does not leave a partly updated credential/token state.
- Reset rate limit works.

### Authorization/session tests
- Unauthenticated request cannot access protected data.
- Active user can access allowed user routes.
- Inactive user is blocked.
- Normal user cannot access admin routes.
- Admin role comes from trusted server configuration or trusted admin process.
- Password reset causes old application sessionVersion to fail server authorization.
- Client-side button visibility is not the only admin protection.

### Email/deployment tests
- Production uses HTTPS APP_BASE_URL.
- Verification/reset links use the deployed domain, not localhost/preview by accident.
- SMTP success appears in sanitized server logs.
- SMTP failure appears in sanitized logs without email/token/secret.
- Message is checked in Inbox and Spam.
- Production and Preview environment variables are configured intentionally.
- MongoDB transactions work in the selected deployment.

## 16. Current implementation boundaries and recommended upgrades

These items matter when deciding whether to copy ClassFuse behavior exactly or improve it.

### Implemented now

- Email/password registration and login.
- Email verification and resend.
- Google/GitHub OAuth when configured.
- Forgot/reset password.
- Argon2id.
- Hashed, expiring, one-time action tokens.
- Rate limiting for the main auth actions.
- Generic responses to reduce account enumeration.
- JWT sessions, role/profile lookup, and session version.
- Server-side user/admin guard helpers.
- Accessible modal focus handling and reduced-motion-aware transitions.

### Not implemented as a complete feature

- A separate authenticated change-password endpoint.
- Multi-factor authentication (MFA/2FA).
- Passkeys/WebAuthn.
- Email-address change and re-verification.
- Account deletion and identity unlinking workflow.
- Device/session management screen.
- A dedicated account-lockout/recovery support workflow.
- Full audit history for every authentication event.
- Automated end-to-end browser coverage for every auth journey.

Do not advertise these as available until they are implemented.

### Recommended improvements for a new/better implementation

1. **Email-link scanner protection:** Use a confirmation landing page and deliberate POST for verification instead of consuming the token immediately on GET.
2. **Token URL protection:** Use strict Referrer-Policy, avoid third-party scripts on token pages, do not track token query strings, and consider a design that exchanges a fragment/code without exposing the bearer token to server access logs.
3. **Distributed rate limiting:** A MongoDB fixed-window counter works for this app, but a dedicated shared rate-limit service can provide stronger behavior at larger scale.
4. **Atomic registration:** Consider a MongoDB transaction for user/profile/password/token creation instead of manual cleanup after partial failures.
5. **Resend behavior:** Decide whether multiple active verification links should remain valid until expiry or whether successful issuance should supersede old tokens. Do not invalidate the old link until the replacement email has actually been accepted.
6. **Forgot-password delivery retry:** Decide how old reset links behave when a replacement email fails. The current route removes unconsumed reset tokens after SMTP failure; a new design may preserve the prior link until successful delivery.
7. **Session invalidation UX:** Server guards compare sessionVersion to the database. Also clear/refresh the browser's displayed session after password reset or forced account disablement.
8. **Monitoring:** Track successful/failed auth events with privacy-safe event IDs and reason categories. Never log password, raw token, App Password, OAuth token, or full sensitive request bodies.
9. **CSRF/origin strategy:** Use Auth.js mechanisms for Auth.js actions. For custom mutation routes, define an explicit same-origin/CSRF strategy appropriate to cookie-based authentication and your deployment.
10. **Accessibility:** Keep labels, proper input autocomplete, keyboard focus trap, Escape behavior, live feedback, and reduced-motion behavior. Test with keyboard and screen readers.
11. **Abuse protection:** Add bot protection only where risk justifies it, and make sure it does not create a recovery path that locks legitimate users out.
12. **Database lifecycle:** Add backup/restore planning, index migration strategy, and monitoring for TTL/index failures.

## 17. Vocabulary for someone learning auth for the first time

| Term | Plain-language meaning |
|---|---|
| Authentication | Proving who the user is |
| Authorization | Deciding what the user can access |
| Credential | Proof used to sign in, such as a password or OAuth identity |
| Password hash | One-way result used to verify a password without storing the original |
| OAuth | A flow where another provider (Google/GitHub) confirms identity |
| Provider | The sign-in method, such as Credentials, Google, or GitHub |
| Session | Evidence that a user has already signed in |
| JWT | A signed token that can carry session claims |
| Adapter | A library that stores Auth.js identity/provider data in the database |
| Verification token | Temporary proof sent to the user's email to verify mailbox ownership |
| Reset token | Temporary proof that permits a password reset |
| Hashing a token | Store a digest, not the bearer token that the user clicks |
| Rate limit | Maximum number of requests allowed in a time window |
| Enumeration | Testing whether an email/account exists |
| TTL index | MongoDB index that eventually removes expired records |
| Transaction | A set of database writes that commit together or roll back together |
| Session version | A counter used to reject sessions created before a security change |
| CSRF | A malicious site trying to make a user's browser perform an unwanted request |
| XSS | Script injection into a page viewed by other users |
| Idempotent action | Repeating an action does not create a harmful duplicate effect |

## 18. The mental model to remember

- **Registration creates an unverified identity.**
- **Verification proves access to the mailbox.**
- **Login creates a session only after identity and account checks pass.**
- **OAuth delegates identity proof to an external provider.**
- **Forgot password creates temporary permission to set a new password; it does not log the user in.**
- **Reset password consumes that permission, updates the hash, and invalidates old application sessions.**
- **A session says who the user is; the application profile says whether they are active and what they can do.**
- **Every server-side protected operation must enforce its own authorization check.**
- **The UI communicates state; it is never the security boundary.**

When reproducing this architecture in another application, first copy the responsibilities and invariants, then implement the code for that application's own schema and deployment. Do not copy secrets, database IDs, production URLs, or provider credentials from ClassFuse.
