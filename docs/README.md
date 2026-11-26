# ClassFuse documentation

This folder contains the maintained product and engineering documentation. Start with the project source of truth, then open the domain reference that matches the work.

## Start here

1. **[ClassFuse source of truth](./CLASSFUSE_SOURCE_OF_TRUTH.md)** — current product direction, authoritative decisions, repository conventions, and links to the domain references.
2. **[System architecture](./architecture/SYSTEM_ARCHITECTURE.md)** — application boundaries, component request flow, auth/history/testimonial/admin flows, and source ownership.
3. **[Design system](./design/DESIGN_SYSTEM.md)** — real color tokens, typography, surfaces, layout, motion, and responsive rules.
4. **[Component formatter specification](./formatter/COMPONENT_FORMATTER_SPEC.md)** — single-workspace JSX/TSX formatting behavior and safety rules.
5. **[API reference](./api/API_REFERENCE.md)** — implemented HTTP endpoints, request/response contracts, and access requirements.
6. **[Backend architecture](./backend/BACKEND_ARCHITECTURE.md)** — Auth.js, MongoDB, collections, email, session enforcement, and repository services.

7. **[Landing page source of truth](./LANDING_PAGE_SOURCE_OF_TRUTH.md)** — complete homepage positioning, section order, final copy, layout/layering, motion choreography, themes and performance contract.

## Implementation plans

- **[Single-workspace formatter implementation plan](./plans/FORMATTER_SINGLE_WORKSPACE_IMPLEMENTATION_PLAN.md)** — the next UI/state/history simplification, with phase gates.
- **[Static class-value formatting and deduplication plan](./plans/STATIC_CLASS_VALUE_FORMATTING_PLAN.md)** — expected outputs, template-literal and quoted-string coverage, regression tests, implementation phases, and non-breaking acceptance criteria.
- **[Authentication, history, and admin implementation plan](./AUTHENTICATION-HISTORY-ADMIN-IMPLEMENTATION-PLAN.md)** — the dedicated plan for those platform features.

## Documentation rules

- The source-of-truth file records product-wide decisions and points to the current domain references.
- Domain references own detailed rules for their areas. Do not copy entire sections between documents.
- The API reference describes routes that exist in the repository. Proposed endpoints must be clearly labeled as proposed.
- The backend reference describes the MongoDB + Auth.js implementation. Old Supabase/PostgreSQL designs are not applicable.
- The formatter specification describes the agreed single-workspace target. Its status distinguishes the current branch state from work still to implement.
- An implementation plan is not a second architecture source of truth. When code changes, update the relevant domain reference and then update the plan status.
- When a decision changes, update the owning document and this index if its destination changes.

## Historical documents

Several older planning files were removed from the active documentation set because they repeated one another or described Supabase, PostgreSQL, or a separate Tailwind formatter mode that is no longer the product direction. Do not recreate those documents as active guidance. Current decisions are captured in the references above.
