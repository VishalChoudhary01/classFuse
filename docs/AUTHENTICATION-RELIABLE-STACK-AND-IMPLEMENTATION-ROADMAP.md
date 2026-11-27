# Reliable Authentication Architecture — Recommended Stack, Code Setup, and Step-by-Step Implementation Roadmap

> **Purpose:** This guide answers a bigger question than “which libraries should we install?” It defines a maintainable authentication architecture for a new Next.js application, explains what should own each kind of state, how the frontend talks to the backend, which code belongs in which folder, how validation should be shared, and in what order to implement everything without leaving half-connected pieces.
>
> **Audit baseline:** ClassFuse main branch, inspected on 27 November 2026. The current system is functional, but its UI and custom auth layer have opportunities for better separation, validation consistency, delivery reliability, and automated coverage.
>
> **Important:** This is an architecture and implementation plan. It does not replace the existing Auth.js system or modify application code by itself. Follow the migration decision in Section 5 before installing a second authentication engine.

## 1. Executive recommendation

For a **new application**, use this default architecture:

| Layer | Recommended technology | Responsibility |
|---|---|---|
| Framework | Next.js App Router + React | Pages, Server Components, Client Components, route handlers |
| Language | JavaScript first; TypeScript optional | Keep the project consistent with the developer team's skill and coding standards |
| Authentication engine | Better Auth | Sign-up/sign-in, email verification, password recovery, OAuth and sessions |
| Database | MongoDB Atlas + official Better Auth MongoDB adapter | Durable user, account, session, and verification data |
| Application profile | Separate application-owned profile collection | Role, status, preferences, app-specific fields |
| Validation | Zod 4 | Shared input schemas and server boundary validation |
| Form state | React Hook Form + @hookform/resolvers | Field values, validation errors, touched fields, submit status |
| Screen-flow state | React useReducer | Login/register/forgot/reset/confirmation screen transitions |
| Server-state cache | TanStack Query | Non-secret server data such as current profile and connected accounts |
| Global client state | Redux Toolkit only when the whole app genuinely needs it | Shared client-owned domain state, not passwords or authentication tokens |
| Styling | Tailwind CSS v4 | Responsive UI, theme tokens, states and focus styles |
| Animation | Motion from motion/react | Dialog transitions, feedback transitions, reduced-motion handling |
| Email | Transactional email provider such as Resend, Postmark or Amazon SES | Verification, password reset and other product emails |
| Rate limit / secondary storage at scale | Redis | Shared rate-limit counters and short-lived/high-volume auth data |
| Testing | Node test runner or Vitest + React Testing Library + Playwright | Schema, component, API and end-to-end coverage |
| Monitoring | Structured redacted logs + error monitoring | Diagnose failures without logging credentials or raw tokens |

### Why this combination?

It gives each library one clear job:

- Better Auth owns the identity and session lifecycle.
- Zod owns the definition of valid input.
- React Hook Form owns form values and field-level UI validation.
- useReducer owns the modal's screen transitions, not its input values.
- TanStack Query owns cacheable server data, not local form state.
- Redux Toolkit is optional for unrelated global application state.
- MongoDB owns durable records; Redis is added only when shared low-latency storage is useful.
- A transactional email provider and, later, a durable outbox/worker own delivery reliability.

Do not use Redux, TanStack Query, React Hook Form, and useReducer to store the same values. That creates multiple sources of truth instead of making the application more reliable.

## 2. First understand the state categories

This decision prevents most state-management confusion.

| State category | Examples | Correct owner |
|---|---|---|
| Form state | name, email, password, confirm password, touched fields, field errors | React Hook Form |
| Local visual state | password visible/hidden, password field focused | useState inside the small component |
| Auth screen flow | login, register, forgot, reset, registration accepted, reset complete | useReducer or a small provider |
| Authenticated identity/session | current signed-in user, session expiry, sign-in/sign-out | Better Auth client/session APIs |
| Server data | user profile, connected OAuth accounts, account preferences | TanStack Query or Server Components |
| Shared client-owned application data | complex editor settings, multi-page workspace selection | Redux Toolkit only if genuinely shared |
| Secrets | password, reset token, verification token, OAuth secrets | Never Redux, never localStorage, never analytics |

**Example:** Password input belongs to React Hook Form. The Show password toggle belongs to a local useState. The modal's current screen belongs to useReducer. The signed-in session belongs to the authentication library. A profile response can be cached by TanStack Query.

## 3. What is already present in ClassFuse?

The current repository already has a capable foundation:

- Next.js App Router and React.
- Auth.js v5 configured with Credentials, GitHub and Google providers.
- MongoDB and the Auth.js MongoDB adapter.
- Argon2id password hashing for the custom email/password flow.
- A custom profile collection with role, status and sessionVersion.
- Custom verification and reset action tokens stored as hashes.
- Custom rate-limiting logic.
- Gmail SMTP for verification and reset emails.
- A global AuthModalProvider.
- A modal with Login, Register, Forgot and Reset modes.
- A shared password-strength field.
- Tailwind CSS v4, Motion, next-themes and Lenis.
- Redux Toolkit and React Redux are installed in package.json.

However, the authentication UI itself does not currently use Zod, React Hook Form, TanStack Query or Redux Toolkit. The auth modal manually controls its form fields and request behavior.

The current AuthModal is approximately 900 lines. It contains field markup, screen branching, form submission, API calls, provider buttons, focus management, feedback messages and animation. This works, but makes it harder to isolate and test each responsibility.

The current repository also has a password-strength unit test, but the auth tree does not show dedicated registration, verification, reset, session or auth-modal integration test files. Do not mistake the existence of a working route for proof that all failure scenarios are tested.

## 4. Where the current implementation is weaker

These are improvement opportunities, not a statement that the current system is unusable.

| Current approach | Limitation / risk | Better approach |
|---|---|---|
| Manual validation in each route | The UI and API can drift as rules change | Define shared Zod schemas; validate again at every server boundary |
| Manual controlled inputs with many useState calls | Repeated handlers, error clearing and submit-state code | React Hook Form for forms; useReducer for screen-flow transitions |
| One large AuthModal component | Difficult to test or change one screen without touching the whole file | Split screen components and shared fields/feedback |
| Several independent booleans | Combinations can represent impossible states | A small reducer with explicit actions and legal screen transitions |
| Direct fetch logic inside the modal | UI is coupled to URLs, JSON parsing and API response details | Put network calls in feature service functions or auth client |
| Custom API response shapes differ by route | Each UI handler must understand different response behavior | Define a documented response contract and normalize errors |
| Manual provider config fetch with local state | Repeated loading/error logic is hand-written | Server-provided config or a query hook if it is shared/cached |
| Password/email values could be passed through generic mutation stores | Form secrets may remain in mutation/cache state | Keep credential submission in the form submit path; do not persist sensitive payloads |
| Gmail SMTP called inside request handlers | Delivery latency and provider errors are coupled to the web request | Use a transactional email provider; add a durable outbox/worker when needed |
| Registration manually creates several records and compensates on failure | Multiple writes can partially succeed | Transaction where supported, or provider-owned transaction semantics |
| Verification token is consumed before the user update completes | A database error after consumption can burn a valid link | Consume token and update verification state atomically |
| Verification is consumed on GET | Email scanners may open links before the user | GET confirmation page then deliberate POST to consume token |
| Mongo rate limit uses a fixed-window counter | Good early-stage baseline, but not the best shared low-latency store at larger traffic | Redis or provider-supported persistent/secondary storage |
| Rate limiter trusts forwarded client IP headers | Incorrect proxy trust can weaken IP-based limits | Trust only headers overwritten by known proxies |
| Index creation is lazily awaited by auth requests | The first request may carry index-creation latency or fail on index permission | Provision/check indexes as a deployment or startup task |
| Auth integration tests are limited | Edge cases and regressions may only appear manually | Schema, route, provider, session and Playwright journey tests |

### Two particularly important backend details

1. The custom registration route creates the user, application profile, password credential and token through multiple database writes. It has cleanup logic, but cleanup is not the same as a transaction.
2. The current verification route consumes the action token and then updates the user/profile. A robust new implementation should make token consumption and account verification one atomic operation.

The password reset route already uses a MongoDB transaction for token consumption, password update, session-version increment and invalidation of other reset tokens. Preserve that atomicity in any replacement design.

## 5. Choose one authentication engine before implementation

There are two valid paths. Do not combine both in the same app without an explicit migration plan.

### Path A — Recommended for a greenfield application: Better Auth

Better Auth is a strong candidate when starting from zero because its current documentation provides:

- Email/password authentication.
- Email verification and require-verified-email behavior.
- Password reset callbacks.
- Social OAuth providers.
- A Next.js App Router handler.
- A React client.
- An official MongoDB adapter.
- Built-in rate limiting and secondary storage options.

It also documents a MongoDB adapter that can use transactions when the MongoClient is provided and the deployment is a replica set or sharded cluster.

References:
- Better Auth installation and Next.js route handler: https://better-auth.com/docs/installation
- Email/password, verification and reset: https://better-auth.com/docs/authentication/email-password
- MongoDB adapter and transaction behavior: https://better-auth.com/docs/adapters/mongo
- Rate limiting and storage: https://better-auth.com/docs/concepts/rate-limit
- Redis secondary storage: https://better-auth.com/docs/concepts/database

**Recommendation:** Use Better Auth for a new application if its supported behavior fits your product. Keep product-specific roles/profile data in your own application profile model.

### Path B — Safest incremental improvement for the existing ClassFuse app: keep Auth.js

ClassFuse already has real users, an Auth.js adapter schema, custom password records, profile records, action-token records, API contracts and UI behavior. Replacing the auth engine is a database/session migration, not just a dependency cleanup.

For the existing project:
- Keep Auth.js as the only authentication engine during the incremental UI/validation upgrade.
- Add Zod and React Hook Form around the current UI.
- Keep existing endpoints until each contract is tested.
- Add backend transactions/outbox improvements in isolated steps.
- Evaluate a Better Auth migration separately with a user/session/password migration and rollback strategy.

The current repository uses next-auth 5.0.0-beta.32. The current official Auth.js installation documentation still instructs installation with next-auth@beta. Check the current package/docs before choosing an upgrade; do not silently switch authentication libraries just because a new project guide recommends Better Auth.

Reference: https://authjs.dev/getting-started/installation?framework=Next.js

### Decision table

| Question | Better Auth for new app | Keep Auth.js in existing app |
|---|---|---|
| New project with no existing users | Strong default to evaluate first | Also viable if already familiar/team standard |
| Existing ClassFuse users and sessions | Requires a planned migration | Lowest-risk path |
| Want built-in email/password and verification flows | Less custom lifecycle code to maintain | More custom logic remains |
| Need custom profile/role rules | Keep application-owned profile/authorization layer | Keep current app_profiles layer |
| Need to keep existing custom action-token/API behavior | Re-map and migrate deliberately | Preserve endpoints during refactor |
| Can both run as independent auth systems in production? | No, not without explicit identity/session boundaries | No, not without explicit identity/session boundaries |

## 6. Recommended folder structure

Use a feature-first structure. Keep route files thin and let the feature own schemas, UI, hooks, state and service functions.

For a new application using Better Auth:

~~~text
src/
  app/
    api/
      auth/
        [...all]/
          route.js
      account/
        me/
          route.js
    (public)/
      page.js
    layout.js

  components/
    ui/
      Button.jsx
      Input.jsx
      Dialog.jsx
      FormMessage.jsx

  features/
    auth/
      components/
        AuthDialog.jsx
        AuthDialogHeader.jsx
        AuthField.jsx
        AuthFeedback.jsx
        AuthSubmitButton.jsx
        PasswordField/
          PasswordField.jsx
          PasswordStrengthMeter.jsx
          PasswordStrengthGuidance.jsx

      screens/
        LoginScreen.jsx
        RegisterScreen.jsx
        RegistrationAcceptedScreen.jsx
        ForgotPasswordScreen.jsx
        ResetPasswordScreen.jsx

      forms/
        LoginForm.jsx
        RegisterForm.jsx
        ForgotPasswordForm.jsx
        ResetPasswordForm.jsx

      hooks/
        useAuthFlow.js
        useAuthSession.js
        useCurrentProfile.js

      state/
        auth-flow.reducer.js
        auth-flow.actions.js

      schemas/
        auth.schemas.js
        auth.responses.js

      services/
        auth-client.js
        auth-api.js
        profile-api.js

      utils/
        auth-errors.js
        callback-url.js
        password-strength.js

      constants/
        auth-modes.js
        auth-query-keys.js

  lib/
    auth/
      auth-server.js
      require-user.js
      require-role.js
    db/
      mongodb.js
    email/
      email-sender.js
      email-outbox.js
    validation/
      parse-json.js
    env/
      server-env.js

  providers/
    AppProviders.jsx
    QueryProvider.jsx
    ThemeProvider.jsx

  styles/
    globals.css
    tokens.css

  test/
    fixtures/
    helpers/
~~~

For an existing Auth.js application, replace the Better Auth catch-all route with the existing NextAuth route and keep the custom route handlers until they are safely replaced. Never put the Better Auth and Auth.js catch-all handlers under the same path.

### Folder rules

- **app/**: routing and thin request entry points; no large business logic.
- **features/auth/components/**: reusable visual components, not API business logic.
- **features/auth/screens/**: which screen is displayed.
- **features/auth/forms/**: field registration and submission.
- **features/auth/schemas/**: request/form/response schemas.
- **features/auth/services/**: network/auth-client calls.
- **features/auth/hooks/**: composition hooks for screens.
- **features/auth/state/**: reducer and screen-flow actions.
- **lib/auth/**: server-only session and permission helpers.
- **lib/db/**: database connection and database-only utilities.
- **lib/email/**: email provider and delivery reliability.
- **providers/**: app-wide providers mounted once in the root layout.

Avoid importing a server module into a Client Component. Mark server-only modules with the server-only package or an equivalent build boundary where appropriate.

## 7. Dependency installation — do it in controlled groups

Do not install every possible library at once. Add one group, verify the app, then continue.

### 7.1 Existing ClassFuse incremental path

The existing app already has Next.js, React, Auth.js, MongoDB, Argon2, Motion and Tailwind. The missing form/validation/cache tools can be introduced separately:

~~~bash
npm install zod react-hook-form @hookform/resolvers @tanstack/react-query
~~~

This does **not** install a new authentication engine.

### 7.2 New application with Better Auth

Install the auth engine, Mongo adapter, validation, form and query libraries:

~~~bash
npm install better-auth @better-auth/mongo-adapter zod react-hook-form @hookform/resolvers @tanstack/react-query
~~~

For a transactional email service, install only the provider selected by the project. For example:

~~~bash
npm install resend
~~~

For shared Redis storage when the app needs it:

~~~bash
npm install @better-auth/redis-storage ioredis
~~~

Do not add Redis merely because the app has authentication. Start with an appropriate durable database-backed rate-limit strategy and add Redis when the deployment/traffic requires shared low-latency counters or secondary storage.

### 7.3 Test tools

Use the existing Node test runner for pure utilities if it is sufficient. When component and end-to-end coverage is needed, add test tooling in a separate installation step:

~~~bash
npm install -D vitest @testing-library/react @testing-library/user-event jsdom @playwright/test
~~~

### 7.4 Verify after each install group

Run:

~~~bash
npm ls zod react-hook-form @hookform/resolvers @tanstack/react-query
npm run lint
npm run build
~~~

Use the actual scripts in the target repository. If lint/build fail after a dependency install, fix that step before proceeding. Do not layer multiple unrelated migrations on top of a broken build.

## 8. Zod — define one validation contract

Zod should describe the shape and rules of inputs. The same schema definitions can be imported into the client form and custom server route handlers.

The critical rule is:

**Client validation is for fast feedback. Server validation is for trust. Both should use the same schema, but the server must always parse the incoming request again.**

### 8.1 Shared schemas

Create:

**features/auth/schemas/auth.schemas.js**

~~~js
import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(320, "Email address is too long.")
  .pipe(z.email("Enter a valid email address."));

const passwordSchema = z
  .string()
  .min(8, "Use at least 8 characters.")
  .max(128, "Password must be 128 characters or fewer.")
  .refine(
    (value) => new TextEncoder().encode(value).byteLength <= 1024,
    "Password is too long.",
  );

const nameSchema = z
  .string()
  .trim()
  .min(2, "Enter at least 2 characters.")
  .max(80, "Name must be 80 characters or fewer.");

// Fields accepted by the registration API.
// confirmPassword is intentionally not part of the API payload.
export const registerRequestSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
}).strict();

// Fields used by the browser registration form.
export const registerFormSchema = registerRequestSchema
  .extend({
    confirmPassword: z.string().min(1, "Confirm your password."),
  })
  .refine(
    (values) => values.password === values.confirmPassword,
    {
      path: ["confirmPassword"],
      message: "Passwords do not match.",
    },
  );

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password."),
}).strict();

export const forgotPasswordSchema = z.object({
  email: emailSchema,
}).strict();

export const resendVerificationSchema = z.object({
  email: emailSchema,
}).strict();

export const resetPasswordRequestSchema = z.object({
  token: z.string().regex(/^[a-f0-9]{64}$/i, "Invalid reset link."),
  password: passwordSchema,
}).strict();

export const resetPasswordFormSchema = resetPasswordRequestSchema
  .omit({ token: true })
  .extend({
    confirmPassword: z.string().min(1, "Confirm your password."),
  })
  .refine(
    (values) => values.password === values.confirmPassword,
    {
      path: ["confirmPassword"],
      message: "Passwords do not match.",
    },
  );
~~~

Notes:

- The API registration schema does not accept confirmPassword because the server only needs the new password.
- The form schema adds confirmPassword and checks that both values match.
- Email is trimmed and normalized before being used.
- Password rules are explicit and consistent.
- The TextEncoder byte check works in modern browser and Node environments. Keep a server-side byte-length check too if the server accepts password input from any client other than this form.
- Do not put database queries, environment secrets, Argon2, MongoDB, or Node-only imports in a shared schema file.

If the product intentionally permits passwords longer than 128 characters, change the UI, Zod schema, backend limit and auth-provider configuration together. Do not let them silently disagree.

### 8.2 Why safeParse on the server?

Use safeParse for untrusted request bodies. It returns a success/failure result and structured issues rather than throwing a validation exception that becomes a generic server error.

Example:

~~~js
const parsed = registerRequestSchema.safeParse(body);

if (!parsed.success) {
  return NextResponse.json(
    {
      error: {
        code: "VALIDATION_ERROR",
        message: "Check the information you entered.",
        fields: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
    },
    { status: 400 },
  );
}

const input = parsed.data;
// Continue with normalized, validated input only.
~~~

Do not return stack traces, database details, provider errors or raw user records in validation responses.

### 8.3 Parse size before parsing JSON

A Zod schema does not protect an endpoint from an extremely large request body if the entire body is parsed first. Keep a request-body limit before JSON parsing.

Create **lib/validation/parse-json.js**:

~~~js
export async function readJsonBody(request, maxBytes = 8192) {
  const rawBody = await request.text();
  const byteLength = new TextEncoder().encode(rawBody).byteLength;

  if (byteLength > maxBytes) {
    return {
      success: false,
      status: 413,
      error: {
        code: "BODY_TOO_LARGE",
        message: "Request body is too large.",
      },
    };
  }

  try {
    return {
      success: true,
      data: JSON.parse(rawBody),
    };
  } catch {
    return {
      success: false,
      status: 400,
      error: {
        code: "INVALID_JSON",
        message: "Invalid request body.",
      },
    };
  }
}
~~~

Use a smaller body limit for endpoints that only receive email/token/password fields. The limit should be chosen from the endpoint's actual expected payload.

### 8.4 Standard response envelope

For new custom application APIs, use a consistent shape:

Success:

~~~json
{
  "data": {
    "message": "Your request was accepted."
  },
  "error": null
}
~~~

Failure:

~~~json
{
  "data": null,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Check the information you entered.",
    "fields": [
      {
        "field": "email",
        "message": "Enter a valid email address."
      }
    ]
  }
}
~~~

Do not break account-enumeration protection to make responses look more descriptive. Registration and forgot-password success messages must remain generic for unknown, existing, verified and ineligible emails.

## 9. React Hook Form — form values and validation belong here

React Hook Form removes the need to manually create one useState for every input, manage touched state, and hand-roll the validation lifecycle.

### 9.1 Registration form example

~~~jsx
"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerFormSchema } from "@/features/auth/schemas/auth.schemas";
import { authApi } from "@/features/auth/services/auth-api";
import { getPasswordStrength } from "@/features/auth/utils/password-strength";

export default function RegisterForm({ onAccepted }) {
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerFormSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = useWatch({
    control,
    name: "password",
    defaultValue: "",
  });

  const strength = getPasswordStrength(password);

  const submit = handleSubmit(async (values) => {
    const { confirmPassword, ...payload } = values;

    try {
      await authApi.register(payload);
      onAccepted();
    } catch (error) {
      if (error.fieldErrors) {
        for (const [field, message] of Object.entries(error.fieldErrors)) {
          setError(field, { type: "server", message });
        }
        return;
      }

      setError("root.server", {
        type: "server",
        message: error.message || "Registration is temporarily unavailable.",
      });
    }
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-3.5">
      <label className="block space-y-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.09em]">
          Your name
        </span>
        <input
          {...register("name")}
          autoComplete="name"
          className="h-11 w-full rounded-lg border px-3.5"
        />
        {errors.name && (
          <p role="alert" className="text-xs text-red-600">
            {errors.name.message}
          </p>
        )}
      </label>

      <label className="block space-y-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.09em]">
          Email address
        </span>
        <input
          {...register("email")}
          type="email"
          autoComplete="email"
          className="h-11 w-full rounded-lg border px-3.5"
        />
        {errors.email && (
          <p role="alert" className="text-xs text-red-600">
            {errors.email.message}
          </p>
        )}
      </label>

      <PasswordField
        registration={register("password")}
        value={password}
        strength={strength}
        disabled={isSubmitting}
      />

      <label className="block space-y-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.09em]">
          Confirm password
        </span>
        <input
          {...register("confirmPassword")}
          type="password"
          autoComplete="new-password"
          className="h-11 w-full rounded-lg border px-3.5"
        />
        {errors.confirmPassword && (
          <p role="alert" className="text-xs text-red-600">
            {errors.confirmPassword.message}
          </p>
        )}
      </label>

      {errors.root?.server && (
        <p role="alert" className="text-sm text-red-600">
          {errors.root.server.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="h-11 w-full rounded-lg disabled:opacity-60"
      >
        {isSubmitting ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}
~~~

This is a structural example. The shared PasswordField should use the provided registration props and call the supplied onChange/onBlur/ref functions. Do not create a second state variable for the password when React Hook Form already owns it.

### 9.2 Why mode: onTouched?

- The user is not shown an error before interacting with the field.
- On the first blur, validation appears.
- Once touched, the error updates while typing.
- It avoids showing red errors on every keystroke from the first character.

React Hook Form documents onSubmit, onBlur, onChange, onTouched and all modes. It also notes that onChange validation can cause frequent re-renders; onTouched is a good starting point for a modal.

Reference: https://react-hook-form.com/docs/useform

### 9.3 Why useWatch for password strength?

Only the password-dependent strength UI needs to react to password changes. useWatch subscribes to the password field without manually mirroring the same value in another useState.

Use:
- register() for ordinary text/password inputs.
- useWatch() for password strength or another derived field UI.
- Controller only for controlled third-party widgets that do not expose the standard input ref/change/blur pattern.
- setError() for a server-side field error that must be attached to a form field.
- formState.isSubmitting for the submit pending state.

### 9.4 PasswordField integration

A reusable PasswordField should receive:
- Input registration props from React Hook Form.
- Current password value for strength calculation.
- The calculated strength object.
- Disabled/readonly state.

It should own only:
- Show/hide password state.
- Focus-within state.

It should not own a second copy of the password value.

### 9.5 Avoid validating every field twice

When using zodResolver, do not also add a separate collection of HTML required/minLength rules that contradict the schema. Use native input attributes where they add semantics (type=email, autoComplete, inputMode) and let the schema own the actual application validation rules.

## 10. useReducer — model the authentication screen flow

A modal has a small state machine. It should not need Redux just to switch screens.

Use useReducer for:
- Current screen.
- Registration accepted state.
- Reset completed state.
- Verification notice state.
- Generic feedback state.

Do not put password, confirmPassword, reset token, email or profile data into the reducer. The form library or auth provider should own those.

### 10.1 State model

~~~js
export const initialAuthFlowState = {
  screen: "login",
  feedback: null,
  verificationStatus: null,
};

export function authFlowReducer(state, action) {
  switch (action.type) {
    case "OPEN_SCREEN":
      return {
        ...state,
        screen: action.screen,
        feedback: null,
      };

    case "REGISTRATION_ACCEPTED":
      return {
        ...state,
        screen: "registration-accepted",
        feedback: null,
      };

    case "RESET_COMPLETED":
      return {
        ...state,
        screen: "reset-complete",
        feedback: {
          type: "success",
          message: "Your password has been updated. Sign in with your new password.",
        },
      };

    case "SET_FEEDBACK":
      return {
        ...state,
        feedback: action.feedback,
      };

    case "VERIFICATION_RESULT":
      return {
        ...state,
        screen: "login",
        verificationStatus: action.status,
        feedback: null,
      };

    case "CLOSE":
      return initialAuthFlowState;

    default:
      return state;
  }
}
~~~

### 10.2 Hook that owns the reducer

~~~js
"use client";

import { useReducer } from "react";
import {
  authFlowReducer,
  initialAuthFlowState,
} from "@/features/auth/state/auth-flow.reducer";

export function useAuthFlow() {
  const [state, dispatch] = useReducer(
    authFlowReducer,
    initialAuthFlowState,
  );

  return {
    state,
    dispatch,
  };
}
~~~

### 10.3 Why reducer is better than many booleans here

Without a clear state model, separate booleans can accidentally allow combinations like:
- registration accepted and reset complete;
- forgot screen and verification error state;
- reset form visible after successful reset.

The reducer makes screen transitions explicit.

### 10.4 Keep the URL as one source of truth

The auth modal currently mirrors query parameters into React state and manually uses browser history. That can work, but the implementation must not let the URL and reducer disagree.

For a new Next.js app:
- Define a small set of valid screen query values.
- Use Next.js router/search-param APIs or one documented history synchronization layer.
- Sanitize callback destinations.
- Parse a reset token only in reset mode.
- Remove stale error/verification/token query parameters when changing screens.
- Test refresh, browser Back and Forward, and direct deep links.

Do not update the URL from one component while a second component independently updates the reducer without a shared transition function.

## 11. Redux Toolkit — when it helps and when it does not

Redux Toolkit is a good application-level state tool. It is not a mandatory authentication dependency.

### Do not use Redux for:
- Registration field values.
- Passwords or confirm passwords.
- Verification/reset tokens.
- Login errors that only belong to one modal.
- Authenticated session state already owned by Better Auth/Auth.js.
- GET API cache data already owned by TanStack Query.

Passwords and bearer tokens should not be placed in a global store or persisted. Redux DevTools, persisted-state plugins, logging middleware and debugging snapshots create extra exposure risk.

### Use Redux Toolkit when:
- Many distant components need the same client-owned state.
- State has several domain transitions and reducers/selectors are useful.
- The app already has an established Redux Toolkit store.
- The state is not simply a duplicate of remote server data.

Examples: editor preferences, large multi-panel workspace state, cross-route client drafts, or a complex client-side builder.

### Decision for this auth system

- **Auth form values:** React Hook Form.
- **Modal screen state:** useReducer.
- **Session:** Better Auth/Auth.js.
- **Profile API cache:** TanStack Query or server data loading.
- **Redux:** not needed for the auth flow.

The existing ClassFuse repository already has Redux Toolkit dependencies, but the auth modal does not import Redux. Do not add an auth slice solely to justify the installed package.

### TanStack Query vs RTK Query

Choose one server-state caching strategy for a given data domain.

- If the app uses TanStack Query, use it for profile/linked-account queries and avoid adding RTK Query for the same endpoints.
- If the whole app already standardizes on RTK Query, use that consistently and do not install TanStack Query just for auth.

Two query caches for the same server record create duplicated invalidation and stale-data bugs.

## 12. TanStack Query — where it belongs in an auth application

TanStack Query is designed for asynchronous server state. Queries use a unique query key and a promise-returning query function; mutations represent server changes. Successful mutations can invalidate affected query keys.

References:
- Queries: https://tanstack.com/query/latest/docs/framework/react/guides/queries
- Mutations: https://tanstack.com/query/latest/docs/framework/react/reference/functions/useMutation
- Query invalidation: https://tanstack.com/query/latest/docs/framework/react/guides/invalidations-from-mutations
- Retry behavior: https://tanstack.com/query/latest/docs/framework/react/guides/query-retries

### 12.1 Good use cases

Use TanStack Query for:
- Current application profile (if it is fetched through a custom profile endpoint).
- Connected OAuth accounts.
- Account preferences.
- User's organization/team memberships.
- Admin user lists.
- A shared, cacheable provider-capability/config resource when it is not already supplied by server rendering.

### 12.2 Do not use it for local state

Do not use useQuery for:
- Open/closed modal.
- Current form input.
- Password strength.
- Confirm-password match.
- Current field focus.
- The screen being displayed.

Those are not server data.

### 12.3 Do not blindly wrap passwords and tokens in useMutation

A mutation has a mutation state/cache entry and its variables may remain available in memory until garbage collection. Password/reset-token payloads are particularly sensitive.

Recommended default:
- Submit Login/Register/Forgot/Reset from React Hook Form through a dedicated auth service or Better Auth client.
- Use RHF's isSubmitting and form errors for that request.
- Do not persist mutation caches.
- Do not send secrets to logging/devtools/analytics.
- If a team intentionally uses useMutation for a secret-bearing operation, set an appropriate immediate garbage-collection policy, retry false, do not persist the mutation cache, and clear it after use. Review the resulting memory lifetime and debugging tools carefully.

TanStack Query is useful, but it is not mandatory for every POST request.

### 12.4 QueryProvider setup

Create **providers/QueryProvider.jsx**:

~~~jsx
"use client";

import { useState } from "react";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

export default function QueryProvider({ children }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            retry: (failureCount, error) => {
              if (error?.status >= 400 && error.status < 500) {
                return false;
              }

              return failureCount < 2;
            },
            refetchOnWindowFocus: false,
          },
          mutations: {
            retry: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
~~~

Create the QueryClient inside a client provider using useState so it is not accidentally shared between separate server requests. Do not create a module-level server QueryClient that can leak cached user data across requests.

### 12.5 Query keys

Create **features/auth/constants/auth-query-keys.js**:

~~~js
export const authQueryKeys = {
  all: ["auth"],
  profile: () => ["auth", "profile"],
  linkedAccounts: () => ["auth", "linked-accounts"],
};
~~~

A query key must include every variable that changes the result. Keep keys centralized so invalidation does not rely on manually repeated string arrays.

### 12.6 Example: current profile query

~~~js
import { useQuery } from "@tanstack/react-query";
import { authQueryKeys } from "@/features/auth/constants/auth-query-keys";
import { profileApi } from "@/features/auth/services/profile-api";

export function useCurrentProfile() {
  return useQuery({
    queryKey: authQueryKeys.profile(),
    queryFn: profileApi.getCurrent,
    staleTime: 30_000,
    retry: (failureCount, error) => {
      if (error?.status === 401 || error?.status === 403) return false;
      return failureCount < 2 && error?.status >= 500;
    },
  });
}
~~~

On sign-out, clear the user-specific query cache:

~~~js
queryClient.removeQueries({
  queryKey: authQueryKeys.all,
});
~~~

Do not let one signed-in user's cached profile remain visible after another user signs in on a shared browser.

### 12.7 What about useMutation?

Use it for non-secret changes such as saving a profile display name:

~~~js
const updateProfile = useMutation({
  mutationFn: profileApi.update,
  onSuccess: async () => {
    await queryClient.invalidateQueries({
      queryKey: authQueryKeys.profile(),
    });
  },
});
~~~

For a direct profile edit, this is a good fit. For a password form, prefer the direct form submission path unless the team has explicitly handled the mutation-cache secret lifetime.

## 13. Better Auth setup — new application example

This is a starting outline, not a drop-in production config. Confirm the current Better Auth options and adapter behavior for the version installed in the new project before deploying.

### 13.1 Server database and auth instance

~~~js
// src/lib/auth/auth-server.js
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

const globalForMongo = globalThis;

const mongoClient =
  globalForMongo.__appMongoClient ||
  new MongoClient(process.env.MONGODB_URI);

if (process.env.NODE_ENV !== "production") {
  globalForMongo.__appMongoClient = mongoClient;
}

const database = mongoClient.db(process.env.MONGODB_DB);

export const auth = betterAuth({
  database: mongodbAdapter(database, {
    client: mongoClient,
  }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => {
      await sendTransactionalEmail({
        to: user.email,
        subject: "Reset your password",
        text: "Use this secure link to reset your password: " + url,
      });
    },
  },

  emailVerification: {
    sendOnSignUp: true,
    sendVerificationEmail: async ({ user, url }) => {
      await sendTransactionalEmail({
        to: user.email,
        subject: "Verify your email address",
        text: "Verify your email address using this link: " + url,
      });
    },
  },

  socialProviders: {
    // Add only the providers that are configured.
    // github: {
    //   clientId: process.env.GITHUB_CLIENT_ID,
    //   clientSecret: process.env.GITHUB_CLIENT_SECRET,
    // },
    // google: {
    //   clientId: process.env.GOOGLE_CLIENT_ID,
    //   clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    // },
  },
});
~~~

Notes:
- In production, use a deliberate connection lifecycle and reuse one MongoClient. The illustrative global cache above is simplified; use your established database connector if one already exists.
- The Better Auth MongoDB adapter documents transaction support when a MongoClient is passed for a replica set or sharded cluster. A standalone MongoDB server does not support transactions.
- Do not leave a callback that references an undefined email function. Implement and test sendTransactionalEmail before enabling sign-up.
- Email callbacks need a delivery design. For reliable background delivery, use a durable outbox/worker rather than assuming an unawaited promise will survive serverless request termination.
- Social providers should be configured from server environment variables and should never expose client secrets to the browser.

### 13.2 Catch-all route handler

~~~js
// src/app/api/auth/[...all]/route.js
import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth/auth-server";

export const { GET, POST } = toNextJsHandler(auth);
~~~

Better Auth owns its sign-up, sign-in, OAuth callbacks, session and built-in verification/reset endpoints. Do not write duplicate custom endpoints for those same responsibilities unless the application has a documented reason.

### 13.3 Client instance

~~~js
// src/features/auth/services/auth-client.js
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient();
~~~

The client instance gives React components the documented sign-up, sign-in, sign-out, verification and session functions. Keep the server auth instance and client auth instance in separate files.

### 13.4 Keep application-specific authorization separate

Better Auth verifies identity and manages sessions. Your application still needs to decide:
- Is the user's application profile active?
- What role does the user have?
- Which organization/workspace can this user access?
- Does this user own the requested resource?

Keep those rules in server-side helpers and route handlers. Never trust a role value that came from a form, URL or local Redux state.

## 14. Better Auth password hashing decision

Better Auth documents scrypt as its default password hashing algorithm. It also supports a custom hash/verify implementation, including Argon2id.

For a new application:
- The built-in scrypt default is a valid managed choice.
- If the project specifically requires Argon2id, configure the documented password hash/verify callbacks and test the package in the target serverless runtime.
- Do not hash a password in the form and then ask Better Auth to hash the hash.
- Do not keep a second password table unless the application has a clearly justified integration/migration need.

For the existing ClassFuse application:
- Argon2id is already part of the custom email/password implementation.
- Keep it if preserving the Auth.js custom credential flow.
- A switch to Better Auth requires an explicit password-hash migration strategy. Do not assume Better Auth's default scrypt verifier can read Argon2 hashes without a configured migration/verify path.

References:
- Better Auth security and default hashing: https://better-auth.com/docs/reference/security
- Custom password hashing: https://better-auth.com/docs/authentication/email-password

## 15. Backend integration — thin routes, shared services, server authorization

The browser should not query MongoDB, know collection names, or decide access rights.

### 15.1 Custom profile endpoint example

Better Auth manages authentication endpoints. The application can provide its own endpoint for its profile.

~~~js
// src/app/api/account/me/route.js
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth-server";
import { getDb } from "@/lib/db/mongodb";

export async function GET() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user?.id) {
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "UNAUTHENTICATED",
          message: "Sign in to continue.",
        },
      },
      { status: 401 },
    );
  }

  const db = await getDb();

  const profile = await db.collection("app_profiles").findOne(
    { authUserId: String(session.user.id) },
    {
      projection: {
        _id: 0,
        authUserId: 1,
        displayName: 1,
        avatar: 1,
        role: 1,
        status: 1,
      },
    },
  );

  if (!profile || profile.status !== "active") {
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "FORBIDDEN",
          message: "This account cannot access the application.",
        },
      },
      { status: 403 },
    );
  }

  return NextResponse.json({
    data: profile,
    error: null,
  });
}
~~~

This example illustrates the boundary:
- Get the session from the server auth instance.
- Use the session's verified user ID.
- Query application-owned profile data on the server.
- Check status and role on every protected operation.
- Return only fields the browser needs.

Use a shared server-only requireActiveUser/requireRole helper rather than copying session checks into every route.

### 15.2 API response handling belongs in one service

Create **features/auth/services/auth-api.js** for custom non-provider endpoints. Do not scatter fetch and response parsing across every screen.

A minimal example:

~~~js
export class ApiError extends Error {
  constructor(message, options = {}) {
    super(message);
    this.name = "ApiError";
    this.status = options.status || 0;
    this.code = options.code || "UNKNOWN_ERROR";
    this.fieldErrors = options.fieldErrors || null;
    this.retryAfter = options.retryAfter || null;
  }
}

export async function requestJson(url, options = {}) {
  let response;

  try {
    response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch {
    throw new ApiError("Network connection failed.", {
      code: "NETWORK_ERROR",
    });
  }

  let result;

  try {
    result = await response.json();
  } catch {
    throw new ApiError("The server returned an invalid response.", {
      status: response.status,
      code: "INVALID_RESPONSE",
    });
  }

  if (!response.ok) {
    throw new ApiError(
      result?.error?.message || "The request could not be completed.",
      {
        status: response.status,
        code: result?.error?.code,
        fieldErrors: result?.error?.fields,
        retryAfter: Number(
          response.headers.get("Retry-After") ||
          result?.retryAfter ||
          0,
        ),
      },
    );
  }

  return result.data ?? result;
}
~~~

This is a small example. In a production service, validate important response payloads with response schemas too. A server response is still external data from the browser's point of view.

### 15.3 Do not make the UI call the database

Wrong:
- Import MongoDB from a Client Component.
- Read user records directly from the browser.
- Use a user-entered role to decide permissions.
- Store the session cookie value in Redux.

Correct:
- UI submits a form to the auth client or API.
- Server validates and authenticates.
- Server performs a profile/permission lookup.
- Server returns a minimal response.
- UI updates the visible screen.

## 16. Email reliability — a better production design

The current ClassFuse implementation sends through Gmail SMTP. This is workable for a small project, but a production authentication service should use a transactional email provider with delivery events, bounce handling, logs and retry controls.

Suitable providers include:
- Resend for a straightforward developer-oriented API.
- Postmark for transactional email workflows.
- Amazon SES for AWS-aligned delivery and volume economics.

The provider does not replace the application's token/security logic. It transports messages.

### 16.1 First production stage

- Send verification and reset messages through a dedicated transactional email service.
- Use a verified sending domain.
- Configure SPF, DKIM and DMARC.
- Store provider keys only on the server.
- Log provider message IDs and outcome categories, never the message token or password.
- Provide a resend/recovery path.
- Test Inbox, Spam, bounce and invalid-recipient behavior.

### 16.2 Scale stage — transactional outbox

For a larger application, do not rely on a web request to deliver every email synchronously.

Use this pattern:

~~~mermaid
flowchart TD
  REQUEST[Registration / Reset Request] --> DBTX[Database transaction]
  DBTX --> USER[Persist user or reset action]
  DBTX --> OUTBOX[Persist email outbox event]
  OUTBOX --> WORKER[Background worker / queue consumer]
  WORKER --> PROVIDER[Transactional email provider]
  PROVIDER --> EVENT[Delivery / bounce webhook]
  EVENT --> STATUS[Update delivery status and metrics]
  WORKER -->|Retry with backoff| OUTBOX
~~~

Outbox record example:

~~~json
{
  "_id": "event-id",
  "type": "auth.email.verify",
  "recipient": "user@example.com",
  "template": "verify-email",
  "payloadReference": "short-lived-reference",
  "status": "pending",
  "attempts": 0,
  "nextAttemptAt": "Date",
  "createdAt": "Date",
  "sentAt": null
}
~~~

Never put a raw bearer token or plaintext password in logs or a generic event payload. If an email worker needs a token, design its short-lived encrypted payload/reference deliberately and restrict access. The action-token collection should still store only token hashes.

Worker requirements:
- Idempotency key per email event.
- Bounded retry attempts with exponential backoff and jitter.
- Dead-letter state for permanent failures.
- Provider message ID tracking.
- Bounce/suppression handling.
- No duplicate email on worker retry after provider acceptance.
- Alerting for a growing pending queue.

Do not add a queue before there is a real need. The outbox pattern is the durability upgrade when asynchronous delivery and retries become important.

## 17. Rate limiting and storage at scale

### Current ClassFuse approach

The custom rate limiter stores counters in MongoDB using a hashed key containing scope, identifier, client address and fixed time-window number. This is a reasonable early-stage approach and is more durable than a process-local JavaScript map.

### Improvements

- Confirm the forwarded IP header is written by a trusted platform proxy, not accepted from arbitrary client input.
- Use per-operation policies: sign-in, registration, verification resend, forgot password, reset password and OAuth callbacks should not all share one rate.
- Return generic outward messages where account enumeration is a risk.
- Store counters in a shared system if many serverless instances need low-latency rate limiting.
- Use an atomic increment/consume operation; separate read and write operations can allow concurrent requests to pass the same stale limit.
- Consider account, IP, device/risk and global abuse limits together.

Better Auth's documentation notes that its default rate-limit storage is in memory and is not suitable for many serverless scenarios. It supports database and secondary storage; its Redis secondary-storage package is an option when shared storage is needed.

References:
- https://better-auth.com/docs/concepts/rate-limit
- https://better-auth.com/docs/concepts/database

## 18. MongoDB durability rules

For a robust implementation:

1. Reuse a MongoClient; do not create a fresh connection for every request.
2. Use a replica set or sharded cluster when transactions are required.
3. Create unique indexes for identity email and provider identity.
4. Ensure profile ownership has a unique user ID index.
5. Ensure token uniqueness and expiry indexes.
6. Treat TTL deletion as cleanup, not the token-validation mechanism.
7. Validate token purpose, expiry and unused status in the application query.
8. Use transactions for multi-record operations that must succeed or fail together.
9. Plan index creation as a deployment/database setup task; do not discover missing index permissions during a user's first sign-up.
10. Use backup and restore tests before the system has important production users.

For Better Auth's MongoDB adapter, follow its adapter's index and transaction guidance rather than recreating its core user/session/account schema manually. Use custom collections only for application-owned data.

## 19. Security and session ownership

### The auth provider owns:
- Session cookie creation and validation.
- OAuth state and callback protections.
- Sign-in and sign-out.
- Session expiry.
- Password hashing/verification when using its email/password implementation.
- Built-in verification/reset tokens when using its managed flows.

### The application owns:
- User status (active/suspended/deleted).
- Application role and resource permissions.
- Organization/workspace membership.
- Resource ownership.
- Additional audit events and business-specific security rules.

### Rules that must always hold

- Never trust a role provided by the browser.
- Never authorize an admin action based only on a hidden button.
- Never send password hashes or provider tokens to the client.
- Never log passwords, reset tokens, verification tokens, cookies, OAuth secrets or raw request bodies.
- Validate callback URLs against a same-origin allowlist.
- Keep credential sign-in errors generic to reduce account enumeration.
- Keep registration and forgot-password success responses generic.
- Use HTTPS in production.
- Protect custom cookie-authenticated mutation routes with an explicit same-origin/CSRF strategy.
- Rate-limit high-risk endpoints.
- Avoid third-party scripts/analytics on reset-token pages.
- Clear or invalidate cached profile data on sign-out/account switch.
- Use a deliberate session revocation policy on password reset and account disablement.

## 20. Complete implementation roadmap — exact order and stopping gates

The order below is designed to prevent disconnected half-implementations. Do not start the next phase until the current phase passes its gate.

### Phase 0 — Decide the auth engine and record the contract

**Tasks**
1. Decide Better Auth for a new app or retain Auth.js for an existing app.
2. Record the user flows: Register → Verify → Login; Forgot → Reset → Login; OAuth → Session.
3. Define application profile fields and roles.
4. Define which operations are managed by the auth provider and which remain custom.
5. Record public response messages and account-enumeration rules.

**Do not do yet:** Build UI, change database collections, or add a second auth provider.

**Gate**
- One auth engine selected.
- No duplicate custom endpoints planned for provider-managed flows.
- Schema ownership documented.

### Phase 1 — Create the folder skeleton and install only required packages

**Tasks**
1. Create the feature-first folders from Section 6.
2. Add the packages for the selected auth path.
3. Create the root AppProviders composition.
4. Add only QueryProvider if the app needs server-state caching.
5. Keep the application building before creating screens.

**Gate**
- Dev server starts.
- Lint passes.
- Production build passes.
- No circular imports or server-only modules imported by client code.

### Phase 2 — Build and test Zod schemas

**Tasks**
1. Create email, name and password field schemas.
2. Create registration form schema and API schema separately.
3. Create login, forgot, resend and reset schemas.
4. Add confirmation matching as a form-level refinement.
5. Add request body parser and size limits.
6. Add unit tests for valid and invalid examples.

**Gate**
- A single test suite proves the intended rules.
- The browser and server import the same shared field rules.
- Confirm-password is removed from the API payload.
- Malformed JSON and oversized body are rejected before business logic.

### Phase 3 — Build shared UI primitives

**Tasks**
1. Build Button and Field/Input components.
2. Build FormMessage and AuthFeedback.
3. Build PasswordField.
4. Build PasswordStrengthMeter and Guidance.
5. Define dark/light auth tokens.
6. Make all fields responsive and accessible.

**Gate**
- Inputs have associated labels.
- Keyboard focus is visible.
- Password visibility works.
- Strength guidance follows the same Zod password policy.
- No modal layout clipping on narrow screens.

### Phase 4 — Build the auth modal state machine

**Tasks**
1. Implement auth-flow.reducer.js.
2. Implement useAuthFlow.
3. Define the valid screen names.
4. Implement URL synchronization and callback URL sanitizer.
5. Build AuthDialog and AuthDialogHeader.
6. Add Login/Register/Forgot/Reset screen containers.
7. Add AnimatePresence transitions and reduced-motion behavior.

**Gate**
- All screen transitions work.
- Browser refresh and direct URLs work.
- Back/Forward works.
- Closing restores focus.
- No impossible reducer state.
- No password or reset token is placed in global Redux or persistent storage.

### Phase 5 — Connect one authentication flow at a time

For a Better Auth new project:
1. Configure MongoDB adapter.
2. Configure the catch-all route.
3. Configure the auth client.
4. Enable email/password.
5. Configure email verification.
6. Configure reset email.
7. Configure OAuth providers.
8. Configure session handling.
9. Build application profile endpoint and permission helpers.

For the existing Auth.js path:
1. Keep the existing provider config.
2. Add Zod parsing to registration.
3. Add Zod parsing to resend.
4. Add Zod parsing to forgot password.
5. Add Zod parsing to reset password.
6. Keep the Credentials provider and its rate limit.
7. Keep existing response behavior while tests are added.
8. Add server-side profile/role checks to protected endpoints.

**Gate**
- Registration, verification, login, forgot, reset, OAuth and sign-out have independent tests.
- All routes use the selected single auth engine.
- User and profile records are not duplicated.

### Phase 6 — Add API service boundaries and error mapping

**Tasks**
1. Add auth-api or auth-client service functions.
2. Normalize network errors and API errors.
3. Normalize field-level server validation errors into RHF setError.
4. Map provider errors to safe user-facing copy.
5. Keep internal error details in sanitized server logs only.

**Gate**
- UI components do not contain raw endpoint strings or repeated fetch parsing.
- Form fields show relevant server validation messages.
- Generic auth errors remain generic.
- HTTP 429 wait information can be displayed where appropriate.

### Phase 7 — Add profile queries and server-state caching

**Tasks**
1. Add QueryProvider if TanStack Query is selected.
2. Define auth/profile query keys.
3. Add profile query with 401/403 handling.
4. Clear/remove user-specific cached queries on sign-out.
5. Add query invalidation after profile updates.
6. Do not duplicate Better Auth/Auth.js session in Redux.

**Gate**
- Profile query loading/error/success behavior works.
- Sign-out clears user-specific data.
- Failed 4xx requests are not repeatedly retried.
- Secrets are not persisted in query/mutation storage.

### Phase 8 — Harden email, token and database lifecycle

**Tasks**
1. Use a transactional email provider.
2. Configure verified sender domain and DNS.
3. Preserve a resend path after delivery failure.
4. Make token use atomic and purpose-bound.
5. Use transactions for related record changes where supported.
6. Add a token-link confirmation step to mitigate email scanner consumption.
7. Move to an outbox/worker when durable retry is needed.
8. Configure shared rate-limit storage for multi-instance/serverless deployments.

**Gate**
- Failure to send email does not create an unrecoverable account state.
- A token cannot be used twice.
- A reset token cannot be used as a verification token.
- Rate limiting behaves consistently across application instances.
- Token and credential secrets never appear in logs.

### Phase 9 — Add full automated journey tests

**Tasks**
1. Schema tests.
2. Reducer transition tests.
3. Password field tests.
4. Custom API integration tests.
5. Auth-provider integration tests.
6. Playwright registration/verification/login journey.
7. Playwright forgot/reset journey.
8. OAuth callback tests using test configuration/mocks.
9. Keyboard and mobile viewport tests.
10. Production-like email delivery test.

**Gate**
- No critical auth scenario depends only on manual testing.
- Tests cover negative cases, duplicate requests and rate limits.
- Build and test scripts pass from a clean install.

### Phase 10 — Stage, observe, and deploy

**Tasks**
1. Deploy to Preview/Staging.
2. Use test accounts and a non-production email domain/list.
3. Inspect sanitized auth and email logs.
4. Verify actual callback origins.
5. Verify the MongoDB transaction topology.
6. Test sign-out and session invalidation.
7. Deploy production only after all gates pass.
8. Keep a documented rollback path.

**Gate**
- The deployed commit is the tested commit.
- Production environment variables are checked by presence and behavior, not assumed valid.
- A real email delivery is observed.
- No test account or debug token is left in production.

## 21. Testing matrix

| Area | Essential tests |
|---|---|
| Zod schemas | Empty values, malformed email, max lengths, unicode byte size, confirmation mismatch, unknown keys |
| Registration | New user, verified duplicate, unverified duplicate, OAuth-only address, concurrent double submit |
| Verification | Valid, expired, wrong purpose, used token, scanner/confirmation path |
| Login | Correct credentials, wrong password, unverified user, inactive profile, rate-limited user |
| OAuth | Configured/unconfigured provider, valid callback, denied callback, safe account linking |
| Forgot password | Unknown address generic response, verified password user, OAuth-only user, send failure |
| Reset password | Valid token, expired token, reused token, concurrent use, transaction rollback, session revocation |
| Reducer | Legal screen transitions, clear feedback, reset completion, close |
| React Hook Form | touched state, server errors, pending state, no double submit |
| TanStack Query | correct keys, cache clear on sign-out, 401/403 not retried, profile invalidation |
| Authorization | unauthenticated request, normal user, admin user, suspended user |
| Email | provider accepted, bounce, failure, duplicate worker delivery, retry and dead-letter |
| UI | mobile viewport, keyboard-only, focus restore, Escape, reduced motion, long error message |

## 22. Important architecture choices — quick answers

### Should we use useReducer or Redux for the modal?

Use useReducer. The modal is a local state machine. Redux would add a global store and more indirection without a real need.

### Should form data go into Redux?

No. React Hook Form should own the form. Never persist passwords, reset tokens or verification tokens.

### Should we use TanStack Query for login and registration?

Not by default. Use the auth provider client or a dedicated form submission service, and let React Hook Form own pending/error state. Use TanStack Query for profile and other cacheable server data. A mutation can retain variables in its cache; do not persist secret-bearing mutation payloads.

### Do we need both TanStack Query and Redux Toolkit?

Not for auth. Redux Toolkit is for shared client-owned state; TanStack Query is for server state. Avoid using both to cache the same backend data. If the app already uses RTK Query, do not add TanStack Query without a clear boundary.

### Should we build custom registration, verification and reset APIs if Better Auth supplies them?

No. Use the provider's supported APIs and callbacks for standard identity operations. Add custom routes only for application-specific profile, permission, audit or workflow requirements.

### Should every async operation use useEffect?

No. User-triggered actions belong in submit/event handlers. useEffect is for synchronizing with external systems such as browser events, subscriptions or external widgets—not for automatically submitting forms because state changed.

### Does a successful registration request mean the user is verified or logged in?

No. Registration, email verification and sign-in are separate steps unless the chosen auth provider is deliberately configured for another flow. The UI must match the actual provider configuration.

### Should we switch ClassFuse to Better Auth immediately?

No. First improve the current system incrementally or plan a dedicated migration. Authentication engine, collection, password hash, session and token migrations must be rehearsed before a production switch.

## 23. Source documentation

These are the official implementation references used to choose the stack:

- Better Auth installation and Next.js integration: https://better-auth.com/docs/installation
- Better Auth email/password, verification and reset: https://better-auth.com/docs/authentication/email-password
- Better Auth MongoDB adapter: https://better-auth.com/docs/adapters/mongo
- Better Auth password hashing: https://better-auth.com/docs/reference/security
- Better Auth rate limiting: https://better-auth.com/docs/concepts/rate-limit
- Better Auth database and Redis secondary storage: https://better-auth.com/docs/concepts/database
- Zod parsing and safeParse: https://zod.dev/basics
- React Hook Form validation modes and resolver: https://react-hook-form.com/docs/useform
- TanStack Query queries: https://tanstack.com/query/latest/docs/framework/react/guides/queries
- TanStack Query mutations: https://tanstack.com/query/latest/docs/framework/react/reference/functions/useMutation
- TanStack Query invalidation: https://tanstack.com/query/latest/docs/framework/react/guides/invalidations-from-mutations
- Redux Toolkit recommended usage: https://redux.js.org/usage/usage-guide
- Auth.js installation: https://authjs.dev/getting-started/installation?framework=Next.js

## 24. Final architecture mental model

A reliable system is not the one with the most dependencies. It is the one where every responsibility has one owner and the boundaries are tested.

- Auth provider owns identity and sessions.
- MongoDB owns durable application and identity records.
- Zod owns the input contract.
- React Hook Form owns field state and client validation.
- useReducer owns the modal's legal screen transitions.
- Local useState owns tiny visual controls.
- TanStack Query owns cacheable server state.
- Redux Toolkit owns only genuinely shared client state.
- Transactional email infrastructure owns delivery.
- Server-side helpers own authorization.
- Tests prove that the pieces work together.

Implement the system in phases, with a green build and tests between phases. Do not change the authentication engine, database schema, modal state model, form library and email provider in one giant commit. Small verified migrations are more reliable than a large rewrite.
