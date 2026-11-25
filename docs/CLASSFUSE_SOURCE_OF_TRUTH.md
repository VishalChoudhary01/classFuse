# ClassFuse — project source of truth

**Repository:** VishalChoudhary01/classFuse  
**Current integrated implementation branch:** **final** (landing page and component formatter)  
**Last documentation review:** 25 November 2026  
**Product:** ClassFuse

## 1. Product definition

ClassFuse is a developer tool that formats complete React component source in JSX or TSX while preserving behavior. It always normalizes supported static Tailwind class values and can optionally apply Tailwind's recommended order and remove conflicting utilities.

**Product promise:** Messy component in. Clean component out.

The primary workflow is:

~~~text
Paste JSX / TSX
      ↓
Choose parser
      ↓
Format complete source
      ↓
Review formatted component
      ↓
Copy or save to private history
~~~

ClassFuse is one component formatter. JSX and TSX are parser choices, not separate formatter products or modes.

## 2. Product decisions that must remain consistent

1. Complete component source is the primary input. Do not create a separate Tailwind-only workspace.
2. Tailwind class normalization and optional ordering/conflict removal run inside the component formatting pipeline.
3. The parser selector offers JSX and TSX only. It belongs in the source editor header; do not add a large, separate formatter-mode toolbar.
4. Each safe import declaration is compacted to one physical line without reordering imports or changing their meaning.
5. Static multiline class/className values and safe static template-literal segments are compacted in place. Dynamic interpolation expressions remain intact and in order.
6. Formatting must preserve functions, hooks, hook order, control flow, values, Motion properties, JSX attributes, handlers, and children.
7. Formatting must be deterministic and idempotent. It must never execute pasted source.
8. Tailwind ordering and duplicate/conflict removal are optional settings within component formatting. Duplicate removal depends on sorting being enabled.
9. Existing history records must remain accessible. Legacy Tailwind-only records require a deliberate restore/migration path; they must not be silently discarded or misrepresented as JSX.
10. Existing auth, admin, testimonial, theme, navigation, editor, copy, save, and responsive behavior must not be regressed by formatter work.

## 3. Authoritative references

| Area | Source of truth |
|---|---|
| Overall application structure and flows | [System architecture](./architecture/SYSTEM_ARCHITECTURE.md) |
| Brand tokens, typography, and UI rules | [Design system](./design/DESIGN_SYSTEM.md) |
| Formatter behavior and safety | [Component formatter specification](./formatter/COMPONENT_FORMATTER_SPEC.md) |
| HTTP endpoints and contracts | [API reference](./api/API_REFERENCE.md) |
| Auth.js, MongoDB, collections, and backend security | [Backend architecture](./backend/BACKEND_ARCHITECTURE.md) |
| Formatter workspace implementation record | [Formatter implementation plan](./plans/FORMATTER_SINGLE_WORKSPACE_IMPLEMENTATION_PLAN.md) |
| User history, testimonials, and admin feature plan | [Authentication/history/admin plan](./AUTHENTICATION-HISTORY-ADMIN-IMPLEMENTATION-PLAN.md) |

These documents are separated by responsibility. This file owns cross-product decisions and document hierarchy, not every low-level API or CSS detail.

## 4. Public landing page

The authoritative homepage strategy, full section sequence, approved messaging, layouts, layering, motion choreography, responsive behavior, theme direction and performance acceptance criteria are maintained in [the Landing Page Source of Truth](./LANDING_PAGE_SOURCE_OF_TRUTH.md). Do not create parallel landing-page plans or use class-string-only messaging as the product definition. ClassFuse formats complete JSX/TSX component source with Tailwind-aware processing inside supported static class values.

## 5. Current technology baseline

The repository currently uses:

- Next.js App Router and Route Handlers.
- React 19 and JavaScript.
- Tailwind CSS v4.
- Motion for React animations.
- Lenis for smooth scrolling.
- Auth.js v5 with JWT sessions.
- MongoDB Node.js driver and the Auth.js MongoDB adapter.
- Argon2id password hashing.
- Nodemailer with Gmail SMTP for verification and password-reset mail.
- Prettier for source formatting.
- Babel parser for JSX/TSX inspection.
- prettier-plugin-tailwindcss sorter and tailwind-merge for Tailwind-aware transformations.
- Biome for source checks and formatting.
- Node's built-in test runner.

The package manifest is the authority for exact dependency versions.

## 6. System boundary

ClassFuse remains a single Next.js application. The browser UI calls Next.js route handlers. Route handlers validate requests, enforce identity/authorization where required, call server-side repositories or formatter services, and return JSON or navigation responses.

MongoDB stores Auth.js identity records plus ClassFuse application data. The formatter does not require a signed-in user to format source; saving history and using protected workspace features do require an active account.

There is no active Supabase/PostgreSQL architecture in the current implementation. Do not use the old Supabase planning documents as implementation instructions.

## 7. Important product boundaries

### Formatter

- The /tool workspace is one complete-component formatter; JSX and TSX are parser selections, not separate tools or modes.
- JSX is selected by default. TSX accepts TypeScript syntax together with JSX.
- The source editor supplies parser-specific JSX/TSX starter examples. They demonstrate multiline Tailwind classes and Motion properties; placeholders are not preloaded source values.
- Source edits trigger formatting automatically after a 300 ms debounce through POST /api/format-component.
- Changing JSX/TSX preserves the source text, aborts and invalidates the previous request, clears stale output/diagnostics/counts, remounts both editor models, and formats the preserved source using the newly selected parser.
- TSX syntax submitted while JSX is selected receives a specific 422 instruction to switch to TSX. The original source is not discarded. Other syntax errors also preserve the source and return line/column when available.
- Safe static class/className whitespace is normalized on every successful format. Tailwind order is optional; duplicate/conflict removal is optional and only active when ordering is enabled.
- Changing either Tailwind option triggers the same complete-source formatting pipeline. Turning ordering off also turns duplicate removal off.
- The source Clear button and double-click-in-source shortcut clear the source; the next empty-source state clears output and formatting diagnostics.
- The output is a complete formatted component. Copy and explicit private-history Save actions remain available; saving history requires an authenticated user, formatting does not.

### Account platform

- Auth.js provides GitHub, Google when configured, and a Credentials provider.
- Email/password accounts use the application registration and email-verification flow.
- Application profile status and role are checked server-side.
- Admin access is never authorized from browser-provided role or user IDs.

### History and testimonials

- History is private and owner-scoped, with a five-record limit per account.
- Testimonials are private until approved and explicit attribution consent is present.
- Public testimonial responses contain only approved, consented, non-withdrawn records.

### Administration

- Admin APIs call the server-side requireAdmin guard.
- User, history, and testimonial management actions are audited where implemented.
- Admin metrics are based on profile, history, and testimonial records. Do not invent event analytics, DAU/MAU, revenue, or subscription data that the current system does not collect.

## 8. Repository ownership map

| Responsibility | Main location |
|---|---|
| Route pages and layouts | src/app |
| Shared components | src/app/components |
| Global design tokens | src/app/globals.css |
| Formatter client | src/app/tool/FormatterClient.js |
| Input and output editors | src/app/components/InputEditor.js and OutputEditor.js |
| Formatter engine | src/app/lib/formatter |
| Component formatter API | src/app/api/format-component |
| Auth.js configuration | src/auth.js |
| MongoDB connection | src/app/lib/mongodb.js |
| Auth/profile/session helpers | src/app/lib/auth |
| Email delivery | src/app/lib/email/gmail.js |
| User history repository | src/app/lib/history |
| Testimonials repository | src/app/lib/testimonials |
| Admin repositories | src/app/lib/admin |
| API route handlers | src/app/api |
| Product and engineering documentation | docs |

## 9. Engineering rules

- Inspect the actual implementation before writing or changing a contract.
- Keep UI components free of direct MongoDB access.
- Keep database access and authorization in server-only modules and route handlers.
- Do not trust browser-supplied roles, owner IDs, or moderation state.
- Validate input type, size, parser choice, and action payloads on the server.
- Do not execute user-pasted component source.
- Preserve original input on formatting failure.
- Do not return partially transformed code after parse/format failure.
- Keep private source, password hashes, raw tokens, and credentials out of public responses and logs.
- Preserve existing tests and build gates. Add tests for each new behavior rather than weakening existing checks.
- Make changes in small phases and verify Node tests, Biome, and the production build before considering a phase complete.

## 10. Current formatter implementation baseline

The integrated **final** branch contains the single-workspace formatter. Treat the [component formatter specification](./formatter/COMPONENT_FORMATTER_SPEC.md) as the detailed behavior contract and the [API reference](./api/API_REFERENCE.md) as the HTTP contract.

The primary client uses only POST /api/format-component. The separate /api/format-tailwind route remains a legacy compatibility route and is not called by the /tool workspace.

Parser changes are state transitions, not source conversions: preserve the exact input, invalidate work performed under the previous parser, reset stale output/diagnostics, and re-run formatting under the selected parser. Never rewrite TSX into JSX or clear source merely because the selected parser rejects it.

The complete formatter behavior includes the request lifecycle, parser-specific Monaco models and placeholders, automatic whitespace normalization, optional Tailwind sorting/conflict cleanup, source-preserving errors, copy/save, and history restoration. Do not change these behaviors without updating the specification, API reference, and regression tests together.
