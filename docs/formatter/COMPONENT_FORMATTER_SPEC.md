# ClassFuse component formatter specification

**Product mode:** one component formatter  
**Parser choices:** JSX and TSX  
**Status:** implemented on final; this document describes the current formatter behavior and API contract.

## 1. Product behavior

The user pastes a complete React/Next.js component or source file, selects JSX or TSX, and receives formatted source.

The formatter must preserve component behavior while formatting imports, source layout, JSX, and Tailwind classes inside JSX class attributes.

It is not a standalone JavaScript optimizer, refactoring tool, unused-import remover, or source-code executor.

## 2. Input and parser selection

- JSX is the default parser.
- TSX is available for TypeScript with JSX.
- Parser choice lives in the compact workspace top rail, aligned to the top-right above the source/output panels.
- There is no separate Tailwind-vs-Component mode in the agreed product UX.
- The formatter accepts the full source string and parser choice.
- The current endpoint limits request bytes to 512 KiB and source length to 160,000 characters.

### 2.1 Monaco editor language models

- Component JSX source uses a dedicated Monaco `.jsx` model and the JavaScript language service.
- Component TSX source uses a dedicated Monaco `.tsx` model and the TypeScript language service. The model extension is required so TypeScript parses JSX syntax as TSX.
- Configure the JavaScript and TypeScript language services with the React JSX emit mode.
- Pasted source is not a full project workspace. Keep Monaco syntax diagnostics enabled, but disable semantic project diagnostics that produce false missing-module or missing-React-type errors without the user's dependency declarations and `tsconfig`.
- The server-side Babel parser remains authoritative. JSX selection accepts JavaScript + JSX; TSX selection accepts TypeScript + JSX. Never silently switch parser modes.
- When source parses as TSX but JSX is selected, the API returns HTTP 422 with a parser-specific instruction to select TSX. The client keeps the original source.
- On a parser switch, preserve the source text and formatting options; abort/invalidate the previous request; clear previous output, counts, and error; change the parser; and automatically format the same source with the new parser. Both source and output editor instances are keyed by parser so Monaco uses a fresh .jsx or .tsx model.
- If the selected parser still rejects the source, show the parse error and leave the input untouched. A parser switch is never a source conversion or destructive cleanup.
- The desktop editor uses Monaco with JavaScript for .jsx and TypeScript for .tsx. On narrow/mobile screens the editor uses the accessible textarea fallback while keeping the selected parser and placeholder.

## 3. Core pipeline

~~~text
Full source
  -> validate request shape, parser, option types, and size
  -> Babel parse (JSX or TSX)
  -> inspect JSX class / className attributes
  -> always compact safe static string/template whitespace
  -> optionally resolve conflicting utilities with twMerge, then Tailwind-sort each static segment
  -> Prettier with explicitly registered Babel parser and Estree printer plugins
  -> compact safe class values again if Prettier reflowed a template literal
  -> compact only safe import declarations
  -> parse final output again
  -> return complete output, class count, removed count, and change diagnostics
~~~

Implementation files:

- src/app/lib/formatter/component-request.js
- src/app/lib/formatter/component-parser.js
- src/app/lib/formatter/component-class-normalizer.js
- src/app/lib/formatter/component-tailwind-sorter.js
- src/app/lib/formatter/component-source-formatter.js
- src/app/lib/formatter/tailwind-service.js
- src/app/api/format-component/route.js

The current package includes Prettier and @babel/parser. The formatter explicitly registers prettier/plugins/babel and prettier/plugins/estree when calling Prettier; do not remove these explicit plugin inputs without verifying the serverless deployment.

The Tailwind v4 sorter reads src/app/globals.css. next.config.mjs must keep that stylesheet traced into /api/format-component through outputFileTracingIncludes. The formatter route runs on the Node.js runtime.

## 4. Formatting rules

### 4.1 Imports

Each safe import declaration is compacted to one physical line where it can be rewritten without losing comments or syntax.

Preserve:

- Import declaration order.
- Specifier order.
- Default, namespace, named, aliased, and type imports.
- Module source string.
- Semicolon presence.
- Import kind.

Do not sort imports, merge separate declarations, remove unused specifiers, or rewrite aliases.

Imports containing comments or unsupported import attributes/assertions are left in a safe layout rather than compacted destructively.

### 4.2 JSX opening tags

Use Prettier for full-source formatting. Opening tags compact when they fit the configured width (100 columns); otherwise attributes wrap cleanly.

Do not force a full JSX element, its children, or its component body onto one line.

Preserve tag names, attribute names/order, boolean attributes, expression containers, quoted strings, and spread attributes.

### 4.3 Static class/className values

For safe quoted string values, compact whitespace only inside the value. Do not change unrelated attributes or surrounding source.

Input:

~~~jsx
<div
  className="
    flex
    items-center
    gap-4
  "
/>
~~~

Output:

~~~jsx
<div className="flex items-center gap-4" />
~~~

### 4.4 Template-literal className values

Normalize safe static template quasis in place. Preserve every dynamic interpolation expression, its exact source, and its order.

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

Expected class value:

~~~jsx
className={`relative flex items-center gap-4 ${isActive ? "bg-lime-500" : "bg-zinc-900"} rounded-xl`}
~~~

Rules:

- Keep the template in the original className attribute.
- Do not extract classes, hoist them, or convert the expression to cn/clsx/arrays/concatenation.
- Do not evaluate interpolations.
- Normalize only static quasis.
- Do not sort or merge utilities across a dynamic interpolation boundary.
- If escapes or quasi ranges cannot be handled safely, skip the affected attribute/segment rather than corrupting code.

### 4.5 Dynamic values

MVP behavior:

| Value | Behavior |
|---|---|
| Static className/class quoted string | Normalize static content |
| className expression containing a static string literal | Normalize safe literal |
| className template literal | Normalize safe static quasis |
| Template with one or multiple dynamic expressions | Normalize static quasis independently; preserve interpolation |
| Conditional className expression | Preserve expression |
| className variable reference | Preserve |
| cn()/clsx() helper call | Preserve in current MVP |
| Template in non-class attribute or ordinary JS | Preserve |

Helper-aware cn/clsx extraction is not part of the MVP.

## 5. Tailwind-aware processing

Tailwind processing is part of the component pipeline, not a separate workspace.

- Safe static whitespace compaction is always part of formatting, even when Tailwind ordering is disabled.
- The Tailwind order control is optional. Enabling it causes the full component to be formatted again with recommended Tailwind ordering applied to supported static class segments.
- The Remove duplicates control appears only while Tailwind order is enabled. It is optional and uses tailwind-merge to remove duplicate/conflicting utilities while preserving the effective last-wins source-order result.
- Turning Tailwind order off also turns duplicate removal off. Both preferences are sent with the same component-format request.
- Sorting uses prettier-plugin-tailwindcss/sorter configured with src/app/globals.css as the Tailwind v4 stylesheet.
- With duplicate removal enabled, each static segment is passed through twMerge before Tailwind sorting.
- Each static template quasi is processed independently. No class conflict is inferred across a dynamic interpolation boundary.
- Dynamic class expressions, variables, conditional expressions, and helper calls such as cn() or clsx() are preserved in this MVP rather than evaluated or rewritten.
- If lazy sorter initialization fails, the rejected initialization promise is cleared so a later request can retry.

The old /api/format-tailwind endpoint remains in the repository as a legacy compatibility endpoint until an explicit deprecation decision is made. It is not a separate formatter mode in the target UI.

## 6. Prettier settings

Current source formatter options:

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

The formatter runs Prettier on the whole source, then performs a safe import compaction pass, then parses the result again.

## 7. Component API contract

Endpoint: POST /api/format-component

Request:

~~~json
{
  "code": "complete component source",
  "parser": "jsx",
  "sortEnabled": false,
  "removeDuplicates": false
}
~~~

- code must be a string.
- parser is jsx or tsx, defaulting to jsx.
- Sort and duplicate flags must be booleans when supplied.
- Duplicate removal is effective only when sorting is enabled.
- Source maximum: 160,000 characters.
- Request body maximum: 512 KiB.
- User source is never executed.
- The route is public; a signed-in user is not required to format source.
- An empty/whitespace-only code value returns a successful empty result and zero counts.
- Responses use Cache-Control: no-store.
- The primary tool client sends the current selected parser and Tailwind options automatically after source or option changes; the client debounces for 300 ms.

Success:

~~~json
{
  "output": "complete formatted source",
  "classCount": 12,
  "removedCount": 0,
  "changes": {
    "classAttributesCompacted": 0,
    "templateLiteralsCompacted": 0,
    "templateQuasisCompacted": 0,
    "skippedDynamicAttributes": 0,
    "skippedUnsafeAttributes": 0,
    "staticClassSegmentsSorted": 0,
    "duplicatesRemoved": 0,
    "skippedUnsafeSegments": 0,
    "importsCompacted": 0
  }
}
~~~

Error behavior:

| HTTP | Code | Meaning / client behavior |
|---|---|---|
| 400 | INVALID_REQUEST | Invalid JSON, missing/non-string code, or a non-boolean option |
| 400 | UNSUPPORTED_PARSER | Parser is not jsx or tsx |
| 413 | SOURCE_TOO_LARGE | Source exceeds 160,000 characters or request body exceeds 512 KiB |
| 422 | INVALID_COMPONENT_SYNTAX | Babel rejected the source for the selected parser; line and column are included when available |
| 500 | COMPONENT_FORMAT_FAILED | Unexpected parser/normalizer/sorter/Prettier failure |

When JSX is selected but the source parses as TSX, the route retries parsing only to identify the likely mismatch and returns a specific instruction to switch to TSX. It does not silently switch parsers. The client preserves the source, and selecting TSX automatically retries formatting with the same source.

Failed requests do not return partially transformed source. The client clears the formatted result and diagnostics for the failed attempt but does not clear or rewrite the source.

## 8. Frontend state contract

Current single-workspace state and request lifecycle:

- The draft provider retains source input, selected parser, Tailwind-order preference, and duplicate-removal preference.
- The formatter client owns formatted output, class count, removed count, formatting state/error, copy feedback, toast feedback, and history save/quota state.
- Any source, parser, or Tailwind-option change triggers the component formatting effect. The client waits 300 ms before issuing POST /api/format-component.
- Starting a new request clears the previous output and request-specific counts/error so the UI cannot present stale output as current.
- Each request has an AbortController and monotonically increasing request identifier. Cleanup aborts the previous request; success, failure, and completion handlers update the UI only if their request is still current.
- Parser switching additionally invalidates the active request immediately, clears stale output/counts/error and pending action feedback, retains source and Tailwind preferences, changes parser, and lets the normal effect issue a new request.
- The source and output CodeEditor components use key={parser} so the editor model is remounted for the selected JSX/TSX language.
- When source is cleared, the empty-input effect aborts active work and clears output, class count, removed count, error, and formatting state.
- Do not couple formatting to authentication or database availability. Formatting remains available to guests; history Save is protected.

The primary /tool workspace must call only /api/format-component. The separate /api/format-tailwind route is legacy compatibility behavior, not an alternate mode in the current tool UI.

## 9. History compatibility

Current history schema supports options.mode and parser metadata. Legacy records without mode are interpreted as Tailwind records.

The single-workspace UI must not silently parse raw Tailwind class text as JSX.

Required compatibility behavior:

1. Continue displaying, previewing, copying, and deleting every historical record.
2. When restoring a component record, restore its source and JSX/TSX parser plus sort/duplicate options.
3. When restoring a Tailwind-only record, convert the saved class string into a safe JSX sample wrapper, such as a div with an escaped className string. Keep the original saved record unchanged.
4. Clearly label the action as restoring a Tailwind string into a JSX className example, rather than pretending it was a complete source file.
5. If the saved record already contains markup with static class/className attributes, avoid double-wrapping; use a safe parser-aware conversion or show the legacy record in history detail with an explicit Copy original action.
6. Do not change the five-record quota or owner authorization.

Server-side history class metrics must remain AST-derived for component source, and legacy calculation must remain compatible with old records.

## 10. Preservation invariants

The formatter must preserve:

- Imports and exports.
- Component/function/variable names.
- Hook order and dependency arrays.
- Control flow and expression order.
- Object/array order and values.
- Event handlers and callbacks.
- JSX names, attributes, spreads, and children.
- Motion values, variants, transitions, and event props.
- Strings and template literals outside class/className.
- Dynamic class expressions outside explicitly supported static segments.

No eval, Function, dynamic import, source execution, or runtime rendering of pasted code.

## 11. Required tests

- JSX and TSX parse/format.
- Named/default/namespace/alias/type/side-effect import handling.
- Long import formatting and safe comment/attribute fallback.
- Static class/className whitespace normalization.
- Template literal with no interpolation and with one/multiple interpolations.
- Escape/unsafe quasi fallback.
- Dynamic class expressions preserved.
- Motion tags/props preserved.
- Spread props, nested JSX, handlers, hooks, comments, objects, arrays, and ordinary templates preserved.
- Sorting disabled/enabled.
- Duplicate removal disabled/enabled and source-order conflict precedence.
- Final output parses.
- Idempotency: format(format(source)) === format(source).
- Existing Tailwind legacy endpoint contract remains unchanged until deprecation.

Current component formatter tests are colocated under src/app/lib/formatter and src/app/api/format-component. Full regression commands are npm test, npx biome check src, and npm run build.

## 12. Implemented workspace behavior

- No Tailwind/Component mode switch.
- The compact JSX/TSX selector drives both editor models and the parser passed to the API.
- No large, full-width formatter-mode toolbar.
- Source and output editors use the available desktop height in two columns.
- Mobile/tablet stacks source then output.
- Grid rows must be explicit so the parser/editor header does not expand into an empty viewport-height area.
- Output preserves source line breaks and indentation.
- Keep automatic formatting, Tailwind-aware sort, duplicate removal, copy, save, clear, loading, error, and parser-mismatch interactions.


## 13. Compact formatter workspace and clear interaction (implemented)

- The formatter workspace must not repeat a large page title or explanatory subtitle above the editing surface. Keep only the compact animated formatter icon at the left and the JSX/TSX parser selector aligned to the top-right.
- Keep the top control rail compact (about 40px) and let source/output editors consume the remaining desktop viewport height. Remove redundant outer vertical padding; retain a comfortable small gap between editor panels.
- On desktop, the main editor grid uses one constrained row with `min-height: 0` so Monaco can fill the available height without creating page-level overflow. On smaller screens, preserve the stacked source-first layout and its usable minimum panel height.
- The source panel retains its visible Clear button. In component mode, show a small “Double-click to clear” hint immediately to the left of that button when source exists.
- Double-clicking the Component source header clears the current source using the same short fade/blur transition as the explicit Clear action. Double-clicks originating from buttons must not trigger the header shortcut; Monaco text selection and editing must never be intercepted.
- Keep the animated formatter icon, parser control, editor panel headers, output processing/actions and existing footer behavior. Do not change formatting requests, parser selection, ordering, duplicate removal, save/copy, history, or toast behavior while refining the workspace layout.


### 13.1 Code-surface clear hint (implemented)

- The “Double-click source to clear” instruction sits as an absolute, top-layer cue inside the upper-left of the component source code surface, not beside the header Clear button.
- Reserve the same small vertical inset in Monaco and mobile textarea while the cue is visible, so it never obscures the first source line.
- Keep the cue pointer-events disabled: it is instructional only. Clearing is bound to a double-click anywhere in the editable source code area and to the existing Clear button; the panel header is not a shortcut target.
- The output editor and Tailwind text mode do not receive this inset or cue.

### 13.2 Formatter header and responsive placeholder typography

- Keep the animated formatter icon at the left of the compact workspace header and place a restrained “Formatter” label immediately beside it. The JSX/TSX parser selector remains aligned to the right.
- Keep the label compact and truncation-safe so the header does not crowd the parser control on narrow screens.
- Responsive placeholder typography applies only to the empty-editor example text, not to source text entered by the user:
  - Mobile: 11px with a compact 24px line height.
  - Tablet: 12px with a proportional line height.
  - Desktop: 13.5px with the existing 28px line height.
- Apply the same responsive scale to the mobile textarea placeholder and the desktop Monaco placeholder overlay. Preserve the editor's actual input font size and Monaco configuration.
- Do not change formatter behavior, editor language models, parser switching, source content, or request lifecycle.

