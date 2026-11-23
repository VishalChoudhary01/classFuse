# ClassFuse

**Messy component in. Clean component out.**

ClassFuse formats complete React component source with JSX/TSX-aware layout and Tailwind-aware class cleanup. It is built for developers working with React, Next.js, Motion, and Tailwind CSS.

## What ClassFuse formats

- Imports and import declarations (safe declarations compact to one line).
- JavaScript/JSX and TypeScript/TSX source layout.
- JSX opening tags, attributes, expressions, and component structure.
- Static Tailwind class and className values.
- Safe static portions of template-literal className values, while preserving dynamic expressions.
- Optional Tailwind utility ordering and conflict/duplicate removal inside supported static class values.

ClassFuse preserves component functions, hooks, hook order, Motion properties, handlers, props, expressions, and JSX children. It formats source; it does not execute the component.

## Core workflow

~~~text
Paste complete component source
          |
          v
     Choose JSX / TSX
          |
          v
   Format complete source
          |
          v
   Review and copy output
          |
          v
   Optionally save to history
~~~

## Current capabilities

- Complete-source formatting through the component formatter API.
- JSX and TSX parser selection.
- Syntax-aware inspection using Babel.
- Full-source formatting using Prettier.
- Safe import compaction without import reordering.
- Multiline static class/className whitespace normalization.
- Template-literal static segment normalization without evaluating or moving dynamic expressions.
- Optional Tailwind order and conflict removal through the existing Tailwind sorter and tailwind-merge.
- Copy, clear, and private saved history.
- Email/password, GitHub, and Google authentication when configured.
- User testimonials with explicit attribution consent and administrator moderation.
- Protected admin overview, user management, global history, and testimonial moderation.
- Light/dark themes and responsive layouts.

Dynamic class expressions such as conditional branches, variable references, and cn()/clsx() helper calls are preserved in the current formatter MVP rather than guessed or evaluated.

## Technology

- Next.js App Router
- React 19
- JavaScript
- Tailwind CSS v4
- Motion for React
- Lenis
- Prettier
- Babel parser
- prettier-plugin-tailwindcss sorter
- tailwind-merge
- Auth.js v5
- MongoDB
- Argon2id
- Nodemailer / Gmail SMTP
- Biome

See package.json for exact installed versions.

## Getting started

Clone the repository, install dependencies, and start Next.js:

~~~bash
npm install
npm run dev
~~~

Open http://localhost:3000.

Run project checks:

~~~bash
npm test
npx biome check src
npm run build
~~~

Authentication and saved workspace features require the server environment variables documented in the backend reference. Basic formatting is designed to remain independent of database and authentication availability.

## Documentation

Start with the [documentation index](docs/README.md).

Key references:

- [Project source of truth](docs/CLASSFUSE_SOURCE_OF_TRUTH.md)
- [System architecture](docs/architecture/SYSTEM_ARCHITECTURE.md)
- [Design system](docs/design/DESIGN_SYSTEM.md)
- [Component formatter specification](docs/formatter/COMPONENT_FORMATTER_SPEC.md)
- [API reference](docs/api/API_REFERENCE.md)
- [Backend architecture](docs/backend/BACKEND_ARCHITECTURE.md)
- [Single-workspace formatter implementation plan](docs/plans/FORMATTER_SINGLE_WORKSPACE_IMPLEMENTATION_PLAN.md)
- [Authentication, history, and admin plan](docs/AUTHENTICATION-HISTORY-ADMIN-IMPLEMENTATION-PLAN.md)

## Product principles

- Preserve behavior; change presentation and whitespace only where specified.
- Never execute pasted source.
- Prefer AST-aware transformations over regex parsing of complete source.
- Keep dynamic values intact when their runtime meaning cannot be determined safely.
- Preserve user input on errors.
- Keep history private and user-owned.
- Enforce admin access on the server.
- Keep the formatter usable without requiring an account.

## License

Add the project's chosen license before distributing the code publicly.
