# Static class-value formatting and deduplication implementation plan

**Status:** In progress — regression coverage and a post-Prettier verification pass added; automated checks pending  
**Target branch:** `develop`  
**Baseline commit reviewed:** `c79b6160518c3e255095ea9326a12c4575176008`  
**Scope:** AST-safe Tailwind ordering and duplicate/conflict cleanup for static JSX class values and template-literal sections  
**Primary route:** `POST /api/format-component`

This plan addresses the reported case where repeated Tailwind utilities remain visible in a template-literal `className` value even though the output header reports that duplicates were removed. The current implementation already contains template-quasi processing, so the first task is to reproduce and isolate the discrepancy before changing production logic.

**No application source code is changed by this plan.** Do not treat a planned capability, test or acceptance criterion below as already delivered.

---

## 1. Goal

Make the component formatter consistently handle duplicate and conflicting Tailwind utilities in all supported **static class-value forms**, while preserving the complete JSX/TSX component and all dynamic behavior.

The work must:

1. Keep current quoted `class` / `className` behavior intact.
2. Verify and, only if needed, fix JSX expression string literals such as `className={"..." }`.
3. Verify and, only if needed, fix static template literals such as `className={\`...\`}`.
4. Process each static template quasi independently when a template contains dynamic `${...}` expressions.
5. Never move, evaluate, rewrite, reorder or merge across a dynamic expression boundary.
6. Keep whitespace-only normalization available when Tailwind ordering is disabled.
7. Keep Tailwind ordering and duplicate/conflict removal opt-in.
8. Report removal counts that agree with the final output.
9. Preserve API, editor, parser, history and source-retention behavior.

The aim is not a formatter rewrite. Prefer a failing regression test and the smallest safe correction.

## 2. Current implementation audit

The following behavior was confirmed by reading the `develop` implementation at the baseline commit above.

### 2.1 AST inspection already recognizes the requested forms

File: `src/app/lib/formatter/component-parser.js`

- A direct JSX quoted attribute is inspected as a `StringLiteral`.
- An expression container containing a string literal, for example `className={"flex gap-4"}`, is also inspected as a `StringLiteral`.
- A template literal, for example `className={\`flex gap-4\`}`, is inspected as a `TemplateLiteral` with its static `quasis` and dynamic `expressions` ranges.
- Other expressions, including conditionals, identifiers and helper calls, are classified as `dynamic-expression` and are left alone.

### 2.2 Whitespace normalization already handles static strings and template quasis

File: `src/app/lib/formatter/component-class-normalizer.js`

- Safe quoted string values are compacted internally.
- Safe template quasis are compacted independently.
- Dynamic interpolation source is not edited.
- Escaped or otherwise unsafe literal segments are skipped rather than rewritten.
- This normalizer runs even when Tailwind ordering is disabled.

This stage compacts whitespace; it does not perform Tailwind conflict resolution.

### 2.3 The Tailwind sorter already contains template-quasi deduplication

File: `src/app/lib/formatter/component-tailwind-sorter.js`

- Direct static string values are passed to the static formatting function.
- Template literal quasis are passed to the same function independently.
- When duplicate removal is enabled, the current implementation invokes `twMerge` on each static value before calling the Tailwind sorter.
- A dynamic expression divides the template into separate static regions. Utilities on opposite sides of that expression are not merged.
- Unsafe template quasis are skipped.
- The returned diagnostics include `staticClassSegmentsSorted`, `duplicatesRemoved` and `skippedUnsafeSegments`.

The code path therefore appears intended to support static template-quasi deduplication already. The screenshot is not sufficient to prove whether the failure is in AST extraction, option state/request payload, sorting, a later formatting pass, stale output display, or a particular source shape.

### 2.4 The complete pipeline

File: `src/app/lib/formatter/component-source-formatter.js`

Current sequence:

1. Parse the original JSX/TSX source.
2. Normalize safe static class whitespace.
3. If ordering is enabled, initialize the Tailwind v4 sorter and process static class segments; optionally apply `twMerge`.
4. Format the complete source with Prettier.
5. Normalize safe static class whitespace again in case Prettier reflowed a template.
6. Compact eligible import declarations.
7. Parse the final output again.
8. Return formatted output, class count, removed count and change diagnostics.

The second post-Prettier normalizer is whitespace-only. It does not run `twMerge` again. The implementation plan must verify that no later stage reintroduces, duplicates or bypasses already-removed utilities.

### 2.5 Frontend option behavior

Files:

- `src/app/Provider/FormatterDraftProvider.js`
- `src/app/tool/FormatterClient.js`
- `src/app/components/OutputEditor.js`

Current behavior:

- Tailwind ordering is an explicit option.
- The duplicate-removal control is only shown while ordering is enabled.
- Turning ordering off also turns duplicate removal off.
- The client sends `sortEnabled` and `removeDuplicates: sortEnabled && removeDuplicates` to `/api/format-component`.
- A new request clears stale output and request diagnostics; aborts older requests; and ignores responses whose request ID is no longer current.
- The output header uses the API's `removedCount` to show the duplicate-removal result.

These behaviors are invariants. The plan includes manual network-payload verification because a UI status message alone does not prove that the expected source segment was cleaned.

---

## 3. Confirmed coverage and coverage gaps

### 3.1 Existing tests

| Test file | Existing coverage relevant to this task |
|---|---|
| `component-parser.test.mjs` | Recognizes direct static attributes, template literals, their quasi/expression ranges, and dynamic expressions. |
| `component-class-normalizer.test.mjs` | Compacts direct quoted attributes and JSX string expressions; compacts template quasis; preserves interpolation; skips unsafe escapes. |
| `component-tailwind-sorter.test.mjs` | Sorts direct quoted values; tests static template-quasi sorting; tests template-quasi deduplication with a mocked sorter; prevents cross-interpolation merging; skips escaped quasis. |
| `component-source-formatter.test.mjs` | Checks complete JSX/TSX formatting, preservation and idempotency; its long-template test enables duplicate removal but does not assert the exact cleaned class value or the expected removal count. |
| `route.test.mjs` | Verifies API duplicate removal for a direct quoted JSX string and template sorting with interpolation; it does not currently assert API-level duplicate removal for a template literal or a JSX expression string literal. |

### 3.2 What is missing

The current test suite has useful unit coverage, but the end-to-end contract is incomplete for the reported case.

Add explicit assertions for:

- `className={"..."}` with ordering and duplicate removal enabled.
- A template literal with one static quasi and repeated utilities.
- A template with multiple static quasis and one dynamic interpolation.
- A template with multiple dynamic interpolations.
- The exact final formatted class value after Prettier has run.
- The final `removedCount`, not just an internal sorter result.
- Idempotency after sorting and removal.
- Ordering enabled with removal disabled (duplicates must remain).
- Ordering disabled (only safe whitespace compaction is allowed; duplicates must remain).
- The API response and UI request options agreeing with the selected controls.

### 3.3 Initial diagnosis rule

Do not begin by assuming `twMerge` is missing from template support. It is already called by the template-quasi code path when `removeDuplicates` is true.

First add a focused reproduction from the user's editor example and exercise the whole `formatComponentSource` and API pipeline. If that reproduction passes locally, inspect the exact browser request payload and response before changing the engine. If it fails, isolate the first stage where the repeated utility survives.

---

## 4. Supported-value matrix

The following is the intended contract for this implementation task.

| JSX value shape | Current classification | Planned behavior | Scope |
|---|---|---|---|
| `className="..."` | Static string | Normalize; optionally Tailwind-sort and deduplicate | Existing behavior; protect with regression tests |
| `class="..."` | Static string | Same as `className` | Existing behavior; protect with regression tests |
| `className={"..."}` | Static string expression | Normalize; optionally sort and deduplicate the literal contents without changing surrounding expression semantics | Verify full pipeline and close test gap |
| `className={\`static classes\`}` | Template literal, one quasi | Normalize; optionally sort and deduplicate its one static segment | Verify full pipeline and close test gap |
| `className={\`before ${value} after\`}` | Template with dynamic expressions | Process each static quasi independently; preserve every interpolation exactly and in order | Existing intended behavior; strengthen end-to-end tests |
| `className={condition ? "..." : "..."}` | Dynamic expression | Preserve expression unchanged in this scope | Explicitly out of scope for this task |
| `className={classes}` | Identifier expression | Preserve unchanged | Explicitly out of scope |
| `className={cn(...)}` / `clsx(...)` | Helper call | Preserve unchanged | Explicitly out of scope |
| A normal JS string, template, `data-label`, `title`, etc. | Not a class attribute | Preserve unchanged | Non-regression invariant |

The direct string expression form means the expression itself is a static string literal. It does **not** mean recursively searching arbitrary expressions for any string that happens to contain words resembling classes.

---

## 5. Expected input and output

These examples define the intended result when both **Tailwind order** and **Remove duplicates** are enabled. The exact utility order is determined by the repository's Tailwind v4 stylesheet and configured sorter; the important assertions are the retained class set, source preservation and removal count.

### 5.1 Direct quoted string — existing behavior to preserve

Input:

```jsx
<div className="gap-4 flex flex gap-4 px-4 px-2" />
```

Expected class value:

```text
flex gap-4 px-2
```

Expected behavior:

- Remove the repeated `flex` and `gap-4`.
- Resolve the recognized `px-4 px-2` conflict using source-order precedence; retain `px-2`.
- Do not change the element or unrelated attributes.

### 5.2 JSX expression containing a static string literal — verify full pipeline

Input:

```jsx
<div className={"gap-4 flex flex gap-4 px-4 px-2"} />
```

Expected expression value:

```text
flex gap-4 px-2
```

Expected behavior:

- Process the literal contents only.
- Preserve the JSX expression container unless Prettier's established formatting behavior changes only its presentation.
- Do not interpret or execute an expression.

### 5.3 Static template literal without interpolation — reported format family

Input:

```jsx
<motion.div
  className={`
    gap-3 rounded-xl border border-slate-800
    relative z-10 mb-5 flex items-center justify-between
    bg-slate-950/90 px-4 py-3.5 font-mono text-sm
    border-slate-800 rounded-xl px-4 py-3.5
  `}
/>
```

Expected class value (illustrative Tailwind order):

```text
relative z-10 mb-5 flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-3.5 font-mono text-sm
```

Expected behavior:

- Each repeated `border-slate-800`, `rounded-xl`, `px-4` and `py-3.5` appears once.
- All non-duplicate utilities remain.
- The `motion.div` tag and all non-class props remain unchanged.
- The output remains a template literal if that is the original source form.

### 5.4 Template literal with a dynamic interpolation

Input:

```jsx
<div
  className={`
    gap-4 flex flex px-4 px-2
    ${isActive ? "bg-lime-500" : "bg-zinc-900"}
    rounded-xl rounded-xl gap-4
  `}
/>
```

Expected shape:

```jsx
<div
  className={`flex gap-4 px-2 ${isActive ? "bg-lime-500" : "bg-zinc-900"} gap-4 rounded-xl`}
/>
```

Expected behavior:

- Deduplicate within the static segment before the interpolation.
- Preserve the conditional expression source exactly.
- Deduplicate within the static segment after the interpolation.
- Do not compare or merge class utilities across the interpolation boundary.
- Preserve valid whitespace separators around the interpolation.

### 5.5 Multiple interpolations

Input:

```jsx
<div
  className={`
    flex flex
    ${isActive ? "bg-green-500" : "bg-zinc-900"}
    gap-4 gap-4
    ${sizeClass}
    rounded-xl rounded-xl
  `}
/>
```

Expected static segments:

- Before first interpolation: `flex`.
- Between interpolations: `gap-4`.
- After second interpolation: `rounded-xl`.

Expected behavior: both interpolations remain exactly as authored and the three static regions are handled independently.

### 5.6 Duplicate removal disabled

Input:

```jsx
<div className={`flex flex gap-4 gap-4`} />
```

With Tailwind ordering enabled and duplicate removal disabled:

- Apply Tailwind's recommended ordering.
- Preserve repeated utilities.
- Return `removedCount: 0`.

With Tailwind ordering disabled:

- Compact safe whitespace only.
- Preserve the original utility order and repeated utilities.
- Return `removedCount: 0`.

This distinction is essential: normalization must not silently become deduplication.

### 5.7 Unsafe and unsupported source stays untouched

Input examples:

```jsx
<div className={classNames} />
<div className={active ? "flex flex" : "hidden hidden"} />
<div className={cn("flex flex", dynamicClasses)} />
<div data-label={`Keep   this   text`} />
```

Expected behavior in this task:

- Preserve all four values as-is except ordinary whole-file Prettier formatting.
- Do not evaluate helpers, identifiers, conditions or unrelated strings.
- If a literal/quasi contains unsupported escapes or unsafe ranges, skip that segment rather than partially editing it.

---

## 6. Implementation phases

### Phase 0 — Capture a reliable baseline

1. Confirm the target branch is `develop` and record its current HEAD.
2. Run the existing formatter tests before changing code.
3. Preserve a sanitized fixture based on the repeated-template example from the report.
4. Exercise:
   - `sortEnabled: true, removeDuplicates: true`
   - `sortEnabled: true, removeDuplicates: false`
   - `sortEnabled: false, removeDuplicates: false`
5. Record the output, `removedCount`, and change diagnostics for each option combination.
6. Run the same fixture through the route and capture the exact request/response pair.

**Exit gate:** A deterministic failing test exists, or the report is shown to be a UI/state/payload/display issue rather than an engine defect. No production code changes before this gate.

### Phase 1 — Close unit-test gaps first

Extend the current tests without changing the implementation:

- Parser tests: confirm `className={"..."}` is a static string and templates expose the correct quasi/expression ranges.
- Normalizer tests: ensure whitespace compaction for static JSX string expressions and template quasi values remains idempotent.
- Sorter tests: add direct string-expression sorting/deduplication and template cases with exact duplicate/conflicting utility assertions.
- Boundary tests: ensure no merge occurs across one or multiple dynamic interpolations.
- Safety tests: escaped literals/quasis are skipped, unrelated template literals are unchanged, and dynamic expressions are preserved.

Use the real `twMerge` behavior for conflict assertions. A mocked sorter may remain useful for deterministic ordering assertions, but it must not stand in for the real merger in all tests.

**Exit gate:** Each static value form has direct unit coverage, including duplicates, conflicts, dynamic boundaries and unsafe fallback.

### Phase 2 — Add full-pipeline regression tests

Extend `component-source-formatter.test.mjs` and `route.test.mjs`.

For the complete formatter:

1. Format the reported template fixture with both options enabled.
2. Assert repeated utilities are absent from the final output after Prettier and final normalization.
3. Assert the expected utilities remain.
4. Assert the exact removed-count expectation.
5. Assert the output parses with the selected JSX/TSX parser.
6. Assert a second formatting pass is identical.

Add equivalent tests for `className={"..."}` and for a dynamic template with multiple quasi segments.

For the API route:

- Assert the same input produces the same final output and removed count as the service.
- Assert a template literal is cleaned only when both options are enabled.
- Assert turning removal off preserves duplicates.
- Assert malformed source still returns the existing 422 error without an output field.
- Assert response shape, no-store headers and existing request limits remain unchanged.

**Exit gate:** The reported defect is covered at unit, complete-pipeline and route levels.

### Phase 3 — Diagnose and make the smallest production correction

**Current implementation on the feature branch:** a second AST-based static-class sorting/deduplication pass now runs against Prettier's actual output when Tailwind sorting is enabled. This is intentionally limited to recognized static `class` / `className` strings and independent template quasis. Dynamic expressions remain separate. Removal and sorting diagnostics aggregate both passes. This is a defensive post-format verification layer; it does not change the API contract or evaluate dynamic expressions. The new tests exercise the complete service and API paths. The original reported browser reproduction still needs confirmation against a live request/response.

Use the failing test to identify the earliest stage where the duplicate survives.

Investigate in this order:

1. **Payload and option state:** verify the API receives `sortEnabled: true` and `removeDuplicates: true`. Confirm the duplicate control is actually pressed and the request corresponds to the visible result.
2. **AST classification:** verify the particular JSX attribute is recognized as a static string or template literal. Inspect the number and exact source ranges of its quasis.
3. **Whitespace normalization:** verify source edits do not invalidate the ranges later used by the sorter. The sorter must inspect the already-normalized source and parse fresh ranges from that exact source.
4. **Per-segment merge:** verify each safe static segment reaches `twMerge` when removal is enabled, and that the real input string is the one visible in the failing fixture.
5. **Source edits:** verify edits are applied from right to left and that ranges do not overlap or refer to an earlier source version.
6. **Prettier and final pass:** confirm the formatted source preserves the cleaned class value. The final whitespace-only normalizer must not restore old source text or reintroduce duplicate tokens.
7. **Diagnostics and UI:** verify `removedCount` is the sum of removals from all processed static segments and that a stale response cannot replace the latest output.

Only change the stage demonstrated to be responsible by the regression test.

Preferred correction characteristics:

- Keep Babel AST inspection as the source of truth.
- Keep source-range edits; do not use broad regular expressions to rewrite JSX.
- Keep template quasi processing independent.
- Keep all interpolations byte-for-byte unchanged.
- Keep the current Tailwind v4 sorter and `tailwind-merge` integration unless the failing reproduction proves one needs a narrowly scoped adjustment.
- Do not replace the complete formatting pipeline or alter unrelated formatter stages.

**Exit gate:** The regression fails before the correction and passes afterward; all pre-existing formatter tests still pass.

### Phase 4 — Verify UI option lifecycle and diagnostics

Manually verify the live formatter workspace:

1. Paste the same JSX template fixture.
2. Enable Tailwind order.
3. Enable Remove duplicates and confirm `aria-pressed="true"`.
4. Inspect the network request and confirm both boolean options are `true`.
5. Confirm the response output has no repeated static utilities and `removedCount` matches the actual removed token count.
6. Turn Remove duplicates off; verify duplicates remain and the status reports zero removed.
7. Turn Tailwind order off; verify duplicate removal turns off too and the class source order is preserved apart from whitespace compaction.
8. Change the source quickly while a request is pending; verify the stale result never replaces the newest output.
9. Switch JSX/TSX parser and verify source preservation and current error handling.

Do not add a new UI setting unless testing proves the existing controls cannot express the desired behavior.

**Exit gate:** The visible state, request payload, API result, displayed diagnostic and output agree.

### Phase 5 — Update specifications and closeout

After behavior is implemented and tested:

- Update `docs/formatter/COMPONENT_FORMATTER_SPEC.md` with the exact supported static-value matrix and expected output examples.
- Update its status to distinguish current implementation from any explicitly deferred expression forms.
- Update this plan's phase status and record the commit/PR once one exists.
- Update API documentation only if the request/response contract actually changes. Prefer no API contract changes for this task.
- Do not change the single-workspace UI plan, authentication/history behavior or unrelated landing-page documentation.

**Exit gate:** The spec describes verified behavior, the plan status is accurate, and no proposed feature is described as delivered prematurely.

---

## 7. Regression and preservation matrix

| Area | Required check | Expected invariant |
|---|---|---|
| Direct quoted values | Existing JSX `class` / `className` tests | Existing ordering and removal remain unchanged |
| JSX string expression | `className={"..."}` | Only the static literal value changes |
| Static template | One-quasi template | Static utilities are sorted/merged according to selected options |
| Dynamic template | One or multiple interpolations | Each quasi is independent; expression bytes and order are preserved |
| Conflicting utilities | `px-4 px-2`, `text-sm text-lg`, etc. | Recognized Tailwind conflicts preserve the effective last-wins class |
| Unknown/custom utility | Unrecognized custom classes | Preserve unless existing configured merge behavior explicitly recognizes a group |
| Escaped values | Backslashes and unsafe cooked values | Safe skip; no source corruption |
| Non-class attributes | `data-label`, `title`, etc. | No class normalization or deduplication |
| Ordinary JS strings/templates | Outside JSX class attributes | No changes beyond Prettier's established source formatting |
| Dynamic expression | Conditional, identifier, `cn`, `clsx` | Unchanged in this scope |
| Motion components | `motion.div`, variants, animate/transition/handlers | All props and animation configuration preserved |
| JSX and TSX | Both parser selections | Correct parser behavior and syntax validation |
| Option off | Sorting/removal disabled | No silent utility removal |
| Diagnostics | `removedCount`, class count, change counters | Counts correspond to processed static values and final result |
| Idempotency | Format output a second time | Output remains identical |
| API errors | Invalid syntax/unsupported parser | Existing status/error behavior; no partial transformed output |
| Frontend requests | Debounce, abort, parser switch | Latest request wins; original input is preserved |
| History | Save and restore | Original/formatted source and options remain compatible |

### Tailwind merge boundaries

`tailwind-merge` removes recognized duplicate and conflicting utilities. It does not prove arbitrary custom utility equivalence, inspect computed browser CSS, or safely infer that classes from opposite sides of a runtime expression can be merged.

Do not describe this option as removing every possible duplicate in arbitrary custom class systems.

---

## 8. Explicitly out of scope for the first implementation

These are separate capabilities and must not be pulled into the static literal/template fix without a new design and test plan:

- Walking conditional `className` expressions and rewriting string branches, such as `active ? "..." : "..."`.
- Evaluating logical expressions, variables, function calls or runtime values.
- Parsing helper calls such as `cn()`, `clsx()`, `classnames()` or project-specific utilities.
- Following variable references or imports to discover classes defined elsewhere.
- Executing or rendering user-provided source.
- Rewriting template interpolations or merging utilities across dynamic boundaries.
- Changing Tailwind conflict groups, custom utility configuration or CSS cascade semantics.
- Changing the API request/response schema, editor layout, history quota, authentication or persistence model.
- Adding a new formatter mode or restoring the legacy standalone Tailwind workspace.

A later, separate proposal may add **safe literal branches inside conditional expressions** or **explicitly configured class-composition helpers**. Such support needs its own AST semantics, scope rules, user-facing explanation and preservation tests.

---

## 9. Commands and acceptance checklist

Run from the repository root on the implementation branch:

```powershell
npm test
npx biome check src
npm run build
```

Focused tests during development:

```powershell
node --test src/app/lib/formatter/component-parser.test.mjs
node --test src/app/lib/formatter/component-class-normalizer.test.mjs
node --test src/app/lib/formatter/component-tailwind-sorter.test.mjs
node --test src/app/lib/formatter/component-source-formatter.test.mjs
node --test src/app/api/format-component/route.test.mjs
```

Acceptance checklist:

- [ ] Baseline behavior recorded before implementation.
- [ ] Reported template-literal case reproduced or classified as an option/payload/display issue.
- [ ] Direct string attributes still work.
- [ ] JSX expression string literals work.
- [ ] Static template literals work.
- [ ] Template quasi segments are processed independently.
- [ ] Dynamic interpolations remain unchanged.
- [ ] No merging crosses interpolation boundaries.
- [ ] Removal is opt-in and respects the two controls.
- [ ] Removed count matches the actual final output.
- [ ] Prettier does not undo or bypass static segment cleanup.
- [ ] Output is valid JSX/TSX and formatting is idempotent.
- [ ] Existing source, parser, editor, API, history and authentication behavior remains unchanged.
- [ ] Full test, Biome and build checks pass.
- [ ] Formatter specification and this plan are updated to match verified implementation.

---

## 10. Delivery log

| Phase | Status | Evidence |
|---|---|---|
| Source audit | Completed | Reviewed parser, normalizer, sorter, complete formatter, API, frontend request/options and existing tests on the recorded `develop` baseline |
| Reproduction fixture | In progress | Added full-pipeline fixtures for repeated static template utilities, expression string literals and dynamic quasi boundaries; browser reproduction still pending | |
| Unit-test expansion | In progress | Added complete formatter regression tests for static template, expression string, independent quasis, duplicate counts and idempotency | |
| Complete-pipeline/API regression | In progress | Added API tests for template literal and expression-string removal, plus removal-disabled preservation | |
| Root-cause correction | In progress | Added a final AST-based sorting/deduplication pass after Prettier; CI and exact live reproduction remain to be verified | |
| UI request/response verification | Pending | |
| Specification and closeout | Pending | |

**Current outcome:** the source already contains a template-quasi deduplication path and a unit test for per-quasi merging. The next safe step is to add a full-pipeline reproduction of the exact reported shape, not to rewrite the existing parser or sorter pre-emptively.
