# Formatter single-workspace implementation record

**Status:** Implemented on the formatter integration branch; PR #16 targets develop.  
**Branch:** fix/tsx-parser-output-clear  
**Last reviewed:** 25 November 2026

This document records the delivered implementation. It supersedes the earlier phase plan that described a dual-mode formatter as the current state.

## 1. Delivered product behavior

ClassFuse has one complete-source formatter. Users paste a complete React component or source file, choose JSX or TSX, and receive the entire formatted source. JSX and TSX are parser selections, not separate formatter modes.

The workspace includes:

- A compact top rail with the animated formatter icon and a JSX/TSX segmented selector.
- A source editor with parser-specific JSX and TSX example placeholders.
- A complete-source formatted output editor.
- Optional Tailwind ordering and duplicate/conflict removal within the component formatting pipeline.
- Copy and authenticated history save actions.
- Responsive desktop two-column and mobile stacked editor layouts.

The standalone Tailwind-only formatter route and its separate workspace flow are retired.

## 2. Parser selection and retry behavior

| Detail | JSX | TSX |
|---|---|---|
| Default | Yes | No |
| Babel plugins | jsx | jsx, typescript |
| Prettier parser | babel | babel-ts |
| Monaco language | JavaScript | TypeScript |
| Monaco model extension | .jsx | .tsx |

The selected parser is controlled in FormatterHeader.js and persisted in FormatterDraftProvider.js.

When TypeScript syntax is pasted while JSX is selected:

1. The JSX parser rejects the syntax.
2. The API tries TSX parsing only to identify the likely parser mismatch.
3. If valid TSX, the UI shows a specific instruction to select TSX, including source location where available.
4. The original source remains untouched; no parser is silently switched.
5. Selecting TSX aborts/invalidate the previous request, clears stale result/error/metrics, keeps the same source, and triggers a fresh formatting request.

The format client uses a 300 ms debounce and AbortController cancellation. Request IDs ensure an older response cannot replace a newer result.

## 3. Whole-component formatting pipeline

POST /api/format-component receives:

- code: complete JSX/TSX source.
- parser: jsx or tsx (defaults to JSX).
- sortEnabled: optional Tailwind ordering flag.
- removeDuplicates: optional conflict cleanup flag, effective only when ordering is enabled.

The API validates input types and parser choice, enforces a 160,000-character source limit and a 512 KiB JSON-body limit, parses with Babel, and returns the whole formatted component. Empty source yields empty output/zero metrics. Parse/format failures return no partial output and do not replace the source.

Formatting stages:

1. Parse the complete source with the selected Babel parser.
2. Inspect JSX class and className attributes.
3. Compact safe static class strings and static portions of template literals.
4. Optionally order static Tailwind class segments.
5. Optionally use tailwind-merge to remove conflicting utilities. Conflict precedence is resolved in original source order.
6. Run Prettier over the complete source (babel for JSX, babel-ts for TSX).
7. Recompact safe static class values after Prettier, safely compact eligible imports, and parse the final output again.

Dynamic interpolation, conditional values, variables, helper calls, events, hooks, Motion props, spread props, nested JSX, and non-class strings remain source expressions; pasted code is never executed.

## 4. Source placeholders

The source editor selects one of two full-component examples based on the selected parser.

Both examples intentionally show:

- motion/react imports.
- Nested JSX and nested motion elements.
- Multiline Tailwind className attributes to demonstrate the formatter's whitespace normalization.
- Responsive and dark-mode utilities.
- Dynamic JSX content and array mapping.
- Motion properties including initial, animate, whileHover, whileTap, whileInView, viewport, and transition.

The JSX placeholder uses JavaScript. The TSX placeholder adds Metric and FeatureCardProps type declarations and typed component props.

These are placeholders only. The source value remains empty until the user types or pastes code. On mobile, the native textarea placeholder is the sole placeholder. On desktop, the Monaco overlay is the sole placeholder. The overlay is only rendered when the desktop Monaco editor is active, preventing duplicate/overlapping placeholder text on mobile.

Implementation: src/app/components/InputEditor.js and src/app/components/CodeEditor/index.js.

## 5. Source cleanup behavior

The source panel exposes a Clear button and a double-click shortcut inside the editable source surface.

Both use the same approximately 180 ms fade/blur transition. Before the source value is emptied, FormatterClient.js invalidates the request ID, aborts the active request, cancels the debounce timer, clears output/class metrics/parse errors/processing state, and resets copy and saved feedback. The input is then set to an empty string after the animation.

Double-clicks originating in buttons or Monaco suggestion/hover/parameter-hint/menu surfaces are ignored. The “Double-click source to clear” cue is visible only while source exists and has pointer events disabled. The parser selection and Tailwind preferences are retained when source is cleared.

## 6. Saving and legacy history

New saves contain the original source, complete formatted output, component mode metadata, parser, Tailwind sorting options, and removed-duplicate count. History remains owner-scoped, requires an authenticated active user, and retains the five-record quota.

Legacy items remain available:

- Existing component history restores source, parser, and options.
- Class-only Tailwind history restores inside a generated JSX className wrapper.
- Older markup history restores as source without double-wrapping.
- A notice describes the conversion; the stored record itself is unchanged.
- Preview, copy, restore, and delete remain available.

## 7. Relevant implementation files

| Area | File |
|---|---|
| Provider draft state | src/app/Provider/FormatterDraftProvider.js |
| Formatting request lifecycle and state | src/app/tool/FormatterClient.js |
| Parser selector | src/app/components/layout/FormatterHeader.js |
| Source editor, placeholders, clear behavior | src/app/components/InputEditor.js |
| Formatted output/actions | src/app/components/OutputEditor.js |
| Mobile textarea / desktop Monaco | src/app/components/CodeEditor/index.js |
| Parser validation and limits | src/app/lib/formatter/component-request.js |
| AST parser | src/app/lib/formatter/component-parser.js |
| Static class normalization | src/app/lib/formatter/component-class-normalizer.js |
| Tailwind ordering/conflict removal | src/app/lib/formatter/component-tailwind-sorter.js |
| Complete-source formatting | src/app/lib/formatter/component-source-formatter.js |
| Tailwind service | src/app/lib/formatter/tailwind-service.js |
| Public formatter endpoint | src/app/api/format-component/route.js |
| Legacy history conversion | src/app/history/HistoryClient.js |
| History API and quota | src/app/api/history/route.js |

## 8. Verification and integration

The JSX/TSX placeholder syntax correction is included in commit ce8113e06348b19320286cd2e0effd8d168d77ee. The associated Vercel preview build reached READY; the build log reported successful compilation, TypeScript step, and static page generation.

This deployment confirms the Next.js production build for that commit. It does not by itself claim that every automated test or authenticated browser interaction was run. Keep npm test, npx biome check src, and manual source/restore checks as regression gates.

The implementation branch is integrated through PR #16 into develop; main and production are separate and are not changed by this implementation record.
