# ClassFuse Component Formatter
## Architecture, safety, regression, and implementation specification

**Status:** Planning specification  
**Version:** 1.0  
**Repository:** VishalChoudhary01/classFuse  
**Target branch:** feature/admin-page  
**Scope:** Add complete React/JSX/TSX component formatting while preserving the existing Tailwind-only formatter.

> **Hard rule: the existing Tailwind formatter is a protected, working path. Component formatting is additive. Do not replace, rewrite, or silently change current Tailwind behavior.**

This document is based on the current repository code and the existing safe-component formatter plan. It is the implementation source of truth for this feature. The existing broader plan remains useful for product direction, but this document defines the repository-aligned implementation strategy.

---

## 1. Product outcome

ClassFuse currently normalizes multiline Tailwind class strings and can optionally apply Tailwind ordering and conflict removal. The next capability allows users to paste a complete React component or source file and receive consistently formatted code.

The component formatter must:

1. Keep the complete component/source file.
2. Preserve program behavior and component structure.
3. Preserve imports, hooks, functions, variables, nested expressions, JSX attributes, spread props, Motion props, event handlers, and children.
4. Compact multiline Tailwind class content inside supported class/className values.
5. Put each safe import declaration on one physical line by default.
6. Format JSX opening tags and attributes according to a print-width rule.
7. Never move class strings outside their original JSX attribute or template literal.
8. Leave unsupported dynamic expressions unchanged rather than guessing.
9. Produce deterministic and idempotent output.
10. Keep every existing Tailwind-only feature and interaction working exactly as it does today.

Product promise:

> **Clean the component. Keep the behavior.**

---

## 2. Current repository implementation — regression baseline

### 2.1 Formatter UI

Primary file: `src/app/tool/FormatterClient.js`

The current page uses:

- FormatterDraftProvider for input and Tailwind settings.
- InputEditor for source entry and clear behavior.
- OutputEditor for output, Tailwind controls, copy, and save-history actions.
- normalizeClasses() for immediate whitespace normalization.
- sortTailwindClasses() for optional server-side Tailwind ordering.
- A 200 ms debounce before the sorting API request.
- Copy-to-clipboard feedback and CopyToast.
- Saved-history quota, save action, and feedback.
- A class count derived from current Tailwind output.

These responsibilities must remain in the original Tailwind mode.

### 2.2 Current client normalizer

File: `src/app/lib/formatTailwindClasses.js`

Current behavior:

- Plain Tailwind text is trimmed and whitespace is collapsed to one space.
- Markup-like input is recognized using isMarkupSource().
- Static quoted class and className attributes are compacted only inside the quoted value.
- Source surrounding a static attribute remains as supplied.
- Dynamic JSX expressions are deliberately left untouched.
- The current regex is intentionally narrow; it is not a parser for complete JavaScript/JSX source.

Do not repurpose normalizeClasses() to process complete components. Component mode must use a separate AST-aware path.

### 2.3 Current Tailwind API

File: `src/app/api/format-tailwind/route.js`

Request:

~~~json
{
  "classes": "source text or markup",
  "removeDuplicates": false
}
~~~

Response:

~~~json
{
  "output": "formatted result",
  "removedCount": 0
}
~~~

The route currently:

1. Creates a Tailwind sorter using prettier-plugin-tailwindcss/sorter.
2. Uses src/app/globals.css as the Tailwind v4 stylesheet.
3. Sets preserveWhitespace to false.
4. Sets preserveDuplicates to true so sorting does not own duplicate removal.
5. Normalizes individual class values.
6. Applies Tailwind ordering.
7. Runs twMerge() only when the existing duplicate-removal option is enabled.
8. Returns removedCount.

This route and response contract must remain compatible. Do not turn it into a component formatter endpoint.

### 2.4 Existing tests and scripts

- Existing tests: src/app/lib/formatTailwindClasses.test.mjs
- Test runner: node --test
- Package script: npm test
- Static checks: npx biome check src
- Production build: npm run build

Current tests cover plain strings, static class attributes, Motion markup preservation, dynamic expressions left untouched, markup without static classes, markup detection, and non-string input.

Before implementation, capture the current test/build baseline and add golden fixtures for existing Tailwind-only output. Do not change existing expected output just to make the new feature pass.

### 2.5 Relevant installed dependencies

The current package already includes Prettier, prettier-plugin-tailwindcss, tailwind-merge, and Tailwind CSS v4.

The current package lock does not list @babel/parser as a direct or locked dependency. If Babel AST inspection is selected, add it as an explicit direct dependency and commit the lockfile change. Do not rely on an undeclared transitive dependency.

---

## 3. Exact missing behavior — className template literals

The current formatter intentionally processes static quoted attributes only. It does not parse JSX expressions. Therefore multiline class content in a template literal is not currently compacted.

### 3.1 Required example

Input:

~~~jsx
<motion.div
  className={`
    relative
    flex
    items-center
    gap-4
    ${isActive ? "bg-lime-500" : "bg-zinc-900"}
    rounded-xl
  `}
  initial={{ opacity: 0, y: 12 }}
  animate={{ opacity: 1, y: 0 }}
>
  {children}
</motion.div>
~~~

Expected style:

~~~jsx
<motion.div className={`relative flex items-center gap-4 ${isActive ? "bg-lime-500" : "bg-zinc-900"} rounded-xl`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
  {children}
</motion.div>
~~~

The exact opening-tag wrapping depends on print width. The invariant is that static Tailwind text is compacted inside the original template literal, while the interpolation and surrounding component remain in place.

### 3.2 Non-negotiable template-literal rules

- Keep the className expression on the same element.
- Keep the original template-literal delimiters.
- Keep every interpolation marker and expression in its original position and order.
- Do not pull a conditional string out of an interpolation.
- Do not hoist classes into variables.
- Do not convert the template into a quoted string, array, cn() call, or concatenation.
- Do not move classes outside the original class/className attribute.
- Do not reorder dynamic expressions.
- Do not evaluate conditions, functions, hooks, or variables.
- Only normalize safe static text segments (TemplateElement/quasis) belonging to a JSX class or className attribute.
- Preserve a separator at an interpolation boundary when the source has a separator there. Do not invent or remove a token boundary.
- Trim only outer whitespace of the complete template value where safe.
- If escape sequences or unsupported quasi syntax cannot be normalized safely, leave the quasi or attribute unchanged and report it as skipped. Never corrupt source to force a one-line result.

Preservation example:

Input:

~~~jsx
className={`
  flex
  items-center
  ${isOpen ? "block" : "hidden"}
  gap-3
`}
~~~

Output:

~~~jsx
className={`flex items-center ${isOpen ? "block" : "hidden"} gap-3`}
~~~

String literals inside the interpolation remain part of that expression. They must not be extracted or merged into surrounding static class text.

---

## 4. Explicit formatting rules

### 4.1 Imports — one physical line per declaration

This is a first-class user requirement.

Input:

~~~js
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
~~~

Output:

~~~js
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
~~~

Rules:

- Each import declaration occupies one physical line by default.
- Do not combine separate import declarations.
- Do not reorder imports.
- Do not add, remove, or rename specifiers.
- Preserve specifier order, default imports, named imports, namespace imports, aliases, type-only imports, side-effect imports, source module string, and semicolon.
- This one-line import rule is a deliberate exception to normal printWidth; a long import should still be one line if it can be represented safely.
- If comments or unsupported import attributes/assertions make compaction unsafe, preserve comments and original structure rather than dropping or relocating them. Report the import as skipped where diagnostics permit.
- Never use a global whitespace regex on imports. It can change module strings, comments, or syntax.

These forms must remain semantically identical:

~~~js
import React, { memo as memoComponent, useState } from "react";
import * as Motion from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import "some-library/styles.css";
~~~

### 4.2 JSX opening tags and attributes

- Use syntax-aware formatting, not regex-only tag handling.
- Preserve tag names, attribute names, and attribute order.
- Preserve boolean attributes, quoted strings, expression containers, numeric expressions, and spread attributes.
- Compact a complete opening/self-closing tag when it fits the configured width.
- If the opening tag does not fit, wrap attributes cleanly.
- A class string or compacted template value itself must remain one line.
- Do not collapse the entire component element and its children just because its opening tag fits.

Example compact opening tag:

~~~jsx
<motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
  <PriceRow source={amazon} />
</motion.div>
~~~

Long opening tags can wrap while preserving children:

~~~jsx
<motion.div
  {...rowMotion(show(1))}
  initial={{ opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
  className="relative flex items-center justify-between gap-4 rounded-xl"
>
  <PriceRow source={amazon} />
</motion.div>
~~~

### 4.3 JavaScript and TypeScript source

Use a real syntax-aware formatter for the entire source unit. It may normalize layout and whitespace in imports, declarations, functions, arrow functions, hooks, objects, arrays, calls, conditional expressions, JSX, and TS/TSX syntax selected by the user.

It must not change:

- function or variable names;
- hook call order or dependency arrays;
- component logic or return values;
- condition order or expression operands;
- array or object property order;
- imports, exports, or module paths;
- event handler behavior;
- Motion animation values;
- component names;
- prop names or values.

Formatting is not refactoring, optimization, lint fixing, or code generation.

### 4.4 Motion support

Do not build a separate Motion formatter. Motion elements are JSX elements and should pass through the same JSX formatter.

Preserve:

- motion.div, motion.section, motion.button, and other Motion tags;
- initial, animate, exit, whileInView, whileHover, and whileTap;
- transition, variants, viewport, layout, and style;
- spread props;
- callbacks and event handlers;
- hooks including useScroll, useTransform, and useMotionValueEvent.

### 4.5 Dynamic class expression MVP support matrix

| JSX class/className value | MVP behavior |
|---|---|
| className="multiline static classes" | Compact static text; optionally use existing Tailwind sort/merge |
| class='multiline static classes' | Same |
| className={"multiline static classes"} | Compact the static string literal |
| className={template literal} | Compact safe static template text |
| Template with interpolation | Compact static quasis; preserve interpolation exactly |
| className={condition ? "a" : "b"} | Preserve dynamic expression in MVP |
| className={classes} | Preserve |
| className={cn(...)} | Preserve in MVP |
| className={clsx(...)} | Preserve in MVP |
| Ordinary JavaScript template literal outside JSX class attrs | Preserve; never treat as Tailwind |
| Template in data-*, style, title, aria-*, or non-class attr | Preserve |

Helper-aware support for cn, clsx, or configured class helper functions is a later milestone. Do not include it in the first implementation slice.

---

## 5. Recommended architecture

### 5.1 Additive two-mode product

Keep the current mode as the default:

~~~text
Tailwind mode (default)
  Input
   -> existing normalizeClasses()
   -> optional existing sortTailwindClasses()
   -> existing /api/format-tailwind
   -> existing output/copy/history UI

Component mode
  Complete source
   -> validate request + language selection
   -> AST parse and source-range inspection
   -> inspect JSX class/className attributes
   -> normalize safe static class text and template quasis
   -> optionally call existing Tailwind service for those safe segments
   -> format whole source with Prettier
   -> compact safe import declarations to one physical line
   -> re-parse and validate final output
   -> return complete component source
~~~

Do not route component source through normalizeClasses() as though the whole component were a Tailwind string.

### 5.2 Use existing formatter infrastructure

Recommended responsibility split:

1. **Prettier:** already installed; use its public format() API for standard JS/JSX/TS/TSX source formatting.
2. **Babel parser:** add @babel/parser as an explicit direct dependency for AST inspection and source ranges. Do not rely on an undeclared transitive dependency.
3. **Existing Tailwind service:** extract current sorter + twMerge logic into a reusable server-only function without changing its output.
4. **Source-range edits:** patch only targeted, verified class/template segments and safe imports. Apply edits from end to start so offsets remain valid. Do not build a replacement AST printer.
5. **Validation parser:** parse final output again. If formatting fails or final output cannot be parsed, return a structured error and no partially transformed source.

Do not use regular expressions to parse JSX, JavaScript, TypeScript, imports, template literals, or nested expressions.

### 5.3 Why a hybrid parser/printer approach

The requirement is not to write a new general-purpose JavaScript formatter. Prettier already exists in the repository and understands JS, JSX, TS, and TSX layout. ClassFuse-specific logic is narrow:

- identify JSX class/className attributes accurately;
- normalize only static class text and safe template-literal quasis;
- optionally pass those static segments through the current Tailwind engine;
- keep each safe import declaration on one line.

This limits custom formatting code and reduces the risk of damaging hooks, nested expressions, Motion props, and JSX children.

### 5.4 Parser selection

The component mode must explicitly handle at least JavaScript with JSX and TypeScript with TSX.

Provide a simple source-language selector or reliable parser/extension selection. Do not rely on a fragile heuristic that guesses TSX from arbitrary text.

The request identifies parser mode as jsx or tsx. Default to JSX/JavaScript; TSX is selected by the user. Plain JS/TS support may share the same underlying paths without exposing a separate UI option initially.

### 5.5 Prettier defaults

Start with deterministic defaults and validate against real fixtures:

~~~js
{
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: false,
  trailingComma: "all",
  singleAttributePerLine: false,
  bracketSameLine: false
}
~~~

Import declarations follow the separate one-line rule in Section 4.1. Static Tailwind class text and supported template quasis remain on one line even when the surrounding tag wraps.

Do not enable prettier-plugin-tailwindcss as an always-on full-source plugin if it would reorder classes while the user has disabled Tailwind ordering. The current Tailwind sorter remains the source of truth for the optional ordering setting.

---

## 6. Reusable Tailwind service extraction

Before component formatting can call the current Tailwind logic internally, extract it from src/app/api/format-tailwind/route.js into a server-only module, for example:

**src/app/lib/formatter/tailwind-service.js**

Suggested contract:

~~~js
formatTailwindValue(value, {
  sorter,
  removeDuplicates,
})
~~~

Returns:

~~~js
{
  output: string,
  removedCount: number
}
~~~

Requirements:

- Keep createSorter() configuration identical.
- Keep stylesheet path ./src/app/globals.css.
- Keep preserveWhitespace: false.
- Keep preserveDuplicates: true.
- Keep exact twMerge() behavior.
- Keep existing class-count and removed-count semantics.
- Do not create an internal HTTP request from component formatting to /api/format-tailwind.
- Keep /api/format-tailwind request/response compatibility.
- Preserve current empty-input behavior.
- Use shared tests to prove extracted output equals old route output for every existing Tailwind fixture.

The component formatter calls this internal service only for safe static class strings or safe static template quasis.

### 6.1 Dynamic template segments and Tailwind ordering

When a template contains interpolation, each static quasi is an independent known segment.

The formatter may normalize each static segment and, when Tailwind ordering is enabled, sort each static segment independently.

Do not combine classes from either side of an interpolation to sort or merge across that expression. Runtime values and ordering are unknown. Do not evaluate the interpolation.

When duplicate removal is enabled, twMerge may operate within one individual static segment only. It must not infer conflicts across dynamic interpolation boundaries.

---

## 7. Component formatter API

Add a new endpoint:

**POST /api/format-component**

Do not change the existing Tailwind route into a mode-switching endpoint.

### 7.1 Request

~~~json
{
  "code": "complete component source",
  "parser": "jsx",
  "sortEnabled": false,
  "removeDuplicates": false
}
~~~

Rules:

- code must be a string.
- parser must be an allowed enum (jsx or tsx).
- removeDuplicates is effective only when sortEnabled is true, matching current behavior.
- Set a documented source-character limit and enforce request byte size separately.
- Reject malformed JSON, wrong types, unsupported parser values, and oversized input before formatting.
- Never execute source code.

### 7.2 Successful response

~~~json
{
  "output": "complete formatted component source",
  "removedCount": 0,
  "changes": {
    "importsCompacted": 2,
    "classAttributesCompacted": 4,
    "templateLiteralsCompacted": 1,
    "staticClassSegmentsSorted": 0,
    "duplicatesRemoved": 0
  }
}
~~~

Change counters are diagnostic and must count actual edits, not intended edits.

### 7.3 Error response

Use a stable code and useful message. Example:

~~~json
{
  "code": "INVALID_COMPONENT_SYNTAX",
  "error": "The component source could not be parsed.",
  "line": 12,
  "column": 8
}
~~~

Other expected codes: INVALID_REQUEST, SOURCE_TOO_LARGE, UNSUPPORTED_PARSER, INVALID_COMPONENT_SYNTAX, and COMPONENT_FORMAT_FAILED.

Do not return partially transformed code if parsing, printing, or validation fails.

---

## 8. Dashboard integration without regression

### 8.1 Modes

Add a mode selector:

~~~text
[ Tailwind ] [ Component ]
~~~

Tailwind remains the default.

### 8.2 Preserve Tailwind mode unchanged

When Tailwind mode is selected:

- Keep the same normalizeClasses() behavior.
- Keep the same API call and response contract.
- Keep the 200 ms debounce.
- Keep the Tailwind ordering toggle.
- Keep duplicate/conflict removal and its dependency on sorting.
- Keep existing output metrics.
- Keep copy/toast and clear behavior.
- Keep history save/quota/feedback.
- Keep current formatter draft behavior.

Do not change output of existing Tailwind fixtures.

### 8.3 Component mode behavior

- Reuse current input/output workspace where practical.
- Add a clear JSX/TSX parser selector.
- Send original full source to /api/format-component, not the result of normalizeClasses().
- Keep component-mode pending/error state separate from Tailwind sorting state.
- Debounce formatting to avoid a request for every keystroke.
- Show specific parser/formatting errors; do not show stale output as successful.
- Keep copy/clear interactions available.
- Keep component-mode sortEnabled and removeDuplicates options explicit and separate from formatting itself.
- Disable copy/save when no successful component output exists.
- Do not let Tailwind-only state or API requests process complete component source.

### 8.4 Metrics

Do not use the current output.split(/\\s+/) word count as the component's Tailwind class count. Component mode should receive actual counts from AST-extracted class attributes/quasis. Tailwind mode retains its current count behavior.

### 8.5 Saved history

Saved history persists original input, formatted output, and a limited options object. Component mode must be backward-compatible:

- Add a mode discriminator (tailwind or component) in options metadata.
- Add selected parser (jsx or tsx) for component records.
- Retain current five-record quota and owner-only access.
- Treat legacy records without a mode as Tailwind.
- Keep history preview/detail/copy/delete working.
- Do not let the history API count all whitespace-separated component source words as Tailwind utilities.
- Persist actual extracted class counts and removed count for component records, with server-side validation.

Do not change history quota or authorization as part of this feature.

---

## 9. Implementation phases and mandatory exit gates

Implement one vertical slice at a time. Do not combine phases into one large change.

### Phase 0 — Baseline capture

- Run existing Node tests.
- Run full Biome check.
- Run production build.
- Capture golden input/output fixtures for existing Tailwind behavior.
- Record API contract and dashboard behavior.
- Add current-normalizer idempotency coverage where applicable.

**Exit gate:** Existing test/build baseline recorded. No product behavior changed.

### Phase 1 — Extract Tailwind service

- Move sorter creation and format-value logic into reusable server module.
- Make the existing API call the shared service.
- Preserve every existing response field.
- Add direct service tests and API contract tests.
- Compare old fixture output byte-for-byte.

**Exit gate:** Every existing Tailwind fixture and API contract is unchanged.

### Phase 2 — Add AST inspection foundation

- Add @babel/parser explicitly.
- Parse JSX and TSX in strict/no-error-recovery mode.
- Walk JSX attributes and identify only class and className.
- Capture safe source ranges for string literals and template quasis.
- Do not print/format source yet.
- Add parser fixtures for JSX, TSX, Motion, hooks, objects, arrays, comments, and nested JSX.

**Exit gate:** Parser inspection works; no existing Tailwind source path has changed.

### Phase 3 — Normalize static class values and template literals

Implement whitespace compaction only.

Cover:

- quoted class/className attributes;
- className={"..."};
- className with a template literal;
- template literal without interpolation;
- template literal with one or multiple interpolations;
- leading/trailing whitespace;
- whitespace around interpolation boundaries;
- tabs, CRLF, and LF;
- escapes and unsupported cases;
- nested JSX.

Patch only literal value/quasi source ranges. Do not regenerate the whole AST or touch expression nodes.

**Exit gate:** Static classes compact correctly; all interpolations, functions, hooks, Motion props, and attributes remain intact; idempotency passes.

### Phase 4 — Add source formatting and import compaction

- Use Prettier's public API for full JS/JSX/TS/TSX formatting.
- Keep settings deterministic.
- Add safe AST-aware import compaction.
- Force one physical line per import declaration when safe, including long imports.
- Preserve import order, specifier order, aliases, default/namespace/named/type imports, module strings, semicolons, and comments.
- Preserve multiline layout when comments or unsupported import attributes cannot safely be compacted.
- Keep JSX opening-tag wrapping dependent on print width.
- Keep class strings/quasis on one line.
- Do not compact whole JSX trees or remove children/newlines arbitrarily.

**Exit gate:** Import and JSX fixtures pass; output reparses; all previous Tailwind fixtures pass.

### Phase 5 — Integrate existing Tailwind sorter into component source

- Sorting disabled: compact safe static Tailwind text only.
- Sorting enabled: sort safe static strings/quasis using extracted current Tailwind service.
- Duplicate removal enabled: use current twMerge only within individual safe static segments.
- Never cross interpolation boundaries.
- Keep dynamic conditional expressions and cn()/clsx() calls unchanged in MVP.

**Exit gate:** Sorting off/on is correct; duplicate counts are accurate; no dynamic expression is changed.

### Phase 6 — Add component endpoint

- Add POST /api/format-component.
- Validate request shape and size.
- Return complete formatted source and diagnostics.
- Return useful parser errors with location.
- Ensure user code is never executed.
- Keep /api/format-tailwind unchanged.

**Exit gate:** API tests cover success, empty input, invalid syntax, unsupported parser, oversized input, malformed request, sorting on/off, and errors.

### Phase 7 — Add dashboard mode

- Add Tailwind/Component selector; Tailwind remains default.
- Keep separate mode-specific output/error/loading state.
- Reuse existing editor/copy/clear components without changing Tailwind default view.
- Add JSX/TSX parser selector.
- Wire component options and actual class metrics.
- Keep copy and saved-history behavior.
- Add mode-aware history options.

**Exit gate:** Tailwind regression tests and manual checks remain unchanged; component mode can paste, format, inspect, copy, clear, and save a full component.

### Phase 8 — Full component golden fixture and regression

Create a representative component fixture containing multiline/aliased imports, default/named/type imports, React hooks, functions and arrow functions, conditionals, nested objects/arrays, Motion components/props, JSX spread attributes, static quoted className, template-literal className with multiple interpolation expressions, nested components/children, event handlers/comments, and responsive/dark/arbitrary/selector/variant Tailwind classes.

Review expected output manually and keep it as a permanent golden fixture.

**Exit gate:** Golden output is correct and idempotent. The entire existing Tailwind regression suite remains green.

### Phase 9 — Documentation and rollout

- Update formatter source-of-truth documentation.
- Document supported syntax and unsupported dynamic patterns.
- Document API contract and component-mode controls.
- Keep Component mode clearly additive/beta until edge cases are validated.
- Do not update the landing-page headline or brand promise until full-component output is proven stable.

---

## 10. Test matrix

### 10.1 Tailwind regression

Test existing behavior byte-for-byte:

- plain multiline string;
- blank input;
- non-string input;
- static class attribute;
- static className attribute;
- multiple class attributes;
- Motion opening tag with static className;
- markup without static class;
- dynamic JSX expression unchanged in Tailwind-only mode;
- sorting disabled/enabled;
- duplicate removal disabled/enabled;
- arbitrary values;
- responsive variants;
- dark variants;
- arbitrary selectors;
- large input;
- malformed/non-markup text.

### 10.2 Import tests

Test named/default/default+named/namespace/alias/type-only/inline-type/side-effect imports, multiple declarations, long specifier lists, comments, module source strings with spaces/escapes, and import attributes/assertions if supported.

Assert one declaration per line where safe, no order changes, no specifier changes, and no module-path changes.

### 10.3 Class/template tests

Test quoted class/className, className string expression, single-line template, multiline template without interpolation, multiline template with one/multiple interpolations, whitespace before/after interpolation, no whitespace at an interpolation boundary, conditional and function-call interpolations, escaped content, empty template, non-literal className expressions, template in a non-class attribute, and ordinary JavaScript templates outside JSX.

Assert that no class text is moved out of the template or its original attribute.

### 10.4 Full component preservation

Include imports/exports, function declarations, arrow functions, hooks and call order, object/array values and order, conditionals, event handlers, refs, data/aria attributes, spread props, Motion props/variants, children/nested JSX, comments, and strings unrelated to className.

Parse both original and formatted output and compare relevant AST structure/semantic invariants, ignoring source locations and formatting-only fields. Do not rely only on string snapshots.

### 10.5 Global invariants

Every component fixture must satisfy:

~~~js
format(format(source)) === format(source)
~~~

Also verify:

- final output parses successfully;
- errors never return partial transformed output;
- same input/options produce identical output;
- no code is evaluated;
- no import or attribute is lost;
- no dynamic expression is reordered;
- no class text is hoisted/extracted;
- existing Tailwind fixtures remain byte-for-byte unchanged.

---

## 11. Explicit non-goals for first release

Do not include in the first component-mode milestone:

- import sorting/organizing;
- merging duplicate imports;
- unused import removal;
- variable/function renaming;
- code optimization/refactoring;
- TypeScript type inference;
- executing/evaluating code;
- changing hook order/dependency arrays;
- rewriting Motion configuration;
- class extraction from arbitrary cn()/clsx() calls;
- semantic branch extraction from conditional class expressions;
- sorting classes across template interpolation boundaries;
- rewriting components into different structures;
- formatting CSS files or arbitrary project folders;
- file upload/batch formatting;
- CLI/editor integrations;
- changing existing Tailwind endpoint/defaults;
- changing branding/landing-page positioning before the new mode is reliable.

---

## 12. Safety, errors, and operational requirements

- Do not execute pasted component code.
- Do not use eval, Function, dynamic imports, or runtime rendering of user source.
- Parse source text only.
- Enforce body-size limits before expensive parsing.
- Reject invalid parser options and malformed requests.
- Do not return partial transformation after parse/print failure.
- Return line/column where available.
- Preserve the user's original input after failures.
- Do not present stale output as successful.
- Keep component formatting server-side to reuse current Tailwind sorter and avoid shipping server-only dependencies into the browser bundle.
- Cache sorter initialization as current implementation does.
- Do not log pasted source code; log error category/name and safe request metadata only.

---

## 13. Definition of done

### Existing product

- Tailwind remains the default mode.
- Existing Tailwind normalization output is unchanged.
- Existing Tailwind ordering is unchanged.
- Existing duplicate/conflict removal is unchanged.
- Existing copy, clear, debounce, history quota/save, and toast interactions remain.
- Existing API request/response remains compatible.
- Existing tests/build remain green.

### Component mode

- Full JSX/TSX source can be pasted.
- Imports are one physical line each where safe.
- Static multiline class/className values are compacted.
- Static portions of template-literal className values are compacted around, not through, interpolation expressions.
- The template literal remains in its original className attribute.
- Functions, hooks, props, Motion values, handlers, and JSX children remain present and in order.
- Long opening tags wrap cleanly; class strings themselves remain one line.
- Unsupported dynamic expressions remain unchanged.
- Syntax errors show useful diagnostics and never output corrupted code.
- Formatting is deterministic and idempotent.
- Component-mode history works without breaking old records.

### Documentation and rollout

- This specification reflects actual repository code and tests.
- Supported and unsupported syntax is explicit.
- Component mode is additive and can be rolled back without affecting Tailwind mode.

---

## 14. Repository implementation instructions

When implementation begins:

1. Work on the existing feature/admin-page branch.
2. Inspect current branch state before each related change group.
3. Implement one phase only.
4. Commit each passing phase with a narrow commit message.
5. Run npm test, npx biome check src, and npm run build at required regression gates.
6. Inspect the Git diff and verify Tailwind-only files changed only where service extraction explicitly requires it.
7. Do not modify unrelated authentication, history, testimonial, admin, or landing-page features.
8. Do not claim a phase passed unless its tests/build were run and result is available.
9. Keep source changes on GitHub; this workflow does not use the user's local machine.
10. Before implementation, create a phase-specific coding prompt from this specification. Do not ask an agent to implement all phases in one pass.

---

## 15. Relationship to existing formatter documents

This document is the repository-aligned implementation specification for the upcoming feature. It supplements and supersedes conflicting implementation details in:

- docs/ClassFuse_Safe_Component_Formatter_Implementation_Plan.md
- docs/ClassFuse_Product_Brand_UX_Formatter_Master_Plan.md

The older documents remain useful for product direction and broader future ideas. Implementation must follow this specification's current-code inventory, template-literal safety rules, one-line import requirement, additive API/mode strategy, and regression gates.
