# ClassFuse — Safe Component Formatter Implementation & Regression Plan

## 0. Purpose

This document is the implementation blueprint for expanding the existing ClassFuse formatter from its current Tailwind-focused behavior into a safe, AST-aware React/JavaScript/TypeScript component formatter.

The central requirement is:

> **Implement exactly one new feature at a time, test that feature against the existing ClassFuse behavior immediately, and only continue when the existing functionality is proven unchanged.**

The new formatter must never replace the current Tailwind pipeline in one large rewrite.

---

# 1. Current ClassFuse Functionality

The current system is a Tailwind formatter.

The current flow is:

```text
Formatter UI
    ↓
normalizeClasses()
    ↓
if Tailwind ordering enabled
    ↓
sortTailwindClasses()
    ↓
POST /api/format-tailwind
    ↓
formatMarkup()
    ↓
formatClassValue()
    ↓
Tailwind sorter
    ↓
optional twMerge()
    ↓
JSON result
    ↓
OutputEditor
```

## Existing responsibilities

### `normalizeClasses()`

Normalizes a Tailwind class string:

```ts
input
  .trim()
  .replace(/\s+/g, " ");
```

This behavior must remain unchanged for Tailwind mode.

### `sortTailwindClasses()`

Client-side wrapper that calls:

```text
/api/format-tailwind
```

and returns:

```ts
{
  output: string;
  removedCount: number;
}
```

This API contract must remain compatible with the existing dashboard.

### Existing API

The existing API:

```text
POST /api/format-tailwind
```

currently accepts Tailwind-oriented data and uses:

- Tailwind sorter
- `twMerge`
- current class/className extraction
- existing response structure

This route must remain operational and behaviorally equivalent.

### Existing dashboard

The current dashboard has:

- input state
- Tailwind normalization
- optional Tailwind ordering
- optional duplicate/conflict removal
- debounced API calls
- output state
- copy behavior
- result metrics

These behaviors must not regress.

---

# 2. New Product Capability

The new feature is a **component formatter**.

It should support source containing:

- JavaScript
- TypeScript
- JSX
- TSX
- React components
- Next.js components
- Motion components

The formatter should understand:

```text
Imports
JSX
JSX attributes
Motion elements
Motion props
Objects
Arrays
Functions / expressions
Tailwind className values
```

The new formatter must make **local formatting decisions**, not flatten the entire file into one line.

---

# 3. Core Formatting Rule

Every new formatting construct follows:

```text
Parse AST node
    ↓
Construct canonical compact representation
    ↓
Check safety / comments / structure
    ↓
Measure rendered width
    ↓
Does compact form fit?
      /        \
    yes        no
     |          |
     v          v
 single-line  multiline
```

The formatter must account for indentation:

```ts
const totalWidth =
  currentIndent.length + candidate.length;
```

Then:

```ts
const fits =
  totalWidth <= printWidth;
```

This decision mechanism must eventually be shared by:

- imports
- JSX opening tags
- JSX attributes
- objects
- arrays
- calls
- expressions

---

# 4. Critical Definition: “Single Line” Does Not Mean “Whole Element One Line”

This is a hard requirement.

For:

```tsx
<motion.div
  initial={{ opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
  className="flex items-center"
>
  <PriceRow source={amazon} />
</motion.div>
```

the formatter may compact the opening tag:

```tsx
<motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center">
  <PriceRow source={amazon} />
</motion.div>
```

if it fits.

But it must not automatically collapse the entire element to:

```tsx
<motion.div ...><PriceRow source={amazon} /></motion.div>
```

unless a later, explicitly defined JSX child-layout rule says that the complete element is safely compactable.

The first component formatter should format **opening tags independently from children**.

---

# 5. Motion Handling Rule

Do not create a Motion-specific formatter.

These:

```tsx
<motion.div />
<motion.span />
<motion.section />
<motion.button />
```

are JSX elements.

The generic JSX formatter handles them.

This means Motion support comes automatically from the JSX AST printer.

The formatter must preserve:

- Motion props
- spread props
- animation values
- transition values
- variants
- styles
- event handlers

Only layout may change.

---

# 6. Tailwind Integration Rule

The existing Tailwind formatter becomes the specialist for `className` values.

The component pipeline must eventually be:

```text
JSXAttribute(className)
        ↓
extract safe class value
        ↓
existing Tailwind formatter
        ↓
formatted class value
        ↓
write value back into AST
```

Do not replace the existing Tailwind formatter with a new Tailwind implementation.

Do not make the component formatter call the existing HTTP API for every className value.

Instead, extract the existing server-side Tailwind logic into a reusable internal function.

---

# 7. Safety Principle

The component formatter is a formatter, not a code transformation engine.

It must not automatically:

- reorder imports
- merge imports
- delete imports
- remove unused imports
- rename variables
- change function behavior
- evaluate expressions
- rewrite Motion values
- change JSX element names
- change attribute names
- change module paths
- delete comments
- alter string contents
- perform semantic refactors

The only semantic-related behavior that already exists is the explicit Tailwind duplicate/conflict cleanup option. That existing option must be preserved and remain controlled by its current setting.

---

# 8. Implementation Strategy

The implementation is divided into independent vertical slices.

For every slice:

```text
1. Add code
2. Add unit tests
3. Add fixture/snapshot
4. Run existing Tailwind tests
5. Run existing API tests
6. Run existing UI/integration tests
7. Run new feature tests
8. Verify idempotency
9. Verify no change to old output
10. Only then start next feature
```

A phase is not complete merely because its new tests pass.

It is complete only when the old functionality also passes.

---

# 9. Phase 0 — Freeze Current Functionality

## Goal

Create a regression baseline before changing formatter architecture.

## Step 0.1 — Record current Tailwind behavior

Test:

```text
plain class string
multiline class string
className="..."
class="..."
multiple attributes
Tailwind order disabled
Tailwind order enabled
duplicate/conflict removal disabled
duplicate/conflict removal enabled
arbitrary values
responsive variants
dark mode
selectors
Motion className
empty input
whitespace input
invalid input
large input
```

## Step 0.2 — Save golden fixtures

Suggested structure:

```text
tests/
  fixtures/
    existing/
    tailwind/
    imports/
    jsx/
    expressions/
    full-components/
```

Each fixture should have:

```text
input
expected output
```

## Step 0.3 — Add idempotency

For existing Tailwind fixtures:

```ts
const once = format(input);
const twice = format(once);

expect(twice).toBe(once);
```

## Step 0.4 — Establish API contract tests

Existing:

```text
POST /api/format-tailwind
```

must return exactly the fields the current dashboard expects.

### Exit criteria

Nothing new is shipped yet.

All existing behavior has a baseline.

---

# 10. Phase 1 — Extract Existing Tailwind Engine

## Goal

Make the current Tailwind logic reusable without changing its behavior.

## Current logic to preserve

The current server implementation already performs:

1. normalization
2. Tailwind sorting
3. optional `twMerge`
4. removed-count calculation

Extract that core behavior into a server-side function such as:

```ts
formatTailwindValue(input, {
  sorter,
  removeDuplicates,
})
```

Return:

```ts
{
  output: string,
  removedCount: number,
}
```

## Important

Do not change:

- sorter configuration
- Tailwind stylesheet path
- `preserveWhitespace`
- `preserveDuplicates`
- `twMerge` usage
- current response behavior

## Refactor test

After extraction:

```text
old API input
    ↓
new internal service
    ↓
same output
```

### Exit criteria

All current Tailwind tests produce identical results before and after the refactor.

Only then continue.

---

# 11. Phase 2 — Add Component Parser Foundation

## Goal

Introduce AST parsing without changing the current Tailwind path.

The parser must support the project's required syntax:

```text
JS
JSX
TS
TSX
```

Use the parser already present in the repository if suitable.

Do not introduce a second parser unnecessarily.

## New internal API

Conceptually:

```ts
parseComponent(source)
```

returns an AST.

## Test

Give the parser:

- valid JSX
- valid TSX
- imports
- JSX
- Motion
- objects
- arrays
- functions

Verify that parsing succeeds.

Do not print or modify code yet.

### Regression requirement

Existing Tailwind mode remains completely untouched.

---

# 12. Phase 3 — Shared Layout Engine

## Goal

Build the generic compact-vs-multiline decision utility.

Suggested API:

```ts
fitsSingleLine(candidate, {
  currentIndent,
  printWidth,
})
```

or:

```ts
layoutChoice({
  compact,
  multiline,
  context,
})
```

## Tests

Boundary tests:

1. exactly at print width
2. one character under
3. one character over
4. indentation causes overflow
5. nested indentation causes overflow

Example:

```ts
expect(
  fitsSingleLine("abc", {
    currentIndent: "",
    printWidth: 3,
  })
).toBe(true);
```

### Regression requirement

No existing formatter behavior changes.

---

# 13. Phase 4 — Import Formatter

## Goal

First visible component-formatting feature.

### Input

```ts
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
```

### Compact output

```ts
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
```

if it fits.

### Multiline output

If it does not fit:

```ts
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
```

### Supported

- named imports
- default imports
- default + named
- namespace imports
- default + namespace
- aliases
- side-effect imports
- `import type`
- inline `type` specifiers where parser supports them

### Do not implement

- import sorting
- merging
- duplicate removal
- unused-import removal

## Comments

If collapsing would damage comment placement:

```text
keep multiline
```

Do not lose comments to achieve compactness.

## Tests

Add all import cases.

Then run:

```text
all existing Tailwind tests
all existing API tests
all existing UI tests
import tests
idempotency
```

### Exit criteria

Existing ClassFuse behavior is unchanged and import feature passes.

---

# 14. Phase 5 — Add Component API

Only after Phase 4 is green.

Add:

```text
POST /api/format-component
```

Input:

```json
{
  "code": "...",
  "removeDuplicates": false
}
```

Output:

```json
{
  "output": "...",
  "changes": {
    "imports": 2
  }
}
```

The response may begin with only:

```json
{
  "output": "..."
}
```

and expand later.

Do not change:

```text
/api/format-tailwind
```

for this phase.

---

# 15. Phase 6 — Add Client Component Formatter

Create a sibling to the current Tailwind client utility.

Conceptually:

```ts
formatComponent(code, options)
```

It calls:

```text
/api/format-component
```

The existing:

```ts
sortTailwindClasses()
```

remains untouched.

Add tests for:

- successful response
- empty input
- failed response
- malformed response
- output fallback

---

# 16. Phase 7 — Add Dashboard Mode Without Rewriting Current Mode

Add:

```ts
type FormatMode =
  | "tailwind"
  | "component";
```

Default:

```ts
"tailwind"
```

Current Tailwind mode must use the existing path.

New Component mode uses:

```text
input
 ↓
formatComponent()
 ↓
component output
```

Do not combine all state into one large effect yet.

Keep:

```text
Tailwind state
```

and:

```text
Component state
```

separate during migration.

---

# 17. Phase 8 — JSX Opening Tag Formatter

## Goal

Format the opening element only.

Example:

```tsx
<Image
  src={product.image}
  alt={`${product.name} with charging case`}
  width={1397}
  height={1482}
  sizes="..."
  className="..."
/>
```

Compact if it fits:

```tsx
<Image src={product.image} alt={`${product.name} with charging case`} width={1397} height={1482} sizes="..." className="..." />
```

Otherwise:

```tsx
<Image
  src={product.image}
  alt={`${product.name} with charging case`}
  width={1397}
  height={1482}
  sizes="..."
  className="..."
/>
```

## Do not collapse children

This phase only formats:

```text
JSXOpeningElement
```

not the whole:

```text
JSXElement
```

### Tests

- one prop
- two props
- many props
- self-closing
- opening + children
- long tag
- nested indentation

Then run all old tests.

---

# 18. Phase 9 — JSX Attribute Formatter

## Goal

Format attributes while preserving their value/expression.

Support:

```tsx
className="..."
className={expression}
style={expression}
width={1397}
aria-label="..."
{...props}
```

## Rule

The JSX printer owns attribute layout.

The expression printer owns the content of `{...}`.

This prevents syntax conflicts.

### Tests

- string attribute
- expression attribute
- numeric expression
- boolean attribute
- spread attribute
- mixed attributes
- comments if supported by parser

Then run full regression.

---

# 19. Phase 10 — Motion Support Through Generic JSX

No separate Motion formatter.

Example:

```tsx
<motion.div
  {...rowMotion(show(1))}
  className="flex items-center"
>
```

may become:

```tsx
<motion.div {...rowMotion(show(1))} className="flex items-center">
```

if it fits.

If it does not:

```tsx
<motion.div
  {...rowMotion(show(1))}
  className="flex items-center"
>
```

The formatter must preserve:

```text
spread expression
attribute order
Motion prop names
Motion values
```

### Tests

- motion.div
- motion.section
- motion.span
- Motion spread prop
- Motion animation prop
- Motion transition prop
- Motion style prop
- long Motion opening tag

Then run all old tests.

---

# 20. Phase 11 — Connect JSX `className` to Existing Tailwind Engine

This is the key integration milestone.

For static:

```tsx
className="
  flex
  items-center
  gap-4
"
```

the AST-aware formatter extracts only the class value and calls:

```ts
formatTailwindValue(...)
```

Result:

```tsx
className="flex items-center gap-4"
```

The existing Tailwind engine is reused.

## Important

Do not call `/api/format-tailwind` from the component server formatter for every class.

Call the reusable internal Tailwind service directly.

This avoids unnecessary internal HTTP calls.

---

# 21. Phase 12 — Dynamic `className`

Implement gradually.

## First

Quoted/string forms:

```tsx
className="..."
```

## Then

Simple expression:

```tsx
className={"..."}
```

## Then

Template literals:

```tsx
className={`foo bar ${condition ? "baz" : ""}`}
```

Only normalize safe static sections.

Never flatten or rewrite the JavaScript expression.

## Later

Support patterns such as:

```tsx
className={cn(
  "flex",
  condition && "hidden",
  error && "text-red-500"
)}
```

This should be a separate later milestone because it requires more semantic analysis.

---

# 22. Phase 13 — Object Formatter

Start with object literals used in:

- Motion props
- style
- configuration objects
- helper functions

Small object:

```ts
{ opacity: 1, y: 0 }
```

Long object:

```ts
{
  opacity: 1,
  y: 0,
  scale: cardScale,
}
```

Use the same layout engine.

Never:

- evaluate expressions
- sort properties
- rename properties

---

# 23. Phase 14 — Array Formatter

Same compact/break logic.

Compact:

```ts
[0, 1, 2]
```

Multiline:

```ts
[
  "context",
  "amazon",
  "flipkart",
  "better-price",
  "savings",
]
```

Do not reorder array elements.

---

# 24. Phase 15 — Function / Call / Conditional Expressions

Add only the expressions required by real fixtures first.

Examples:

```ts
foo(a, b)
```

```ts
someLongFunction(
  firstArgument,
  secondArgument,
  thirdArgument,
)
```

Conditional:

```ts
visible
  ? { opacity: 1, y: 0 }
  : { opacity: 0, y: 8 }
```

Keep semantics unchanged.

Do not attempt a complete general-purpose formatter for every JavaScript construct in the first release.

---

# 25. Phase 16 — JSX Children / Component Structure

Only after opening tags and expressions are stable.

The formatter now needs to preserve the structure:

```tsx
<motion.div>
  <PriceRow />
  <Connector />
</motion.div>
```

Rules should include:

- parent/child indentation
- adjacent sibling formatting
- text nodes
- fragments
- nested JSX
- conditional JSX
- map expressions

Do not automatically compact all children.

A multiline component may remain multiline even when the opening tag fits.

---

# 26. Phase 17 — Comments

Comments are a safety boundary.

Rules:

- preserve comments
- do not delete comments
- do not move comments unnecessarily
- comments can force multiline layout
- comments may prevent compact representation

Test:

```tsx
// comment
<motion.div ... />
```

and:

```tsx
<motion.div
  foo="bar" // comment
/>
```

according to what the parser represents safely.

---

# 27. Phase 18 — Full Component Recursive Formatter

At this point the formatter can walk:

```text
Program
 ├─ directives
 ├─ imports
 ├─ variables
 ├─ functions/components
 │   ├─ expressions
 │   ├─ objects
 │   ├─ arrays
 │   └─ JSX
 │       ├─ opening tag
 │       ├─ attributes
 │       │   └─ className → existing Tailwind engine
 │       ├─ children
 │       └─ closing tag
 └─ exports
```

This is the final component formatter.

---

# 28. Phase 19 — Real Component Golden Fixture

Use the actual ProductComparison component as the main fixture.

It contains:

- multiline imports
- `motion`
- `motion.div`
- helper functions
- objects
- arrays
- conditional expressions
- className strings
- dynamic className
- JSX props
- Image
- nested components
- comments

The expected output should be reviewed manually once.

After approval, it becomes a golden snapshot.

Every formatter change runs it.

---

# 29. Phase 20 — Test Existing Functionality After Every Feature

This is the most important operational rule.

After implementing:

```text
Import feature
```

run:

```text
✓ existing Tailwind unit tests
✓ existing Tailwind API tests
✓ existing dashboard tests
✓ import tests
```

After JSX:

```text
✓ all previous
✓ JSX tests
```

After Motion:

```text
✓ all previous
✓ Motion tests
```

After objects:

```text
✓ all previous
✓ object tests
```

And so on.

Never batch five new formatter features and test at the end.

That makes regressions difficult to isolate.

---

# 30. Regression Gates

Every feature has a gate.

## Gate A — Existing Tailwind unchanged

```text
all existing tests green
```

## Gate B — New feature green

```text
new feature tests green
```

## Gate C — Idempotency

```ts
format(format(input)) === format(input)
```

## Gate D — Error safety

Invalid input does not produce corrupted output.

## Gate E — Real component

Golden fixture output is correct.

Only then move to the next phase.

---

# 31. API Compatibility Rules

Keep:

```text
POST /api/format-tailwind
```

for existing Tailwind mode.

Add:

```text
POST /api/format-component
```

for component mode.

Do not break the existing frontend contract.

If a future unified endpoint is eventually desirable, introduce it only after both implementations are stable.

---

# 32. Dashboard Compatibility

Default mode:

```text
Tailwind
```

Existing users should see the same behavior.

New mode:

```text
Component
```

should expose component formatting without removing Tailwind mode.

Conceptually:

```text
[ Tailwind ] [ Component ]
```

### Tailwind mode

Existing:

- class count
- Tailwind order
- remove duplicates
- existing output behavior

### Component mode

New:

- formatted component
- formatter status
- change summary
- copy result

Do not force Tailwind controls into Component mode unless they are relevant.

---

# 33. Component Result Summary

Later, Component mode can report:

```text
ClassFuse result

✓ 3 imports normalized
✓ 8 JSX opening tags formatted
✓ 11 className values cleaned
✓ 4 object expressions compacted
```

These metrics are optional UI metadata.

They must not affect actual formatting.

---

# 34. Feature Flag Strategy

During development:

```ts
componentFormattingEnabled: false
```

for the general public.

Development/staging:

```ts
componentFormattingEnabled: true
```

After:

- regression suite
- real component validation
- performance validation
- error validation

the feature can become the default.

---

# 35. Performance Requirements

Existing Tailwind mode already debounces input.

Component mode should use similar behavior.

Suggested:

```text
input
 ↓
200ms debounce
 ↓
format request
```

Cancel stale requests when input changes.

Do not introduce artificial loading delays.

The UI should show a loading state only while real work is happening.

---

# 36. Security / Safety Requirements

Do not execute user code.

The formatter must only:

```text
parse
analyze AST
construct output
```

It must not:

- evaluate user expressions
- execute imports
- execute functions
- run components
- load user modules

Tailwind configuration may be loaded as already required by the current server-side formatter, but user component code itself must remain inert data.

---

# 37. Final File-Level Architecture

The exact filenames should follow the existing repository, but the target responsibilities are:

```text
app/
  api/
    format-tailwind/
      route.ts              ← existing behavior

    format-component/
      route.ts              ← new component API

  lib/
    formatTailwindClasses.ts
      normalizeClasses()
      sortTailwindClasses()

    formatter/
      parser/
        parseComponent.ts

      layout/
        fitsSingleLine.ts
        context.ts

      component/
        formatComponent.ts
        formatImport.ts
        formatJsx.ts
        formatJsxAttribute.ts
        formatExpression.ts
        formatObject.ts
        formatArray.ts

      tailwind/
        formatTailwindValue.ts
        getSorter.ts
```

If equivalent files already exist, extend them instead of creating duplicate utilities.

---

# 38. Final Implementation Sequence

The actual development order is:

```text
00  Baseline existing Tailwind tests
 ↓
01  Extract reusable Tailwind service
 ↓
02  Verify Tailwind output unchanged
 ↓
03  Add AST parser
 ↓
04  Add shared printWidth engine
 ↓
05  Implement imports
 ↓
06  Test imports + ALL existing tests
 ↓
07  Add component API
 ↓
08  Add formatComponent client utility
 ↓
09  Add Component dashboard mode
 ↓
10  Implement JSX opening tags
 ↓
11  Test JSX + ALL previous tests
 ↓
12  Implement JSX attributes
 ↓
13  Connect static className to Tailwind service
 ↓
14  Test Tailwind-in-component + ALL previous tests
 ↓
15  Add Motion through generic JSX support
 ↓
16  Add object formatter
 ↓
17  Add array formatter
 ↓
18  Add basic expression formatter
 ↓
19  Add JSX child/layout rules
 ↓
20  Add dynamic className support
 ↓
21  Add comments/edge cases
 ↓
22  Run golden full-component fixture
 ↓
23  Run idempotency suite
 ↓
24  Run full regression suite
 ↓
25  Performance/error validation
 ↓
26  Enable component mode for production
 ↓
27  Only then update landing page/dashboard branding
```

---

# 39. Definition of Done

The feature is complete only when:

### Existing functionality

- Tailwind-only mode behaves exactly as before.
- Existing API remains compatible.
- Existing dashboard controls remain functional.
- Existing Tailwind ordering remains correct.
- Existing duplicate/conflict cleanup remains correct.

### Component formatting

- JS/TS/JSX/TSX parses safely.
- Multiline imports collapse when they fit.
- Long imports remain multiline.
- JSX opening tags compact when they fit.
- JSX opening tags remain multiline when necessary.
- Motion elements use generic JSX formatting.
- Motion props are preserved.
- Spread props remain valid.
- Objects compact only when appropriate.
- Arrays compact only when appropriate.
- Expressions preserve semantics.
- `className` uses the existing Tailwind engine.
- Comments are preserved.
- Child JSX structure is not destroyed.
- Formatting is idempotent.

### Regression

For every feature:

```text
new feature test: PASS
existing tests: PASS
golden component: PASS
idempotency: PASS
invalid input safety: PASS
```

---

# 40. Final Engineering Principle

The final ClassFuse formatter should behave like this:

```text
                 SOURCE CODE
                      ↓
                  PARSE AST
                      ↓
              UNDERSTAND STRUCTURE
                      ↓
        ┌─────────────┼──────────────┐
        │             │              │
      Import         JSX        JavaScript
        │             │              │
        │        ┌────┴────┐       ┌─┴────┐
        │        │         │       │      │
     compact   opening   attrs   object  array
     /break     tag        │
                            ↓
                       className
                            ↓
                  EXISTING TAILWIND
                       ENGINE
                            ↓
                  compact / multiline
                            ↓
                         OUTPUT
```

The goal is **not** “everything single-line.”

The goal is:

> **Every syntactic unit gets the smallest safe readable representation, and every new feature is introduced without changing the behavior of the existing ClassFuse Tailwind formatter.**

That principle should remain the acceptance standard for the entire implementation.
