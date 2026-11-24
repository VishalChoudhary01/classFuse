# ClassFuse component formatter specification

**Status:** Implemented — single component-source workspace  
**Product mode:** Complete JSX/TSX source formatter  
**Parser choices:** JSX (default) and TSX  
**Last reviewed:** 25 November 2026

## 1. Product contract

ClassFuse accepts a complete React component or source file and returns a formatted version of that complete source. It is not a standalone element formatter and does not accept a plain Tailwind class string as the primary workflow.

The parser selector chooses how the same source is parsed. JSX and TSX are not separate formatter products or workspace modes.

The formatter may normalize, order, and optionally resolve conflicts in safe static Tailwind class values inside JSX attributes. It must preserve component behavior and must never execute user-pasted source.

## 2. Workspace and parser selection

### 2.1 Where the parser is selected

- The compact workspace rail contains the animated formatter icon on the left and the JSX/TSX segmented selector on the right.
- JSX is selected by default.
- The parser selector changes the language/parser used for the current source. It does not change the formatter mode.
- There is no Tailwind-versus-Component mode selector in the workspace.
- The selected parser is retained with the draft and saved with new history records.

Relevant UI files:

- **src/app/components/layout/FormatterHeader.js** — JSX/TSX selector in the compact top rail.
- **src/app/Provider/FormatterDraftProvider.js** — source, parser, Tailwind options, and history-restore notice state.
- **src/app/tool/FormatterClient.js** — parser changes, formatting requests, error/output state, copy, and save orchestration.

### 2.2 Parser behavior

The same complete source is parsed using the selected parser:

| Selection | Babel parser plugins | Prettier parser | Monaco language/model |
|---|---|---|---|
| JSX | jsx | babel | JavaScript / .jsx |
| TSX | jsx, typescript | babel-ts | TypeScript / .tsx |

The server parser is authoritative. JSX selection does not silently accept TypeScript annotations or switch itself to TSX.

### 2.3 TSX pasted while JSX is selected

When JSX parsing fails, the API makes a second validation-only attempt with the TSX parser.

- If the source is valid TSX, the response explains that TypeScript syntax was detected and asks the user to switch to TSX.
- The original source remains in the source editor.
- The API does not return partial formatted output and does not silently switch the parser.
- When the user selects TSX, the client aborts/invalidate the old request, clears stale output, metrics, and parser error, retains the source, and automatically submits it again using TSX.
- The formatting effect is debounced by 300 ms. Only the latest request may update the UI.

If the source is not valid TSX either, the normal JSX parse error is shown with line and column when available.

## 3. Complete-source formatting pipeline

~~~text
Complete JSX / TSX source
  -> request validation and size limits
  -> selected Babel parser (JSX or TSX)
  -> inspect JSX class / className attributes
  -> compact safe static class values and template quasis
  -> optional Tailwind ordering and conflict removal
  -> Prettier formats the complete source
  -> compact safe class values again
  -> compact safe import declarations
  -> parse final output with the selected parser
  -> return complete output, class metrics, and change counters
~~~

The main API is **POST /api/format-component**. The request carries the complete source in **code**, the selected **parser**, and the Tailwind option flags.

Request limits:

- Source maximum: 160,000 characters.
- JSON body maximum: 512 KiB.
- Empty source returns empty output and zero metrics.
- Formatting errors never return partially transformed source.

## 4. Tailwind class handling

Tailwind-aware processing is embedded in the component formatter. It does not replace or flatten the complete component source.

### 4.1 Always-on static whitespace normalization

- Safe quoted string values in **class** or **className** are compacted to one line within the attribute value.
- Safe static string literals in supported class expressions are normalized.
- Safe static segments of className template literals are compacted independently.
- Nested JSX remains multiline and readable; only safe static class values are compacted.
- Non-class attributes, ordinary JavaScript strings/templates, and unrelated source are not whitespace-normalized.

### 4.2 Dynamic expressions

The formatter preserves dynamic expressions and their order.

- Template literal interpolation boundaries are preserved.
- No expression is evaluated.
- Utilities are not sorted or merged across a dynamic interpolation boundary.
- Conditional class expressions, variable references, and cn() / clsx() calls are preserved in the current MVP rather than rewritten.
- Unsafe or unsupported source segments are skipped rather than destructively rewritten.

### 4.3 Optional Tailwind controls

- Tailwind ordering is optional and disabled by default.
- Duplicate/conflicting utility removal is optional and only effective while ordering is enabled.
- Sorting uses the existing Tailwind v4 Prettier sorter configured with **src/app/globals.css**.
- Conflict cleanup uses **tailwind-merge**.
- Conflicts are resolved in source order before sorting so last-wins behavior is preserved.
- Each static template quasi is processed independently.

## 5. Complete source formatting and preservation

Prettier formats the entire source with these options:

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

Safe import declarations may be compacted to one physical line. Their order, specifier order, aliases, source strings, import kind, and semicolon behavior are preserved. Imports containing comments or unsupported attributes/assertions use the safe Prettier output instead of destructive compaction.

Preservation invariants:

- Imports, exports, component/function/variable names, and declaration order.
- Hook names, call order, arguments, and dependency arrays.
- Control flow, expression order, object/array values, and data mapping.
- Event handlers, callbacks, spread props, JSX attribute names/order, and children.
- Motion component names and props, including initial/animate/exit, whileHover/whileTap, whileInView, viewport, variants, transition, and gesture/event props.
- Dynamic class expressions and interpolation boundaries.
- Strings, comments, and template literals outside supported class values.

The final formatted output is parsed again with the selected parser before it is returned. The formatter is a source transformer, not a compiler or runtime renderer.

## 6. Source editor placeholders

The source editor has parser-specific, realistic example placeholders. Placeholders are guidance only: they are not inserted into the source value, sent to the API, saved to history, or included in the formatted output unless the user explicitly types/pastes them.

Both placeholders demonstrate:

- A complete component and Motion import from motion/react.
- Nested JSX and nested motion elements.
- Multiple deliberately multiline Tailwind className values.
- Responsive and dark-mode utility groups.
- Nested content, lists/arrays, and dynamic JSX expressions.
- Motion props such as initial, animate, whileHover, whileTap, whileInView, viewport, and transition.

The JSX example uses JavaScript and a local metrics array. The TSX example additionally declares Metric and FeatureCardProps types and uses typed component props. The examples are selected from the active parser so switching JSX/TSX changes the placeholder immediately.

### Mobile and desktop placeholder rendering

- Mobile renders the example only through the native textarea placeholder.
- Desktop renders the example only through the Monaco placeholder overlay.
- The desktop overlay is not mounted on mobile; there is no second placeholder layer above the textarea.
- The placeholder remains separate from the editor's actual value.

Relevant files: **src/app/components/InputEditor.js** and **src/app/components/CodeEditor/index.js**.

## 7. Source cleanup behavior

The source editor has both an explicit Clear button and a double-click shortcut.

### Clear button and double-click

- The Clear button is in the Source code panel header.
- Double-clicking inside the source code surface also starts the same clear interaction. The panel header is not the double-click target.
- The small “Double-click source to clear” hint appears inside the source surface while source is present. It is instructional and does not intercept pointer events.
- Double-click handling ignores buttons and Monaco suggestion, hover, parameter-hint, and menu UI.
- Both clear actions use the same approximately 180 ms fade/blur/upward transition.

### Clear lifecycle and state cleanup

At the start of clearing, the client:

1. Invalidates the active formatting request and aborts its AbortController.
2. Cancels any pending debounce timer.
3. Clears formatted output, class count, removed-duplicate count, parser error, and processing state.
4. Resets the saved/copy feedback for the current source.
5. Completes the short visual transition, then sets the source value to an empty string.

The selected parser and Tailwind preferences are retained; clearing source does not silently change JSX/TSX selection or the user's ordering preferences. Empty source produces no formatted output and zero metrics.

## 8. Output, copy, and history

The output editor displays the complete formatted component with its line breaks and indentation. It supports:

- Processing and parse/format error feedback.
- Tailwind order and duplicate-removal controls.
- Copy of the complete formatted source.
- Save to the user's private formatting history.

Formatting is public and does not require sign-in. Saving history requires an active authenticated account. New records save the original source, complete formatted output, parser choice, sorting options, and removed count. The per-user history quota remains five records.

### Legacy history compatibility

Existing records are not rewritten or deleted.

- Component records restore their source, parser, and Tailwind options.
- Older Tailwind-only class-string records are wrapped as a safe JSX className example for editing.
- Older saved markup is restored as source without adding another wrapper.
- A notice explains the legacy conversion. The original stored history item remains unchanged.
- Existing history preview, copy, restore, and delete actions remain available.

## 9. API contract

Endpoint: **POST /api/format-component**

Request:

~~~json
{
  "code": "complete component source",
  "parser": "jsx",
  "sortEnabled": false,
  "removeDuplicates": false
}
~~~

Success response contains:

- **output** — complete formatted source.
- **classCount** — AST-derived Tailwind utility count.
- **removedCount** — count of duplicate/conflicting utilities removed.
- **changes** — normalization, sorting, skipped-segment, and import-compaction counters.

Error codes include INVALID_REQUEST, SOURCE_TOO_LARGE, UNSUPPORTED_PARSER, INVALID_COMPONENT_SYNTAX, and COMPONENT_FORMAT_FAILED. Parse errors may include line and column.

The standalone **/api/format-tailwind** route is retired. Tailwind processing is available through the complete-source component endpoint only.

## 10. Implementation map

| Responsibility | Current source |
|---|---|
| Parser validation and request limits | src/app/lib/formatter/component-request.js |
| JSX/TSX AST parsing and class-attribute inspection | src/app/lib/formatter/component-parser.js |
| Safe static class whitespace normalization | src/app/lib/formatter/component-class-normalizer.js |
| Optional Tailwind sort and conflict removal | src/app/lib/formatter/component-tailwind-sorter.js |
| Whole-source Prettier formatting and final parse | src/app/lib/formatter/component-source-formatter.js |
| Tailwind v4 sorter service | src/app/lib/formatter/tailwind-service.js |
| Public formatter route | src/app/api/format-component/route.js |
| Draft source and parser state | src/app/Provider/FormatterDraftProvider.js |
| Debounce, retry, clear cancellation, save/copy | src/app/tool/FormatterClient.js |
| Parser selector | src/app/components/layout/FormatterHeader.js |
| Source examples and clear UI | src/app/components/InputEditor.js |
| Output, sorting controls, copy/save UI | src/app/components/OutputEditor.js |
| Mobile textarea and desktop Monaco models | src/app/components/CodeEditor/index.js |
| Legacy history restore | src/app/history/HistoryClient.js |
| History API and five-save enforcement | src/app/api/history/route.js |

## 11. Regression checks

The repository test runner is **npm test** (Node's built-in test runner). Source checks use **npx biome check src**; production compilation uses **npm run build**.

Important regression coverage includes:

- JSX and TSX parsing/formatting and clear parser diagnostics.
- Switching parser after a TSX-in-JSX warning, retrying the same source, and receiving formatted output.
- Hooks, Motion props, nested JSX, handlers, spread props, imports, comments, and dynamic expressions.
- Static class values and template quasis, sorting on/off, conflict removal on/off, and idempotency.
- Failed requests preserving the source and stale requests not replacing the latest result.
- Clear button/double-click cancellation and reset behavior.
- Save/restore parser metadata and legacy history compatibility.
- Mobile single-placeholder rendering and desktop Monaco placeholder rendering.

Do not weaken existing CI or tests to make a check pass.
