# ClassFuse — Component Formatter Product, Brand & UX Evolution Plan

## Document Status

**Status:** Product/UX/Engineering master plan  
**Product:** ClassFuse  
**Current positioning:** Tailwind-focused cleanup utility  
**Target positioning:** React/JSX component formatter with Tailwind-aware cleanup  
**Primary objective:** Expand ClassFuse without breaking the existing Tailwind workflow, visual identity, or user expectations.

---

# 1. Executive Direction

ClassFuse currently communicates a very focused promise:

> Multiline in. One line Clean Tailwind.

The existing product is centered around multiline Tailwind classes, duplicate removal, optional Tailwind ordering, and preserving surrounding component code.

The planned formatter expansion changes the product from a **Tailwind cleanup utility** into a **component-aware formatter**, while keeping Tailwind as a core differentiator.

### Future product promise

> **Messy component in. Clean component out.**

Supporting promise:

> **Format React, JSX, imports, props, Motion, and Tailwind without changing what your component does.**

The product should not be rebranded overnight. It should evolve through controlled stages:

1. Keep current Tailwind behavior stable.
2. Add import normalization.
3. Introduce a shared formatting/width engine.
4. Add JSX attribute formatting.
5. Add JavaScript/TypeScript expression formatting where safe.
6. Combine all rules into full component formatting.
7. Update landing-page messaging and dashboard IA only after the new formatter is reliable.
8. Keep a dedicated Tailwind-only mode for existing users.

---

# 2. Product Positioning Evolution

## 2.1 Current

Current mental model:

```text
Multiline Tailwind
        ↓
ClassFuse
        ↓
Clean one-line Tailwind
```

## 2.2 Intermediate

```text
Messy React + Tailwind
        ↓
ClassFuse
        ↓
Clean React + Tailwind
```

## 2.3 Mature

```text
AI-generated component
        ↓
ClassFuse
        ↓
Readable, deterministic, Tailwind-aware component
        ↓
Developer continues building
```

### Positioning statement

> ClassFuse cleans the React components AI coding tools generate.

### Supporting message

> Format imports, JSX, Motion props, and Tailwind while preserving component behavior.

### Differentiator

> Tailwind-aware by design.

---

# 3. Brand Strategy

## 3.1 Keep the existing visual identity

Do not redesign the brand from scratch.

Preserve:

- dark developer-tool aesthetic
- near-black surfaces
- muted gray typography
- neon/lime green primary accent
- monospace technical labels
- subtle grid/background system
- terminal/editor visual language
- compact status chips
- restrained borders and glow
- strong typography hierarchy
- copy-first workflow

These are already coherent and recognizable.

## 3.2 Evolve the badge

Current:

```text
ClassFuse • TAILWIND
```

Stage 2:

```text
ClassFuse • REACT + TAILWIND
```

Stage 3:

```text
ClassFuse • COMPONENT FORMATTER
```

Do not remove “Tailwind” until component formatting is a proven core capability.

## 3.3 Evolve the tagline

Current:

> Multiline in. One line Clean Tailwind.

Intermediate:

> Multiline in. Clean React out.

Long-term:

> Messy component in. Clean component out.

Possible supporting line:

> Format imports, JSX, Motion, props, and Tailwind without changing your component's behavior.

---

# 4. Core Product Principles

Every new feature must follow these rules.

## Principle 1 — Existing Tailwind behavior remains valid

The existing Tailwind pipeline must continue to work exactly as before.

## Principle 2 — Formatting must be syntax-aware

Do not build component formatting using regex-only transformations.

Use parser/AST-based processing for JavaScript, TypeScript, JSX, and TSX.

## Principle 3 — Formatting is separate from semantic cleanup

Formatting may change:

- whitespace
- line breaks
- indentation
- compact vs multiline layout
- import presentation

Semantic cleanup should remain opt-in or separately controlled:

- Tailwind ordering
- duplicate removal
- conflict resolution

## Principle 4 — Deterministic output

Same input + same settings = same output.

## Principle 5 — Idempotent output

```text
format(format(code)) === format(code)
```

## Principle 6 — Safe failure

If the parser cannot safely understand the code:

- do not guess
- do not corrupt source
- return a useful error or preserve the original

## Principle 7 — Preserve intent

Do not silently:

- rename variables
- reorder imports
- merge imports
- remove unused code
- change component structure
- rewrite business logic
- alter Motion behavior

unless those are explicitly added as separate, opt-in features.

---

# 5. Formatter Architecture

## 5.1 Target architecture

```text
                        ClassFuse
                            |
                         Input
                            |
                         Parser
                            |
                            v
                           AST
                            |
              +-------------+-------------+
              |                           |
         Formatter                    Analyzer
              |
    +---------+----------+-----------+------------+
    |                    |           |            |
 Imports                JSX       JavaScript   Tailwind
    |                    |           |            |
 Normalize            Props       Objects      className
 Print                Tags        Arrays       cleanup
    |                    |           |
    +--------------------+-----------+
                         |
                   Layout Engine
                         |
                  width / break logic
                         |
                       Output
```

## 5.2 Shared layout engine

The most important architectural decision is to make “single line if it fits” a generic capability rather than an import-specific feature.

Concept:

```ts
canFit(singleLineRepresentation, context)
```

Decision:

```text
Generate compact representation
              ↓
          Measure width
              ↓
       +------+------+
       |             |
      fits         too long
       |             |
       v             v
  single-line    multiline
```

Use the same mechanism for:

- imports
- JSX opening tags
- JSX attributes
- object literals
- arrays
- function calls
- selected expressions

---

# 6. Feature Roadmap

## Phase 0 — Baseline and safety harness

### Goal

Freeze current behavior before adding new formatter functionality.

### Tasks

1. Identify current Tailwind parsing/cleanup path.
2. Identify current API route or formatter entry point.
3. Identify frontend request/response flow.
4. Add regression fixtures for existing behavior.
5. Record expected output for:
   - whitespace cleanup
   - duplicate removal
   - optional Tailwind ordering
   - arbitrary values
   - variants
   - selectors
   - dark mode
   - Motion className usage
6. Add idempotency test for existing formatter.

### Exit criteria

The current feature set passes exactly as it does today.

---

# 7. Phase 1 — Import Formatter

## Goal

Collapse multiline imports into one line when the generated import fits the configured width.

### Supported syntax

- named imports
- default imports
- namespace imports
- default + named imports
- default + namespace imports
- aliased imports
- side-effect imports
- `import type`
- inline `type` modifiers

### Example

Input:

```ts
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
```

Output:

```ts
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
```

### Import normalization rules

- construct output from AST data
- do not preserve arbitrary source whitespace
- do not preserve trailing comma in compact imports
- preserve aliases
- preserve type modifiers
- preserve source path
- preserve import ordering
- preserve blank lines outside the import node
- do not merge duplicate imports

### Comments

If comments are attached to import specifiers and cannot be represented safely in one line, keep the import multiline.

### Long imports

If the complete import does not fit `printWidth`, print multiline.

### Tests

Required tests:

1. normal named import
2. originally multiline named import
3. single named import
4. default import
5. default + named
6. namespace
7. alias
8. type import
9. side-effect import
10. long import
11. comment-bearing import
12. idempotency

### Exit criteria

All existing Tailwind tests pass unchanged.

---

# 8. Phase 2 — Generic JSX Opening-Tag Formatter

## Goal

Format JSX opening tags using the same layout engine as imports.

### Example

Input:

```tsx
<Image
  src={product.image}
  alt={`${product.name} with charging case`}
  width={1397}
  height={1482}
  sizes="(max-width: 1024px) 480px, 400px"
  className="h-full w-auto object-contain p-4"
/>
```

Compact output when it fits:

```tsx
<Image src={product.image} alt={`${product.name} with charging case`} width={1397} height={1482} sizes="(max-width: 1024px) 480px, 400px" className="h-full w-auto object-contain p-4" />
```

Multiline fallback when it does not:

```tsx
<Image
  src={product.image}
  alt={`${product.name} with charging case`}
  width={1397}
  height={1482}
  sizes="(max-width: 1024px) 480px, 400px"
  className="h-full w-auto object-contain p-4"
/>
```

### Important

Do not create a special `ImageFormatter`, `MotionFormatter`, `ButtonFormatter`, etc.

All JSX elements should use the same JSX opening-tag printer.

---

# 9. Phase 3 — Motion and JSX Props

Motion should be handled naturally by the JSX formatter.

Example:

```tsx
<motion.div
  {...rowMotion(show(1))}
  className="flex items-center"
>
```

may compact to:

```tsx
<motion.div {...rowMotion(show(1))} className="flex items-center">
```

when it fits.

Do not special-case `motion.div`.

AST sees the same thing:

```text
JSXElement
  -> JSXOpeningElement
      -> name = motion.div
      -> attributes = [...]
```

Therefore this automatically supports:

- motion.div
- motion.span
- motion.section
- motion.button
- motion.article
- other JSX component names

### Motion safety

Formatting must not change:

- prop names
- prop values
- spread props
- animation objects
- variants
- transition values
- event handlers

Only layout changes.

---

# 10. Phase 4 — JavaScript / TypeScript Expression Formatting

## Goal

Support common expressions contained inside JSX and component source.

Examples:

```tsx
style={isStatic ? undefined : { scale: cardScale }}
```

Object:

```ts
{
  initial: { opacity: 0, y: 8 },
  animate: visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 },
  transition: { duration: 0.2, ease: easeOut },
}
```

### Initial scope

Support safe formatting for:

- object literals
- arrays
- function calls
- arrow-function bodies
- conditional expressions
- member expressions
- template literals

### Do not alter semantics

No:

- constant folding
- variable renaming
- code optimization
- logic reordering

---

# 11. Phase 5 — Tailwind Integration

This is where the existing ClassFuse engine remains the specialized Tailwind layer.

## Tailwind formatting should operate on:

```text
JSXAttribute[className]
```

not on the entire source string.

### Example

Input:

```tsx
className="
  flex
  items-center
  justify-between
  gap-4
"
```

Output:

```tsx
className="flex items-center justify-between gap-4"
```

### Existing features remain available

- whitespace cleanup
- duplicate removal
- optional Tailwind ordering
- conflict handling where already supported
- arbitrary values
- responsive variants
- dark mode
- selectors
- states

### Critical rule

Component formatting and Tailwind ordering are separate concerns.

Suggested settings:

```text
Formatting
  ✓ Compact imports
  ✓ Format JSX
  ✓ Format expressions

Tailwind
  ✓ Clean whitespace
  ✓ Remove duplicates
  ○ Apply Tailwind order
```

---

# 12. Phase 6 — Full Component Formatter

At this stage, ClassFuse can accept a full `.jsx`, `.tsx`, `.js`, or `.ts` source unit where supported.

Pipeline:

```text
Paste component
      ↓
Parse
      ↓
AST
      ↓
Import formatting
      ↓
JavaScript formatting
      ↓
JSX formatting
      ↓
Tailwind cleanup
      ↓
Layout engine
      ↓
Output
```

### Expected result

A generated component can contain:

- multiline imports
- multiline JSX attributes
- multiline Tailwind
- Motion elements
- nested objects
- function arguments

and ClassFuse can normalize all safe formatting decisions consistently.

---

# 13. Layout Engine Specification

A universal layout engine is required.

## Settings

Suggested default:

```ts
{
  printWidth: 100,
  tabWidth: 2,
  useTabs: false
}
```

These should be implementation defaults, not necessarily exposed in the UI on day one.

## Node strategy

Each printable node should attempt:

1. compact representation
2. width measurement
3. fallback representation

### Pseudocode

```ts
function printNode(node, context) {
  const compact = printCompact(node, context);

  if (fits(compact, context)) {
    return compact;
  }

  return printExpanded(node, context);
}
```

### Indentation must be included

Measure:

```text
current indentation + generated content
```

not just generated content.

---

# 14. Comment Strategy

Comments are a safety boundary.

Rules:

- preserve comments
- do not silently delete them
- do not move them arbitrarily
- if compact formatting cannot preserve them safely, use multiline formatting
- comments should remain attached to the same semantic region where possible

This should be explicitly tested before shipping full-component formatting.

---

# 15. Dashboard UX — Current to Future

## Current

The existing dashboard is centered on:

```text
Multi-line
    ↓
One-line
```

plus Tailwind-order and duplicate controls.

## Future dashboard

Introduce modes:

```text
[ Component ] [ Tailwind only ]
```

### Component mode

Two-panel editor:

```text
┌─────────────────────────────┬─────────────────────────────┐
│ MESSY COMPONENT             │ FORMATTED COMPONENT         │
│                             │                             │
│ Paste React / JSX / TSX     │ Clean deterministic output  │
│                             │                             │
└─────────────────────────────┴─────────────────────────────┘
```

### Controls

```text
Formatting
[✓] Compact imports
[✓] Format JSX attributes
[✓] Format expressions

Tailwind
[✓] Clean whitespace
[✓] Remove duplicates
[ ] Tailwind order
```

Do not expose every internal setting initially.

Prefer sensible defaults.

---

# 16. “What Changed?” Result Panel

Add a lightweight summary after formatting:

```text
CLASSFUSE RESULT

✓ 7 imports normalized
✓ 14 className values cleaned
✓ 9 JSX tags compacted
✓ 3 long prop lists reformatted
✓ 6 duplicate utilities removed
```

This is not merely decorative.

It communicates that:

- the input was parsed
- changes were intentional
- the tool is deterministic
- formatting and cleanup are distinguishable

---

# 17. Landing Page Evolution

## Phase A — Before formatter launch

Keep the current Tailwind landing page.

Do not market unshipped component formatting.

## Phase B — Feature ready but early

Add a new section without replacing the hero.

Suggested section:

### “Your AI coding agent did the hard part.”

Copy:

> AI coding tools can generate complete React components fast.  
> The formatting handoff is where things get messy.  
> ClassFuse cleans the component before you continue.

Visual:

```text
AI GENERATED COMPONENT
          ↓
      CLASSFUSE
          ↓
CLEAN COMPONENT
```

Show:

- imports
- JSX
- Tailwind
- Motion props

## Phase C — Mature component formatter

Update hero to:

### Hero headline

> Messy component in. Clean component out.

### Supporting copy

> Format React, JSX, Motion, imports, and Tailwind without changing what your component does.

### Primary CTA

> Format a component →

### Secondary CTA

> Clean Tailwind only →

---

# 18. Future Landing Page Information Architecture

Recommended order:

## Section 1 — Hero

Message:

> Clean the React components AI coding tools generate.

Visual:

Before / After component formatting.

## Section 2 — How it works

```text
01 Paste
02 Parse
03 Format
04 Clean
05 Copy
```

## Section 3 — What gets cleaned

Six cards:

1. Imports
2. JSX
3. Props
4. Tailwind
5. Motion
6. Components

## Section 4 — AI handoff

Show a complete AI-generated component going through ClassFuse.

## Section 5 — Tailwind intelligence

Retain the existing Tailwind-specific strengths.

## Section 6 — Safety

Explain:

- formatting only
- no semantic rewriting
- component-safe
- deterministic output
- Tailwind-aware

## Section 7 — Interactive before/after

Use actual code instead of decorative fake snippets.

## Section 8 — FAQ

Update questions for the larger formatter.

## Section 9 — Final CTA

> Clean the next component.

---

# 19. Landing Page Visual System

Keep:

### Background

- near-black base
- subtle grid
- extremely low-contrast gradients
- no noisy visual effects

### Primary accent

- neon/lime green

### Secondary accent

- restrained yellow/olive highlight

### Typography

- strong sans-serif for headings
- monospace for labels, code, metrics

### Surfaces

- black/dark charcoal panels
- thin borders
- very soft green edge accents for “clean/result” states

### Code panels

Use a terminal/editor metaphor:

```text
● ● ●  component.tsx
```

Before panel:

- muted gray
- slightly chaotic spacing

After panel:

- cleaner typography
- subtle green status indicator

---

# 20. Motion Design System for the New Landing Page

Motion should communicate transformation, not decoration.

## Existing philosophy

The current site uses scroll-driven storytelling and progressive reveal.

Keep that.

## New motion language

### 1. Parse

Input code visually separates into structured blocks.

### 2. Format

Blocks align into clean lines.

### 3. Clean

Tailwind classes consolidate.

### 4. Result

Final component locks into place.

### Motion timing

Suggested system:

```text
micro interaction: 120–180ms
row reveal: 180–240ms
connector/relation: 200–280ms
result emphasis: 300–450ms
major section transition: 500–700ms
```

Use easing consistently.

### Do not over-animate

Avoid:

- bouncing code
- excessive particle effects
- constant background movement
- animations that slow reading

The product is a developer utility. Motion should make the transformation understandable.

---

# 21. Suggested Hero Animation

A strong future hero could show:

```text
MESSY COMPONENT
   |
   | parsing
   v
IMPORTS     ─────────┐
JSX         ─────────┤
TAILWIND    ─────────┤
MOTION      ─────────┘
   |
   v
CLASSFUSE
   |
   v
CLEAN COMPONENT
```

Implementation idea:

- code starts slightly scattered
- import lines align
- JSX props align
- Tailwind collapses
- final component becomes a clean code block

This animation should be 5–8 seconds and loop gently.

---

# 22. Dashboard Motion

Use motion sparingly.

When the result updates:

1. output panel status changes to “Formatting”
2. result content fades/updates
3. result status changes to “Ready”
4. summary counters increment or appear

Example:

```text
Formatting...
      ↓
✓ 7 imports
✓ 14 className values
✓ 9 JSX tags
```

Avoid fake loading delays if formatting is actually instantaneous.

---

# 23. Content Voice

The current voice is strong: technical, direct, restrained.

Keep it.

## Use

- “Clean.”
- “Format.”
- “Preserve.”
- “Component-safe.”
- “Tailwind-aware.”
- “Ready to copy.”
- “Your code stays yours.”

## Avoid

- “AI-powered magic”
- “Revolutionary”
- “10x your development”
- “supercharge your workflow”
- generic SaaS language

ClassFuse should feel like a sharp developer utility, not an AI marketing site.

---

# 24. Content Migration Map

| Existing content | Future direction |
|---|---|
| “Turn scattered classes into clean Tailwind.” | “Turn messy components into clean React.” |
| “Multiline in. One line Clean Tailwind.” | “Messy component in. Clean component out.” |
| “Paste multiline Tailwind classes.” | “Paste React, JSX, or Tailwind.” |
| “Clean the className. Keep the component.” | “Clean the component. Keep the behavior.” |
| “Tailwind order” | Keep as an optional Tailwind control |
| “Remove duplicates” | Keep under Tailwind cleanup |
| “Component-safe” | Promote to a core product promise |
| “Tailwind-aware” | Keep as a differentiator |
| “AI coding agent” | Promote to core acquisition story |

---

# 25. Compatibility Strategy

Existing users must be protected.

## Tailwind-only mode remains

Current workflow:

```text
Tailwind input
    ↓
existing engine
    ↓
existing output
```

Must continue.

## Component mode is additive

New workflow:

```text
Component input
    ↓
new parser/formatter path
    ↓
existing Tailwind engine for className
    ↓
component output
```

Do not replace the existing Tailwind implementation with the new parser unless there is a concrete technical reason.

---

# 26. API Strategy

If ClassFuse already has a formatter API, reuse the existing public endpoint where practical.

Conceptually:

```http
POST /api/format
```

Request:

```json
{
  "code": "...",
  "mode": "component",
  "options": {
    "tailwindOrder": false,
    "removeDuplicates": true
  }
}
```

Possible Tailwind-only request:

```json
{
  "code": "...",
  "mode": "tailwind",
  "options": {
    "tailwindOrder": true,
    "removeDuplicates": true
  }
}
```

The exact endpoint shape should match the current codebase rather than introducing an unnecessary breaking API.

---

# 27. Feature Flags

For safe rollout, use an internal flag:

```ts
componentFormattingEnabled
```

Then:

```text
false → existing ClassFuse behavior
true  → component formatter available
```

This allows:

- local development
- staging validation
- beta users
- gradual production rollout

---

# 28. Testing Strategy

Testing is part of the product feature, not a final cleanup task.

## Regression suite

Every current ClassFuse example must be a snapshot/regression test.

## Import suite

Cover all supported import types.

## JSX suite

Cover:

- simple element
- multiple attributes
- spread props
- expressions
- self-closing tags
- nested children

## Tailwind suite

Cover existing behavior unchanged.

## Motion suite

Cover:

- motion.div
- animation props
- transition props
- spread Motion props
- styles
- variants

## Comment suite

Cover:

- comments before imports
- comments inside multiline structures
- comments next to props
- comments inside expressions

## Invalid syntax

Formatter must fail safely.

## Idempotency

Every major fixture should pass:

```ts
expect(format(format(input))).toBe(format(input));
```

---

# 29. Golden Test Fixture

Use a real representative component as a long-term fixture.

The supplied ProductComparison component is an ideal fixture because it contains:

- multiline imports
- Tailwind className strings
- dynamic className expressions
- Motion components
- Motion props
- object literals
- arrays
- conditional expressions
- nested JSX
- comments
- images
- hooks
- scroll animations

The fixture should be checked after every major formatter change.

---

# 30. Rollout Plan

## Release 1

- existing Tailwind mode unchanged
- import formatting hidden behind feature flag
- tests added

## Release 2

- component mode available
- imports + JSX tags
- no aggressive expression rewriting

## Release 3

- Tailwind integration inside component mode
- result summary

## Release 4

- Motion/JS expressions
- stronger full-component support

## Release 5

- landing-page positioning update
- dashboard redesign
- new demo
- new FAQ

Only update the primary brand promise after the formatter is stable.

---

# 31. Metrics to Watch

After release, monitor:

- number of component-mode uses
- formatting failures
- invalid-output reports
- repeat usage
- copy rate
- Tailwind-only vs Component-mode usage
- average input size
- average formatting latency
- percentage of formatted code accepted without manual edits

A particularly useful signal is:

> How often does a user copy the formatted component?

That is stronger than raw page views.

---

# 32. Future Features Enabled by This Architecture

Once the component formatter exists, future additions become possible without changing the core brand.

Potential additions:

- import sorting (opt-in)
- organize imports
- className conflict visualization
- Tailwind class diff
- format-on-paste
- keyboard shortcut
- shareable formatting links
- VS Code extension
- CLI
- file upload / project formatting
- git pre-commit integration
- format-on-save
- “explain changes”
- formatting presets
- team style configuration

These should not be implemented as part of the initial component-formatting milestone.

---

# 33. Future Navigation / Product Structure

Eventually:

```text
ClassFuse
│
├── Formatter
│   ├── Component
│   └── Tailwind
│
├── Playground
│
├── Docs
│
└── Changelog
```

Keep navigation minimal.

The homepage should still push users directly to the formatter.

---

# 34. Pricing / Commercial Packaging

This feature expansion creates a clearer basis for monetization, but pricing should not be tied to a single formatting feature before usage is understood.

A sensible product structure is:

## Free

- Tailwind formatter
- limited component formatting
- standard print width
- browser-based use
- copy result

## Pro

- larger components
- batch formatting
- saved presets
- advanced formatter settings
- project/file support
- history
- integrations

## Team / Developer

- shared formatting presets
- team configuration
- CLI/editor integration
- higher limits
- usage analytics

The exact pricing should be decided after observing actual usage and infrastructure cost.

---

# 35. Implementation Support Model

For an implementation project, there are two practical models.

## One-time implementation plan

Best when the goal is to get the feature designed and implemented cleanly.

Deliverables:

- architecture
- formatter contracts
- implementation sequence
- regression tests
- migration plan
- UX changes
- landing-page content plan
- launch checklist

This is the preferred model for the initial build.

## Small ongoing support model

Useful after the first release for:

- fixing edge cases
- adding parser support
- adding new JSX patterns
- regression maintenance
- landing page updates
- dashboard refinements
- documentation updates

A lightweight support arrangement can be based on a small monthly budget or a small per-change budget, depending on how frequently changes are expected.

No specific price is assumed here; the correct amount depends on whether support is limited to planning/review or includes actual repository implementation, testing, deployment, and maintenance.

---

# 36. Recommended “One-Time + Small Support” Approach

For ClassFuse specifically, a good structure would be:

### Phase A — One-time build

Complete the architectural/formatter foundation and initial component mode.

### Phase B — Small support window

For a short period after release:

- review bugs
- handle edge cases
- verify production behavior
- refine UI copy
- adjust landing-page messaging based on actual usage

### Phase C — Optional maintenance

Only continue support if the product is actively receiving users/traffic and the formatter needs ongoing compatibility work.

This avoids turning the project into an unnecessarily large recurring cost.

---

# 37. Definition of Done

The component-formatting initiative is complete when:

### Engineering

- imports format correctly
- JSX formats correctly
- Motion remains semantically unchanged
- Tailwind behavior remains intact
- comments are preserved safely
- long structures fall back to multiline
- invalid syntax fails safely
- formatting is idempotent
- existing tests remain green

### UX

- component mode is understandable within seconds
- Tailwind mode still works as before
- result changes are explainable
- copy workflow remains fast
- settings do not overwhelm users

### Brand

- “React + Tailwind” positioning is clear
- Tailwind remains a differentiator
- component formatting is presented as the product expansion
- AI handoff is a prominent story
- “component-safe” remains a core promise

### Landing page

- hero updated only after feature maturity
- new component demo exists
- feature sections explain imports / JSX / Motion / Tailwind
- FAQ reflects new scope
- CTA clearly differentiates Component and Tailwind workflows

---

# 38. Final Product Direction

ClassFuse should evolve from:

```text
A Tailwind cleanup tool
```

into:

```text
A React component formatter
         +
Tailwind-aware cleanup engine
```

The long-term product story is:

```text
AI creates the component.
ClassFuse cleans the handoff.
You keep building.
```

That is the central narrative that should guide the engineering architecture, dashboard, landing page, motion system, copy, and future product roadmap.
