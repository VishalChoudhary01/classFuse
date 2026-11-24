# Formatter single-workspace implementation plan

**Status:** Approved plan; implementation not yet complete.  
**Branch:** feature/admin-page  
**Scope:** Remove the temporary two-mode formatter UI and make complete JSX/TSX component formatting the single primary workflow.

## 1. Objective

The component engine is already present in the repository. The next change is a focused product/UI simplification, not a rewrite of the parser or formatter engine.

Target:

- One complete-source formatter.
- JSX and TSX parser choice.
- Tailwind-aware class normalization/order/conflict removal inside JSX.
- One source editor and one source-preserving output editor.
- Existing copy, save, history, theme, Motion, responsive, and error behavior preserved.

Do not rebuild the engine or reintroduce a standalone Tailwind mode.

## 2. Current code baseline

The current branch still contains a transitional dual-mode client:

- FormatterDraftProvider.js stores mode, parser, separate Tailwind and component sort flags.
- FormatterClient.js branches between normalizeClasses() plus /api/format-tailwind and /api/format-component.
- The workspace renders a full-width Formatter Mode selector above the editors.
- InputEditor receives a mode prop and changes label/placeholder by mode.
- OutputEditor receives a mode prop and has two output renderers.
- History records can include options.mode and component parser metadata.
- Older records may have no mode or may be explicit tailwind.

The component engine is implemented in:

- src/app/lib/formatter/component-request.js
- src/app/lib/formatter/component-parser.js
- src/app/lib/formatter/component-class-normalizer.js
- src/app/lib/formatter/component-tailwind-sorter.js
- src/app/lib/formatter/component-source-formatter.js
- src/app/lib/formatter/tailwind-service.js
- src/app/api/format-component/route.js

## 3. Target user experience

### Source editor header

Left side:

- Status dot.
- Label: Source code.

Right side:

- Segmented parser selector: JSX and TSX.
- Clear action.

Do not show a separate card/header that says Formatter mode, Tailwind mode, or Component mode.

### Output editor header

- Status dot.
- Label: Formatted output.
- Processing/success/error feedback.
- Optional Tailwind ordering control.
- Optional conflict-removal control when ordering is enabled.
- Save and Copy actions.

The output body must preserve all newlines and indentation. Use a whitespace-preserving pre/code presentation, not the Tailwind word-by-word renderer.

### Layout

Desktop:

- Editor shell fills the available viewport below Navbar.
- Two columns: source and output.
- Compact editor headers.
- No full-width mode toolbar.
- No unexplained empty row consuming editor height.

Tablet/mobile:

- Stack source first, output second.
- Each editor can grow to a comfortable minimum height.
- Header controls wrap without overflow.
- Page scroll works; editor inner scroll must not trap or break Lenis.

## 4. Phase 0 — Re-audit and freeze current component engine

- Confirm branch and head.
- Inspect the current component parser, source formatter, sorter, API, and tests.
- Do not modify formatter engine code in this phase.
- Capture current test/build status on the branch.

**Exit gate:** Existing component formatting behavior and API are understood and covered by current tests.

## 5. Phase 1 — Simplify draft provider

Update FormatterDraftProvider.js.

Remove primary product state that exists only for the old mode split:

- mode
- setMode
- separate old Tailwind-only sort preferences

Keep:

- input
- parser (JSX default, TSX selectable)
- sortEnabled (single component-pipeline setting)
- removeDuplicates (enabled only when sortEnabled)
- clearDraft
- stable provider value memoization

History restore should populate unified options. Legacy Tailwind history is handled in Phase 6, not silently treated as JSX.

**Exit gate:** No mode state is needed by the new formatter client; parser and options persist across navigation.

## 6. Phase 2 — Simplify FormatterClient

- Use /api/format-component as the only formatter API called by the primary workspace.
- Remove normalizeClasses() and sortTailwindClasses() from this client.
- Remove the old separate Tailwind sorting effect and the mode-dependent output state.
- Use one formatted output state, one pending state, one error state.
- Keep the 300ms component request debounce and AbortController cancellation.
- Clear stale output/metrics when a new input/options request begins.
- Keep original input on errors.
- Keep current classCount/removedCount from the component API.
- Keep history quota fetch, explicit Save, Copy, toast, and cleanup behavior.
- Formatter remains usable without sign-in; history Save continues to require authentication.

**Exit gate:** Every source input is sent only to the component route, and no plain-input path remains in the primary workspace.

## 7. Phase 3 — Source editor header

Update InputEditor.js:

- Remove mode prop and all Tailwind/Component conditional labels/placeholders.
- Label the editor Source code.
- Place JSX/TSX selector inside the existing compact editor header.
- Keep clear animation and clear button.
- Keep accessible textarea label.
- Keep a code-oriented sample placeholder showing imports, a component function, a multiline template-literal className, a dynamic interpolation, and a Motion prop.
- Keep the header compact on mobile; parser selector and clear action may wrap without creating a separate toolbar row.

**Exit gate:** Parser selection is visible and usable at desktop, tablet, and mobile widths.

## 8. Phase 4 — Output editor

Update OutputEditor.js:

- Remove mode prop and mode-dependent title/description.
- Use Formatted output as the heading.
- Keep Tailwind order and duplicate-removal controls as optional component pipeline settings.
- Show duplicate-removal explanation only while ordering is enabled.
- Keep processing, success, and error feedback.
- Keep Save and Copy buttons and saved quota information.
- Keep code output in whitespace-preserving pre/code presentation.
- Remove old word-by-word Tailwind output path once no caller needs it.
- Keep click-to-copy, keyboard copy, selection, and accessible labels.

**Exit gate:** Long JSX/TSX output retains line breaks and can be copied/saved correctly.

## 9. Phase 5 — Fix editor grid and viewport sizing

Update the formatter grid shell in FormatterClient.js and relevant panel sizing in InputEditor/OutputEditor.

- Remove full-width Formatter Mode panel entirely.
- Remove the layout row that existed only for the mode selector.
- Define desktop rows explicitly (for example: one minmax(0,1fr) editor row after the page shell, or equivalent based on actual Navbar height).
- Use min-h-0 on the grid and both editor panels.
- Use min-w-0 on both columns.
- Keep two columns only when width can support readable editors.
- Avoid a fixed large toolbar gap.
- Source and output panels should fill available space below Navbar, not create an oversized header row.
- On smaller screens use one column and natural document height with comfortable editor min-heights.

**Exit gate:** At desktop resolution, both editor panels start directly under Navbar and fill the remaining available height without a large empty header. At mobile/tablet, content is readable with no horizontal overflow or nested-scroll trap.

## 10. Phase 6 — History compatibility

Current history data contains:

- options.mode: component plus parser for new component records.
- options.mode: tailwind for explicit legacy/new Tailwind records.
- Some older records may have no mode.

The unified workspace cannot silently parse raw Tailwind class text as JSX.

Required compatibility behavior:

1. Continue displaying, previewing, copying, and deleting every historical record exactly as before.
2. When restoring a component record, restore its source and JSX/TSX parser plus sort/duplicate options.
3. When restoring a Tailwind-only record, convert the saved class string into a safe JSX sample wrapper, such as a div with an escaped className string. Keep the original saved record unchanged.
4. Clearly label the action as restoring a Tailwind string into a JSX className example, rather than pretending it was a complete source file.
5. If the saved record already contains markup with static class/className attributes, avoid double-wrapping; use a safe parser-aware conversion or show the legacy record in history detail with an explicit Copy original action.
6. Do not change the five-record quota or owner authorization.

Server-side history class metrics must remain AST-derived for component source, and legacy calculation must remain compatible with old records.

**Exit gate:** All old records remain accessible and can be restored/copied/deleted without losing original data.

## 11. Phase 7 — Brand metadata

Update BrandInfo and relevant metadata copy only after the one-workspace UI works:

- Replace badge Tailwind with a concise React/JSX descriptor only if it fits the current compact wordmark line.
- Replace the old typo-containing tagline with a short component-formatting promise.
- Avoid claiming TypeScript support beyond TSX parser behavior.
- Keep logo geometry, wordmark typography, and badge sizing unchanged.

Potential tagline: Messy components in. Clean code out.

Do not redesign the brand or landing page as part of this workspace change.

## 12. Phase 8 — Tests and regression

Required tests:

- JSX and TSX formatting.
- Template interpolation preservation.
- Import declaration one-line behavior where safe.
- Hooks, functions, Motion props, event handlers, spread props, JSX children, comments.
- Tailwind ordering enabled/disabled.
- Duplicate/conflict removal enabled/disabled.
- Error and source-preservation behavior.
- Debounce cancellation and stale-request prevention.
- Save/restore in unified state.
- Legacy Tailwind history restore conversion.
- Responsive visual checks.
- Navbar/account menu, theme, Lenis, GeminiBorder, CopyToast, and history unaffected.

Run:

~~~bash
npm test
npx biome check src
npm run build
~~~

Do not weaken CI scope to make a check pass.

## 13. Phase status

| Phase | Status |
|---|---|
| Phase 0 — Re-audit current component engine | Complete |
| Phase 1 — Simplify draft provider | Complete |
| Phase 2 — Single component API pipeline | In progress |
| Phase 3 — JSX/TSX source header | Complete |
| Phase 4 — Unified formatted output | In progress |
| Phase 5 — Existing layout retained; responsive verification pending | In progress |
| Phase 6 — Legacy history compatibility | Implemented; regression verification pending | In progress |
| Phase 7 — Not required for this scope | Deferred |
| Phase 8 — Tests and regression | Pending |

The current branch has a working transitional dual-mode implementation and a component formatting backend. Do not mark the single-workspace refactor complete until the phases and exit gates above have been verified.


## 14. Implementation progress — component-first workspace

Implemented on `fix/testimonial`:
- JSX/TSX is the only parser selector; no user-facing formatter mode switch.
- The draft provider stores one source, parser, component Tailwind-order options, and a legacy-restore notice.
- Every workspace request formats complete source through `/api/format-component`.
- Source and formatted output history saves use component metadata.
- Legacy Tailwind-only history restores into a JSX className sample without changing the saved record.
- The standalone Tailwind API route is retired.
- The source placeholder is one shared message; mobile relies on the textarea placeholder and desktop uses Monaco's overlay.

Still required before calling this complete: automated tests, production build, review the API/formatter AST behavior against JSX and TSX examples, verify the history conversion and save/restore flows, and check responsive rendering.
