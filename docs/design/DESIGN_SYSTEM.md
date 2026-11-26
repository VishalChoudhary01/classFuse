# ClassFuse design system

**Implementation source:** src/app/globals.css, shared UI components, and current formatter/admin screens.

This document records the existing visual language. It does not introduce a new palette or replace the Tailwind classes already used by the application.

## 1. Visual principles

- Developer-tool aesthetic, not a generic analytics SaaS dashboard.
- Near-black and charcoal editor surfaces in dark mode.
- Light neutral surfaces in light mode.
- Lime/green is the primary brand and successful-action accent.
- Yellow/gold is used for brand detail and secondary emphasis.
- Technical metadata uses compact uppercase monospace labels.
- Thin borders, restrained shadows, subtle glows, and clear text hierarchy.
- Motion communicates state changes and transitions; it must not obstruct code editing or reading.

## 2. Existing CSS tokens

The exact values below are defined in src/app/globals.css. Use existing semantic Tailwind token classes rather than inventing per-page hex values.

### Brand

| Token | Value |
|---|---|
| --brand-yellow | #ffd101 |
| --brand-gold | #fab50e |
| --brand-lime | #aed222 |
| --brand-lime-green | #91c826 |
| --brand-green | #61c53b |
| --brand-deep-green | #5ebc3a |

Brand gradient: yellow → gold → lime → green, defined by --brand-gradient.

### Base, surfaces, typography, and borders

| Token | Light | Dark |
|---|---|---|
| Background | #f7f7f6 | #0b0b0c |
| Surface | #fbfbfa | #111113 |
| Surface subtle | #f3f3f1 | #18181a |
| Surface hover | #eeeeec | #202023 |
| Surface elevated | #ffffff | #18181a |
| Foreground | #20201f | #ededed |
| Foreground secondary | #484848 | #aca7a7 |
| Foreground muted | #6f706d | #a1a1aa |
| Foreground subtle | #969793 | #71717a |
| Border | #e3e3e0 | #27272a |
| Border strong | #d1d1cd | #3f3f46 |

### Input/output accents and success

| Token | Light | Dark |
|---|---|---|
| Primary | #0284c7 | #38bdf8 |
| Primary soft | #e8f6fc | #082f49 |
| Secondary | #7c3aed | #a78bfa |
| Secondary soft | #f1edff | #2e1065 |
| Success | #059669 | #34d399 |
| Success soft | #ecfdf5 | #052e24 |
| Success border | #a7f3d0 | #065f46 |

### Editor and code surfaces

| Token | Light | Dark |
|---|---|---|
| Editor | #f2f2f0 | #101012 |
| Editor surface | #e8e9e6 | #121413 |
| Editor surface subtle | #dedfdb | #171a18 |
| Editor success surface | #e1e7df | #101610 |
| Editor border | #d9dbd6 | #202421 |
| Editor success border | #c7d5c2 | #315a30 |
| Editor text | #30332f | #dce7d8 |
| Editor muted text | #686b65 | #929b95 |
| Editor code green | #2f6328 | #91c826 |
| Editor code lime | #566b00 | #aed222 |
| Editor code gold | #8a6100 | #fab50e |
| Editor code danger | #95594f | #d98a7e |
| Editor success text | #347629 | #61c53b |

Focus token: light #0284c7, dark #38bdf8.

## 3. Typography

The root layout loads:

- Geist for the primary sans-serif UI.
- Geist Mono for code and technical metadata.
- Exo 2 for the ClassFuse wordmark.

Use:

| Context | Treatment |
|---|---|
| Marketing hero | Large editorial sans-serif |
| Application page title | Compact sans-serif, clear hierarchy |
| Editor title | 12–14px semibold |
| Body/helper text | 11–14px muted |
| Technical metadata | 9–11px uppercase monospace |
| Source/output | Monospace, preserve source whitespace |

Do not use marketing-heading sizes for editor panels. The primary work area is code, not a hero section.

## 4. Application layout

### Formatter target layout

- Do not show a separate full-width Formatter Mode card.
- Show only the animated formatter icon at the left of the compact top rail and the JSX/TSX parser control at the right; do not add a large page title or subtitle.
- The source and output panels share the remaining available desktop height.
- Keep the top formatter rail compact: animated formatter icon at the left, JSX/TSX parser control at the right; do not show a large Formatter title or explanatory subtitle.
- Desktop: two columns, input first and output second. Use a single constrained grid row with min-height: 0 so Monaco fills available height rather than pushing the page taller.
- Keep outer vertical spacing minimal while retaining a small gap between source and output panels.
- Each editor header stays compact; controls wrap naturally on narrow screens.
- Show the small “Double-click source to clear” cue as an absolute top-layer overlay at the upper-left of the component source code surface. Reserve matching editor top inset while visible so the cue does not cover code. Keep the cue pointer-events disabled; clearing is bound to a double-click anywhere in the editable source code area or the visible Clear button. The panel header is not a shortcut target. Ignore buttons and interactive Monaco popups; double-clicking code intentionally clears instead of selecting a word.
- Internal editor scrolling must not break page scrolling or Lenis behavior.

### Panel surfaces

- Header: editor-surface token, thin bottom border.
- Body: editor token.
- Source and output: monospace.
- Success state: editor success tokens.
- Error state: use the existing semantic danger treatment; do not invent a new red palette for a single page.

## 5. Buttons and controls

- Use compact heights and consistent radii for editor controls.
- Primary action: lime/green treatment, readable contrast.
- Secondary actions: neutral editor-surface treatment with border.
- Destructive actions: muted danger treatment, confirmation for irreversible actions.
- Disabled controls must visually and functionally communicate disabled state.
- Keyboard focus must remain visible.
- A responsive layout change is not a reason to make every button full-width. Preserve intrinsic button width, height, padding, and typography when a button wraps onto its own line. Use full-width buttons only when the action hierarchy and interaction pattern explicitly call for it.

Avoid oversized toolbar buttons and duplicated labels.

### Output history Save button

- In dark mode, the enabled Save action must have a clearly perceptible but restrained hover response: brighter success border/surface, a soft green shadow and a faint success ring.
- Keep the saved and saving states visually stable and disabled; do not apply hover lift or hover styling while either state is active.
- Preserve the existing save handler, quota gating, loading feedback and saved confirmation.

## 6. Motion language

Motion is used through motion/react.

Existing application micro-interactions include:

- Copy confirmation.
- Save confirmation.
- Clear-input transitions.
- Status feedback.
- Auth modal open/close.
- Profile dropdown interactions.
- Page transition and scroll storytelling.

Guidance:

- Micro interaction: about 120–180ms.
- Small panel/row transition: about 180–280ms.
- Larger section transitions: about 500–700ms when content requires it.
- Avoid word-by-word animation for full source code because it destroys line breaks and makes code harder to scan.
- Use a whitespace-preserving pre/code presentation for complete component output.
- Never add continuous decorative animation that competes with code.

### Animated breadcrumbs

- The formatter workspace uses a compact animated icon in its top rail rather than a text breadcrumb or page-title block. Keep the parser selector independent from the icon's hover animation.
- A breadcrumb without a valid destination is treated as the current page automatically. Mark current items with active: true explicitly for clarity; never render a Next.js link with an undefined or empty href.
- Roll out the shared AnimatedBreadcrumbs component to the admin overview, user directory, testimonial moderation, account settings, and community testimonial pages. Keep the current page as the active final crumb and link ancestor crumbs to their existing destinations.
- Use the shared AnimatedBreadcrumbs component for nested workspace and admin pages that expose breadcrumb navigation.
- Each breadcrumb uses a semantic animated icon, a restrained hover/focus surface, and a one-shot animation when the current page mounts. The current crumb remains visually active after pointer exit and exposes aria-current="page".
- Ancestor crumbs remain real Next.js links. Keep separators decorative and hidden from assistive technology.
- Breadcrumbs must wrap safely on narrow screens, preserve the page's existing heading hierarchy, and respect reduced-motion preferences.

### Animated icon interaction system

Use @animateicons/react/lucide for semantic UI icons in the landing page, formatter tool, account menu and admin workspace when a matching icon exists. Do not replace functional controls, labels or accessible names with icons.

**Default interaction contract**

- Idle icons remain still.
- Pointer hover and keyboard focus trigger one short, hand-crafted animation; pointer exit/blur returns the icon to its resting pose.
- Active navigation items retain a visible selected treatment (accent icon/text and a restrained row surface/indicator). Play the icon's animation once when the active route becomes active; do not loop it just because the route remains selected.
- Processing icons are driven by the real operation state, not a guessed or duplicated local loading flag. They remain animated for the complete request, including when the pointer leaves, and settle when the request finishes.
- If hover/focus overlaps processing, processing owns the animation lifecycle; leaving the control must not stop an in-flight processing animation.
- Use the component's imperative startAnimation()/stopAnimation() handle when animation must be coordinated with asynchronous state. The stock hover helper alone is not sufficient for an icon whose animation must persist during processing.
- Keep animation decorative: buttons/links retain semantic text, accessible names, focus rings, disabled state and original handlers.

**Tailwind ordering control**

- The Tailwind ordering control uses SlidersHorizontalIcon from @animateicons/react/lucide.
- Animate it on hover/focus while idle, and keep its motion engaged for the actual ordering API request. The existing formatter request lifecycle remains the source of truth.
- Do not change request payloads, debounce behavior, duplicate-removal dependencies, result handling or error fallback just to animate the icon.

**Admin testimonial moderation**

- Use Animate Icons for moderation status badges, approve/reject/hide/delete actions, refresh, search, consent indicators and pagination controls.
- Status icons retain text labels. Action icons animate on their interactive hover state; the refresh icon follows the existing queue-loading state.
- Keep action labels, disabled states, delete confirmation, moderation API requests, search behavior and pagination unchanged.

**Account menu and admin navigation**

- Use the matching animated icon for each existing menu destination/action.
- Detect the current route and expose it with aria-current="page"; preserve a persistent active row treatment after pointer exit.
- Hover/focus animates only the item being interacted with. Do not animate every menu icon when the dropdown opens.
- Preserve existing route destinations, role-based visibility, sign-out behavior, outside-click close and Escape handling.

### Account settings

- Present this as a personal account page: show the user's display name and email, then the sign-in methods available for that account.
- Do not expose deployment/provider configuration states or OAuth environment terminology in user-facing copy.
- Hide unlinked providers that are unavailable; retain already-linked providers in the list even if a provider cannot currently be newly connected.
- Show the email/password method only when the account has a password credential.
- Keep provider connection callbacks and authentication safeguards unchanged. Do not add profile editing, password changes, unlinking or account deletion without their own complete backend and security flows.
- Use subtle entrance/stagger motion and animated inline feedback. Respect reduced-motion preferences and keep content readable when motion is disabled.
- Provider action buttons remain compact at every breakpoint. If they wrap to a new line on mobile, keep their natural width and align them to the content edge; do not stretch them to fill the row.
- On small screens, stack account identity and provider content without horizontal overflow. Keep provider descriptions readable and action targets accessible.

## 7. Responsive behavior

| Viewport | Formatter |
|---|---|
| Desktop | Input and output side-by-side, equal flexible columns |
| Tablet | Stacked or two columns only when both remain comfortably readable |
| Mobile | Single column, source first, output second; controls wrap within headers |

For all screen sizes:

- Use min-width: 0 on flex/grid children.
- Use min-height: 0 where panels are in constrained grid/flex layouts.
- Keep editor code scrollable without clipping action controls.
- Keep the parser selector accessible in the input header.
- Avoid horizontal page overflow.

## 8. Accessibility

- Every textarea/editor has an explicit accessible label.
- Parser selection uses a labeled native select or equivalent keyboard-accessible control.
- Buttons use semantic button elements and clear labels.
- Loading/success/error status uses aria-live="polite" where appropriate.
- Errors preserve source input.
- Dialogs support Escape, focus management, and return focus to the trigger.
- Color is never the only indicator of status.

## 9. Component design rules

- Prefer existing tokens and reusable editor primitives.
- Use single-purpose components and preserve current interactions.
- Do not introduce a parallel theme system.
- Do not put large decorative headers above the two editor panels.
- Keep code panels visually dominant and supporting controls secondary.

## 10. Change control

When adding a new color or token:

1. Confirm no existing semantic token fits.
2. Add the paired light/dark value to globals.css.
3. Expose it through @theme inline if it is needed as a Tailwind utility.
4. Reference the token in components.
5. Update this document.

This avoids hard-coded color drift.

### Formatting history

- Treat History as a personal formatting library, not an analytics dashboard.
- Keep a compact overview derived from the existing list response: saved records, component records, and classes removed. Show neutral placeholders while loading and real zero values when the list is empty.
- Derive the storage progress from the current five-record quota; do not add a second quota source or fabricate activity.
- Render saved records as a newest-first vertical list. Keep source previews bounded and fetch complete source/output only through the existing detail action.
- The empty state explains that saving is manual and links to the formatter. Never render sample or fabricated history entries.
- Use animated icons for Preview, Restore, Delete, Retry, and dialog close. Trigger a short animation on hover/focus; processing animation follows the actual request state. Respect reduced motion.
- Use the existing `workspace-action-primary`, `workspace-action-neutral`, and `workspace-action-danger` variants. Their light/dark hover surfaces must remain theme-specific and sufficiently contrasted.
- Keep action buttons compact and intrinsic-width at every breakpoint. When actions wrap on mobile, they remain compact; do not stretch them to fill the row.
- Preserve authenticated history APIs, the five-record cap, optimistic delete/rollback, preview detail fetch, restore parser/options behavior, and unsaved-source confirmation.

### Admin community moderation actions

- Keep moderation actions visually ordered by consequence: **Approve** uses the primary positive action treatment; **Reject** uses the outlined destructive treatment; **Hide** remains neutral; **Delete** is a quiet destructive action and remains visually subordinate to Reject.
- Use one shared compact action component for moderation, search, refresh, and pagination so height, horizontal padding, icon alignment, focus ring, disabled state, and press feedback remain consistent.
- Keep action buttons intrinsic-width when they wrap on narrow screens. Never stretch every moderation action to full width just because the row wraps.
- Active queue filters use the primary selected treatment; inactive filters use neutral secondary styling. Status badges communicate record state and must not resemble action buttons.
- Animated icons respond to hover and keyboard focus, and only reflect real pending work. Respect reduced-motion preferences.
- Maintain distinct, high-contrast hover surfaces in light and dark themes. Destructive hover should remain restrained and must not visually compete with the primary approval action.
- Keep the existing confirmation before permanent deletion and preserve all moderation API requests and status transition rules.

### Admin action-button consistency

- Use the shared `workspace-action-primary`, `workspace-action-neutral`, and `workspace-action-danger` treatments for dashboard shortcuts, account management, global history, and testimonial moderation.
- Primary actions use a restrained green surface and maintain readable foreground contrast in both themes. In dark mode, primary hover stays on a dark green surface with a light foreground; never let a utility hover class introduce a white background with a pale foreground.
- Neutral actions use a charcoal/green-tinted surface in dark mode and a muted sage surface in light mode. Hover foreground contrast must increase, not fade.
- Destructive actions retain a muted red surface and readable red foreground; do not reuse destructive styling for safe retry or refresh actions.
- All action buttons share compact intrinsic sizing, consistent 32px height, focus-visible ring, pressed feedback, disabled state, and reduced-motion behavior. When wrapping, buttons remain content-width rather than stretching.
- Search, filter, refresh, pagination, detail close, retry, and record actions should follow the same interaction contract. Status labels are informational and must not inherit button hover behavior.
- Keep primary approval/entry actions visually dominant; keep destructive actions subordinate unless the action itself is the page's primary intent.

