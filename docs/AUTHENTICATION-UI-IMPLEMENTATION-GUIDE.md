# Authentication UI — Screen, Modal, Hooks, Motion and Tailwind Implementation Guide

> **Purpose:** Explain how to build the complete authentication experience used by ClassFuse: how a user opens it, what each modal screen contains, how fields and feedback behave, how URL state works, why each React hook is used, how Motion animates the experience, and how Tailwind CSS creates the responsive light/dark UI.
>
> **Source of truth:** Current UI source on the main branch, inspected on 27 November 2026. This guide distinguishes current ClassFuse behavior from improvements recommended when creating a new application.

## 1. UI scope — what are we building?

The authentication UI is not one form. It is a small group of screens that share one dialog shell and switch between four modes:

1. **Login** — email/password and optional Google/GitHub sign-in.
2. **Register** — name, email, password, and confirmation.
3. **Forgot password** — email input and a generic reset-email confirmation.
4. **Reset password** — new password and confirmation, followed by a success state.

There are also conditional feedback states:

- Email verified successfully.
- Verification link invalid or expired.
- OAuth provider error.
- Registration accepted / check email.
- Verification resend in progress or completed.
- Forgot-password request accepted.
- Password reset completed.
- Validation or network error.

The modal shell is shared. Only the content inside the shell changes.

~~~mermaid
flowchart TD
  NAV[Navbar Sign In] --> CTX[AuthModalProvider]
  CTX --> URL[Read and synchronize URL]
  URL --> MODE{Current mode}
  MODE -->|login| LOGIN[Login screen]
  MODE -->|register| REGISTER[Registration screen]
  MODE -->|forgot| FORGOT[Forgot password screen]
  MODE -->|reset| RESET[Reset password screen]
  LOGIN -->|Create account| REGISTER
  LOGIN -->|Forgot password| FORGOT
  REGISTER -->|Sign in| LOGIN
  FORGOT -->|Back to sign in| LOGIN
  RESET -->|Success| DONE[Reset success state]
  DONE --> LOGIN
  REGISTER -->|Accepted| VERIFY[Email confirmation state]
  VERIFY --> LOGIN
~~~

## 2. Files and responsibilities

The current implementation separates the reusable parts instead of writing every behavior into the Navbar.

| File | Responsibility |
|---|---|
| src/app/components/layout/Navbar.js | Shows Sign In when unauthenticated, profile menu when authenticated, and calls openAuth |
| src/app/components/auth/AuthModalProvider.js | Owns modal mode, URL synchronization, callback URL, reset token, and shared open/close actions |
| src/app/components/auth/AuthModal.js | Renders the dialog, forms, OAuth buttons, feedback, and form submission behavior |
| src/app/components/auth/PasswordField/PasswordField.js | Reusable password input with visibility control and strength guidance |
| src/app/components/auth/PasswordField/PasswordStrengthIndicator.js | Animated five-segment meter and one-at-a-time guidance text |
| src/app/components/UI/ctaButtonStyles.js | Shared primary/outline button class strings and glow decoration |
| src/app/Provider/AppProvider.js | Places SessionProvider and AuthModalProvider around the application |
| src/app/Provider/ThemeProvider.js | Applies the light/dark theme class through next-themes |
| src/app/Provider/scrollProvider/SmoothScroll.js | Initializes Lenis and cleans up its animation frame |

The UI uses React, Next.js App Router, Auth.js client helpers, Tailwind CSS v4, Motion from the motion package, React Icons, next-themes, and Lenis. The application imports Motion APIs from motion/react; do not mix this with older framer-motion import examples.

## 3. Application provider placement

AuthModalProvider must sit above components that call useAuthModal. ClassFuse places it inside the app-level provider tree:

~~~jsx
"use client";

import { SessionProvider } from "next-auth/react";
import AuthModalProvider from "@/app/components/auth/AuthModalProvider";

export default function AppProvider({ children }) {
  return (
    <SessionProvider>
      <AuthModalProvider>
        {children}
      </AuthModalProvider>
    </SessionProvider>
  );
}
~~~

The real application also wraps formatter, transition, theme, and smooth-scroll providers. They are omitted above to make the auth relationship easier to see.

Why this placement?

- Navbar can open the shared dialog from any route.
- The dialog is mounted once instead of every page building its own copy.
- The current Auth.js session provider is available to the Navbar and other client components.
- The active modal mode can be opened from buttons, links, or a deep-linked URL.

Alternative: a page-local modal is fine for an isolated login page. A global provider is more suitable when many pages share the same Sign In / Create account actions.

## 4. How the user opens the modal

The Navbar calls the context action:

~~~jsx
"use client";

import { useAuthModal } from "@/app/components/auth/AuthModalProvider";

export function SignInButton() {
  const { openAuth } = useAuthModal();

  return (
    <button type="button" onClick={() => openAuth("login")}>
      Sign in
    </button>
  );
}
~~~

For a protected action, pass a local destination:

~~~jsx
<button
  type="button"
  onClick={() => openAuth("login", "/settings/accounts")}
>
  Connect an account
</button>
~~~

After successful login, the modal navigates to that callback URL. The provider sanitizes it so the browser cannot be redirected to another website.

Current Navbar behavior:

- Authenticated: show the user's avatar initials/name and an account menu.
- Unauthenticated: show the Sign In button, which calls openAuth("login").
- Session loading: show a small skeleton placeholder instead of briefly flashing the Sign In button.
- ThemeToggle remains available beside the account action.

This creates three separate UI states: authenticated, unauthenticated, and loading. Do not interpret “session is still loading” as “user is definitely signed out.”

## 5. The shared modal anatomy

The current ClassFuse dialog has this visual hierarchy:

~~~text
Viewport
└── Dimmed / blurred backdrop
    └── Dialog card (max width 430px)
        ├── Thin decorative brand line
        ├── Header
        │   ├── Logo tile
        │   ├── Product name
        │   ├── "ACCOUNT ACCESS" eyebrow label
        │   └── Close button
        └── Content area
            ├── Mode title
            ├── Verification / OAuth status notices
            ├── Optional Google / GitHub buttons
            ├── "or use email" divider
            ├── Current mode content
            ├── Error / success feedback
            └── Contextual footer links
~~~

### Why use one shared shell?

A shared shell keeps these consistent:

- Width and alignment.
- Header and close action.
- Overlay and stacking order.
- Focus behavior.
- Light/dark appearance.
- Enter/exit motion.
- Horizontal padding and vertical spacing.

Only the form content needs to change. This reduces visual drift between Login, Register, Forgot, and Reset.

### Current sizing and visual decisions

| Element | Current treatment | Reason |
|---|---|---|
| Dialog width | Full width up to 430px | Readable form width without looking like a large page |
| Outer page padding | 12px, then 24px from the sm breakpoint | Card does not touch the viewport edge on mobile |
| Card radius | 18px | Soft container, while input/button radii stay smaller |
| Card border | Thin neutral border | Gives the surface a clear edge in both themes |
| Card shadow | Large soft shadow | Separates the dialog from the dimmed page |
| Header | Horizontal flex row, 16px vertical padding | Brand and close action are easy to scan |
| Content | 20px side padding, 24px top; wider padding from sm | Compact on phones, more breathing room on larger screens |
| Main input | 44px high | Comfortable touch target and consistent field rhythm |
| Form spacing | 14px between field groups | Keeps the form compact without fields colliding |
| Label | 11px uppercase with tracking | Secondary hierarchy above the input |
| Input value | 13px | Dense but comfortably readable |
| Primary action | Full width, 44px high | Clear single next action |

The design deliberately avoids putting every input in an extra card or wrapping each form section in another bordered panel. The dialog itself is the container.

## 6. Modal overlay and dialog shell — code and reasoning

A simplified version of the current shell looks like this:

~~~jsx
import { AnimatePresence, motion } from "motion/react";

function AuthDialog({ mode, onClose, children }) {
  return (
    <AnimatePresence initial={false}>
      {mode && (
        <motion.div
          key="auth-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#11170F]/45 p-3 backdrop-blur-[5px] sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.section
            key="auth-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-dialog-title"
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            className="my-auto w-full max-w-[430px] overflow-hidden rounded-[18px] border border-[#DDE3D8] bg-[#FAFBF8] shadow-[0_26px_90px_rgba(8,15,7,0.24)] dark:border-[#293329] dark:bg-[#101510] dark:shadow-[0_30px_100px_rgba(0,0,0,0.55)]"
          >
            {children}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
~~~

### Overlay classes

- **fixed inset-0:** cover the viewport, not just the nearest parent.
- **z-[100]:** appear above the sticky Navbar and page content.
- **flex items-center justify-center:** center the card when it fits vertically.
- **overflow-y-auto:** let the overlay scroll on short screens or when validation text increases the content height.
- **bg-[#11170F]/45:** dim the page behind the modal.
- **backdrop-blur-[5px]:** soften background detail without making the dialog itself blurry.
- **p-3 sm:p-6:** give the card a safe gap from the viewport on small and larger screens.
- **data-lenis-prevent:** current ClassFuse marks the overlay so the smooth-scroll layer does not consume modal scrolling.

### Dialog classes

- **w-full max-w-[430px]:** fluid on narrow screens, capped on larger screens.
- **my-auto:** allows the overlay's scrolling layout to center a short card while still scrolling tall content.
- **overflow-hidden:** clips decorative line and animated content to the card radius.
- **rounded-[18px]:** larger radius on the main surface than on individual controls.
- **border:** gives a subtle edge in light and dark themes.
- **shadow:** adds separation from the overlay.

### Important exit-animation correction

In the current AuthModal, the component returns null before rendering AnimatePresence when mode is empty:

~~~jsx
if (!mode) {
  return null;
}

return (
  <AnimatePresence>
    {/* modal */}
  </AnimatePresence>
);
~~~

This means AnimatePresence itself is removed at the same time as the modal. It cannot reliably keep the child mounted for its exit animation. The safer structure is the first example in this section: always render AnimatePresence, and conditionally render the motion overlay **inside** it. This is a small UI improvement worth applying when refining the implementation.

### Alternative ways to build a dialog

| Approach | Good when | Trade-off |
|---|---|---|
| Custom div/section + Motion | You need a bespoke animated design and can correctly implement focus behavior | You own accessibility and keyboard management |
| Native HTML dialog | You want browser-managed top layer and native modal semantics | Styling/animation and cross-browser behavior need deliberate handling |
| Radix Dialog / shadcn Dialog | You want an accessible primitive with focus management and composable parts | Adds a dependency and you adapt its DOM structure |
| Headless UI Dialog | You want accessible behavior without a fixed visual style | Adds a library and its conventions |

Do not choose a custom dialog only to save a dependency if the team cannot maintain its focus trap and keyboard behavior.

## 7. Header layout

The header contains a logo tile on the left and a close button on the right.

~~~jsx
<div className="flex items-center justify-between border-b border-[#E7EBE3] px-5 py-4 dark:border-[#252D25] sm:px-6">
  <div className="flex items-center gap-3">
    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE5D6] bg-white dark:border-[#344032] dark:bg-[#171F16]">
      <Logo className="h-4 w-9" />
    </span>

    <div>
      <p className="text-[12px] font-semibold tracking-[-0.01em]">
        ClassFuse
      </p>
      <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em]">
        ACCOUNT ACCESS
      </p>
    </div>
  </div>

  <button
    type="button"
    onClick={onClose}
    aria-label="Close sign-in dialog"
    className="flex h-8 w-8 items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40"
  >
    <FiX aria-hidden="true" />
  </button>
</div>
~~~

Reasoning:

- The brand tile visually anchors the dialog.
- A small eyebrow label describes the area without competing with the page title.
- The close button has an accessible name because an X icon alone does not describe its action to a screen reader.
- The focus-visible ring is shown for keyboard interaction.

Alternative: on a minimal product, use only a heading and close button. Keep the brand mark when the modal is part of a larger product and needs a clear product identity.

## 8. The four main screen designs

### 8.1 Login screen

**Purpose:** Sign in an existing user.

**Fields:**
1. Email address.
2. Password.

**Optional provider area:** Google and/or GitHub buttons appear only when the corresponding provider is configured.

**Actions:**
- Sign in to ClassFuse.
- Forgot password?
- Resend verification.
- Create an account.

**Important behavior:**
- If both OAuth providers are enabled, show two equal-width columns.
- If only one is enabled, use one full-width provider button.
- If neither is enabled, hide the provider section and divider completely.
- Login password is a normal password input. The strength meter is not shown on login.
- Invalid credentials, unknown email, unverified email, inactive account, and rate-limit rejection should not expose account details. Show the generic login error.
- Verification success/invalid notice can appear above the provider/form content.

A conceptual layout:

~~~text
Welcome back

[ Optional Google ] [ Optional GitHub ]
             or use email

EMAIL ADDRESS
[ mail icon  you@example.com             ]

PASSWORD
[ lock icon  •••••••••••••••        ]

[ Sign in to ClassFuse → ]

Forgot password?                Resend verification

New to ClassFuse? Create an account
~~~

### 8.2 Registration screen

**Purpose:** Begin a new email/password account registration.

**Fields:**
1. Your name.
2. Email address.
3. Create password.
4. Confirm password.

The Create password field uses the reusable PasswordField component and displays strength guidance while focused and non-empty. The confirmation field has its own show/hide toggle and displays a small matching/mismatch message after the user begins entering a confirmation.

**Actions:**
- Create account.
- Already have an account? Sign in.
- Optional Google/GitHub sign-in buttons, when configured.

**Submit rules:**
- Password must have at least eight characters.
- Confirmation must match the password.
- The four additional strength checks (uppercase, lowercase, number, special character) are advisory in the current implementation, not four extra API rejection rules.
- Disable the submit button while a request is pending.
- On API 202, clear password fields and replace the form with the registration confirmation state.

**Why clear the password fields after accepted registration?**
- There is no reason to keep the plaintext value in React state.
- It avoids showing the password if the user returns to the registration form.
- The confirmation screen has no need for the password value.
- Email and name remain available in the current modal state; password and confirmation are cleared.

### 8.3 Registration confirmation screen

This state appears after the registration endpoint accepts the request.

Current content:
- Heading: “Continue with your email”.
- Explanation: check the inbox for a new-account verification link; if already registered, sign in instead.
- Primary action: Sign in.
- Secondary action: Resend verification.
- Small reminder: open the email and confirm the address; the link returns to sign in.

This wording is intentionally careful. The registration API returns the same generic response for a newly accepted address and an address that already exists. Therefore the UI must not promise “Your account has been created” or reveal that an email is already registered.

Resend behavior:
- Change the action label to “Sending...” while pending.
- Disable repeat clicks while pending.
- Show generic feedback after the response.
- If the API returns retryAfter, show a human-readable wait in minutes.
- Do not say the email definitely arrived in the Inbox.

### 8.4 Forgot-password screen

**Purpose:** Request a password-reset email.

**Fields:** Email address only.

**Action:** Send reset link.

**Response UI:** Show generic copy such as “If an account matches that email, password reset instructions will be sent.”

Why generic? An attacker should not be able to enter a list of email addresses and discover which people have accounts.

**Navigation:** “Remember your password? Back to sign in.”

A successful HTTP response does not prove an email appeared in the user's mailbox. The copy should describe the request, not promise delivery.

### 8.5 Reset-password screen

**Purpose:** Set a new password using the reset token from the email URL.

**Fields:**
1. New password.
2. Confirm password.

The email is not editable in this screen. The reset token comes from the reset link query parameter and is submitted with the new password.

**Action:** Update password.

**Submit rules:**
- Password meets the eight-character minimum.
- Confirmation matches.
- Request is not already pending.
- Reset token is present and valid; the server remains the authority.

**After success:**
- Clear password and confirmation values.
- Set reset completion state.
- Replace the form with a compact success output.
- Offer a clear route back to Sign in.
- Do not silently sign the user in. The current server flow expects the user to sign in using the new password.

## 9. Field component — one input style, many forms

The current AuthModal has a local reusable Field component. This keeps labels, icons, input height, focus style, and dark mode consistent.

Simplified pattern:

~~~jsx
function Field({ label, icon: Icon, trailing, ...inputProps }) {
  const inputId = inputProps.id || inputProps.name;

  return (
    <div className="block space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-[11px] font-semibold uppercase tracking-[0.09em] text-[#626A5E] dark:text-[#A0AA9B]"
      >
        {label}
      </label>

      <span className="relative block">
        {Icon && (
          <Icon
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px]"
          />
        )}

        <input
          {...inputProps}
          id={inputId}
          className={[
            "h-11 w-full rounded-lg border border-editor-border bg-white/90 px-3.5 text-[13px] text-editor-text outline-none transition-[border-color,box-shadow,background-color] duration-150",
            "placeholder:text-editor-text-muted focus:border-brand-green focus:ring-2 focus:ring-brand-green/15",
            "dark:border-dark-editor-border dark:bg-[#111511] dark:text-dark-editor-text dark:placeholder:text-dark-editor-text-muted dark:focus:border-dark-editor-success dark:focus:ring-dark-editor-success/15",
            Icon ? "pl-10" : "",
            trailing ? "pr-11" : "",
          ].join(" ")}
        />

        {trailing && (
          <span className="absolute inset-y-0 right-2 flex items-center">
            {trailing}
          </span>
        )}
      </span>
    </div>
  );
}
~~~

### Why these details matter

- **label + htmlFor:** clicking the label focuses its input; assistive technology receives a proper accessible name.
- **relative wrapper:** creates the positioning context for the icon and optional trailing control.
- **absolute icon:** decorates the field without taking space away from the typed value.
- **pointer-events-none:** a decorative icon should not block a click on the input.
- **pl-10:** reserves space for the leading icon.
- **pr-11:** reserves space for a trailing visibility button.
- **h-11:** all fields align to the same 44px height.
- **focus:border + focus:ring:** gives a visible focus state instead of removing the outline with no replacement.
- **disabled styles:** tell the user why a control cannot currently be used.

### Alternative input architecture

- **Local Field component:** good when only the auth modal needs the style.
- **Shared form-control library:** good when the same field style is used across settings, feedback, and account screens.
- **React Hook Form + controlled design-system input:** good when there are many fields, nested validation, or complex forms.
- **Native inputs without a wrapper:** perfectly acceptable for a tiny form, but repeated styles and icon positioning tend to drift.

If the component is used repeatedly on the same screen, generate a unique input ID with useId instead of assuming the field name is unique.

## 10. PasswordField — visibility, strength, and compact guidance

Registration and Reset share the same PasswordField. Login intentionally uses a simpler password input because strength is irrelevant when the user is entering an existing password.

### Current component responsibilities

- Accept the password value from its parent.
- Call the shared getPasswordStrength function.
- Keep visibility toggle state local to the field.
- Track focus within the whole field region.
- Show the five-segment meter only when focused and non-empty.
- Show one next requirement message, not a large checklist.
- Reserve a small amount of guidance space to reduce layout jumping.

Simplified implementation:

~~~jsx
"use client";

import { useId, useState } from "react";

function PasswordField({ value, onChange }) {
  const generatedId = useId();
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState(false);

  const inputId = "password-" + generatedId;
  const strength = getPasswordStrength(value);
  const showStrength = focused && value.length > 0;

  return (
    <div
      className="block space-y-1.5"
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
    >
      <label htmlFor={inputId}>Create password</label>

      <div className="relative">
        <input
          id={inputId}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          className="h-11 w-full rounded-lg border px-10 pr-11 focus:ring-2"
        />

        <button
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="absolute inset-y-0 right-2 flex h-8 w-8 items-center justify-center"
        >
          {visible ? <FiEyeOff /> : <FiEye />}
        </button>
      </div>

      <PasswordStrengthMeter strength={strength} visible={showStrength} />
      <PasswordStrengthGuidance strength={strength} visible={showStrength} />
    </div>
  );
}
~~~

The example omits some ClassFuse styling and props to highlight the behavior.

### Why focus capture and blur capture?

The input and the visibility button are both inside the wrapper. If the user clicks the eye button, focus moves from the input to the button. A normal input onBlur handler would hide the meter during that internal focus change.

The wrapper instead:
- starts the focused state when focus enters any child;
- only ends the focused state when focus leaves the entire wrapper;
- checks relatedTarget to see where focus is moving.

This keeps the meter visible while the user toggles visibility.

### Why prevent default on mouse down?

The eye toggle should not steal focus from the input on mouse interaction. Preventing the mouse-down default keeps keyboard focus behavior stable while still allowing the click handler to toggle visibility.

Do not remove visible keyboard focus from the eye control. The button still needs a focus-visible ring.

### Why one guidance message at a time?

A five-item checklist consumes vertical space and competes with the user's immediate task. The current UI:
- fills each meter segment when its matching condition passes;
- displays only the first unmet rule;
- updates the message as the user types;
- shows “All strength checks passed” when all five pass;
- hides the meter when the field is empty or leaves focus.

This is progressive guidance. The user sees the next useful action rather than a permanent checklist.

### Password guidance priority

Current priority:

1. Minimum 8 characters; show the exact remaining character count.
2. Add a capital letter.
3. Add a lowercase letter.
4. Add a number.
5. Add a special character.
6. All strength checks passed.

The first rule is the only one that blocks submission in ClassFuse. The other four are advisory. Keep this distinction consistent between UI and server validation.

### Alternative password-strength UI

| Design | Use it when | Trade-off |
|---|---|---|
| Five-segment micro meter + one message | Compact modal or small signup form | User gets less explanation at once |
| Full checklist | Long dedicated signup page | More vertical space and visual weight |
| Text only (Weak / Good / Strong) | Very simple app | Less actionable feedback |
| No strength meter | Password policy is intentionally minimal | Fewer hints, simpler UI |

## 11. Hooks — state, reason, and alternative behavior

Hooks are not decoration. Every hook should solve a specific state or lifecycle problem. Do not add useEffect just because something changes.

### 11.1 AuthModalProvider hooks

| Hook | Current reason | Alternative / when to change |
|---|---|---|
| useState | Stores mode, callbackUrl, resetToken, verificationStatus, authError | useReducer if these values become one complex state machine |
| useCallback | Keeps URL synchronization/open/change/close functions stable for effects and context | Plain functions are fine when identity does not matter |
| useEffect | Reads URL on mount and subscribes/unsubscribes to popstate | A router/search-params-driven design can derive URL state from Next.js navigation APIs |
| useMemo | Keeps the Context value object stable | Remove only if profiling shows no meaningful consumer-render issue and simplicity is preferred |
| useContext | Makes modal actions available without prop drilling | Props are simpler for one or two layers; context is useful when many distant components need the action |

### 11.2 AuthModal hooks

| Hook | Current reason | Alternative / when to change |
|---|---|---|
| useState | Controlled form fields, request status, errors, success states, OAuth availability | useReducer for many interdependent transitions |
| useEffect | Fetches provider availability, resets transient fields on mode changes, manages focus/body scroll/keyboard events | Fetch through a query library if provider config becomes part of a broader cached app config |
| useCallback | Keeps clearFeedback stable for the mode-reset effect | Inline callback is fine when not used as a dependency or passed to memoized children |
| useRef | Stores the dialog DOM node for focus management | Native dialog ref or a dialog/focus library can own more of this behavior |
| useRouter | Navigates to callback destination after successful login | window.location.assign for a full reload; router navigation is smoother in App Router |
| useReducedMotion | Makes selected Motion transitions respect the user's motion preference | CSS prefers-reduced-motion media query if using CSS-only animation |

### 11.3 PasswordField hooks

| Hook | Current reason | Alternative / when to change |
|---|---|---|
| useId | Creates a unique accessible input ID | Explicit id prop is fine when the parent guarantees uniqueness |
| useState: visible | Toggles password/text type | Parent state only when another component must control visibility |
| useState: focused | Keeps strength display visible while focus moves between input and eye button | CSS :focus-within can control purely visual visibility; React state is useful when Motion needs a boolean |

### 11.4 useState vs useReducer

For the current modal, separate useState values are readable because most values are independent.

A reducer becomes useful when many state values must change together:

~~~jsx
const initialState = {
  status: "idle",
  error: "",
  message: "",
};

function authUiReducer(state, action) {
  switch (action.type) {
    case "SUBMIT":
      return { status: "submitting", error: "", message: "" };
    case "ERROR":
      return { status: "idle", error: action.message, message: "" };
    case "SUCCESS":
      return { status: "success", error: "", message: action.message };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}
~~~

Use this when transitions must be coordinated across many related values. Do not turn two simple booleans into a reducer just to appear advanced.

### 11.5 React 19 and form-related alternatives

These are possible alternatives, not current ClassFuse hooks:

- **useActionState:** useful when the form submits to a React Server Action and you want action result/pending state. ClassFuse currently calls Route Handlers with fetch and Auth.js signIn, so it uses local state instead.
- **useFormStatus:** useful inside a child of a form that uses a React form action. It can drive a reusable submit button's pending state. It does not automatically track arbitrary fetch calls from an onSubmit handler.
- **useTransition:** useful for marking non-urgent UI updates/navigation as transitions. It is not a replacement for the explicit pending state of an email or authentication request.
- **useOptimistic:** usually inappropriate for authentication success because you must wait for the server to confirm credentials/token validity. Never show a logged-in state optimistically before Auth.js confirms it.
- **React Hook Form:** useful for a much larger form or shared validation schema. The current form is small enough for controlled inputs.
- **Zod:** useful for sharing validation schemas between client and server, but server validation remains mandatory.

### 11.6 Which values should be derived instead of stored?

ClassFuse calculates these during render:
- isLogin
- isRegister
- isForgot
- isReset
- passwordsMatch
- hasOAuthProviders
- hasBothOAuthProviders
- title
- showStrength

Do not create a separate useState for a value that can be calculated directly from existing state. Duplicated state can drift out of sync.

## 12. Effects and lifecycle scenarios

### Scenario A — provider configuration loads after the modal component mounts

1. oauthProviders initially contains false for Google and GitHub.
2. useEffect requests GET /api/auth/config with cache: no-store.
3. Response booleans update state if the component is still mounted.
4. Failed request leaves both buttons hidden.
5. The UI still allows email/password authentication.

Why not hard-code the buttons? The server environment differs between local, preview, and production deployments.

Alternative: a server-rendered configuration prop can avoid a client fetch. Do not expose provider secrets; only expose enabled/disabled booleans.

### Scenario B — user changes from Login to Register

1. Provider changes mode and updates the URL.
2. AuthModal receives a new mode prop.
3. The mode-reset effect clears password, confirmation, confirmation visibility, and transient feedback.
4. Name/email are retained in the current implementation.
5. The form branch switches to the registration fields.

Retaining email can save typing. Clear it too if the product prefers stronger privacy on shared devices.

### Scenario C — user closes and reopens the modal

The dialog closes and the provider removes auth parameters. The current component state can retain the name/email values because those values are not cleared by the mode-change effect. Password fields and transient feedback are cleared when the next active mode is applied.

Alternative: clear every field in closeAuth or on a new openAuth call. This is more private on shared computers but less convenient when the user accidentally closes the modal.

### Scenario D — request is pending

- Set isSubmitting to true before the request.
- Disable the submit and provider/resend actions that could start another request.
- Change button copy to “Please wait...” or “Sending...”.
- Keep the form visible so the user understands what is being processed.
- On error, show a message and restore interaction.
- On successful login, navigate and close.
- On successful registration/reset, change the view to the appropriate confirmation state.

In a refactor, prefer try/catch/finally for operations whose pending state must always be reset. Do not leave a modal permanently disabled after a thrown JSON/network error.

### Scenario E — user clicks outside the card

The backdrop handler checks whether the event target is the backdrop itself. A click inside the card must not close it.

Alternative behavior:
- Allow backdrop dismissal for low-risk, short forms.
- Disable backdrop dismissal when accidental closure could lose a long or multi-step form.
- Keep the close button and Escape behavior available where possible.

### Scenario F — user presses Escape or Tab

- Escape closes the dialog.
- Tab moves through focusable controls inside the dialog.
- Shift+Tab from the first control wraps to the last.
- Tab from the last wraps to the first.
- The previously focused element is restored on close.

The current focusable selector handles buttons, inputs, and links. A more complete dialog should also account for selects, textareas, contenteditable elements, and elements with tabindex. A maintained focus-management primitive is safer for complex dialog contents.

### Scenario G — page uses Lenis smooth scrolling

The modal overlay uses data-lenis-prevent so the background smooth-scroll engine does not hijack scrolling inside the modal. The UI also locks document.body.style.overflow while open.

When using another smooth-scroll library, replace the Lenis-specific attribute with that library's supported nested-scroll mechanism. Do not blindly copy data-lenis-prevent into an app that does not use Lenis.

## 13. Motion design — which elements move, how, and why

ClassFuse uses Motion from the motion package, imported from motion/react. The main principle is restraint: opacity and small transforms communicate state without making a utility modal feel like a marketing hero.

### 13.1 Motion primitives used

- **motion.div / motion.section:** make normal elements animate from initial to animate to exit states.
- **AnimatePresence:** keeps removed conditional children in the React tree long enough for exit animations.
- **useReducedMotion:** reads the user's reduced-motion preference so non-essential movement can be minimized.
- **key:** tells AnimatePresence which stateful child is leaving and which is entering.

### 13.2 Current animation inventory

| Element | Initial | Animate | Exit | Timing / reason |
|---|---|---|---|---|
| Backdrop | opacity 0 | opacity 1 | opacity 0 | 0.18s; quick separation from page |
| Dialog card | opacity 0, y 16, scale 0.985 | opacity 1, y 0, scale 1 | opacity 0, y 10, scale 0.99 | 0.24s; small settle, not a dramatic zoom |
| Registration confirmation | opacity 0, y 5 | opacity 1, y 0 | — | 0.18s; introduce the new state |
| Error/success row | opacity 0, height 0, y 3 | opacity 1, height auto, y 0 | opacity 0, height 0, y -2 | 0.16s; expand feedback without a hard jump |
| Password meter | opacity 0, y -2 | opacity 1, y 0 | opacity 0, y -2 | 0.16s; compact field guidance |
| Meter segments | scaleX 0 | scaleX 1 when requirement passes | — | 0.18s; shows progress from left to right |
| Password guidance | opacity 0, y 4 | opacity 1, y 0 | opacity 0 / hidden | 0.18s; subtle text update |
| Navbar sign-in button | whileHover y -1 | — | whileTap scale 0.97 | Micro interaction; confirms pointer input |

### 13.3 Dialog easing

The current modal card uses this cubic-bezier-like easing:

~~~js
const authTransition = {
  duration: 0.24,
  ease: [0.22, 1, 0.36, 1],
};
~~~

The curve starts quickly and settles softly. It gives the card a refined arrival without a spring bounce.

Alternative choices:
- **easeOut:** simplest, clean entrance.
- **spring:** good for playful controls or small feedback, but can feel excessive on a serious auth dialog.
- **linear:** usually feels mechanical for a modal.
- **CSS transition:** appropriate when only opacity/transform is needed and no conditional exit orchestration is required.

### 13.4 Separate backdrop and card

Animate the backdrop and card independently:
- Backdrop fades.
- Card fades and translates a small distance.
- Card scale changes only slightly.

Do not make the backdrop scale with the card. The background should remain fixed so the page does not look like it is zooming.

### 13.5 Feedback animation and layout stability

The feedback area uses height auto animation when a message appears. This makes room for the text instead of positioning the message on top of the form.

Keep the copy short and let the message wrap naturally. Do not fix the dialog to a height that clips two-line validation messages.

The password strength guidance reserves a small 16px row. This prevents the form from changing height dramatically every time the guidance appears or disappears.

### 13.6 Reduced motion

The current code uses useReducedMotion for password meter/guidance and some feedback/confirmation animations. However, the main overlay and card transition values are not fully switched based on that preference in the current source.

Recommended improvement:

~~~jsx
const shouldReduceMotion = useReducedMotion();

const overlayTransition = {
  duration: shouldReduceMotion ? 0.08 : 0.18,
};

const cardInitial = shouldReduceMotion
  ? { opacity: 0 }
  : { opacity: 0, y: 16, scale: 0.985 };

const cardAnimate = shouldReduceMotion
  ? { opacity: 1 }
  : { opacity: 1, y: 0, scale: 1 };
~~~

Use reduced motion to remove unnecessary translation/scale and keep a very short fade or immediate state switch. Do not remove focus indication or important success/error information.

### 13.7 Conditional content and keys

Use AnimatePresence around content that will actually be conditionally removed:

~~~jsx
<AnimatePresence initial={false} mode="wait">
  {error && (
    <motion.p
      key="auth-error"
      initial={{ opacity: 0, y: 3 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -2 }}
    >
      {error}
    </motion.p>
  )}
</AnimatePresence>
~~~

The key should represent the type/identity of the child, not a random value. Stable keys let Motion understand which element exits and which enters.

Use mode="wait" when the old message should leave before the new one enters. Avoid it when multiple independent children should animate simultaneously.

### 13.8 What not to animate

Avoid animating:
- every input's width on focus;
- the whole page behind a modal;
- large rotations on a compact form;
- a big spring bounce on every validation message;
- height of the whole card for each keystroke;
- the submit button's layout while changing text.

Prefer opacity, transform, and carefully managed height for short content transitions. These are easier to keep smooth and predictable.

### 13.9 Motion alternatives

| Tool | Best fit |
|---|---|
| Motion (motion/react) | React enter/exit, layout/state transitions, reduced motion integration |
| CSS transitions/keyframes | Simple hover, focus, fade, and transform effects |
| Web Animations API | Imperative browser animation with a small custom requirement |
| React Transition Group | Basic component mount/unmount transitions |
| No animation | High-frequency, accessibility-critical, or deliberately minimal interface |

Do not add GSAP to a small auth modal. It adds complexity without solving a problem that Motion/CSS cannot already handle.

## 14. Tailwind CSS — responsive layout and design tokens

ClassFuse uses Tailwind CSS v4. Its stylesheet starts with:

~~~css
@import "tailwindcss";
~~~

It defines the class-based dark mode variant:

~~~css
@custom-variant dark (&:where(.dark, .dark *));
~~~

The ThemeProvider uses next-themes with class mode, system default, system preference detection, and a stable storage key. That is why the UI can use Tailwind's dark: variants.

### 14.1 Main design tokens

ClassFuse defines CSS variables for:

- Brand yellow, gold, lime, and green.
- Base light/dark backgrounds.
- Surface, subtle surface, hover surface, and elevated surface.
- Primary/secondary/muted/subtle text.
- Normal and strong borders.
- Success background/text/border.
- Editor-specific surfaces, borders, text and accents.
- Focus colors.

These are mapped through Tailwind v4's @theme inline block to utility names such as:

| Token family | Example utilities |
|---|---|
| Brand | bg-brand-lime, text-brand-green |
| Foreground | text-foreground, dark:text-dark-foreground |
| Surface | bg-surface, dark:bg-dark-surface |
| Border | border-border, dark:border-dark-border |
| Editor | border-editor-border, text-editor-text |
| Muted text | text-editor-text-muted, dark:text-dark-editor-text-muted |
| Focus | focus-visible:ring-focus/50 |

The auth modal also uses a few local literal colors for its specific brand surface. When creating a second application, prefer named semantic tokens instead of repeating unrelated hex values across many components.

### 14.2 Example semantic tokens for a new application

A new project can centralize modal-specific surfaces:

~~~css
:root {
  --auth-overlay: rgb(17 23 15 / 45%);
  --auth-surface: #fafbf8;
  --auth-border: #dde3d8;
  --auth-text: #20261e;
  --auth-muted: #788273;
}

.dark {
  --auth-overlay: rgb(0 0 0 / 62%);
  --auth-surface: #101510;
  --auth-border: #293329;
  --auth-text: #edf2e9;
  --auth-muted: #a1ac9a;
}

@theme inline {
  --color-auth-surface: var(--auth-surface);
  --color-auth-border: var(--auth-border);
  --color-auth-text: var(--auth-text);
  --color-auth-muted: var(--auth-muted);
}
~~~

Then the component uses utilities such as bg-auth-surface, border-auth-border, and text-auth-text. This makes theme refinement much easier.

### 14.3 Responsive behavior

The current modal relies on a small number of responsive changes:

- Overlay padding: p-3 then sm:p-6.
- Card: w-full and max-w-[430px].
- Content padding: px-5 then sm:px-7.
- OAuth buttons: two columns only when both providers are enabled.
- Confirmation actions: stacked on a narrow viewport, horizontal from the sm breakpoint.
- Dialog overlay itself can scroll vertically when the viewport is short.

Do not force a desktop-only fixed width. Do not assume every phone is tall enough for the entire modal plus the on-screen keyboard.

### 14.4 Input styling breakdown

Example current field styles:

~~~jsx
<input
  className={[
    "h-11 w-full rounded-lg border border-editor-border bg-white/90 px-3.5 pl-10 pr-11",
    "text-[13px] text-editor-text outline-none",
    "transition-[border-color,box-shadow,background-color] duration-150",
    "placeholder:text-editor-text-muted",
    "focus:border-brand-green focus:ring-2 focus:ring-brand-green/15",
    "dark:border-dark-editor-border dark:bg-[#111511]",
    "dark:text-dark-editor-text dark:placeholder:text-dark-editor-text-muted",
    "dark:focus:border-dark-editor-success dark:focus:ring-dark-editor-success/15",
    "disabled:cursor-not-allowed disabled:opacity-60",
  ].join(" ")}
/>
~~~

Why use a specific transition list? It limits animation to the colors and focus ring that actually change. Avoid transition-all on a component whose dimensions/layout should remain stable.

### 14.5 CTA button styling

The project centralizes CTA classes in ctaButtonStyles.js:

- Base: inline-flex, centered content, small radius, hidden overflow, focus ring, transition.
- Primary: foreground/background contrast in light mode and the inverse pairing in dark mode.
- Glow: an absolute gradient layer that fades in on hover.

The modal uses these shared classes for its main submit button. That helps the primary action look like the rest of the product.

Alternative: use a design-system Button component with variants such as primary, secondary, danger, and quiet. This is preferable once the application has many repeated actions.

### 14.6 Error, success, and neutral message colors

Use semantics, not only color:
- Error: alert icon and role=alert.
- Success/info: status icon and role=status or aria-live=polite.
- Neutral guidance: subdued text.

The current UI uses warm red for errors, green for success, and amber for some provider/link warnings. Keep contrast sufficient in dark mode. Do not rely on red/green alone; include text and an icon/label.

## 15. Accessibility behavior — required, not optional

A modal should be usable without a mouse.

Current behavior includes:
- role=dialog.
- aria-modal=true.
- aria-labelledby pointing to the visible heading.
- Accessible close-button label.
- Labels linked to form inputs.
- Decorative icons hidden from assistive technology.
- Focus moved into the modal on open.
- Tab and Shift+Tab loop inside the modal.
- Escape closes the modal.
- Focus restored to the previously active element.
- Body scrolling locked while open.
- Error and status messages announced with live-region semantics.

Recommended upgrades for a production-grade modal:
- Add aria-describedby for concise supporting text when useful.
- Use a well-tested focus trap or native dialog behavior rather than maintaining a partial selector.
- Include select, textarea, and custom focusable controls in the focus sequence.
- Ensure disabled controls are excluded from focus.
- Test screen reader announcement order after the content switches between modes.
- Ensure the first invalid input receives focus after validation when appropriate.
- Do not use placeholder text as a replacement for a visible label.

### Native dialog alternative

A native dialog can be opened modally with showModal() and closed with close(). It provides browser top-layer behavior, but you still need to manage focus restoration, content transitions, body integration, and visual styling. Test the exact browser matrix before replacing the current custom dialog.

## 16. UI scenarios and expected behavior

| Scenario | UI behavior |
|---|---|
| User opens Sign In | Modal opens in login mode; focus goes to first input |
| Only Google is configured | One full-width Google button; GitHub button absent |
| Both providers are configured | Two equal-width provider buttons |
| No OAuth provider is configured | Provider row and divider are hidden |
| Provider config request fails | Hide OAuth buttons; leave email/password available |
| User switches Login to Register | Change mode; clear password/feedback; retain name/email in current implementation |
| User submits invalid email | Native email validation and/or server error is shown |
| User types short password | Strength guidance says how many characters remain; submit stays disabled |
| User types a password missing advisory rules | Guidance shows the next missing requirement; submit is not blocked solely by advisory rules |
| Confirmation does not match | Show mismatch guidance and disable submit |
| Registration returns generic 202 | Replace form with “Continue with your email” confirmation |
| Existing verified email registers | Same generic confirmation; Sign in or Forgot password is the next action |
| User clicks Resend | Show Sending state, then generic response or wait guidance |
| Forgot-password request returns 202 | Show generic reset-instructions message |
| User opens reset URL | Reset mode; token comes from URL; no email input in the reset form |
| Reset succeeds | Replace form with success message and request sign-in |
| Verification link succeeds | Login mode with green verified notice |
| Verification link expired | Login mode with invalid/expired notice and resend option |
| Wrong credentials | Generic error; do not disclose whether account exists |
| Network fails | Show connection/server message; restore controls |
| User presses Escape | Close modal and restore focus |
| User clicks inside card | Keep modal open |
| User clicks backdrop | Close modal in current design |
| User uses a short viewport | Overlay can scroll; card remains reachable |
| User prefers reduced motion | Reduce or remove non-essential movement in every animated modal element |

## 17. Recommended component structure for a new application

A maintainable version can grow into this structure:

~~~text
src/
  app/
    components/
      auth/
        AuthModalProvider.jsx
        AuthModal.jsx
        AuthDialog.jsx
        AuthHeader.jsx
        AuthField.jsx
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
        AuthFeedback.jsx
        AuthSubmitButton.jsx
      ui/
        Button.jsx
        Input.jsx
    styles/
      auth-tokens.css
~~~

This is a suggested decomposition, not the current ClassFuse file layout. The current AuthModal contains much of the screen markup in one file. Split it when it becomes difficult to navigate or when separate parts need reuse.

### When should you split a component?

Split a component when:
- it has a separate visual responsibility;
- it owns its own interaction state;
- it is reused elsewhere;
- it can be tested independently;
- changing it should not require reading the entire modal.

Do not split every three-line element into a separate file. Too many tiny components make the flow harder to follow.

## 18. Example reducer/state-machine approach for a larger auth flow

For the present system, mode plus a few UI states are adequate. If adding MFA, magic links, invitation acceptance, or multi-step onboarding, consider explicit screen states:

~~~js
const initialState = {
  screen: "login",
  requestStatus: "idle",
  feedback: null,
  resetToken: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "OPEN_REGISTER":
      return { ...state, screen: "register", requestStatus: "idle", feedback: null };

    case "SUBMIT_START":
      return { ...state, requestStatus: "submitting", feedback: null };

    case "REGISTER_ACCEPTED":
      return { ...state, screen: "registration-accepted", requestStatus: "success" };

    case "REQUEST_FAILED":
      return {
        ...state,
        requestStatus: "error",
        feedback: { type: "error", message: action.message },
      };

    case "OPEN_RESET":
      return {
        ...state,
        screen: "reset",
        resetToken: action.token,
        requestStatus: "idle",
        feedback: null,
      };

    case "RESET_COMPLETED":
      return { ...state, screen: "reset-complete", requestStatus: "success" };

    case "CLOSE":
      return initialState;

    default:
      return state;
  }
}
~~~

A reducer helps make legal transitions explicit. In a larger flow, reject invalid transitions rather than letting several booleans produce impossible combinations (for example, registration accepted and reset complete at the same time).

## 19. Security and privacy rules that affect the UI

The interface is not the security boundary, but its decisions can still expose information or leak secrets.

- Do not show “email already registered” for anonymous registration attempts.
- Do not show different login errors for unknown account, wrong password, unverified account, or inactive account.
- Do not claim an email was delivered merely because an API returned a generic accepted response.
- Do not store passwords in localStorage, sessionStorage, cookies created by application JavaScript, analytics, or console logs.
- Do not put raw reset or verification tokens into analytics events.
- Treat reset URLs as sensitive. Do not load third-party scripts on token-bearing pages, and set an appropriate Referrer-Policy.
- Do not allow arbitrary callback URLs from query parameters.
- Do not use client-side role state to authorize admin actions.
- Clear password fields when they are no longer needed.
- Consider removing the token from the visible URL after safely transferring it into the intended form state, while ensuring refresh/recovery behavior remains deliberate.
- Server validation and server authorization must repeat all security-critical checks.

## 20. UI review checklist before shipping

### Visual
- [ ] Dialog width is comfortable on a phone and not oversized on desktop.
- [ ] Card has a clear surface against the backdrop.
- [ ] Input heights and form spacing are consistent.
- [ ] OAuth buttons appear only when configured.
- [ ] No unnecessary nested cards, shadows, or borders.
- [ ] Long feedback text wraps without clipping.
- [ ] Short viewport and mobile keyboard do not hide the submit button.

### Interaction
- [ ] Each of the four modes opens and changes correctly.
- [ ] Every submit action has a pending state.
- [ ] Duplicate submits are prevented.
- [ ] Errors are recoverable and controls re-enable.
- [ ] Confirmation screens show a clear next action.
- [ ] Backdrop and close actions behave intentionally.
- [ ] Browser Back/Forward matches the modal URL.

### Motion
- [ ] Backdrop and card animate independently.
- [ ] Content transitions have stable keys.
- [ ] No large layout jump occurs when feedback appears.
- [ ] Password guidance does not make the form unnecessarily tall.
- [ ] Reduced-motion preference is honored by the backdrop, card, messages, and meter.
- [ ] No animation blocks clicking or keyboard input.

### Accessibility
- [ ] Every input has a visible label.
- [ ] Icon-only buttons have accessible labels.
- [ ] Focus enters the modal and returns to the previous element.
- [ ] Escape and Tab behavior work.
- [ ] Error and status messages are announced.
- [ ] Focus rings are visible in light and dark themes.
- [ ] Screen reader and keyboard-only journeys are tested.

### Code quality
- [ ] Derived values are not duplicated in state.
- [ ] Effects clean up event listeners, animation frames, and body styles.
- [ ] Async operations restore pending state on failure.
- [ ] Modal provider is above all components that use it.
- [ ] No secrets or raw tokens are logged.
- [ ] UI validation matches the server's actual rules.
- [ ] Auth.js actions use Auth.js client helpers.

## 21. The design mental model

Build the experience in this order:

1. **Define the user journey first.** Know how Login, Register, Forgot, Reset, verification, and success connect.
2. **Define the mode/state model.** Decide what belongs in the URL, provider context, local form state, and derived values.
3. **Build the dialog shell once.** Solve width, scroll, focus, backdrop, close behavior, and accessibility before styling each form.
4. **Build reusable fields.** Keep labels, icons, input focus, disabled state, and password behavior consistent.
5. **Add state feedback.** Every async action needs pending, success, and error behavior.
6. **Add Motion after the layout works.** Animate meaningful state changes, not every pixel.
7. **Apply Tailwind tokens and dark mode.** Keep surface/text/border/focus semantics consistent.
8. **Test the full journey.** A pretty modal is not complete if Back/Forward, expired links, network errors, keyboard focus, or narrow viewports fail.

The goal is not to copy every class name or animation value. Reuse the underlying decisions: one shared shell, explicit screen states, controlled inputs, server-confirmed outcomes, compact progressive feedback, accessible focus management, restrained motion, and semantic theme tokens.
