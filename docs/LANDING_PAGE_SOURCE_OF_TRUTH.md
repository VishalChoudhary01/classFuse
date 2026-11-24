# ClassFuse — Landing Page Source of Truth

**Status:** Approved product, content, experience and motion blueprint  
**Working branch:** \`feature/landing-page\`  
**Product name:** ClassFuse  
**Scope:** Public homepage, its sections, copy, visual system, interaction and motion engineering  
**Last updated:** 24 November 2026

This is the single authoritative brief for the ClassFuse public landing page. It owns the landing page's information architecture, product messaging, section content, visual composition, layering, motion choreography, responsive behavior, theme behavior and performance acceptance criteria.

It does not replace the application design system, formatter specification, API reference or backend architecture. When implementation details are needed, those domain documents remain authoritative.

---

## 1. Product understanding

### 1.1 What ClassFuse is

ClassFuse is a source-code formatter for complete React component source, including JSX and TSX. It formats the component's source layout and applies Tailwind-aware cleanup to safe static \`class\` and \`className\` values inside the component.

**The product is not limited to cleaning HTML class strings.** A developer can provide a complete component or source file, select the JSX or TSX parser, and receive formatted component source.

The core product flow is:

\`\`\`text
Complete component source
          ↓
Choose JSX or TSX parser
          ↓
Format the complete source
          ↓
Normalize safe static class values
          ↓
Optionally sort / remove duplicates
          ↓
Review, copy or save the result
\`\`\`

### 1.2 The product promise

**Messy component in. Clean component out.**

Supporting explanation:

> ClassFuse formats complete JSX and TSX components—not just class strings. It cleans up source layout, makes Tailwind class values easier to read, and preserves the code you wrote.

The promise is about clarity and predictable formatting, not code generation or automatic refactoring.

### 1.3 What the formatter actually does

The landing page may communicate these implemented capabilities:

- Formats complete JavaScript/JSX and TypeScript/TSX component source.
- Offers JSX and TSX parser selection.
- Uses a parser-aware component formatting pipeline and Prettier for source layout.
- Compacts whitespace in supported static multiline \`class\` and \`className\` values.
- Normalizes safe static portions of template-literal class values while leaving dynamic interpolation expressions in place and in order.
- Optionally applies Tailwind utility ordering.
- Supports optional duplicate/conflict cleanup as part of the Tailwind-aware formatting options. Duplicate cleanup is effective only when Tailwind sorting is enabled.
- Preserves imports and their order, component structure, hooks and hook order, props, event handlers, expressions, JSX children and Motion properties.
- Provides source and output editors, copy actions and saved history.
- Protects the formatter workspace behind an active signed-in session. Signed-out visitors are shown the existing login modal and return to `/tool` after successful sign-in.

### 1.4 What ClassFuse does not claim to do

Do not state or imply that ClassFuse:

- Executes, evaluates, mounts or previews pasted source code.
- Refactors component architecture or changes application behavior.
- Rewrites business logic, hooks, event handlers, props or Motion configuration.
- Removes unused imports or automatically optimizes JavaScript logic.
- Understands arbitrary dynamic class expressions and rewrites their runtime result.
- Guarantees that every possible JavaScript or TypeScript file is supported beyond the documented JSX/TSX component formatting contract.
- Measures productivity gains, performance improvements or developer adoption with analytics the product does not collect.
- Has customer logos, user counts, ratings, testimonials or benchmark results unless those facts are explicitly verified and approved.

Prefer **formats**, **organizes**, **normalizes**, **preserves**, **optional ordering** and **duplicate cleanup**. Avoid vague or inflated claims such as “AI-powered code intelligence”, “zero bugs”, “perfect code” or “instant code optimization”.

---

## 2. Positioning and audience

### 2.1 Primary audience

1. **React and Next.js developers** who work with complete JSX/TSX components and want consistent, readable source.
2. **Frontend developers using Tailwind CSS** whose class values become difficult to scan in large components.
3. **AI-assisted developers** who receive generated components and want to format and review the result before using it.
4. **Frontend teams and design-system contributors** who want predictable component formatting and optional Tailwind ordering.

Do not position the product exclusively for AI-generated code. AI-assisted development is a relevant use case, not the entire market.

### 2.2 User problem

Developers often receive or write complete components containing:

- Multi-line imports and component declarations.
- JSX opening tags with long attribute lists.
- Nested JSX expressions and conditional rendering.
- Long multiline Tailwind values.
- Repeated utilities and inconsistent ordering.
- Motion props, event handlers and dynamic class expressions mixed with static markup.

Manually cleaning only a class string does not solve the source-formatting problem. ClassFuse works on the component source while applying Tailwind-aware cleanup where it is safe.

### 2.3 Differentiation

The central differentiator is:

**Whole-component formatting with Tailwind-aware class cleanup.**

The page must repeatedly make the distinction visible:

- Input is a complete component, not a detached class string.
- The JSX/TSX parser is explicit.
- The component is formatted as source.
- Tailwind processing applies inside supported static class values.
- Dynamic code and component behavior remain intact.

### 2.4 Message hierarchy

| Priority | Message | Where it appears |
|---|---|---|
| 1 | Format complete JSX/TSX components | Hero headline and first paragraph |
| 2 | Tailwind-aware cleanup happens inside the component | Hero visual and component demo |
| 3 | Sort and remove duplicates when desired | Demo controls and feature section |
| 4 | Keep component logic, props and Motion behavior intact | Preservation section |
| 5 | Sign in to open the formatter workspace | Hero CTA and existing authentication modal |

---

## 3. Landing page narrative and section order

The homepage should move through a clear decision journey:

1. **Understand:** This formats complete React component source.
2. **See:** Watch a real component move from messy input to clean formatted output.
3. **Trust:** Understand exactly what changes and what is preserved.
4. **Evaluate:** Learn the workflow, parser choices and Tailwind-aware controls.
5. **Relate:** Recognize relevant development workflows and use cases.
6. **Resolve:** Get precise answers about JSX/TSX, dynamic classes, ordering and account requirements.
7. **Act:** Open the formatter.

### 3.1 Canonical section order

| Order | Section ID | Working name | User question answered |
|---:|---|---|---|
| 00 | \`hero\` | The component formatter | What is ClassFuse? |
| 01 | \`product-proof\` | More than a class string cleaner | What exactly does it work on? |
| 02 | \`component-demo\` | Watch a component transform | What changes in my source? |
| 03 | \`workflow\` | A clear four-step workflow | How do I use it? |
| 04 | \`capabilities\` | Built for real component source | Which capabilities matter? |
| 05 | \`use-cases\` | Fits the way frontend work happens | When is it useful? |
| 06 | \`preservation\` | Format the source. Keep the behavior. | What stays untouched? |
| 07 | \`testimonials\` | Developer feedback | What do real users say? |
| 08 | \`faq\` | Practical questions | Are my concerns covered? |
| 09 | \`final-cta\` | Put the component through ClassFuse | What should I do next? |
| 10 | \`footer\` | Product and supporting links | Where can I go next? |

Testimonials are conditional: render this section only when the public API returns approved, consented testimonials. Do not show placeholder quotes, fabricated people or empty testimonial cards.

### 3.2 Navigation and CTA contract

Keep the existing global Navbar and theme toggle. The landing page should not create a competing second navigation system.

- Primary CTA label: **Format a component**
- Primary CTA: signed-in visitors use the page transition to open `/tool`; signed-out visitors see the same cover/reveal transition followed by the existing login modal with `/tool` as the callback destination.
- Do not add a static sign-in reassurance line beneath the hero CTAs.
- Secondary CTA label: **See the transformation**
- Secondary CTA destination: \`/#component-demo\`
- Workflow links may point to existing anchors.
- Do not change authentication, profile menu or navigation behavior as part of the landing page redesign.

---

## 3.3 Global corner-radius system — mandatory across ClassFuse

This is the **single authoritative radius system for the entire ClassFuse product**. It applies to the public landing page, formatter tool/workspace, and admin pages. It supersedes every older radius instruction in this document, including any earlier 2px–4px or 3px-only guidance. Do not reintroduce sharp 3px surfaces or choose radii ad hoc.

**Rollout order:** apply and visually audit the landing page first (Hero through Final CTA, including the reveal footer). Once the landing page is consistent, carry the same tokens and behavior into the formatter tool/workspace, then admin pages. The product-wide standard is defined now; the implementation priority is landing page first.

### Radius tokens

Use these exact values for UI surfaces. Prefer shared CSS variables/design tokens where the project supports them; otherwise use the matching Tailwind arbitrary-value class. Avoid generic radius utilities when they obscure the intended token.

| UI element | Standard radius | Tailwind class |
|---|---:|---|
| Large section cards, feature cards, proof cards, comparison cards and testimonial surfaces | **12px** | `rounded-[12px]` |
| Editor/workspace panels, code previews, demo windows and nested content panels | **10px** | `rounded-[10px]` |
| Primary and secondary buttons, icon buttons and prominent action controls | **8px** | `rounded-[8px]` |
| Tabs, active tabs, segmented controls, selectable rows and accordion triggers | **7px** | `rounded-[7px]` |
| Chips, badges, status labels, metadata tags and compact filter controls | **6px** | `rounded-[6px]` |
| Tiny decorative indicators and compact non-interactive marks | **4px** | `rounded-[4px]` |

Circular avatars, status dots, toggle knobs, parser apertures, orbits and intentionally circular artwork remain circular. Do not force these primitives into the radius scale.

### Non-negotiable consistency rules

- Apply the same radius token to default, hover, focus, active, selected, pressed, loading and disabled states. States may change color, border, background, elevation or motion; they must not jump to a different radius.
- Primary buttons may use stronger fill, contrast, typography and spacing than secondary buttons, but both use the **8px** button radius. Do not use pill-shaped CTAs.
- Cards use **12px** consistently across sections. Do not mix sharp cards with rounded cards in the same visual family.
- Nested editor/demo panels use **10px**. If a nested panel is itself a card, use the card token only when its visual role is genuinely a standalone card.
- Tabs and accordion controls use **7px**, including their active state. Chips and badges use **6px**; do not leave them as tiny 2px rectangles or turn them into full pills.
- The outer edge of a grouped control may follow its parent panel radius, while each individual control follows its own token. Avoid doubled borders and awkward nested corner collisions.
- Keep the geometry identical in light and dark themes. Theme changes affect surface, border and contrast—not radius.
- Preserve visible keyboard focus rings. Do not clip focus indicators to make corners appear cleaner.
- Do not make informational surfaces look clickable. Apply the card radius without inventing hover affordances or button behavior.
- Avoid excessive rounding: no `rounded-full` for cards, tabs, chips or standard buttons. Reserve full circles for genuinely circular primitives.
- Review responsive layouts at desktop, tablet and mobile. Radius must remain consistent and should not change at breakpoints.
- Do not alter scroll architecture, section composition, animation choreography, footer reveal behavior or product functionality as part of a radius-only refinement.
- Before marking any page complete, inspect every visible card, panel, button, tab, chip, accordion trigger, menu surface and nested preview against this table.

### Animated formatter output border containment

The animated Gemini border around the formatter OutputEditor is a local decoration and must never escape its editor surface or overlap the site navbar/account menu.

- The `.gemini-border-wrapper` is a positioned, isolated `z-index: 0` stacking context with `overflow: hidden`.
- Keep the animated gradient overlay above the editor content **inside that wrapper only**. Its high local z-index must not become a page-level layer.
- Match the wrapper radius and OutputEditor shell radius at **10px**. Pass the radius explicitly from the formatter composition so the CSS mask, animated edge and visible editor shell stay aligned.
- Keep the rotating gradient, active/continuous behavior and existing pointer-events behavior intact.
- The site navbar remains above the formatter grid; do not solve this by disabling the border animation or by raising the output panel above navigation.

### Landing-page implementation scope — first priority

Apply the system in page order across:
1. Hero and its CTA/status label/workplace visual.
2. Product Proof — Beyond class strings.
3. Component Demo, including editor, preview and parser tabs.
4. Workflow cards and controls.
5. Capabilities — The details.
6. Use Cases — Made for component work.
7. Tailwind Syntax.
8. Source Preservation.
9. Testimonials.
10. FAQ.
11. Final CTA.
12. Scroll-revealed footer, including its actual controls.

The landing page must be audited in both themes and at desktop/tablet/mobile widths. Keep its current scroll-based motion and layered reveal footer intact.

### Formatter tool and admin rollout — after landing page

The same radius tokens are mandatory for the formatter tool/workspace and admin pages. Apply them to editor surfaces, output panels, history cards, dialogs, dropdowns, tabs, buttons, filters, form controls, tables, empty states and admin cards. Do not start this rollout until the landing-page radius pass is complete. Preserve all existing formatter, authentication, history, API and admin behavior; this is a visual consistency pass, not a functional redesign.

### Migration note

Older section specifications below may contain references to the previous 3px system. **This section takes precedence.** When a section is next refined, update its implementation and any nearby stale wording to the tokens above. Do not interpret an older 3px mention as an exception.

---

## 4. Section specifications: layout, final copy, layering and motion

The following copy is the recommended first implementation. Copy may be tuned for fit and readability, but the meaning and product accuracy must remain.

# 00 — Hero: The component formatter

**Section ID:** \`hero\`  
**Primary objective:** Communicate whole-component JSX/TSX formatting immediately and make the formatter the obvious next action.

### Final content

Eyebrow:

> JSX / TSX COMPONENT FORMATTER

Headline:

> Clean up the component.  
> Keep what makes it work.

Supporting paragraph:

> ClassFuse formats complete React components—not just class strings. It organizes JSX/TSX source, cleans supported Tailwind class values, and keeps your component logic intact.

Primary CTA: **Format a component**

Secondary CTA: **See the transformation**

Optional compact capability labels:

- Complete component source
- JSX and TSX
- Tailwind-aware cleanup
- Optional sort and dedupe

### Layout and composition

Use an editorial, asymmetrical composition rather than a centered SaaS hero.

- Desktop: keep the headline, paragraph and CTAs in a left-aligned content column. Let the parser artwork occupy the right half and extend behind the content only as a low-opacity atmospheric layer.
- The artwork must be unboxed: no editor frame, browser chrome, dashboard panel, code card or pipeline container.
- The parser should sit to the right of the copy, with the strongest visual activity concentrated around its core and output paths.
- Keep the hero proportionate to a typical laptop viewport: use a controlled headline scale, compact vertical rhythm and a shorter minimum desktop height rather than making the first section fill an oversized screen.
- Keep a controlled headline measure and deliberate line breaks. The artwork must never reduce text contrast or overlap interactive controls.
- Keep the CTA group close to the supporting paragraph and align it with the copy column.
- The hero should establish the complete input → parser → clean output metaphor in the first screen at common laptop widths.
- On mobile, keep the copy first and place a compact, simplified thread composition below it. Reduce stream count and detail rather than scaling the desktop artwork down.

### Visual layers

1. **Base environment:** the existing theme-aware ClassFuse background with restrained ambient light and no heavy grid.
2. **Incoming filaments:** multiple fine, continuous, solid curves entering from the left. Vary curvature, spacing and thickness to create depth without resembling connector lines in a flowchart. The static line must remain clearly visible in both themes; use a dark graphite/forest stroke in light mode and a softer pale graphite stroke in dark mode.
- Desktop implementation: five incoming solid filaments each carry three Tailwind utility labels. Labels are positioned from their own cubic Bézier path anchors, move with their stream group, and use a deterministic two-decimal tangent rotation. Keep source order intentionally mixed; mark duplicate occurrences red and render other source labels with theme-aware neutral text. On compact mobile artwork, show three principal streams and two labels per incoming stream.
3. **Parser core:** a restrained circular aperture that responds as each stream passes through. The outer housing gives a subtle pulse, the inner channel briefly tightens and opens, and the central light brightens before settling. Avoid brand badges, orbiting dots, stacked rotating ellipses and constant motion.
4. **Transformation:** streams gently converge through the core, then separate into ordered, evenly spaced paths on the right.
5. **Output filaments:** calm, continuous solid paths with one slim, rounded green liquid highlight traveling along each path. After the parser, reveal exactly one essential Tailwind utility label per outgoing thread, in a restrained ordered sequence with a subtle green text glow that remains legible in both themes. Blend a faint soft halo into a narrow brighter center stroke; avoid thick streaks, sharp points and separate traveling dots.
6. **Atmosphere:** broad, low-opacity radial light around the core, with a soft fade behind the hero copy.
7. **Content foreground:** all headline, description, CTA and trust content remains ordinary semantic HTML above the artwork.

Do not display editor panels, terminal UI or full JSX snippets in the hero artwork. A small, purpose-built Tailwind token sequence is allowed as the visual transformation: attach multiple class labels directly to each incoming thread, mark exact repeated utilities in red, then reveal only one essential class label on each outgoing thread with a restrained theme-aware green glow. Labels must follow their own curve and never appear as a detached floating token panel. The incoming labels intentionally demonstrate mixed ordering and repeated utilities; the outgoing labels show a simplified deduplicated, ordered result. This is a conceptual visual metaphor, not a live formatter execution, and it must not imply that optional duplicate removal or Tailwind ordering runs unless those options are enabled. All artwork is decorative, pointer-events-none and must never intercept scrolling, text selection or CTA clicks.

### Motion choreography

Run a calm, continuous processing loop only while the artwork is near the viewport and the intro transition has completed. The animation should feel like one living parser, not a step-by-step UI demonstration.

| Motion layer | Behavior |
|---|---|
| Incoming threads | Five desktop filaments carry three unordered class labels each; compact mobile uses three filaments with two labels each. Labels stay attached to their own curve and exact duplicate occurrences are red |
| Convergence | The incoming paths progressively narrow toward the parser aperture without abrupt snapping |
| Parser pulse | Each incoming liquid highlight triggers a synchronized soft pressure wave; the inner channel contracts and reopens while the center brightens and settles |
| Orbital detail | Omit rotating ornaments; motion is concentrated in the aperture response so the processing event remains clear |
| Output threads | Five outgoing filaments each carry exactly one essential class label (`flex`, `items-center`, `gap-4`, `px-6`, `text-sm`) with a restrained green glow |
| Reset | The loop is seamless, with no hard flash, scene wipe or sudden repositioning |

The scene may run continuously while visible, but it must pause off-screen and remain static when reduced motion is enabled. Keep the animation subtle enough that it supports rather than competes with the hero copy.

### Implemented hero visual — current source behavior

The current `HeroParserVisual` implementation uses five SVG Bézier filaments on desktop. Each incoming filament carries three class tokens. Duplicate examples are colored red; the labels are anchored to the corresponding input curve and tilted to follow its local tangent. The incoming token sequence is intentionally mixed and includes repeated utilities.

The parser is represented by a circular aperture with a soft ambient halo, an outer housing response, an inner iris contraction/expansion, and a central light response. The five stream pulses and parser response share a 7.2-second choreography with per-stream delays. Each filament remains as a continuous base stroke while a slim, rounded green liquid highlight travels along it.

The output side is deliberately quieter than the input: five output filaments each carry one class label only — `flex`, `items-center`, `gap-4`, `px-6`, and `text-sm`. These labels use a restrained theme-aware green glow. On compact mobile artwork, three principal streams are rendered with two incoming labels per stream and one output label per stream.

The component uses `useInView` to pause the loop when it is away from the viewport, `useReducedMotion` to keep the artwork static when reduced motion is requested, and `useId` to keep SVG gradient identifiers unique per instance. The artwork is decorative and `aria-hidden`; hero copy and actions remain semantic HTML. The animation is SVG plus `motion/react`, not a Three.js/WebGL scene.

### Rendering boundary

- Use SVG paths for the continuous filaments, gradients and small moving particles.
- Use \`motion/react\` for dash movement, particle travel, orbital rotation and the core pulse.
- Keep the artwork in one isolated decorative client component.
- Do not add Three.js/WebGL for this specific visual unless a later measured requirement needs real geometry, camera movement or lighting that SVG cannot provide. The current thread composition does not justify the dependency or a persistent GPU render loop.
- Do not render code, labels or important product copy into SVG textures or canvas. Keep all meaningful content in the semantic hero HTML.

### Theme direction

**Dark:** charcoal/near-black environment, graphite geometry, muted green reflections and low-intensity lime emissive accents.

**Light:** warm off-white/sage-neutral environment, clearly visible graphite/forest-green threads, dark readable source tokens, muted red duplicates, and deep-green cleaned tokens with a soft green text glow.

**Dark:** near-black environment, pale graphite threads, warm grey source tokens, restrained coral duplicates, and softly illuminated lime-green cleaned tokens. Keep token contrast readable without neon bloom.

### Performance and accessibility

- Render the headline, description, links and static SVG threads independently from the animation.
- Activate Motion-driven movement only while the artwork is near the viewport.
- Keep the desktop composition expansive: five input and five output streams. Simplify mobile to three principal streams with two readable input labels per path and one output label per path; reduce label size and detail without separating labels from their threads.
- Ensure solid paths and stationary node markers have sufficient contrast in light mode; reserve high-intensity lime for the moving pulse.
- Keep the headline and body copy scaled to the viewport, with compact spacing between eyebrow, heading, paragraph, CTAs and supporting labels.
- Use existing CSS variables for parser surfaces so dark and light themes stay synchronized.
- Avoid large blur filters, excessive particles and continuous layout-property animation.
- Respect reduced-motion preferences by rendering the same thread composition in a static state.
- Keep the artwork decorative and `aria-hidden`; meaningful content must remain in semantic HTML.

---

# 01 — Product proof: More than a class string cleaner

**Section ID:** \`product-proof\`  
**Objective:** Correct the old mental model before the detailed demo.

### Final content

Heading:

> Not another class-string cleaner.

Supporting paragraph:

> ClassFuse works with the component around the classes. Paste a complete JSX or TSX component, choose the parser, and format the source in one pass.

Four proof points:

1. **Whole source** — Format imports, component layout, JSX structure and supported source formatting in context.
2. **JSX or TSX** — Choose the parser that matches the component you are formatting.
3. **Tailwind-aware** — Normalize safe static class values and optionally apply Tailwind ordering.
4. **Behavior stays yours** — Keep hooks, props, handlers, dynamic expressions and Motion configuration intact.

### Layout and visual layering

- Use the compact editorial two-part composition: the main statement and explanation on the left, with four concise proof cards on the right.
- Preserve the wide-screen four-column rail, tablet two-column grid and narrow-screen vertical sequence.
- Each proof card uses the global 12px card radius; compact icon tiles use 7px, a restrained hover surface tint and a fine separator. Keep the horizontal top/bottom rails and vertical dividers that give the group its editorial structure.
- Use numbered markers and one compact lime-tinted icon tile per card. Add a faint internal highlight and soft icon halo only on hover; do not add heavy card shadows, thick borders or generic dashboard containers.
- Keep descriptions aligned and comfortably readable. Preserve the varied natural text lengths; do not force awkward equal copy or hide content.

### Layering

- Section ambient glow remains behind the content and must not affect pointer events.
- Each proof card has three restrained layers: a low-opacity hover wash, the content/icon layer and a fine lime underline that draws along the bottom edge on hover.
- Keep separators as structural dividers, not floating card outlines. Maintain contrast in both light and dark themes.

### Motion

- Reveal the statement and paragraph once with a low-distance opacity/y entrance.
- Stagger the four proof cards by approximately 85ms with a short 14px rise. Avoid blur-heavy entrances.
- Cards lift only 2px on hover. Use a subtle background wash, number/title accent response and a 2px underline draw; keep the layout still.
- Trigger Animate Icons from the card hover region. The icon should animate once and settle on pointer leave.
- No autoplay, perpetual card motion, scroll-jacking or fake button/active-tab behavior. These are informational proof cards, not navigation controls.
- Respect reduced-motion preferences for section reveals and hover movement; retain static visual hierarchy when motion is reduced.

### Implemented status

Implemented as `ProductProof.js`, immediately after the hero with the stable anchor `#product-proof`. The section keeps its asymmetrical editorial heading on the left and four aligned proof cards on the right. The cards cover whole-source formatting, JSX/TSX parser choice, Tailwind-aware static class cleanup and preservation of component behavior.

The card rail uses a fine top rule, compact bottom separators, restrained vertical dividers, 12px card corners, numbered markers and a compact lime icon surface. Cards form four columns on wide screens, two columns on tablets and a vertical sequence on mobile.

The four icons use Animate Icons `CodeIcon`, `GitBranchIcon`, `LayersIcon` and `ShieldCheckIcon`. `useIconHover` triggers each icon from its card hover region. A subtle wash, 2px lift and bottom underline provide feedback without making informational cards appear to be buttons. No continuous animation loop is used. Section and card motion respect reduced-motion preferences.

---

# 02 — Component demo: Watch a component transform

**Section ID:** \`component-demo\`  
**Objective:** Prove the complete-source workflow with a credible before/after component example.

### Final content

Eyebrow:

> THE TRANSFORMATION

Heading:

> One component. A cleaner read.

Supporting paragraph:

> This is the actual component formatter, not a pre-baked animation. Run a complete JSX or TSX component through ClassFuse to format its source, compact supported static class values, and preserve props, event handlers, dynamic expressions and Motion settings.

Panel labels:

- Input: **Original component**
- Output: **Formatted component**
- State labels: **JSX parser** / **TSX parser**
- Optional settings: **Tailwind order** / **Remove duplicates**

### Example source for the visual demo

Use a realistic component, not a detached HTML element. Keep the example small enough to read at desktop and mobile widths.

Input concept:

~~~jsx
import { motion } from "motion/react";

export function FeatureCard({ active, onSelect, title }) {
  return (
    <motion.button
      type="button"
      aria-pressed={active}
      initial={{ opacity: 0, y: 8 }}
      whileHover={{ y: -2 }}
      onClick={onSelect}
      className="
        group relative flex flex-col gap-4 gap-4
        items-start rounded-xl rounded-xl
        border border-zinc-200 bg-white px-5 py-4
        dark:border-zinc-800 dark:bg-zinc-950
      "
    >
      <span
        className={active ? "text-lime-600" : "text-zinc-950"}
      >
        {title}
      </span>
    </motion.button>
  );
}
~~~

The TSX parser uses the equivalent sample with a typed `FeatureCardProps` declaration. The source editor remains editable so visitors can inspect the real parser response, switch between JSX and TSX, and test malformed source diagnostics.

The demo sends the currently visible source and selected options to `POST /api/format-component`. It renders the returned output, static class-token count and removed-duplicate count; it does not use hard-coded output text or a simulated transformation. The initial Tailwind-order and duplicate-removal options are off, matching the formatter defaults.

The example contains duplicate utilities in a supported static class value and a conditional dynamic class expression on a nested element. Duplicate cleanup is only effective while Tailwind ordering is enabled. The dynamic conditional class expression, event handler, props and Motion settings remain intact.

### Layout and layering

- Place the editorial heading and explanation above a compact control rail, then use two balanced developer-workspace panes: original source on the left and formatted output on the right.
- Keep the parser selector in the source-pane context. Keep Tailwind ordering and duplicate-removal options visible but subordinate to the main Format component action.
- Use existing editor surface tokens, thin borders, monospaced typography and a readable code line-height. Avoid dashboard chrome and oversized rounded cards.
- Keep both panes independently scrollable with a useful minimum height; controls and status feedback must remain outside their scroll areas.
- Show an explicit empty output state before the first run, then render the actual API response. Provide copy feedback only when formatted output exists.
- Show compact result metadata: static class-token count, enabled Tailwind-order state and duplicate/conflict removal count when that option is active.
- Mobile: stack source then output, let the controls wrap naturally, and keep the format action reachable without horizontal scrolling.

### Implemented status

Implemented as `ComponentDemo.js` and placed directly after Product Proof. The old pinned `ScrollTransformation` is no longer rendered on the homepage; its source remains in the repository during migration and is not deleted as part of this change.

The demo uses an editable, realistic Motion-based `FeatureCard` component with JSX and TSX variants. Visitors can switch parsers, change the source, enable Tailwind ordering, enable duplicate removal when sorting is on, and run the real component formatter endpoint. The output pane displays the response from `POST /api/format-component`; there is no hard-coded or simulated output. Formatting errors include line/column details when the API provides them. The output can be copied after a successful run.

Default options mirror the formatter provider defaults: JSX, Tailwind ordering off and duplicate removal off. Whitespace normalization and whole-source Prettier formatting always run. The sample includes duplicated static class utilities and a conditional dynamic class expression, so the live result can demonstrate safe static processing while showing that runtime logic remains untouched. The UI invalidates stale output when source, parser or options change.

The section uses existing editor color tokens, independently scrollable code panes, a responsive stacked mobile layout and restrained Motion transitions. File, format and copy affordances use Animate Icons and trigger on interaction. The section does not execute or render the component.

### Motion choreography

- Reveal the intro once with a restrained opacity/y transition. Do not animate source characters or constantly move code lines.
- Formatting is user-triggered. Show a clear in-progress state, then resolve the output pane when the API responds; expose parser errors with line/column details when supplied.
- Changing the parser, source or options invalidates the previous result so output can never appear to represent stale settings.
- The Format component control sends the actual `/api/format-component` request. The copy control copies only the returned formatted output.
- Keep icon use consistent with §6.2: use Animate Icons for the file-code, format-arrow and copy affordances, with hover-triggered motion rather than automatic loops.
- Respect reduced motion for panel/reveal transitions and maintain keyboard focus, labels and disabled states.
- Never use scroll progress to pin the whole section for several viewport heights. Let the page scroll naturally.

---

# 03 — Workflow: Four clear steps

**Section ID:** \`workflow\`  
**Objective:** Make first use feel simple and low-risk.

### Final content

Eyebrow: **THE WORKFLOW**

Heading:

> From source to ready-to-use code.

Supporting paragraph:

> No setup ritual. Paste the component, choose its parser, decide how you want Tailwind utilities handled, then review the result.

Steps:

1. **Paste the component** — Bring the complete JSX or TSX source into the input editor.
2. **Choose the parser** — Select JSX or TSX to match the source.
3. **Format your way** — Clean the source and enable Tailwind ordering or duplicate cleanup when needed.
4. **Review and use** — Open the authenticated formatter workspace, inspect the formatted component and copy it. Private history remains available in the signed-in workspace.

### Layout and layering

- Use a horizontal four-step flow on wide screens, with four aligned columns and a restrained shared connector.
- Switch to a vertical sequence on narrow screens; the connector becomes a short vertical rail and must not overflow.
- Build a fine connector line behind the numbered step markers, keeping the line visually subordinate to the content.
- Keep each step to the exact title, one concise sentence and a matching Animate Icon visual cue.
- Avoid four giant cards, repeated shadows and excessive rounded surfaces; use open editorial spacing, fine separators and compact markers.
- Background may use a low-opacity technical grid; the connector carries the section's visual identity.

### Implemented status

Implemented as `WorkflowSection.js`, replacing the former AI-handoff story in the homepage sequence. The section uses the approved four-step content and is anchored at `#workflow`. The copy now describes the actual path: paste complete source, choose JSX/TSX, configure optional Tailwind ordering and duplicate cleanup, then review and copy from the signed-in formatter workspace. Private history is described only as an account feature.

The layout uses four open editorial columns on wide screens with a fine horizontal connector behind the numbered markers, two columns at tablet sizes and a vertical sequence with a vertical connector on mobile. It avoids heavy card containers and uses a restrained surface wash only while a step is active. Number markers use the compact 7px radius; icon hit-surfaces use the 8px radius.

Step cards are keyboard-focusable selection controls with `aria-pressed`. Pointer hover and keyboard focus temporarily activate a step; click/tap pins the selected step until another is selected. The active state coordinates the number marker, icon tint/halo, heading contrast, short underline and a lime progress trace on the connector. Previous steps receive a quieter completed treatment. Animate Icons components (File Code, Git Branch, Sliders Horizontal and Copy) respond to the relevant step hover and settle on pointer leave.

The base connector draws once on entry. Active progress then responds to hover, focus or selection without shifting the layout. Step content reveals with a short stagger, hover lift remains low-amplitude, and every automatic transition respects reduced-motion preferences. Native button keyboard behavior supports Enter and Space. The closing note reinforces that ClassFuse formats the source for review rather than executing or changing its behavior. The legacy `AICodingWorkflow.js` and its old visual subcomponents remain in the repository but are no longer imported by the landing page.

### Motion

- Draw the connector line as the section enters the viewport: horizontal on wide screens, vertical on mobile.
- Reveal the four steps in sequence with a short stagger and low-distance opacity/y transitions.
- Bring in each short description with its step; avoid animating every word separately.
- Use Animate Icons for the component input, parser choice, formatting options and copy/review cues. Trigger their hand-crafted motion on hover of the relevant step, then let them settle on pointer leave.
- Use a restrained step-marker and underline hover response, not a persistent pulsing or autoplay effect.
- Respect reduced motion by presenting the complete static workflow with the connector already visible.

---

# 04 — Capabilities: Built for real component source

**Section ID:** \`capabilities\`  
**Objective:** Explain the specific capabilities without bloated marketing language.

### Final content

Eyebrow: **THE DETAILS**

Heading:

> The details matter. So does the code around them.

Supporting paragraph:

> ClassFuse combines whole-source formatting with focused Tailwind-aware processing, so you can improve readability without turning formatting into a refactor.

Capability cards:

**1. Complete component formatting**

> Format JSX and TSX component source—not only the class attribute. Keep imports, component structure and expressions in context.

**2. Tailwind-aware class cleanup**

> Compact supported multiline static class values while preserving responsive variants, arbitrary values, selectors and dark-mode utilities.

**3. Optional Tailwind ordering**

> Apply the Tailwind-aware ordering pass when you want a predictable class sequence. Leave the original order in place when you prefer.

**4. Duplicate and conflict cleanup**

> Enable duplicate/conflict cleanup as part of the Tailwind-aware options. The formatter applies the documented option dependency rather than silently changing classes.

**5. Dynamic values stay dynamic**

> Keep runtime expressions and template interpolations intact. Safe static portions can be normalized without rewriting the dynamic expression.

**6. Copy and private history**

> Copy the formatted result immediately. Sign in when you want to save and revisit your recent work.

### Implemented status

Implemented as `CapabilitiesSection.js` and rendered immediately after the four-step workflow. It replaces the older `CapabilitiesSection.js` homepage section; the legacy file and its child components remain in the repository but are no longer part of the active homepage.

The six capability stories use the approved claims: complete JSX/TSX component formatting; Tailwind-aware cleanup of supported static class values; optional Tailwind ordering; duplicate/conflict cleanup only when ordering is enabled; preservation of dynamic expressions and template interpolations; and copy plus signed-in account history.

The asymmetrical bento layout leads with a large whole-source example, pairs Tailwind cleanup with ordering and duplicate controls, then gives dynamic values and account history their own supporting spaces. Abstract visual artifacts stay small and readable rather than becoming miniature dashboards. Six semantic Animate Icons are used: File Code, Layers, List Ordered, Copy Check, Code and History. Each icon animates on hover only; cards reveal once with a short stagger and a low-distance rise. The section respects reduced motion, uses existing theme/editor tokens and avoids full-card tilt, large shadow jumps and perpetual loops.

The previous BentoFeatures introduction claimed that duplicate utilities disappear during ordinary cleanup. This is corrected: whitespace normalization is always on, Tailwind ordering is optional, and duplicate/conflict cleanup runs only when the user enables it with ordering.

### Layout and visual layering

- Use a deliberately asymmetrical bento grid; not every card should have identical dimensions.
- Lead with the complete-component capability as the largest card.
- Pair the Tailwind and ordering cards as medium cards.
- Use smaller cards for dynamic values and history.
- Each card gets one visual artifact: component outline, class-token rail, ordering sequence, duplicate marker, interpolation bracket or history stack.
- Keep illustrations abstract and minimal; do not create mini dashboards with tiny unreadable text.

### Motion

- Cards reveal once with a gentle stagger as the grid enters the viewport.
- Use low-distance y translation and opacity.
- Match the hover language used by Product Proof and the Workflow cards: a restrained lime gradient wash from the upper-left, a clearer lime border, and a short 2px underline that draws in from the left.
- Raise a hovered card by only 2px. Animate the heading/eyebrow accent and a soft icon halo; the icon itself uses its matching Animate Icon motion and settles on pointer leave.
- Keep the gradient and halo subtle in both themes. Do not add heavy shadows, full-card tilt, layout shifts, or simultaneous always-on highlights across the grid.
- Hover effects must be isolated to the card under the pointer and must not change the bento grid dimensions or the artwork layout.
- Internal visual artifacts remain static, concise and readable; they support the claim rather than simulating a complete app.
- Respect reduced-motion preferences by removing the lift and keeping visual state changes immediate/subtle; avoid infinite particle or icon loops inside every card.

---

# 05 — Use cases: Fits the way frontend work happens

**Section ID:** \`use-cases\`  
**Objective:** Help developers recognize when to use ClassFuse.

### Final content

Eyebrow: **MADE FOR COMPONENT WORK**

Heading:

> When the component is ready, make the source easier to work with.

Supporting paragraph:

> ClassFuse fits into the moments when component code arrives quickly but still deserves a careful, readable finish.

Use-case 1 — **AI-assisted component output**

> Format generated JSX or TSX before reviewing and integrating it. Clean supported Tailwind values while keeping the component's behavior and expressions intact.

Use-case 2 — **Everyday React and Next.js work**

> Bring consistency to components with long opening tags, nested JSX, props and Tailwind values spread across multiple lines.

Use-case 3 — **Reusable UI and design systems**

> Keep utility-heavy components easier to scan. Apply Tailwind ordering when a consistent sequence helps your team.

### Implemented status

Implemented as `UseCasesSection.js` and rendered directly after Capabilities. The section uses a selectable three-scenario composition instead of an autoplay carousel: AI-assisted component output, everyday React/Next.js work, and reusable UI/design systems. Selecting a scenario crossfades a matching illustrative source fragment into the adjacent code surface.

The copy stays within the product contract: generated JSX/TSX is something a developer can format and review before integration; everyday components may contain long opening tags, nested JSX, props and multiline Tailwind values; reusable UI work benefits from scan-friendly utility classes and optional ordering. The section does not claim an AI integration or automatic design-system enforcement.

Each scenario uses a semantic Animate Icon (Sparkles, Component and Blocks) with interaction-triggered path animation. The selected scenario is exposed with `aria-pressed`, the source fragment is labelled illustrative and not executed, and the active sample updates only when the visitor selects another scenario. The code panel uses existing editor tokens, horizontal overflow for narrow code, a small active-line cue and a short crossfade/translation. The section respects reduced motion and does not autoplay.

### Layout and visual layering

- Use a split composition: three selectable editorial use-case rows on the left and one matching source-fragment panel on the right.
- Keep the choices open and editorial rather than wrapping each one in a large feature card. The active row receives a slim accent rail and restrained surface tint.
- Use recognizable component fragments as decoration, not external brand logos.
- Use the active source example to connect the three scenarios without requiring an autoplay carousel.
- Code fragments must be genuine JSX/TSX and must preserve the behavior represented by their props and expressions. Label them as illustrative source, not executed output.

### Motion

- A single component-source fragment changes only when a visitor selects one of the three use cases.
- Use a short crossfade and small horizontal movement, not a full scroll-jacking animation.
- Reveal each use-case item once when visible; animate the associated Animate Icon on hover and settle it on pointer leave.
- Respect reduced motion and keep keyboard focus visible on each selectable use-case control.
- Do not autoplay a carousel or change content while someone is reading.

---

# 06 — Preservation: Format the source. Keep the behavior.

**Section ID:** \`preservation\`  
**Objective:** Establish trust by explaining the boundary of transformation.

**Implementation status:** Implemented in `PreservationSection.js` and rendered after the use-case/Tailwind syntax content, before conditional testimonials. The two-column comparison, Animate Icons, staggered list reveals, responsive stacking, theme tokens and reduced-motion behavior are implemented.

### Final content

Eyebrow: **SOURCE PRESERVATION**

Heading:

> Cleaner formatting. Not a component rewrite.

Supporting paragraph:

> ClassFuse is a formatter, not a code generator. It improves source layout and applies the selected Tailwind-aware class processing without executing your component or changing its application logic.

Two-column comparison:

**What ClassFuse formats**

- Source layout and indentation.
- JSX/TSX opening tags and component formatting.
- Supported static \`class\` and \`className\` whitespace.
- Tailwind ordering when enabled.
- Duplicate/conflict cleanup when enabled and applicable.

**What stays yours**

- Imports and exports, including their order.
- Functions, hooks and hook order.
- Props, event handlers and expressions.
- Dynamic class expressions and template interpolations.
- JSX children, component nesting and Motion props.
- Your design and application behavior.

Footnote:

> Formatting is source transformation, not execution. Review the output before using it in your project.

### Layout and layering

- Use two substantial comparison surfaces with a thin separator.
- Left surface uses a restrained “formatted” accent, right surface uses a neutral “preserved” accent.
- Place the heading above the comparison so the promise is understood before reading the lists.
- Avoid red/green “bad code / good code” moralizing. The source is not bad; it is simply being formatted.
- Keep lists short and aligned.

### Motion

- Reveal both columns together to reinforce balance.
- Draw the central separator line once.
- Bring each list item in with a small stagger.
- Do not animate actual code text character by character.
- Use check or format glyphs sparingly; text must carry the meaning.

---

# 07 — Testimonials: Community notes

**Section ID:** `testimonials`  
**Implementation:** `src/app/components/landing/sections/TestimonialsSection.js`  
**Objective:** Let approved developer feedback build trust through an editorial, human presentation—not through fabricated proof, dashboard metrics or promotional decoration.

### Content and data contract

- The public `GET /api/testimonials` endpoint is the only source of displayed testimonial content. The route delegates public filtering to `listPublicTestimonialRecords`; the landing section must not bypass the repository, moderation or attribution-consent rules.
- Render only records returned by that public endpoint. Do not invent or locally seed quotes, names, roles, companies, avatars, ratings, logos, totals or customer claims.
- Keep the section absent while the request is loading and when the resolved result contains no items. Do not render an empty card, placeholder quote or fabricated skeleton testimonial.
- The client fetch uses `cache: "no-store"` and an `AbortController`; a failed request resolves to the same safe empty presentation rather than exposing stale or invented content.
- Use the supplied `content`, `name`, `role`, `company` and optional `avatarUrl` fields. Join role and company with a middle dot only when supplied. If no avatar is present, derive initials from the supplied display name; use the neutral `ClassFuse user` fallback only when the name is absent.
- Attribution consent and moderation remain backend concerns. Describe items as approved or published only where the product workflow supports that wording; never imply identity verification unless it is actually performed.

### Content hierarchy and editorial direction

The section should feel like a considered pause in the product story: real voices, generous reading space and restrained interface detail. The quote—not the card decoration or the carousel controls—must remain the dominant element.

- Section marker: reuse `SectionTitle` with number `07` and label `Community notes`. Its monospaced label, short animated rule and traveling lime accent dot establish continuity with the numbered landing-page sections.
- Headline: **“A clearer flow, / in developers’ words.”** Keep the deliberate two-line break. The first line states the idea; the muted second line adds a quieter human close.
- Supporting copy: **“First-hand notes from developers who have shared how ClassFuse fits into their component workflow.”** It explains why the feedback is relevant without claiming adoption scale or measured outcomes.
- Desktop header: use an editorial two-column composition. The title occupies the left column; the supporting paragraph sits aligned toward the lower/right edge of the second column. At smaller widths, stack the copy naturally and keep the heading left-aligned.
- Card content order: a restrained `COMMUNITY NOTE` metadata label; the testimonial quote; then the author's avatar or initials, name and optional role/company attribution anchored in the footer.
- The opening quote glyph is decorative and appears only at the wider breakpoint. It should frame the quote lightly, not become a giant graphic or compete with the words.
- Do not add a `PUBLISHED` chip, rating stars, customer logos, counters, fabricated badges or dashboard-style metadata. The current card uses only the `COMMUNITY NOTE` label.

### Composition and visual layer stack

Build the visual from a few deliberate planes. Keep the text plane crisp and dominant while lighting and atmosphere remain behind it.

1. **Section environment:** use the existing theme-aware page background and thin top divider. Two oversized, very low-opacity blurred green/lime ambient forms sit at opposing corners (upper-right and lower-left). They create depth across the section without becoming visible cards, borders or a bright spotlight behind the heading.
2. **Content frame:** center the section inside the shared wide landing-page container. The header uses a single-column layout on mobile and the asymmetrical two-column grid on desktop. Place the carousel below the header with a clear gap; constrain the card/carousel to a readable wide measure rather than stretching it edge-to-edge.
3. **Card shell:** use one active quote surface with `rounded-[12px]`, a quiet one-pixel border and clipped overflow. In light mode use the subtle surface treatment. In dark mode use the deeper charcoal glass surface `dark:bg-[#101310]/90`, `dark:backdrop-blur-2xl`, and a restrained inset highlight with a soft, low-contrast outer shadow. The dark surface should read as deep charcoal/green-black—not as a white-washed overlay and not as an opaque flat black slab.
4. **Cursor-light plane:** place the radial spotlight as an absolute, full-card, `pointer-events-none` layer at the card's `z-0` level. It must remain inside the card's isolated stacking context and clipped border radius. Use normal blending so the color remains legible against the glass; do not use screen blending or place the glow above the text.
5. **Top edge detail:** add the one-pixel green hairline across the top edge (subdued white in dark mode). Treat it as a surface highlight, not a second border or glowing frame.
6. **Reading plane:** keep the metadata, quote glyph, quote text and author footer in the foreground at `z-10`. The quote receives the largest type scale and most generous line-height. Use the author divider to anchor the footer without turning it into a separate inset card.
7. **Interaction plane:** place navigation outside and below the quote surface. Keep previous/next controls at the outer edges and the current index plus direct progress selectors centered between them. The controls should feel like editorial pagination, not a dashboard toolbar.

### Theme and surface values

- Card radius: `12px`; navigation buttons: `8px`; progress selectors: `6px`; avatar: circular. These values follow the global radius system above and must remain identical across themes and breakpoints.
- Idle card border: theme border token in light mode and a subtle white/10 edge in dark mode. While the spotlight is active, raise the edge only slightly (brand green in light mode, white/15 in dark mode).
- **Light spotlight:** use `rgba(48,108,39,0.20)` at the center and `rgba(48,108,39,0.07)` for the softer field. This is intentionally quieter than the original pass: the cursor should be discoverable without creating a saturated green wash over the pale surface.
- **Dark spotlight:** use `rgba(174,210,34,0.22)` at the center and `rgba(174,210,34,0.075)` for the softer field. Keep the dark card at `#101310` with 90% opacity and a strong backdrop blur; do not brighten the whole card to make the cursor effect visible.
- Spotlight geometry: `circle 620px`, strongest at the pointer, soft transition through 46%, transparent by 88%. Keep `mix-blend-mode: normal` and preserve quote contrast.
- The spotlight is a cursor affordance, not a decorative centerpiece. It must remain subordinate to the testimonial copy in both themes.

### Motion design and interaction choreography

Motion should clarify state and add tactility without turning the testimonial into a continuously animated showcase. The section is user-controlled: no autoplay, automatic slide rotation, scroll hijacking or cursor-dependent content.

- **Section entry:** the `SectionTitle` number and label reveal with a small fade/position change. Its short rule draws from left to right and the lime accent dot travels across it. The headline reveals once with a restrained upward fade; supporting copy follows with a small vertical offset and a short delay.
- **Headline pointer response:** on fine-pointer devices, only the second headline line (`in developers’ words.`) responds to pointer position. Use a spring-limited movement of approximately ±2.5px horizontally and ±1.8px vertically. Pointer exit returns it to rest. There is no cursor spotlight on the heading; do not add one.
- **Card entrance and slide changes:** use a finite, directional transition. The incoming card starts with a small horizontal offset (about 30px in the navigation direction), an 8px vertical offset and a restrained 4px blur, then resolves to its natural position and sharpness. The outgoing card moves a little in the opposite direction and fades with a lighter blur. Keep the transition short (about 0.42s) with the shared `[0.22, 1, 0.36, 1]` easing.
- **Card content reveal:** the decorative quote mark scales/fades into place; the testimonial copy fades upward by a few pixels; the author row follows slightly later. Keep these reveals brief and subordinate to reading. Do not animate individual letters or the actual testimonial text content.
- **Pointer tilt and hover:** on fine-pointer devices only, the card uses a subtle 3D tilt capped around 1.35° on X and 1.6° on Y, driven by pointer position through the shared spring configuration. Hover lift is only 2px. The effect must not change the card's layout or cause neighboring content to shift.
- **Cursor spotlight movement:** derive the radial-gradient center from pointer coordinates relative to the card. Smooth both axes through dedicated springs (`stiffness: 260`, `damping: 34`, `mass: 0.45`) rather than snapping the gradient on every pointer event. Fade in/out with a separate spring (`stiffness: 190`, `damping: 28`, `mass: 0.65`). On pointer exit, fade the light and return card tilt to neutral; do not animate React state for every pointer frame.
- **Carousel navigation:** previous/next buttons wrap around. Direct progress selectors jump to the requested record. Use the shortest direction for a direct jump. The active progress segment widens with a restrained spring; inactive segments remain compact. Announce the current index through the existing polite live region.
- **Drag and keyboard:** support horizontal drag/swipe only when more than one item exists. Change slides when movement exceeds roughly 68px or velocity exceeds roughly 520px/s; do not add momentum overshoot. Left/Right keys navigate when the card itself has focus. Keep clear visible focus indicators on all controls.
- **Control feedback:** arrow icons shift by only a couple of pixels on hover; navigation buttons use a minimal 1px hover lift and a subtle press scale. Preserve the `8px` button radius across idle, hover, focus and active states.
- **Single-item behavior:** when only one testimonial exists, omit previous/next controls, progress selectors and carousel-only instructions while retaining the quote and attribution composition.

### Responsive, accessibility and performance rules

- At mobile widths, stack the header, keep the quote measure readable, hide the decorative opening quote where space is constrained, and place carousel controls below the card. Drag/swipe must not interfere with vertical page scrolling (`touch-pan-y`).
- Keep every carousel action available without hover. Pointer light and tilt are enhancements only; they never contain information or indicate the active item.
- Detect fine-pointer capability before enabling cursor effects. Do not run tilt/spotlight on touch-only devices.
- Respect `prefers-reduced-motion`: remove pointer tilt, pointer spotlight and heading parallax; suppress directional movement and blur in slide changes; retain only brief opacity/state changes needed to communicate navigation.
- Preserve semantic carousel/slide roles, accessible labels for previous/next and each direct selector, `aria-current` for the active selector, and a polite announcement of the current index.
- Keep the spotlight and ambient forms `aria-hidden` and `pointer-events-none`. Decorative layers must not intercept clicks, text selection or keyboard focus.
- Avoid continuous animation, timers, autoplay, per-frame React state updates and unnecessary layout reads. Pointer coordinates should be measured only during relevant pointer events.

### Implementation status

Implemented in `TestimonialsSection.js`. The section uses the approved public API and is omitted while loading or when no public items are returned. It renders one editorial quote at a time with optional avatar/initials attribution, direct progress navigation, wrapping previous/next controls, keyboard navigation, threshold-based drag/swipe, directional slide transitions, spring-based card tilt and cursor spotlight, and a small second-line headline parallax. The card uses a deeper charcoal glass surface in dark mode and a deliberately reduced-intensity olive spotlight in light mode. No API, moderation, consent or testimonial records are changed by this section.

---

# 08 — FAQ: Practical questions

**Section ID:** `faq`  
**Objective:** Resolve real product questions accurately before the final conversion action.

### Approved FAQ content

**What does ClassFuse format?**

> ClassFuse formats complete JavaScript/JSX and TypeScript/TSX component source. It also applies Tailwind-aware cleanup to supported static class and className values inside the component.

**Is ClassFuse only for HTML class strings?**

> No. The main workflow accepts a complete component or source file. The JSX/TSX parser formats the component source, while Tailwind-aware processing works inside supported static class and className values.

**Does it support both JSX and TSX?**

> Yes. Choose JSX for JavaScript with JSX or TSX for TypeScript with JSX in the source editor header.

**Will it change my component logic?**

> No. ClassFuse formats source; it does not run or refactor your component. It preserves functions, hooks, props, event handlers, expressions, JSX children and Motion properties.

**What happens to dynamic class values?**

> Runtime expressions and template interpolations remain intact and in their original order. Safe static portions of a template literal can be normalized independently. Helper calls such as cn() and clsx() are preserved in the current version.

**Can I sort Tailwind classes?**

> Yes. Tailwind ordering is optional. When it is off, supported class values have their whitespace normalized while their original utility sequence is kept.

**Can it remove duplicate or conflicting utilities?**

> Yes, when duplicate/conflict cleanup is enabled with Tailwind ordering. This cleanup is not silently applied when sorting is off.

**Do I need an account?**

> An active signed-in account is required to open the formatter workspace. Signed-out visitors use the existing sign-in flow and return to /tool after authentication.

**Does ClassFuse execute or preview my component?**

> No. ClassFuse parses and formats source code only. It does not execute pasted code, mount the component or render a live preview.

### Layout and visual treatment

- Desktop: editorial introduction on the left and a quiet, full-width accordion list on the right.
- Mobile: introduction first, followed by the complete accordion list.
- Do not wrap all questions in a large rounded card or heavy shadow surface. Use fine dividers and a restrained active-row tint.
- Use the global radius system: 7px for accordion rows and question controls, 4px for the slim decorative active marker; no pill-shaped controls.
- Keep question rows comfortably touchable and keyboard accessible.

### Interaction and accessibility

- One answer is open at a time; the first item is open by default.
- Native buttons expose `aria-expanded` and `aria-controls`; each answer region is labelled by its question and made inert while closed.
- Keep a visible focus ring and do not make the icon the only indication of state.
- Use a simple plus-to-minus Motion SVG affordance rather than a static icon-library glyph.
- Collapse and expand answer height with a light opacity transition. Respect reduced-motion preferences and avoid blur-heavy movement.
- Do not animate the whole section repeatedly on scroll.

# 09 — Final CTA: Give your next component a cleaner finish

**Section ID:** `get-started`  
**Objective:** Close the page with one clear, low-friction action. This section is a conversion moment, not another workflow explanation.

### Final content

Heading:

> Give your next component a cleaner finish.

Supporting paragraph:

> Format complete JSX or TSX with optional Tailwind controls. Your component logic stays intact.

Primary CTA: **Format a component** — link to `/tool`.

Supporting access note:

> Sign-in is handled when you need access to your workspace.

### Layout and visual treatment

- Use one quiet, contained conversion surface with the 12px card radius.
- Desktop: generous editorial copy on the left and one decisive CTA on the right, separated by a fine divider.
- Mobile: stack the copy first and the action second; keep the CTA prominent without adding extra content blocks.
- Remove the repeated four-step workflow, repeated JSX/TSX eyebrow and repeated Tailwind-option explanation. Those details already have dedicated sections above.
- Keep only one primary action. Do not add a secondary CTA, feature list, badges, extra workflow labels, statistics or decorative UI cards.
- Use the existing theme-aware surface, border and typography tokens. Reserve green for the primary action and a restrained accent edge.
- Keep ambient light extremely subtle and static. Do not add a full-height stage, floating class confetti, constant pings or large moving background elements.
- Keep the headline as the dominant element; the supporting paragraph should be short enough to scan in one breath.

### Motion and interaction

- Reveal the single conversion surface once with a small opacity/vertical entrance and restrained stagger between copy and action.
- Keep hover movement on the CTA to a subtle 1px lift; the arrow may shift a few pixels. Avoid pulsing, repeated loops, large scale changes or attention-grabbing sheen sweeps.
- Respect `prefers-reduced-motion`.
- Keep the CTA as a normal accessible link to `/tool`; the existing authentication redirect handles signed-out visitors.
- Keep a visible keyboard focus ring and follow the global radius tokens: 12px card and 8px button.
- The section follows the FAQ and hands off directly to the existing footer.

# 10 — Footer: Scroll-revealed finish

**Component:** `src/app/components/layout/RevealFooter.js`  
**Section ID:** `footer`  
**Objective:** Close the landing page with the original layered reveal interaction, product-accurate positioning and useful navigation.

### Reveal behavior — preserve this interaction

- Keep the reserved reveal spacer after the homepage content: `h-[680px]`, `sm:h-[560px]`, `lg:h-[470px]`.
- Keep the footer fixed to the viewport bottom behind the main page content at `z-0`.
- Keep the homepage main content above it at `z-10`. As the user scrolls through the transparent reveal space at the bottom, the fixed footer is exposed progressively. This scroll-reveal composition is intentional and must not be replaced with a normal-flow footer.
- Keep the footer's original layered composition, ambient grid and low-opacity green atmosphere.
- Keep the animated thread/line motif, central parser pulse and output-line reveal. These should remain understated and should not compete with the footer content.
- Honor `prefers-reduced-motion`: render the same footer and reveal geometry, but stop continuous opacity/scale loops and avoid animated hover movement.

### Brand statement

> ClassFuse  
> JSX / TSX component formatter

Heading:

> Format the component.  
> Keep the behavior.

Supporting paragraph:

> Format complete JSX and TSX component source. Clean supported Tailwind class values, choose ordering when you need it, and keep your component logic intact.

### Navigation

**Product**
- Formatter — `/tool`
- How it works — `/#workflow`
- Capabilities — `/#capabilities`
- Component demo — `/#component-demo`
- Source preservation — `/#preservation`
- FAQ — `/#faq`

**Elsewhere**
- GitHub profile — `https://github.com/VishalChoudhary01`
- LinkedIn profile — `https://www.linkedin.com/in/vishal-kumar-choudhary-frontend-developer/`

These external links point to the existing creator profiles, not official ClassFuse brand accounts. Do not add unverified contact, legal or social destinations.

### Footer workflow motif

The animated visual should read as a component-source transformation, not a standalone class-string cleaner:

`component → format → preserve → optional Tailwind → ready source`

The order and duplicate cleanup controls remain optional. Do not imply that duplicate removal runs automatically.

### Layout and styling

- Retain the original responsive reveal dimensions and the layered dark footer composition.
- Keep existing product brand glow, animated center motif, bottom rule and large low-opacity `className` watermark.
- Preserve readable contrast and responsive spacing.
- Keep compact link hover affordances and keyboard focus states.
- Keep copyright year dynamic.
- The reveal spacer and fixed footer are intentional architecture; do not remove or flatten them during a visual cleanup.


---

## 5. Global visual system and layering

Use the existing ClassFuse brand as the foundation, not an unrelated new identity.

### 5.1 Brand direction

- Technical, calm, precise and creative.
- Developer tooling rather than analytics dashboard.
- Premium editorial typography rather than generic SaaS template typography.
- Lime/green remains the primary accent; yellow/gold stays a secondary detail.
- Neutral graphite and warm off-white surfaces carry most of the page.

### 5.2 Dark theme

- Main background: near-black charcoal.
- Elevated panels: graphite, not pure black.
- Borders: thin muted graphite.
- Text: high-contrast warm white with clear secondary hierarchy.
- Accent: restrained lime/green.
- Parser: dark metal/glass with controlled emissive green details.
- Avoid full-screen neon haze and large bright green bloom.

### 5.3 Light theme

- Main background: warm off-white or pale sage-neutral.
- Elevated panels: distinct soft surfaces, not white-on-white.
- Borders: visible soft gray-green.
- Text: dark forest/charcoal.
- Accent: muted but clear green.
- Parser: neutral metallic/glass surfaces with subtle green highlights.
- Reduce glow and shadow intensity relative to dark mode.

### 5.4 Design token rules

- Prefer semantic tokens from \`src/app/globals.css\` and the existing design-system document.
- New landing-specific tokens must have paired light and dark values.
- Add tokens centrally rather than scattering arbitrary hex colors through section components.
- Avoid creating a second theme mechanism.
- Do not change the authenticated application palette just to decorate the marketing page.

### 5.5 Layering and z-index contract

Use a predictable local stacking context per section:

| Layer | Purpose | Rule |
|---|---|---|
| 0 | Section background | Grid, gradient, base color; never interactive |
| 1 | Ambient decoration | Blurs, lines, geometry; pointer-events none |
| 2 | 3D canvas | Isolated scene, aria-hidden, pointer-events none unless a deliberate interaction is designed |
| 3 | Section visual | Code panels, cards and diagrams |
| 4 | Section content | Headings, descriptions, lists and semantic HTML |
| 5 | Interactive controls | Buttons, links, tabs and accessible demo controls |

- Do not use arbitrary high z-index values across sections.
- Avoid global fixed overlays for section decoration.
- Keep each section's visual layers clipped within its own stacking context unless an intentional bleed is specified.
- Background elements must not cover text selection, touch gestures, anchors or CTAs.
- Keep Navbar and global transition overlays under the existing application z-index contract.

---

## 6. Motion engineering principles for the whole page

### 6.1 Motion roles

**SVG + Motion for React (`motion/react`)**
- Hero thread curves, moving highlights, particles and parser orbit details.
- Section entrance and exit states.
- Component-demo transformations, card and workflow reveals.
- CTA micro-interactions, accordion states and small status feedback.

**CSS**
- Theme-aware backgrounds, ambient gradients, borders and simple hover surfaces.
- Prefer CSS for static effects that do not require frame-by-frame orchestration.

Do not add GSAP. Do not add WebGL for effects that can be rendered cleanly with SVG. Do not animate the same transform using both CSS transitions and Motion.

### 6.2 Animated icon system — required for future sections

Use **Animate Icons** as the default icon system throughout the landing page. When a section needs an icon to communicate a feature, workflow step, capability, preservation cue, FAQ affordance, status or CTA action, use the matching animated icon from `@animateicons/react` rather than a static icon from `react-icons`, `lucide-react` or an improvised text glyph.

**Library and imports**
- Package: `@animateicons/react` (already installed; current project dependency is `0.13.0`).
- Lucide-style icons: import named components from `@animateicons/react/lucide`.
- Hugeicons-style icons: import named components from `@animateicons/react/huge` when that visual family is the better semantic match.
- Use `useIconHover` from `@animateicons/react` for the standard interaction-driven trigger and attach its returned ref to the Animate Icon component. Attach its trigger props to the icon's meaningful hover/focus surface, not to an unrelated parent.
- Prefer direct named imports so unused icons can be tree-shaken. Do not import a broad barrel or create a second icon package dependency.

**Interaction rules**
- Default to one short, hand-crafted animation on hover, then let the icon settle on pointer leave. The icon should not loop continuously.
- The trigger region should be the complete feature row/card or control that the icon belongs to, so the icon responds when users interact with the item rather than requiring pixel-perfect hovering on the glyph itself.
- For touch-first controls, use the library's click or both trigger mode only when it adds a meaningful tap interaction. Do not create a fake click target just to animate a decorative icon.
- Use icon animation as secondary feedback. Text remains the source of meaning; the icon must never be the only way to understand an action or feature.
- Keep icon sizes, stroke weight, alignment and accent colors consistent within a section. Use the existing brand-lime/green tokens and theme-aware foreground colors rather than hardcoded theme assumptions.
- Do not animate every icon simultaneously on scroll, autoplay icons, or make all feature cards pulse. Section entrance animation and icon interaction are separate motion layers.

**Reduced motion and accessibility**
- Preserve the library's reduced-motion behavior and ensure section-level motion also checks `useReducedMotion`.
- Keep meaningful adjacent text and accessible names on buttons/links. Decorative icon SVGs should be `aria-hidden`; interactive controls need their accessible label on the control itself.
- Icons must not be the only focus indicator. Preserve visible keyboard focus on the surrounding interactive element.
- Do not add focusable icon-only wrappers for decoration.

**Coverage**
Apply this rule consistently wherever icons are used in future landing-page implementation, including:
- Component demo: JSX/TSX parser, format options, input/output, preserved source and copy affordances.
- Workflow: the four steps and meaningful transition/status cues.
- Capabilities and use cases: each capability or scenario that uses an icon to help scanning.
- Preservation: formatted-vs-preserved cues, only where an icon improves comprehension.
- FAQ and final CTA: interactive affordances and action icons where they belong.
- Navbar/footer: only where the existing design uses an icon; do not add icons just to satisfy this rule.

**No matching animated icon**
If Animate Icons does not contain an appropriate semantic match, do not substitute a static icon from another library. Use a small, purpose-built SVG animated with `motion/react`, following the same one-shot interaction and reduced-motion rules. If motion would add no explanatory or interaction value, omit the icon rather than adding decoration.

### Shared application icon behavior

The landing page follows the same interaction contract recorded in `docs/design/DESIGN_SYSTEM.md`: icons animate on hover/focus, active navigation remains visibly selected, and processing animation is driven by the real async operation state. The formatter's Tailwind ordering control specifically uses `SlidersHorizontalIcon`; its animation must continue until the ordering request settles, even if the pointer leaves. This shared rule also governs the account menu and admin navigation. Keep the existing formatter and navigation behavior intact.

### 6.3 Motion timing

| Interaction | Guideline |
|---|---:|
| Button hover/focus feedback | 120–180ms |
| Small control or icon transition | 140–220ms |
| Card/row entrance | 220–420ms |
| Section content reveal | 450–700ms |
| Hero parser story | 8–9s full sequence |
| Component transformation demo | 4–7s or user-triggered |
| Scroll-linked decorative motion | Low amplitude only |

Timing is a design target; tune against real rendering and reading speed.

### 6.3 Scroll behavior

- The landing page must remain a normal, vertically scrollable document using the existing Lenis integration.
- Do not hijack wheel input or lock the page for multi-viewport storytelling.
- Avoid long sticky sections such as a 420svh pinned demo unless a measured usability reason justifies it.
- Prefer short in-view reveals and user-controlled demos.
- Avoid tying important copy visibility to scroll progress.
- Nested code previews may own their local scroll, but must not block the document when the pointer is outside them.
- Test trackpad, mouse wheel, keyboard PageDown/Space, touch scrolling and reduced-motion behavior.

### 6.4 Reuse and consistency

- Use shared entrance variants or small motion utilities where they remove duplication.
- Keep motion values local to their section.
- Use \`viewport={{ once: true }}\` for one-time content reveals.
- Use stable keys for token groups.
- Animate transform and opacity where possible.
- Avoid animating blur on large elements, box-shadow continuously, width/height or expensive layout properties.
- No mandatory motion on body copy; all text must remain readable without animation.

---

## 7. Responsive composition

### Desktop

- Full parser scene with multiple input streams.
- Editorial headline and clear CTA hierarchy.
- Two-panel whole-component demo.
- Four-step workflow in a horizontal arrangement.
- Asymmetrical feature grid.
- Side-by-side preservation comparison.
- Normal document scrolling; no page-lock behavior.

### Tablet

- Reduce parser stream count and scene detail.
- Keep hero copy and parser balanced; stack if width is constrained.
- Use two-column feature layout where card text remains readable.
- Component demo may stack if code becomes too narrow.
- Workflow may become two-by-two.

### Mobile

- Hero copy precedes simplified parser scene.
- Use one or two incoming streams and a simplified core representation.
- Render the code example with readable text and intentional horizontal code scrolling, never page-level horizontal overflow.
- Stack input and output panels.
- Workflow becomes a vertical list.
- Feature cards become one column or a carefully designed compact two-column grid.
- Keep tap targets and CTA spacing generous.
- Reduce particle count, rendering resolution and animation amplitude.
- Test at narrow widths and browser zoom.

---

## 8. Technical architecture and integration

### 8.1 Existing stack

- Next.js App Router.
- React 19.
- JavaScript (not TypeScript for this implementation).
- Tailwind CSS v4.
- Motion (\`motion/react\`).
- Existing \`next-themes\` provider.
- Existing Lenis provider.
- SVG for the hero's continuous thread paths and parser geometry.
- Motion (\`motion/react\`) for the in-view animation sequence.
- `@animateicons/react` for all semantic landing-page icons, with interaction-triggered animation and a Motion SVG fallback only when no suitable library icon exists.

Do not add Three.js, React Three Fiber, Drei or post-processing packages for the current hero artwork. The vector composition is lightweight, scales cleanly across breakpoints and does not need a camera, 3D geometry or a persistent GPU loop. Reconsider WebGL only if a later visual requirement cannot be met without true 3D rendering.

### 8.2 Component ownership

Suggested structure, adaptable to repository conventions:

\`\`\`text
src/app/components/landing/
  sections/
    HeroSection/
      Hero.js
      HeroParserVisual.js
    ProductProof.js
    ComponentDemo.js
    WorkflowSection.js
    CapabilitiesSection.js
    UseCasesSection.js
    PreservationSection.js
    TestimonialsSection.js
    FAQ.js
    FinalCTA.js
  data/
    landingContent.js
    componentDemoSource.js
\`\`\`

The structure is a responsibility guide, not permission to create one file for every tiny visual. Use a new component only when it isolates meaningful behavior, layout or repeated presentation.

### 8.3 Server/client boundaries

- Keep the homepage composition server-renderable where possible.
- Use client boundaries only for interactive Motion sections, the decorative hero SVG animation, demo controls and existing interactive testimonials/FAQ.
- Do not mark the whole home page as a client component just to animate one section.
- The semantic hero content and CTA must not depend on the decorative artwork mounting or animating.
- Do not use browser APIs during server rendering.
- Use the existing theme classes and CSS variables; avoid introducing a second theme state or theme hydration dependency.

### 8.4 Hero artwork lifecycle

- Render a stable SVG composition with a fixed viewBox and responsive container; do not create layout shift when the artwork becomes visible.
- Use \`useInView\` to activate movement only when the artwork is near the viewport.
- Respect \`useReducedMotion\`: render the same meaningful static thread composition without automatic animation.
- Keep the component decorative, \`aria-hidden\` and pointer-events-none.
- Use stable stream definitions and precomputed particle keyframes; do not allocate geometry or arrays inside a per-frame render loop.
- Use theme-aware CSS variables for thread, core and background colors.
- Generate unique SVG gradient IDs per component instance so desktop and mobile instances can coexist safely.
- Keep mobile stream count and detail restrained. Avoid scaling or rendering a second high-cost scene.
- There is no WebGL context to create or dispose. Clean up the IntersectionObserver behavior through the existing Motion hook lifecycle.

### 8.5 Performance budgets and verification

These are project targets to measure, not current claims:

- Initial semantic content and CTA render independently from the decorative hero visual.
- No layout shift when the hero artwork becomes visible.
- Do not add a separate WebGL dependency or persistent GPU render loop for the current hero.
- Animate SVG stroke offsets, transforms and opacity; avoid expensive blur animation, layout properties and large filter regions.
- Keep particle count and SVG path count limited, with a simpler mobile composition.
- Pause motion off-screen and render a static scene under reduced-motion preferences.
- No horizontal document overflow at any target viewport.
- Measure actual page performance after implementation rather than assuming vector artwork is free.


---

## 9. Content, SEO and conversion rules

### 9.1 Voice

- Direct, technically credible and calm.
- Write for developers who understand components and Tailwind.
- Explain the benefit before the implementation detail.
- Use clear verbs: paste, choose, format, review, copy, save.
- Prefer concrete statements over hype.
- Do not repeat “clean”, “messy” and “Tailwind” in every heading.

### 9.2 Terminology

Use consistently:

- **Component source** or **component code** for the complete input.
- **JSX parser** and **TSX parser** for parser choices.
- **Tailwind class values** for static utility values inside the source.
- **Tailwind ordering** for the optional order operation.
- **Duplicate/conflict cleanup** for the optional deduplication behavior.
- **Formatted output** for the result.

Avoid using **HTML formatter** or **class string formatter** as the primary product descriptor.

### 9.3 SEO metadata direction

Update page metadata when the new page is implemented. Suggested title:

> ClassFuse — JSX & TSX Component Formatter

Suggested description:

> Format complete React components with JSX and TSX support. Clean supported Tailwind class values, optionally sort utilities and remove duplicates, and keep component behavior intact.

Suggested keyword themes:

- JSX formatter
- TSX formatter
- React component formatter
- JavaScript component formatter
- TypeScript JSX formatter
- Tailwind class formatter
- Tailwind class sorter
- React source formatter

Do not keyword-stuff the visible page. Metadata must match the actual supported formatter behavior.

### 9.4 Conversion principles

- Keep one primary CTA label and destination consistent across hero, final CTA and relevant Navbar entry.
- Explain that the formatter workspace requires an active signed-in session.
- Describe how signed-out visitors are taken through the existing login modal and returned to `/tool` after authentication.
- Keep login within the existing authentication flow.
- Explain authentication only where saved history is introduced.
- Do not place signup gates in front of basic formatting.
- Do not introduce fake urgency, countdowns, fake usage counters or unsupported “free forever” promises.

---

## 10. Existing section migration map

| Existing implementation | Landing page direction |
|---|---|
| `HeroSection/Hero.js` | Keep whole-component messaging and replace the editor mockup with the unboxed SVG thread-to-parser-to-output artwork |
| \`HeroSection/FuseField_Workplace.js\` | Retire or reuse only code-panel primitives that help the whole-component demo; do not keep an outdated detached-class story |
| \`ScrollTransformation.js\` | Replaced in the homepage by \`ComponentDemo.js\`; retain the old source temporarily for safe migration, then remove after regression verification |
| \`AICodingWorkflow.js\` | Reframe as one use case, not the core product definition |
| \`BentoFeatures.js\` | Rebuild as the capability grid using the six defined capabilities |
| \`TailwindSyntax.js\` | Remove redundant long standalone Tailwind-only marketing section; incorporate syntax support into the demo, capabilities and FAQ |
| \`TestimonialsSection.js\` | Keep the live approved/consented data behavior; refresh heading and visual treatment |
| \`FinalCTA.js\` | Replace oversized repeated workflow copy with the focused final CTA defined above |
| \`FAQ.js\` | Replace legacy class-only answers with the whole-component FAQ defined above |
| \`RevealFooter.js\` | Update the old Tailwind utility tagline and links; review fixed reveal behavior for natural scroll and mobile |

Do not delete existing section source until the new implementation is integrated and regression-checked. Reuse pieces only when they fit the new product narrative.

---

## 11. Implementation phases and acceptance gates

### Phase 0 — Foundation and inventory

- Confirm current working branch is \`feature/landing-page\`.
- Inspect all current landing components, theme tokens, navbar and page-transition behavior.
- Confirm all copy and claims against the formatter specification and actual API.
- Keep this document as the content/layout/motion source of truth.

**Gate:** Section order, final copy and visual direction are agreed in this document.

### Phase 1 — Hero foundation

- Implement semantic hero content and CTA in the existing left-side content column.
- Implement the product-proof strip immediately after the hero, using the four approved proof points and compact responsive editorial layout.
- Replace the editor-style pipeline panel with the unboxed incoming-thread → parser-core → ordered-output composition.
- Implement responsive SVG curves and Motion-driven moving highlights, Tailwind source/output tokens, duplicate detection color cues and the responsive parser-core pulse.
- Keep the semantic copy and CTA independent from the decorative visual.
- Verify dark/light theme variables, in-view activation and reduced-motion static rendering.

**Gate:** No code/editor artwork remains in the hero; the thread composition is visible at desktop and mobile sizes and does not block scrolling or CTA interaction.

### Phase 2 — Component transformation and workflow

- Build the whole-component before/after demo.
- Verify the illustrative output against the real formatter pipeline.
- Implement the workflow section.
- Add keyboard-accessible options and replay controls if required.

**Gate:** A visitor can understand the complete-component workflow without reading documentation. Every icon used by the demo/workflow follows the Animated icon system in §6.2; no static icon-library substitutions or perpetual icon loops.

### Phase 3 — Capabilities, use cases and preservation

- Replace outdated class-only feature messaging.
- Explain the supported source and Tailwind behavior accurately.
- Implement the “what changes / what stays” comparison.

**Gate:** No claim implies execution, semantic refactoring or unsupported functionality. Any capability/use-case/preservation icons follow §6.2 and use the semantic Animate Icons match with the same interaction and reduced-motion behavior.

### Phase 4 — Testimonials, FAQ, final CTA and footer

- Preserve live approved testimonial fetching and empty-state omission.
- Refresh FAQ based on actual behavior.
- Update final conversion section and footer.

**Gate:** Navigation destinations work and no fabricated proof/content is present.

### Phase 5 — Responsive, theme and performance refinement

- Review each section in dark and light theme.
- Verify mobile/tablet compositions.
- Test reduced motion, keyboard operation, natural scroll and the static SVG state.
- Measure page load, bundle size, Core Web Vitals and animation smoothness.

**Gate:** No visual or functional regression across themes and viewport sizes.

### Phase 6 — Regression and documentation closeout

Run:

\`\`\`bash
npm test
npx biome check src
npm run build
\`\`\`

Also verify:

- \`/\` loads and scrolls naturally.
- Navbar and theme switching behave as before.
- \`/tool\` CTA navigation works.
- Component formatter, JSX/TSX parsing, history, auth and admin remain unchanged.
- No horizontal overflow.
- Hero scene cleans up correctly on route navigation.
- The final page content matches this document.

Update this document only when a deliberate product/content decision changes.

---

## 12. Non-negotiable invariants

1. ClassFuse remains the product name and brand.
2. The landing page describes whole-component JSX/TSX formatting, not only HTML or standalone Tailwind strings.
3. Every capability claim reflects the actual formatter specification and implementation.
4. The hero artwork contains no code snippets or fake editor interface; it communicates processing through flowing filaments.
5. Hero artwork is decorative; semantic content and CTAs do not depend on its animation.
6. Both dark and light themes are first-class designs.
7. Every section has a clear purpose, one content hierarchy and deliberate motion.
8. The document scroll remains natural; no wheel hijacking or scroll locking for storytelling.
9. Testimonials and social proof are real, approved and consented.
10. Existing app, auth, formatter and admin functionality is preserved.
11. Performance must be measured. A visually rich implementation that makes the page lag is not acceptable.
12. This file is the one landing-page source of truth; do not create parallel overlapping landing-page plans or copy documents.
