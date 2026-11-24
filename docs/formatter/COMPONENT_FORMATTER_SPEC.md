# ClassFuse component formatter specification

**Product mode:** one component formatter  
**Parser choices:** JSX and TSX  
**Status:** current engine exists; single-workspace UI simplification is the next planned change.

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
- When source parses as TSX but JSX is selected, explain that the user should select TSX rather than showing only a generic parse failure.

## 3. Core pipeline

~~~text
Full source
  -> request validation
  -> Babel parse (jsx / tsx)
  -> inspect JSX class / className attributes
  -> compact safe static class/template segments
  -> optional Tailwind ordering and twMerge
  -> Prettier (Babel / Babel TypeScript parser)
  -> safe import declaration compaction
  -> parse final source
  -> return complete output, count, removed count, diagnostics
~~~

Implementation files:

- src/app/lib/formatter/component-request.js
- src/app/lib/formatter/component-parser.js
- src/app/lib/formatter/component-class-normalizer.js
- src/app/lib/formatter/component-tailwind-sorter.js
- src/app/lib/formatter/component-source-formatter.js
- src/app/lib/formatter/tailwind-service.js
- src/app/api/format-component/route.js

The current package includes Prettier and @babel/parser. Use the existing server-side formatter modules rather than adding another parser/printer without a demonstrated gap.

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

- Whitespace compaction is always part of formatting.
- Tailwind order is optional.
- Conflicting utility removal is optional and enabled only while sorting is enabled.
- Sorting uses the existing Prettier Tailwind sorter with src/app/globals.css as the Tailwind v4 stylesheet.
- Duplicate/conflict cleanup uses tailwind-merge.
- Merge conflicts are resolved in source order before sorting so original last-wins behavior is preserved.
- Each static template quasi is processed independently.
- No class conflict is inferred across an interpolation boundary.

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

Error codes include:

- INVALID_REQUEST
- SOURCE_TOO_LARGE
- UNSUPPORTED_PARSER
- INVALID_COMPONENT_SYNTAX
- COMPONENT_FORMAT_FAILED

Parse errors return line/column when available. Failed requests do not return partially transformed source.

## 8. Frontend state contract

Target single-workspace state:

- source input
- parser (jsx / tsx)
- sortEnabled
- removeDuplicates
- formatted output
- classCount
- removedCount
- formatting status/error
- copy feedback
- history save status/quota

Remove the mode selector and old plain Tailwind normalizer/sorting pipeline from the primary formatter client when the single-workspace implementation phase is complete.

Do not couple formatting to authentication or database availability. Formatting remains available to guests; Save is protected.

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
- Component formatting is handled only by the whole-source formatter endpoint; the standalone Tailwind-only endpoint is retired.

Current component formatter tests are colocated under src/app/lib/formatter and src/app/api/format-component. Full regression commands are npm test, npx biome check src, and npm run build.

## 12. Agreed workspace UX target

- No Tailwind/Component mode switch.
- JSX and TSX selector appears in the source editor header.
- No large, full-width formatter-mode toolbar.
- Source and output editors use the available desktop height in two columns.
- Mobile/tablet stacks source then output.
- Grid rows must be explicit so the parser/editor header does not expand into an empty viewport-height area.
- Output preserves source line breaks and indentation.
- Keep Tailwind-aware sort, duplicate removal, copy, save, clear, loading, and error interactions.


## 13. Compact formatter workspace and clear interaction

- The formatter workspace must not repeat a large page title or explanatory subtitle above the editing surface. Keep only the compact animated formatter icon at the left and the JSX/TSX parser selector aligned to the top-right.
- Keep the top control rail compact (about 40px) and let source/output editors consume the remaining desktop viewport height. Remove redundant outer vertical padding; retain a comfortable small gap between editor panels.
- On desktop, the main editor grid uses one constrained row with `min-height: 0` so Monaco can fill the available height without creating page-level overflow. On smaller screens, preserve the stacked source-first layout and its usable minimum panel height.
- The source panel retains its visible Clear button. In component mode, show a small “Double-click to clear” hint immediately to the left of that button when source exists.
- Double-clicking the Component source header clears the current source using the same short fade/blur transition as the explicit Clear action. Double-clicks originating from buttons must not trigger the header shortcut; Monaco text selection and editing must never be intercepted.
- Keep the animated formatter icon, parser control, editor panel headers, output processing/actions and existing footer behavior. Do not change formatting requests, parser selection, ordering, duplicate removal, save/copy, history, or toast behavior while refining the workspace layout.


### 13.1 Code-surface clear hint

- The “Double-click source to clear” instruction sits as an absolute, top-layer cue inside the upper-left of the component source code surface, not beside the header Clear button.
- Reserve the same small vertical inset in Monaco and mobile textarea while the cue is visible, so it never obscures the first source line.
- Keep the cue pointer-events disabled: it is instructional only. Clearing is bound to a double-click anywhere in the editable source code area and to the existing Clear button; the panel header is not a shortcut target.
- The output editor does not receive this inset or cue; the workspace no longer has a standalone Tailwind text mode.


## 14. Component-first workspace implementation

The formatter workspace has one source contract: complete React component/file source. The JSX/TSX selector controls the parser, not a separate editor mode.

- Every format request posts the complete source to `/api/format-component`.
- Tailwind ordering and duplicate/conflict resolution are options within the component AST pass.
- The standalone `/api/format-tailwind` route and its workspace pipeline are retired.
- Source and formatted output are saved as complete source strings with parser and component formatting options.
- Legacy history entries remain viewable and are not rewritten. Restoring an older class-only Tailwind entry wraps its class string in a JSX component; older markup entries are restored as source and produce a notice.
- The source editor uses one generic component-source placeholder. Mobile uses the textarea's native placeholder; desktop uses the Monaco overlay only, preventing a duplicate placeholder.
