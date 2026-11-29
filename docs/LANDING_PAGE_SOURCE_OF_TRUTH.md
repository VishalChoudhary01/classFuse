# ClassFuse — Landing Page Source of Truth

**Status:** Implemented homepage specification and ongoing maintenance source of truth  
**Implementation branch:** `main`
**Product name:** ClassFuse  
**Scope:** Public homepage, its sections, copy, visual system, interaction and motion engineering  
**Last updated:** 29 November 2026

This is the single authoritative brief for the ClassFuse public landing page. It owns the landing page's information architecture, product messaging, section content, visual composition, layering, motion choreography, responsive behavior, theme behavior and performance acceptance criteria.

It does not replace the application design system, formatter specification, API reference or backend architecture. When implementation details are needed, those domain documents remain authoritative.

## Current implementation snapshot — main (29 November 2026)

This inventory records the homepage that is actually composed by `src/app/page.js` on `main`. It is a code-alignment reference: the sections below are mounted in this order, while the detailed content, design and motion contracts later in this document remain authoritative.

| Render order | Homepage section | Implemented source | Current responsibility |
|---:|---|---|---|
| 00 | Hero | `src/app/components/landing/sections/HeroSection/Hero.js` and its `HeroParserVisual` / `FeatureMicrocopy` children | Introduces whole-component JSX/TSX formatting, behavior preservation, parser visualization and the session-aware primary action. |
| 01 | Product Proof | `src/app/components/landing/sections/ProductProof.js` | Four concise proof points: source-layout clarity, static class-value cleanup, optional Tailwind controls and behavior preservation. |
| 02 | Component Demo | `src/app/components/landing/sections/ComponentDemo.js` | A curated local illustration of the transformation; it is not a live formatter API call or an executable React preview. |
| 03 | Workflow | `src/app/components/landing/sections/WorkflowSection.js` | Four interactive steps with selection, hover/focus feedback, automatic in-view progression and a responsive progress connector. |
| 04 | Capabilities | `src/app/components/landing/sections/CapabilitiesSection.js` | Explains the implemented formatter capabilities and their supported boundaries. |
| 05 | Use Cases | `src/app/components/landing/sections/UseCasesSection.js` | Shows individual, AI-assisted and shared-codebase use cases without implying collaboration features. |
| 06 | Tailwind Syntax | `src/app/components/landing/sections/TailwindSyntax.js` | Demonstrates supported Tailwind syntax patterns and responsive category navigation. |
| 07 | Preservation | `src/app/components/landing/sections/PreservationSection.js` | Separates the formatting changes from component logic and dynamic source that must remain intact. |
| 08 | Testimonials | `src/app/components/landing/sections/TestimonialsSection.js` | Displays approved API-backed feedback only; the section must not invent or substitute testimonial content. |
| 09 | FAQ | `src/app/components/landing/sections/FAQ.js` | Answers practical product questions, including the distinction between the current web formatter and the planned VS Code extension. |
| 10 | Final CTA | `src/app/components/landing/sections/FinalCTA.js` | Closes the page with the two-tone headline, concise supporting copy and the existing session-aware action to `/tool`. |
| — | Reveal Footer | `src/app/components/layout/RevealFooter` | Appears as the page-ending reveal footer after the main homepage content. |

The shared Navbar is provided by the application layout, not inserted as another section by `page.js`. Keep its shared brand, route, theme and scroll behavior documented in §3.2.

### Implemented interaction details to preserve

- **Hero CTA pair:** the primary action sends authenticated visitors to `/tool` and sends signed-out visitors through the existing login modal with `/tool` as the callback. The secondary action targets `#component-demo`. On mobile, the actions stack at full width; from `sm` to below `lg`, they share a centered row with equal flexible widths capped at 220px; from `lg`, each is 190px wide. The primary arrow renders at 16px and the secondary down arrow at 14px for similar perceived size.
- **Workflow interaction:** the four steps can be selected and respond to hover and keyboard focus. The active progress state prioritizes hover, then focus, then explicit selection, then the in-view automatic progression. The connector is vertical below `xl` and horizontal at `xl` and above. Step icons use the Animate Icons hover hook; do not reintroduce imperative animation-control calls before mount.
- **Final CTA:** the centered panel has a fluid width capped at 1120px. Its headline is split into the primary-color line “Your next component,” and muted line “easier to read.” The supporting sentence sits directly below the heading. The action fills the available width on mobile and uses the established 190px width from `md` upward. The panel entrance runs once when it enters view, with a short stagger; interaction and entrance motion respect reduced-motion preferences.
- **Footer:** keep the fixed-footer/reveal-spacer relationship, Matter.js settle behavior, viewport handling and cleanup constraints in the footer implementation notes below. Do not move the footer into ordinary document flow as part of a visual refinement.

### Homepage modules not currently mounted

`src/app/components/landing/sections/ScrollTransformation.js` is exported from the landing-section barrel, but `src/app/page.js` does not render it. It is therefore not part of the current public homepage sequence. Do not describe it as a live homepage section unless the page composition is intentionally changed and this inventory is updated.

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

**Primary promise:**

> Readable components. Without a rewrite.

Supporting explanation:

> ClassFuse formats complete React components in JSX and TSX, cleans supported Tailwind class values, and keeps component logic intact.

The outcome is a clearer, more consistent source file that is easier to scan, review and maintain. Formatting is not code generation, semantic refactoring, runtime validation or a guarantee that the resulting application is bug-free.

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

Describe benefits in practical terms: less visual noise, easier scanning, clearer styling intent, consistent source formatting, and easier code review and maintenance. Do not promise faster runtime performance, smaller bundles, fewer bugs or measurable productivity gains. A single-line import or class value is a formatting preference/readability improvement, not a runtime optimization.


### 1.5 Shared-codebase positioning: team-friendly, not team collaboration

ClassFuse is a developer formatting tool that can be useful to both individual developers and people contributing to a shared codebase. Its team benefit is indirect: when developers use consistent formatting on their own component source, teammates have less formatting noise to work through when reading, reviewing and maintaining that code.

**Approved team-friendly message:**

> Keep component code consistent and easier for everyone to read and maintain.

Supporting explanation:

> ClassFuse gives each developer a straightforward way to format complete JSX/TSX components. The resulting source is easier for teammates to scan and review when it is shared in a project.

This positioning describes a code-quality benefit in a shared codebase. It does **not** mean ClassFuse provides team collaboration or team administration.

Do not claim or imply that the product currently provides shared team workspaces, member invitations, shared history, shared settings, role/seat management, team billing, centralized policy enforcement, organization dashboards or collaboration workflows. Each developer uses ClassFuse independently; project conventions, code review and enforcement remain with the team's existing tools and process.

### 1.6 Current product surface and upcoming VS Code extension

**Available now:** the ClassFuse web application and its component formatter workspace at `/tool`. The landing page's Hero, Product Proof, Component Demo, Workflow, Capabilities, Use Cases, Tailwind Syntax, Preservation and primary CTA must describe this current web experience and its verified behavior.

**Upcoming surface:** a VS Code extension is a separate planned way to access ClassFuse. It is not the current web formatter, and extension-specific commands, editor integrations, settings, shortcuts, language support, workspace behavior and compatibility must not be described as already implemented until they exist and are verified.

Use the phrase **VS Code extension — Coming soon** in one location only: the FAQ section, as a single question about extension availability. The answer should make clear that the web formatter is available now and the extension is a separate upcoming surface. Do not add “Coming soon” labels to the existing product sections, current formatter capabilities, workflow steps, demo output, testimonials, or main CTA.

Do not create a full “Coming soon” section for capabilities that already work. Do not imply that the entire ClassFuse product or website is upcoming. If the extension's status changes, update this one FAQ entry and the extension's own release notes; only describe it as in development, beta or available when that status is verifiable.


---

## 2. Positioning and audience

### 2.1 Primary audience

1. **React and Next.js developers** who work with complete JSX/TSX components and want readable, consistent source.
2. **Frontend developers using Tailwind CSS** whose class values become difficult to scan in larger components.
3. **AI-assisted developers** who receive generated components and want to format and review the source before using it.
4. **Developers contributing to shared codebases, reusable UI and design systems** who want component source to be easier for teammates to read and maintain.

Do not position ClassFuse exclusively for AI-generated code. AI-assisted development is one relevant use case, not the entire market. Do not position it as a team-collaboration product.

### 2.2 User problem

A component can work correctly while its source becomes harder to scan as it grows. Common sources of formatting noise include:

- Expanded or inconsistent import declarations.
- Long JSX opening tags and nested markup.
- Multiline static Tailwind class values with irregular whitespace.
- Repeated utilities and class strings with inconsistent ordering.
- Recognized conflicting utility combinations that a developer may want to clean up deliberately.
- Dynamic expressions, event handlers and Motion props sitting beside static markup.

The problem is not that the component is broken. The source simply carries avoidable visual noise, which makes it harder for a developer or teammate to follow the structure and styling intent.

ClassFuse formats the complete component source and applies Tailwind-aware processing only to supported static class values. It is a formatting step before code is reviewed or used—not a substitute for code review, tests or project conventions.

### 2.3 Differentiation

The central differentiator is:

**Whole-component JSX/TSX formatting with focused Tailwind-aware class cleanup and behavior preservation.**

The page should make four distinctions clear:

- Input is a complete component or source module, not a detached class string.
- Source layout is formatted as a whole; safe import declarations and supported static class values receive their documented normalization.
- Tailwind ordering and duplicate/conflict cleanup are deliberate optional controls, not automatic behavior.
- Dynamic code and component behavior remain intact.

Class ordering must not be presented as a way to control which CSS declaration wins. The order of tokens in an HTML class attribute does not determine the CSS cascade. Optional ordering exists for a predictable, readable utility sequence. Optional duplicate/conflict cleanup uses recognized utility-group rules; it does not inspect computed browser styles or guarantee semantic equivalence for arbitrary custom classes.

### 2.4 Message hierarchy

| Priority | Message | Where it appears |
|---|---|---|
| 1 | Readable components without a rewrite | Hero headline and first paragraph |
| 2 | Format complete JSX/TSX source, not only class strings | Hero and Product Proof |
| 3 | Reduce source-layout and static class-value noise | Product Proof and illustrative demo |
| 4 | Tailwind ordering and duplicate/conflict cleanup are optional | Demo controls, Capabilities and FAQ |
| 5 | Preserve component logic, props, handlers and dynamic expressions | Hero and Preservation |
| 6 | Make code easier for teammates to scan and maintain in shared codebases | Use Cases; never as a collaboration-feature claim |
| 7 | Sign in to open the formatter workspace | Existing CTA and authentication flow |


---

## 3. Landing page narrative and section order

The homepage should move through a clear decision journey:

1. **Recognize the problem:** a component may work, but formatting noise makes the source harder to scan and review.
2. **Understand the promise:** ClassFuse makes complete JSX/TSX components more readable without rewriting their logic.
3. **See the difference:** inspect a clearly labelled, illustrative local example showing source layout and Tailwind class cleanup.
4. **Trust the boundaries:** understand what formatting changes and what remains untouched.
5. **Evaluate the workflow:** learn the parser choices and optional Tailwind controls.
6. **Relate to real work:** see individual, AI-assisted, everyday React/Next.js and shared-codebase use cases.
7. **Resolve concerns:** get accurate answers about dynamic values, CSS ordering, optional conflict cleanup, account/history and execution boundaries.
8. **Act:** open the formatter workspace.

### 3.1 Canonical section order

| Order | Section ID | Working name | User question answered |
|---:|---|---|---|
| 00 | `hero` | Readable components. Without a rewrite. | What outcome does ClassFuse provide? |
| 01 | `product-proof` | The component works. The source is harder to review. | What problem does it solve? |
| 02 | `component-demo` | One component, shown as an illustration | What kinds of source changes should I expect? |
| 03 | `workflow` | A clear four-step workflow | How do I use it? |
| 04 | `capabilities` | The formatting details | Which capabilities matter? |
| 05 | `use-cases` | Fits individual and shared-codebase work | When is it useful? |
| 06 | `tailwind-syntax` | Tailwind stays Tailwind | Which syntax patterns remain intact? |
| 07 | `preservation` | Format the source. Keep the behavior. | What stays untouched? |
| 08 | `testimonials` | Developer feedback | What do real users say? |
| 09 | `faq` | Practical questions | Are my concerns covered? |
| 10 | `final-cta` | Give your next component a cleaner finish | What should I do next? |
| 11 | `footer` | Product and supporting links | Where can I go next? |

Testimonials are conditional: render this section only when the public API returns approved, consented testimonials. Do not show placeholder quotes, fabricated people or empty testimonial cards.

### 3.1.1 Content placement: what belongs in each section

Keep each message in the section where a visitor naturally expects it. Do not repeat the same feature explanation across the whole page and do not turn every section into a roadmap placeholder.

| Section | Its job | Put this content here | Keep out of this section |
|---|---|---|---|
| **Hero** | State the product promise immediately | Complete JSX/TSX formatting, readability, and preserved behavior; primary action to the web formatter | VS Code extension announcement, team-feature claims, detailed option explanations, “Coming soon” |
| **Product Proof** | Make the developer problem recognizable | Formatting noise, long JSX attributes, multiline classes, imports, repeated utilities, and why consistent source is easier to review | Future roadmap items, detailed parser instructions, account/history details |
| **Component Demo** | Make the transformation understandable | The fixed local JSX/TSX illustration, whitespace normalization, safe import compaction, repeated utilities, optional sorting/conflict-cleanup concepts, and a clear local-preview disclosure | Claims of a live API run, editable source workspace, executable preview, or a coming-soon feature |
| **Workflow** | Explain how the current web formatter is used | Paste source, select JSX/TSX, choose optional Tailwind controls, review/copy/save; mention sign-in only where needed | Future extension workflow, collaboration, shared team steps, or features not in the current workspace |
| **Capabilities** | List only implemented formatter behavior | Whole-source formatting, supported static class-value normalization, optional Tailwind ordering, opt-in conflict cleanup, preservation | VS Code-only capabilities, unimplemented integrations, pricing/team features, roadmap placeholders |
| **Use Cases** | Show when developers benefit from the tool | AI-assisted output review, everyday React/Next.js work, reusable UI and readable shared codebases | Claims of shared workspaces or automatic team-wide enforcement; do not present the VS Code extension as an available use case |
| **Tailwind Syntax** | Demonstrate supported syntax stays intact | Responsive variants, arbitrary values, modifiers, selectors and static/dynamic boundaries | Extension commands, workspace setup or generic roadmap announcements |
| **Preservation** | Build trust about transformation boundaries | What formatting changes versus what remains untouched, including logic and dynamic expressions | New feature announcements, team collaboration language, broad guarantees beyond the formatter contract |
| **Testimonials** | Show verified developer feedback | Only approved, consented feedback returned by the public endpoint | Placeholder quotes, extension claims, roadmap copy, fabricated team outcomes |
| **FAQ** | Answer product questions and state boundaries | Parser, Tailwind options, dynamic values, CSS ordering, preservation, account/history, no-execution, and the single VS Code extension status item | Repeated feature cards, a full roadmap, unverified release dates |
| **Final CTA** | Convert visitors to the current web formatter | One clear action to open `/tool` | VS Code extension as the primary action, multiple competing CTAs, “Coming soon” |
| **Footer** | Provide product navigation and creator links | Current formatter destination, workflow, capabilities, demo, preservation and FAQ links | Repeated roadmap labels or an extension download link before a real release exists |

The page should feel like one coherent story: **problem → product promise → illustrative proof → current workflow → implemented capabilities → relevant use cases → preservation and trust → questions → current web-tool action**. A future product surface is a small, clearly separated status note—not the theme of every section.


### 3.2 Global Navbar and CTA contract — implemented behavior

The landing page uses the shared application Navbar. Do not create a second sticky navigation layer inside the homepage.

**Implementation files**
- `src/app/components/layout/Navbar.js`
- `src/app/components/UI/Logo.js`
- `src/app/components/UI/BrandInfo.js`
- `src/app/components/UI/ThemeToggle.js`

**Brand lockup**
- Use the shared `Logo` component for the ClassFuse mark and `BrandInfo` for the wordmark, the **JSX / TSX** scope marker and the tagline **“Complete components. Intact behavior.”**
- The scope marker and tagline are intentionally hidden at narrow/mobile widths to preserve space for account and theme controls; the ClassFuse wordmark remains visible.
- Keep the logo dimensions aligned in Navbar and Footer: `h-5 w-10 md:h-5 md:w-12`. Keep the logo hover response restrained: a small scale and rotation spring on hover, with a slight tap response.
- The same shared brand lockup is used by the footer through `BrandInfo variant="inverse"`, so the footer gets the exact same text, marker and tagline with colors suitable for its dark background. Do not hand-code a separate footer version of the brand copy.

**Placement and scroll state**
- The Navbar is sticky at `top: 0`, full width, above page content at `z-40`.
- It enters with a short opacity / vertical reveal.
- When scroll position passes 20px, the inner shell animates from its wide, flat state to a centered compact surface with an 1180px maximum width, 12px top offset and 18px radius.
- Preserve the theme-aware light/dark surfaces, fine border, restrained shadow and backdrop blur. Keep the theme toggle inside the shared right-side control group.
- Keep the header's own horizontal and top spacing as implemented; do not introduce a negative sticky offset.

**Navigation**
- Desktop-only links: How it works (`/#workflow`), Capabilities (`/#capabilities`) and FAQ (`/#faq`). Hide this row below the large breakpoint so the brand, sign-in/account control and theme toggle retain space.
- Keep the primary product CTA label **Format a component** and destination `/tool`. Signed-in visitors use the existing page transition; signed-out visitors are sent through the existing login modal and return to `/tool` after authentication.
- The secondary landing CTA is **See the transformation**, targeting `/#component-demo`.
- Footer links may point to the existing homepage anchors and workspace route; do not create a duplicate global navigation system.

**Account and authentication behavior**
- While session status is loading, render the compact neutral account placeholder.
- Signed-out state exposes the **Sign In** action, which opens the existing login modal. Do not replace this with a separate auth page or independent form.
- Signed-in state shows a compact initials/name trigger. The account menu can open on mouse hover and remains operable by click/tap; hover behavior must not be applied to touch pointers.
- The menu closes on pointer down outside or Escape. Escape returns focus to the trigger.
- Preserve active-route treatment for account destinations: workspace, formatting history, testimonial settings, account settings and the admin workspace for admin users.
- Sign out clears the formatter draft and redirects to `/`. Do not alter these authentication, account or draft behaviors during visual refinements.

**Navigation and CTA invariants**
- Keep authentication, account destinations, sign-in behavior, theme switching and page-transition behavior unchanged.
- Do not add a static sign-in reassurance line beneath the hero CTAs.
- Do not claim that a link or navigation element performs a workflow that is not implemented.
- The brand tagline must remain “Complete components. Intact behavior.” and the product must not be positioned as only a Tailwind class cleaner.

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

# 00 — Hero: Readable components. Without a rewrite.

**Section ID:** \`hero\`  
**Primary objective:** Communicate whole-component JSX/TSX formatting immediately and make the formatter the obvious next action.

### Final content

Eyebrow:

> JSX / TSX COMPONENT FORMATTER

Headline:

> Readable components.  
> Without a rewrite.

Supporting paragraph:

> ClassFuse formats complete React components in JSX and TSX, cleans supported Tailwind class values, and keeps your component logic intact.

Primary CTA: **Format a component**

Secondary CTA: **See the transformation**

Optional compact capability labels:

- Complete JSX/TSX source
- Readable source layout
- Tailwind-aware cleanup
- Logic stays intact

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

# 01 — Product proof: The component works. The source is harder to review.

**Section ID:** \`product-proof\`  
**Objective:** Correct the old mental model before the detailed demo.

### Final content

Heading:

> The component works.  
> The source is harder to review.

Supporting paragraph:

> Long JSX attributes, multiline class values, expanded imports and repeated utilities add visual noise. ClassFuse gives complete JSX/TSX source a consistent finish without turning formatting into a component rewrite.

Four proof points:

1. **Less layout noise** — Format the complete source and compact safe import declarations so the structure is easier to scan.
2. **Cleaner static class values** — Normalize supported whitespace inside multiline class and className values.
3. **Intentional Tailwind controls** — Choose utility ordering, then opt into duplicate/conflict cleanup when it is useful.
4. **The behavior stays yours** — Preserve hooks, props, handlers, Motion settings and dynamic expressions.

The section should explain the problem and the practical benefit. Avoid simply repeating a list of formatter features already explained in the Hero and Capabilities sections.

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

# 02 — Component demo: One component, shown as an illustration

**Section ID:** \`component-demo\`  
**Objective:** Prove the complete-source workflow with a credible before/after component example.

### Final content

Eyebrow:

> THE TRANSFORMATION

Heading:

> One component. A cleaner read.

Supporting paragraph:

> Explore a fixed JSX/TSX example. Switch the parser and formatting options to see how source layout and supported static Tailwind values can become easier to scan.

Panel labels:

- Input: **Original example**
- Output: **Illustrative result**
- State labels: **JSX example** / **TSX example**
- Optional settings: **Tailwind order** / **Remove duplicates**

Keep a visible, plain-language disclosure beside the example:

> Curated local preview. This example does not call the formatter API or execute the component.

### Example source for the visual demo

Use a realistic component, not a detached HTML element. Keep the example small enough to read at desktop and mobile widths.

Input concept:

~~~jsx
import {
  motion,
} from "motion/react";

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
        border border-zinc-200 bg-white p-6 p-4
        dark:border-zinc-800 dark:bg-zinc-950
      "
    >
      <span className={active ? "text-lime-600" : "text-zinc-950"}>
        {title}
      </span>
    </motion.button>
  );
}
~~~

The TSX example should add a typed `FeatureCardProps` declaration while keeping the same component behavior and class-value example.

The sample should intentionally demonstrate:

- A safe multiline import declaration that can be compacted to one line without reordering imports or changing their meaning.
- A multiline static className value with irregular whitespace that can be normalized.
- Exact repeated utilities such as `gap-4` and `rounded-xl`.
- A recognizable utility-group conflict such as `p-6 p-4`, so the optional conflict-cleanup concept is visible.
- Motion props, an event handler, props and a conditional dynamic class expression that remain unchanged.

Do not claim that class attribute token order decides which CSS rule wins. Tailwind ordering is a readability/consistency convention. Duplicate/conflict cleanup is a separate opt-in transformation based on recognized utility groups, not a browser cascade calculation.

The JSX and TSX samples are fixed examples. The visitor does not edit arbitrary source or submit it to the formatter API from this section. The local controls switch between curated source/output templates. Keep the local-preview disclosure visible; never describe this as a live API run, an editable formatter workspace or an executed component.

### Layout and layering

- Place the editorial heading and explanation above a compact control rail, then use two balanced illustrative code panes: original example on the left and curated result on the right.
- Keep the JSX/TSX selector in the source-pane context. Keep Tailwind ordering and duplicate-removal options visible but subordinate to the example.
- Use existing editor surface tokens, thin borders, monospaced typography and a readable code line-height. Avoid dashboard chrome and oversized rounded cards.
- Keep both panes independently scrollable with a useful minimum height; controls and disclosure text must remain outside their scroll areas.
- Label the output as an illustrative result. Do not present preset values or counts as metrics returned by the formatter API.
- Mobile: stack source then output, let the controls wrap naturally, and keep the example readable without horizontal document scrolling.

### Implemented status

Implemented as `ComponentDemo.js` and placed directly after Product Proof. The current section is a fixed, local illustration: it contains curated JSX and TSX source strings, preset output templates and local state for the parser and Tailwind options. It does not call `POST /api/format-component`, does not accept arbitrary editable source and does not execute or render the sample component.

The parser selector changes between the fixed JSX and TSX examples. The Tailwind-order and Remove duplicates controls select preset output strings; they do not run the production sorting or conflict-cleanup pipeline. The copy action copies the currently displayed illustrative output. Replay restarts the local presentation. Any counts/status shown in this section describe the curated example only, not a formatter API response.

The section already discloses that it is a curated local example preview. Keep that disclosure clear and adjacent to the code panes. Future copy changes must preserve this boundary unless the implementation is deliberately changed and verified separately.

### Motion choreography

- Reveal the intro once with a restrained opacity/y entrance. Do not animate source characters or constantly move code lines.
- Parser selection swaps the fixed JSX/TSX example and its corresponding preset output.
- Tailwind option controls switch between local illustrative output states; they do not send a request to the formatter API.
- Replay restarts the example presentation, and Copy copies only the displayed illustrative output.
- Do not show API loading states, live parser diagnostics or API-derived metrics in this section.
- Keep icon use consistent with §6.2: use Animate Icons for the file-code and copy affordances, with hover-triggered motion rather than automatic loops.
- Respect reduced motion for panel/reveal transitions and maintain keyboard focus and labels.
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

- Use one horizontal connector only at wide desktop widths (xl and above), passing through the exact center of four evenly spaced number markers.
- At mobile and tablet widths, use one vertical connector along the left edge, centered through each 48px marker; keep step copy in a separate aligned column to its right.
- Each mobile connector segment must start/end at the marker centers, so the number box reads as attached to the timeline rather than offset from it.
- Do not layer a background grid, vertical rail, desktop rail or individual decorative step rules on top of each other. Render only the connector appropriate to the active breakpoint.
- Keep each step to the exact title, one concise sentence and a matching Animate Icon visual cue.
- Avoid four giant cards, repeated shadows and excessive rounded surfaces; use open editorial spacing, compact 48px markers and a restrained active tint.

### Implemented status

Implemented as `WorkflowSection.js`, replacing the former AI-handoff story in the homepage sequence. The section uses the approved four-step content and is anchored at `#workflow`. The copy now describes the actual path: paste complete source, choose JSX/TSX, configure optional Tailwind ordering and duplicate cleanup, then review and copy from the signed-in formatter workspace. Private history is described only as an account feature.

The responsive timeline uses one connector system: a vertical rail on mobile and tablet, aligned to the center of each 48px number marker, and one horizontal rail through the four marker centers on wide desktop screens. The connector is not offset from the numbered boxes. The decorative background grid and redundant per-step divider rules are removed, so no horizontal/vertical line layers overlap. Step rows use open editorial spacing and 7px marker corners; they do not gain a colored card background on hover or selection.

Step rows are keyboard-focusable selection controls with `aria-pressed`, not filled cards. Pointer hover and keyboard focus temporarily activate a step; click/tap pins the selected step until another is selected. The active state is communicated by a crisp number-marker outline, a small marker scale, title/icon color and the connector progress trace. No card background wash, active row panel, icon tile fill, large glow or persistent underline is used. Previous steps receive a quieter completed marker/icon treatment. Animate Icons components (File Code, Git Branch, Sliders Horizontal and Copy) are triggered from the full step row and settle on pointer leave.

Workflow step icons use the shared `useIconHover` trigger pattern from `@animateicons/react`. Do not call icon `startAnimation()` or `stopAnimation()` imperatively from a React effect or timer: those controls can be invoked before the animated icon has mounted and cause a runtime error. Keep step activation/progress in React state and Motion, and let hover/focus trigger the icon animation. Respect reduced-motion preferences by disabling the icon trigger when reduced motion is requested.

The responsive connector draws once on entry. On wide desktop, active progress responds to hover, focus or selection along the horizontal rail. On mobile/tablet, the connector segments align from marker center to marker center and previous steps receive the completed tint. No connector movement changes layout. Step content reveals with a short stagger, hover lift remains low-amplitude, and every automatic transition respects reduced-motion preferences. Native button keyboard behavior supports Enter and Space. The closing note reinforces that ClassFuse formats the source for review rather than executing or changing its behavior. The legacy `AICodingWorkflow.js` and its old visual subcomponents remain in the repository but are no longer imported by the landing page.

### Motion

- Draw the connector line as the section enters the viewport: horizontal on wide screens, vertical on mobile.
- Reveal the four steps in sequence with a short stagger and low-distance opacity/y transitions.
- Bring in each short description with its step; avoid animating every word separately.
- Use Animate Icons for the component input, parser choice, formatting options and copy/review cues. Trigger their hand-crafted motion on hover of the relevant step, then let them settle on pointer leave.
- Use a restrained number-marker outline/scale response and a small icon transform; do not fill the step row or animate an underlying card background.
- Keep the full step row as the Animate Icons trigger region. The icon should animate once on hover/focus and settle on pointer leave; do not add a persistent pulse or autoplay loop.
- Respect reduced motion by presenting the complete static workflow with the connector already visible.

---

# 04 — Capabilities: Built for real component source

**Section ID:** \`capabilities\`  
**Objective:** Explain the specific capabilities without bloated marketing language.

### Final content

### Implemented status

Implemented in `CapabilitiesSection.js` and rendered immediately after the four-step workflow. The six cards use the exact six distinct capability messages above. The content keeps automatic source formatting separate from optional Tailwind ordering and opt-in duplicate/conflict cleanup. Account history is not presented as a core formatting capability.

The visual composition follows the Stageshow bento and framing principles: one dominant lead card, supporting tiles with different visual kinds, a single editor-like source scene, and no repeated miniature dashboard/window treatment. The illustrations are authored as lightweight React/CSS visuals using the app's existing design tokens and animated icon package; the Stageshow TypeScript kit is not bundled into this JavaScript application and adds no runtime dependency.

### Layout and visual layering

- Preserve the six-tile asymmetric composition: the complete-component source card leads at seven of twelve desktop columns and spans two rows; the source-layout card spans the remaining five columns in the first row; static-value and ordering cards share the next row; cleanup and preservation share the final row.
- Use the same card radius, measured inner gutter, understated surface and restrained border family throughout the set. Do not add heavy shadows, thick outlines or an extra panel behind the grid.
- The lead tile contains the only editor/window-like scene. Keep its code text readable and crop only decorative/filler details; supporting tiles use distinct diagrams, tokens or statements rather than repeating window chrome.
- Static class normalization shows a before/after static-value example. Ordering shows a small sequence of utility categories. Cleanup shows duplicate utilities converging to one only under opt-in cleanup. Preservation uses a concise typographic list of protected component parts.
- Keep important words at page scale and scene labels at a readable size. Do not use dense fake rows, decorative dashboard metrics, generic filler, or invented feature data.
- Tablet uses two columns with the lead card first. Narrow layouts stack the lead first and recompose the art within each card; do not shrink desktop artwork into a phone column or allow horizontal overflow.

### Motion

- Cards reveal once with a gentle stagger as the grid enters the viewport.
- Use low-distance y translation and opacity.
- Match the hover language used by Product Proof and the Workflow cards: a restrained lime gradient wash from the upper-left, a clearer lime border, and a short 2px underline that draws in from the left.
- Raise a hovered card by only 2px. Animate the heading/eyebrow accent and soft icon halo; each animated icon settles on pointer leave.
- Hover effects must be isolated to the card under the pointer and must not change bento dimensions or artwork layout.
- Internal visual artifacts remain still; the grid's stagger and card interaction supply the motion. Do not add a cursor story, continuous loop, full-card tilt, layout shift, particle effect or a second animation library.
- Respect reduced-motion preferences by removing the lift and keeping content visible with no entrance offset.

### Implemented status

Implemented as `CapabilitiesSection.js` and rendered immediately after the four-step workflow. The existing six-card bento composition and interaction remain the presentation system. The next content pass should use the six distinct messages above, avoiding repeated versions of the same whole-source and preservation claims. No visual, hover, animation or layout change is implied by this content update.

The copy must keep automatic source formatting separate from optional Tailwind ordering and opt-in duplicate/conflict cleanup. Account history belongs in the workflow and FAQ rather than being used as a core formatting capability.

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

> When the component is ready,  
> make the source easier to work with.

Supporting paragraph:

> ClassFuse fits the moments when component code arrives quickly but still deserves a careful, readable finish.

Use-case 1 — **AI-assisted component output**

> Format generated JSX or TSX before reviewing and integrating it. Clean supported Tailwind values while keeping the component's behavior and expressions intact.

Use-case 2 — **Everyday React and Next.js work**

> Bring consistency to components with long opening tags, nested JSX, props and Tailwind values spread across multiple lines.

Use-case 3 — **Shared UI and codebases**

> Give reusable components a predictable, readable finish before sharing them with teammates. Consistent source is easier for everyone to scan, review and maintain.

The third use case describes an indirect code-quality benefit. It must not imply shared workspaces, collaboration, automatic team policy enforcement or centralized formatting settings.

### Implemented status

Implemented as `UseCasesSection.js` and rendered directly after Capabilities. The section uses a selectable three-scenario composition instead of an autoplay carousel: AI-assisted component output, everyday React/Next.js work, and shared UI/codebases. Selecting a scenario crossfades a matching illustrative source fragment into the adjacent code surface.

The shared-codebase scenario explains that consistently formatted components are easier for teammates to scan and maintain. It does not claim an AI integration, shared team workspace, collaboration workflow or automatic design-system enforcement. The source fragments remain illustrative and are not executed.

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

### Tailwind Syntax section refinement — 25 November 2026

Implemented in `src/app/components/landing/sections/TailwindSyntax.js`.

**Purpose:** demonstrate that supported Tailwind syntax patterns remain intact during supported static class-value normalization. This section is a syntax-preservation explorer, not a second formatter workspace or code editor.

**Visual structure**
- Remove the decorative section grid, oversized bracket watermark and the workspace grid background. Keep the section on the normal theme-aware page surface with a simple top divider.
- Remove the faux editor chrome, code-context panel, multiline “before” panel, transform divider, output panel and desktop-only trust sidebar.
- Keep the editorial heading and supporting copy, then show five compact category controls: Responsive, Arbitrary values, Selectors, States and Dark mode.
- Selecting a category reveals its short explanation, preservation note and readable utility-token chips. Highlight tokens containing a variant prefix so visitors can quickly recognize the syntax being discussed.
- Provide one copy action for the active class-value example. It copies the exact joined sample tokens and reports copied/error state; it does not call the formatter API.
- Keep the closing boundary explicit: only supported static `class`/`className` values are normalized; dynamic expressions and component behavior are outside this class-value cleanup.

**Interaction and motion**
- Use Motion for a shared active-category indicator, a short content crossfade and a small stagger on the utility chips. Do not animate continuously or pin the section during scroll.
- Use `@animateicons/react` semantic Lucide icons with `useIconHover` on the category controls. Trigger the icon animation on interaction and let it settle; do not add automatic icon loops.
- Respect `useReducedMotion` for entrances, category transitions, button feedback and the active indicator.
- Keep native buttons, `aria-pressed`, visible keyboard focus and a labelled example region. Category changes must work with keyboard and pointer.
- On mobile, the category rail scrolls horizontally rather than wrapping into a second row. Each tab is a fixed-width snap point with touch-friendly horizontal overflow; hide the visual scrollbar without disabling native touch/trackpad scrolling.
- Whenever the active category changes, calculate the active button's position relative to the tab rail and smoothly center it within the visible rail. Clamp the target scroll position to the rail's scrollable range, and use immediate scrolling when reduced motion is enabled.
- Keep the mobile horizontal rail behavior below the `sm` breakpoint only. Preserve the existing three-column `sm` grid and five-column `lg` desktop grid.
- Keep category navigation breakpoint-specific: on mobile (below 640px), use a single horizontal, touch-scrollable tab rail with fixed-width snap-centered controls and a hidden scrollbar; on small/tablet screens use a three-column grid; on wide desktop use five columns. The example content stacks below the category controls.
- Do not use Matter.js here. There is no physical object, drag interaction or spatial relationship that benefits from a physics simulation; it would add complexity and runtime work without improving syntax comprehension.

**Product accuracy**
- These are curated illustrative Tailwind token examples, not formatter output, computed CSS or a live API response.
- Do not imply that token order controls the CSS cascade. Ordering remains an optional readability convention, and duplicate/conflict cleanup remains a separate opt-in.
- Keep the copy aligned with the actual supported static-value processing and preservation contract. Do not claim that arbitrary dynamic expressions are parsed or transformed.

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
**Public data route:** `src/app/api/testimonials/route.js`  
**Data repository:** `src/app/lib/testimonials/testimonial-repository.js`  
**Physics dependency:** `matter-js@^0.20.0`  
**Objective:** Present real, admin-approved community feedback as a calm editorial carousel. The quote remains the visual focus; motion, pointer lighting and physics add depth without competing with readability or navigation.

### 1. Data contract and rendering lifecycle

- The public `GET /api/testimonials` endpoint is the only source of landing-page testimonial content. It calls `listPublicTestimonialRecords()`; the client must not seed fixtures, hardcode quotes or bypass moderation.
- The repository returns records with `status: "approved"` and `withdrawnAt: null`. Public attribution is included only when `attributionConsent === true`; otherwise the serializer returns the neutral name `ClassFuse user` and null avatar, role and company.
- An approved testimonial is eligible for display even when its author did not consent to public attribution. In that case, the content remains visible anonymously. Never expose owner profile details or infer a person's identity from admin/auth records.
- The public response is limited to the most recent 12 records by `reviewedAt` (repository hard cap: 24). The endpoint sets shared-cache headers; the landing client requests with `cache: "no-store"` so the browser does not reuse its own stale response.
- The client fetch uses an `AbortController`. While loading, and when the response is empty or fails, the section returns `null`: no empty shell, fabricated quote, preview fixture or placeholder testimonial is rendered.
- The displayed fields are `content`, `name`, `avatarUrl`, `role` and `company`. Role and company are joined with a middle dot only when present. If no avatar is available, derive initials from the displayed name. If no name is supplied, use `ClassFuse user`.
- Keep moderation and attribution-consent rules in the repository/API layer. Do not add client-side visibility overrides or change the approval workflow as part of visual work.

### 2. Content hierarchy and editorial direction

The section is a pause in the product narrative: human, readable and restrained. The quote is the primary content; metadata and controls remain secondary.

- Section marker: `SectionTitle` numbered `07`, label `Community notes`.
- Headline: **“A clearer flow, / in developers’ words.”** Preserve the two-line hierarchy; the second line is muted.
- Supporting copy: **“First-hand notes from developers who have shared how ClassFuse fits into their component workflow.”**
- Desktop header: asymmetrical two-column grid. The title occupies the left column; supporting copy aligns to the right and lower edge of its column. Stack naturally on smaller screens.
- Card content order: `APPROVED COMMUNITY NOTE` eyebrow, quote, then author footer with avatar/initials, name and optional role/company.
- The oversized opening quote mark is decorative and hidden below the `sm` breakpoint.
- Do not add ratings, customer logos, counters, fabricated badges, publication chips, or empty-state cards.
- The heading has **no mouse-follow/parallax movement**. Keep pointer-reactive behavior on the card only.

### 3. Layout and responsive composition

- Section wrapper: `relative isolate overflow-hidden`, thin top divider, theme-aware page background and vertical padding `py-16 sm:py-20 lg:py-24`.
- Ambient background: one very soft lime/green blurred form near the upper-right and one near the lower-left. Both are decorative, low-opacity, absolute and pointer-inert.
- Content container: centered, max width `1600px`, with responsive horizontal gutters `px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16`.
- Header: `grid-cols-1` by default; at `lg`, use `lg:grid-cols-[0.9fr_1.1fr]` with a larger inter-column gap. The carousel begins below it with a deliberate top gap.
- Carousel content max width: `1200px`. Cards use a CSS grid with `gap-5 sm:gap-6 xl:gap-7`.
- **Mobile (< sm):** render only the active card in one column. Keep the quote readable and swipe interaction horizontal while preserving vertical page scrolling.
- **Tablet / compact desktop (sm through < xl):** render the active card plus the next card in two columns. The next card is a quieter, slightly reduced preview and remains keyboard/click activatable.
- **Wide desktop (xl and above):** render previous, active and next cards in three columns. The active card is visually foremost; side cards are subdued and sit behind it in the stacking order.
- The responsive rule is based on viewport breakpoints, not a fixed number of cards independent of screen size. With one testimonial, render one card and omit carousel navigation. With two, render active and next where the viewport supports two columns.
- Keep the navigation row outside the card grid. It has `mt-20` (80px) top clearance so the card's rotated lower edge cannot collide with the index/progress controls.
- Do not restore the removed helper text “Arrow keys · Swipe to explore”.

### 4. Card surface, visual styling and layer stack

Each card is an isolated, clipped surface. Keep the content plane above all decoration.

1. **Card shell:** `relative isolate overflow-hidden`, minimum height `258px / 272px / 280px` across base, `sm` and `xl`; responsive padding `p-4` and `xl:p-5`. Current implementation uses `rounded-[10px]`, a one-pixel theme border and a subtle surface fill.
2. **Light theme surface:** subtle surface background with a quiet border. Avoid a saturated green wash or a heavy shadow.
3. **Dark theme surface:** deep charcoal/green-black `#101310` at 90% opacity, `backdrop-blur-2xl`, restrained inset highlight and soft outer shadow. Do not wash it out with a pale overlay or flatten it to an opaque black block.
4. **Cursor spotlight plane:** absolute inset layer at `z-0`, `pointer-events-none`, normal blend mode and clipped by the card shell. Its radial gradient follows pointer coordinates relative to the card.
5. **Top edge detail:** a single one-pixel horizontal hairline, green in light mode and subdued white in dark mode. It is a highlight, not an animated border.
6. **Reading/content plane:** eyebrow, quote glyph, quote and author row sit at `z-10`. Keep the quote's typography and line height dominant. The author footer uses a top divider rather than a nested inset panel.
7. **Carousel stacking plane:** active wrapper uses `z-10`; inactive previous/next wrappers use `z-0`. This keeps the active surface above side cards without allowing the Matter.js tilt to cover the navigation row.
8. **Navigation plane:** controls/progress are in a separate row at `relative z-30`, below the card area. Keep this row visually independent of the cards.

### 5. Theme values and cursor spotlight

- The spotlight gradient radius is **245px**. Its center is strongest at the pointer, eases through 46%, and fades to transparent by 88%.
- The pointer position is clamped to the card's bounds and converted to local X/Y coordinates. The gradient is derived from those coordinates; it does not update React state on every pointer frame.
- X and Y use independent springs: `stiffness: 260`, `damping: 34`, `mass: 0.45`.
- Spotlight opacity uses its own spring: `stiffness: 190`, `damping: 28`, `mass: 0.65`; it fades in on pointer entry and out on pointer leave/cancel.
- **Current reduced light-theme colors:** center `rgba(48,108,39,0.11)`; soft field `rgba(48,108,39,0.035)`.
- **Current reduced dark-theme colors:** center `rgba(174,210,34,0.12)`; soft field `rgba(174,210,34,0.04)`.
- These are intentionally lower-intensity than the earlier spotlight pass. Do not restore the previous stronger 0.20/0.07 light or 0.22/0.075 dark values without an explicit visual decision.
- The spotlight only appears on fine-pointer devices and only while the pointer is over a card. Touch, reduced-motion and coarse-pointer experiences do not depend on it.
- On pointer exit/cancel, fade the spotlight and spring card tilt back to neutral. Keep the border response subtle; do not turn the card edge into a bright glowing frame.

### 6. Card motion and Matter.js physics

Use finite, state-driven motion. The physics effect is a short activation flourish—not a continuously running simulation.

**Carousel transition**
- Use `AnimatePresence` with `mode="popLayout"` and `layout` on card wrappers.
- Incoming cards fade in with a small directional X offset, 7px Y offset and slight scale reduction; they settle to their natural layout. Outgoing cards move a small distance in the opposite direction and fade.
- Use the shared easing `[0.22, 1, 0.36, 1]`. The wrapper transition is approximately 0.38s; the layout spring transition is approximately 0.42s.
- The active card opacity is 1. Side cards are 0.76 opacity and slightly reduced in scale; the next card is offset down by 8px.
- Quote glyph, quote text and author row reveal with short opacity/position/scale transitions. Keep them brief and do not animate individual letters.

**Pointer tilt**
- Only the active card responds to pointer position. Normalized pointer coordinates drive spring-backed X tilt up to approximately ±5.2° and Y tilt up to approximately ±7.5°.
- The tilt springs use `stiffness: 190`, `damping: 24`, `mass: 0.62`. Inactive cards remain level.
- Hover lift is only 2px. Tilt and spotlight must not change layout dimensions or move adjacent content.
- The pointer tilt is additive to the active card's Matter.js rotation; pointer exit resets only the pointer-driven tilt and spotlight.

**Matter.js activation fall**
- Dependency: `matter-js`. The effect runs only when a newly navigated card becomes active and its ID matches `fallItemId`. The initial card on first render does not fall.
- Navigation sets the next active ID; after the carousel's approximately 420ms layout spring, the physics effect waits **430ms** before creating the Matter.js engine. This sequence is intentional: the card first reaches its new grid position, then tips.
- Create an engine with sleeping enabled, zero horizontal gravity, vertical gravity of 1 and gravity scale `0.012`; use 8 position iterations and 6 velocity iterations.
- Create a rectangle body sized to the rendered card, positioned above its local frame, with density `0.0012`, friction `0.85`, air friction `0.09`, zero restitution and slop `0.01`.
- Add a zero-length constraint from the card's lower-left corner to the world origin. This anchors the lower-left pivot while the card rotates clockwise.
- Apply angular velocity `0.027`. Advance the engine with `requestAnimationFrame` at a nominal `1000 / 60` timestep.
- Stop when the angle reaches **0.17 radians (about 9.7°)** or after a maximum of 48 frames. Set the final angle, zero angular/linear velocity and make the body static.
- Drive the visual rotation through a Motion spring on `physicsRotate` (`stiffness: 118`, `damping: 18`, `mass: 0.9`). The Matter.js engine is not left running after the landing pose is reached.
- On effect cleanup, clear the timeout, cancel the pending animation frame, clear the Matter composite and engine, and reset the physics motion value. Keep cleanup safe when navigation changes quickly or a component unmounts.
- Respect reduced motion: skip the Matter.js effect and return the card to a neutral rotation.

### 7. Autoplay, manual navigation and interaction rules

- Autoplay is enabled only when there are at least two records, the testimonial section is at least 12% visible, the page tab is visible, the carousel does not have keyboard focus, and reduced motion is not requested.
- Once eligible, advance to the next record after **8 seconds**. The timer resets after each slide transition; it does not run continuously in the background when the section is off-screen.
- Pointer hover does **not** pause autoplay. Touch/pointer swipe interaction temporarily pauses while the pointer is down and resumes on pointer up/cancel. Keyboard focus pauses autoplay; leaving the carousel focus region resumes it. A hidden browser tab pauses it.
- The section visibility observer attaches after testimonial data has loaded and at least one item exists. If `IntersectionObserver` is unavailable, the section is treated as visible.
- Previous and next buttons wrap around the available records. The centered index displays the current position as `01 / NN`; the progressbar fill reflects the active index.
- There are no direct dot selectors in the current implementation. Do not document or add them unless the implementation changes.
- Keyboard Left/Right navigation is handled by the carousel region, while editable inputs/content-editable targets and modified key combinations are ignored. Inactive side cards can be activated with click, Enter or Space.
- Horizontal swipe is handled on the carousel region. A gesture must move at least **52px** horizontally and have a horizontal delta at least **1.2×** the vertical delta. Vertical page scrolling remains native through `touch-pan-y`.
- The removed “Arrow keys · Swipe to explore” helper copy must remain absent. The controls and semantics are sufficient; do not add redundant instructions under the cards.
- Navigation controls remain usable with reduced motion; only nonessential movement/physics is suppressed.

### 8. Accessibility, reduced motion and performance

- Use a labelled `region` with `aria-roledescription="carousel"`; the active card is a group/slide and inactive cards are keyboard-activatable buttons.
- Provide explicit accessible labels for previous/next controls and each card's position. Announce the active index through the polite live region and expose the progressbar's min/max/current values.
- Keep keyboard focus indicators visible. Focus entering the carousel pauses autoplay; focus leaving the region resumes it.
- Decorative spotlight, hairline and ambient forms are `aria-hidden` and pointer-inert. They must not intercept clicks, text selection or keyboard focus.
- Detect `(hover: hover) and (pointer: fine)` before enabling pointer effects. Never run cursor spotlight or tilt on touch-only devices.
- With `prefers-reduced-motion: reduce`, disable autoplay, pointer tilt, spotlight and Matter.js physics; reduce slide changes to brief opacity/state transitions.
- Avoid wheel hijacking, scroll locking, continuous simulation, autoplay while off-screen, and per-frame React state updates. Keep Matter.js alive only for the short settle animation and clean it up deterministically.
- Preserve native vertical scrolling and avoid horizontal overflow at mobile/tablet widths.

### 9. Implementation status and source-of-truth alignment

Implemented in `src/app/components/landing/sections/TestimonialsSection.js`; mounted on the homepage through `src/app/page.js` and the landing section barrel export.

Current implementation includes live API-backed approved content with anonymous attribution fallback, responsive one/two/three-card layouts, directional transitions, active-card cursor spotlight and tilt, short Matter.js anchored clockwise fall after navigation, 8-second in-view autoplay, previous/next controls, index/progress display, keyboard navigation, horizontal swipe and reduced-motion handling.

**Known specification alignment note:** the global radius system earlier in this document specifies 12px for standalone cards, while the current testimonial card class is `rounded-[10px]`. Keep this discrepancy visible rather than silently documenting a false implementation value; reconcile the code with the global token during a dedicated radius consistency pass.

Do not replace the live data source with fixtures or alter moderation, consent, auth, admin queue or database behavior as part of testimonial visual refinement.

# 08 — FAQ: Practical questions

**Section ID:** `faq`  
**Objective:** Resolve real product questions accurately before the final conversion action.

### Approved FAQ content

The FAQ should follow the questions a developer is likely to ask while evaluating the actual formatter. Keep the sequence deliberate: scope → Tailwind behavior and CSS ordering → dynamic values → Motion and preservation → account/history → execution boundary.

**What does ClassFuse format?**

> ClassFuse formats complete React component source written in JavaScript with JSX or TypeScript with JSX (TSX). It formats the whole source and applies Tailwind-aware processing to supported static class and className values inside the component.

**Is ClassFuse just a Tailwind class sorter?**

> No. You paste a complete component or source module, not a detached class string. ClassFuse formats the component source; Tailwind cleanup happens inside supported class and className values.

**Are Tailwind sorting and duplicate cleanup automatic?**

> Supported static class values have their whitespace normalized by default, but their utility order is kept. You can turn on Tailwind ordering when you want classes sorted. Duplicate or conflicting utility cleanup is a separate option that works only while ordering is enabled.

**Does class attribute order decide which Tailwind utility wins?**

> No. The order of class names in the HTML attribute does not decide the CSS cascade. Optional Tailwind ordering gives class strings a predictable, readable sequence. Duplicate/conflict cleanup is a separate opt-in step that removes exact duplicates and recognized conflicting utility groups; it does not inspect computed browser styles.

**What happens to dynamic class values?**

> Dynamic expressions and template interpolations stay in their original order. Safe static parts of a class template can be normalized independently. Conditional expressions, variables, and helper calls such as cn() or clsx() are preserved rather than evaluated or rewritten.

**Does ClassFuse support Motion components?**

> Yes. Motion elements are formatted as part of the component source, and props such as initial, animate, whileHover, whileTap, whileInView, variants, and transition are preserved. ClassFuse does not run the animations or render a live preview.

**Will it change my component logic?**

> No. ClassFuse formats source; it is not a refactoring tool. It preserves functions, hook calls and order, dependency arrays, props, spread attributes, event handlers, expressions, control flow, and JSX children.

**Is a VS Code extension available? — Coming soon**

> The ClassFuse web formatter is available now. A VS Code extension is planned as a separate way to use ClassFuse; it is not part of the current web workspace yet. Extension availability and supported editor features will be announced separately.

**Do I need an account, and can I save my formatted source?**

> An active signed-in account is required to open the formatter workspace. After signing in, use Save to keep the original source, formatted output, parser, and formatting options in your private history. Each account can keep up to five saved entries; you can preview, restore, or delete them.

**Does ClassFuse execute or preview my component?**

> No. ClassFuse parses and formats source code only. It does not execute pasted code, mount your component, or render a live preview.

### FAQ content rules

- Describe the formatter as a complete JSX/TSX component-source formatter, not a detached HTML/class-string tool.
- State that class whitespace normalization is automatic for supported static values; Tailwind ordering is optional; conflict cleanup only works when ordering is enabled.
- Be precise about dynamic values: normalize safe static template segments but do not claim to evaluate or rewrite runtime expressions, conditionals, cn(), or clsx().
- Name Motion support as source preservation, not animation execution or preview.
- Explain the workspace sign-in gate and the five-entry private history limit without claiming unlimited storage.
- Keep the VS Code extension status in this FAQ answer only. Do not repeat “Coming soon” in the Hero, Product Proof, Demo, Workflow, Capabilities, Use Cases, Preservation, Testimonials, Final CTA or Footer.
- Do not promise arbitrary JavaScript/TypeScript project formatting, semantic refactoring, import usage analysis, code generation, or runtime validation.
- Keep answers concise enough to scan; place technical nuance in the answer rather than adding badges, diagrams, or another feature list.
- Keep one accordion answer open at a time, retain the first item as the default open item, and preserve the existing keyboard, aria, reduced-motion, theme, and responsive behavior. The content plan contains ten questions, including CSS-ordering and VS Code extension-status answers.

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

# 09 — Final CTA: Your next component, easier to read

| `FinalCTA.js` | Open editorial CTA with concise copy and one session-aware `/tool` action; responsive copy/action grid and reduced-motion entrance |
**Section ID:** `get-started`  
**Objective:** Give visitors one clear next step: open the existing ClassFuse formatter and try it with a component. This is a concise conversion moment, not another feature explanation.

### Content

Section marker: **READY WHEN YOU ARE** (number 10).

Heading:

> Your next component, easier to read.

Supporting paragraph:

> Bring a JSX or TSX component into the formatter. Review the formatted source while keeping its behavior intact.

Primary action:

- **Format a component**

Do not add a second CTA, access reassurance, sign-in explanation, feature list, repeated workflow steps, JSX/TSX badge, stats, trust badges or extra utility labels. The preceding sections already explain product capabilities, preservation and account behavior. The CTA should make the next action obvious without repeating that information.

### Layout and responsive composition

- Use the shared `.landing-section` vertical rhythm and `.landing-container` width/gutter system. Keep the theme-aware page background and one subtle top section boundary.
- Use an open editorial composition, not a nested card or split bordered panel. Remove the old outer card surface, inner CTA panel, divider, decorative accent strip and local glow layers.
- **Desktop (lg and above):** place the copy on the left and the CTA in a fixed 190px action column on the right, vertically centered. Keep the text column fluid with a max width around 760px and the supporting copy around 590px. Use a deliberate 14px column gap at wide breakpoints.
- **Tablet:** keep the copy above the action with generous vertical separation; the button can remain at its natural 190px width.
- **Mobile:** one column, left-aligned copy, a natural headline wrap, then a full-width CTA. Do not center the content or force headline line breaks.
- Keep the component visually light. Whitespace and hierarchy define the group; do not add replacement cards, extra borders, decorative icons or background artwork.

### Typography and spacing

- Use a balanced heading with approximately 32px mobile sizing, scaling fluidly to a maximum near 54px on wide desktop. Keep tight leading (about 1.04) and negative tracking (about -0.055em).
- Supporting text uses 13px on mobile and 14px from the small breakpoint upward, with approximately 1.8–1.85 line-height and a readable maximum width.
- The heading and paragraph are separated by 16px on mobile and 20px on larger screens.
- The content/action row begins 28px after the section marker on mobile, 36px on small/tablet and 44px on wide desktop.
- Keep the shared primary CTA height at 44px, 8px button radius and 190px width on larger layouts. On mobile it fills the available content width.

### CTA behavior and authentication

- Use a session-aware button, consistent with the Hero's `HeroFormatButton` behavior.
- If session status is loading, disable the CTA and expose `aria-busy`.
- If authenticated, invoke the existing page-transition navigation to `/tool`.
- If signed out, use the existing `transitionThen` flow and open the current login modal with `/tool` as the callback destination.
- Do not add an independent login page, auth form or duplicate authentication state.
- Keep the button keyboard-operable, with a visible focus ring and disabled feedback while session/navigation is busy.
- Preserve the accessible name **Format a component**.

### Motion

- Reveal the copy group and CTA once in view with a short opacity and 10px vertical entrance; use a restrained 100ms stagger.
- Keep the CTA hover response to a 2px lift and the tap response subtle. Use the existing Animate Icons `ArrowRightIcon` at the button end.
- Respect `useReducedMotion`: disable the entrance displacement, hover lift and tap scaling.
- No looping animation, pulse, glow sweep, floating object, physics or scroll pinning.

### Implementation status

Implemented in `FinalCTA.js` after the FAQ and immediately before `RevealFooter`. The previous nested bordered panel, inner divider, access note and local glow decorations are removed. The section now uses an open copy/action grid with the shared landing-page container, typography and CTA tokens.

The action is now a session-aware button matching the Hero's behavior: authenticated users use `navigate("/tool")`; signed-out users pass through `transitionThen(() => openAuth("login", "/tool"))`; loading or active-transition states disable the button and expose `aria-busy`. It does not change the authentication provider, modal or formatter route.

# 10 — Footer: Scroll-revealed finish

| `Navbar.js` / `Logo.js` / `BrandInfo.js` | Shared sticky global navigation, theme-aware compact shell, desktop anchor row, responsive brand lockup, authentication/account menu and theme toggle |
| `RevealFooter.js` | Fixed behind-content reveal with paired responsive heights, shared inverse Navbar brand lockup, `/tool` CTA, Explore/Connect links and one-shot Matter.js fragment settle |
**Section ID:** `footer`  
**Objective:** Close the landing page with a useful product action, a consistent brand lockup and a restrained Matter.js moment while preserving the fixed reveal architecture.

### Reveal behavior — required architecture

- Keep the reveal spacer immediately after homepage content and keep its dimensions exactly paired with the fixed footer: `h-[760px]`, `sm:h-[560px]`, `lg:h-[520px]`.
- The footer is fixed to the viewport bottom at `z-0`; the homepage content remains above it at `z-10`. Scrolling through the transparent spacer progressively exposes the footer.
- Do not replace this with a normal-flow footer, alter the z-index relationship or allow the spacer/footer heights to drift apart.
- The footer is a dark brand surface in both application themes. Use restrained ambient green/yellow light only; there is no grid background, oversized `className` watermark, top reflection rule or horizontal separator around the physics strip.
- Keep the bottom area inside the footer's own padding. At mobile, use 40px bottom padding; tablet and desktop retain their separately tuned spacing. Avoid clipping the copyright or closing tagline against the viewport edge.

### Shared brand lockup

- Reuse the exact Navbar components: `Logo` for the image mark at `h-5 w-10 md:h-5 md:w-12` and `BrandInfo variant="inverse"` for the wordmark and brand text.
- Keep the JSX / TSX scope marker and exact tagline **“Complete components. Intact behavior.”** sourced from `BrandInfo`; do not reproduce these strings in a second handwritten footer lockup.
- The inverse variant changes only the colors required for contrast on the dark footer. Brand copy, typography, badge treatment and responsive visibility remain shared with Navbar.
- Keep the logo hover/tap response restrained and respect reduced-motion preferences.
- The brand link returns to the home page and has the accessible name **ClassFuse home**.

### Footer message and primary action

Heading:

> Make the next component easier to read.

Supporting paragraph:

> Format complete JSX and TSX components. Keep the logic, props and expressions that make them yours.

Primary action:
- **Format a component** — `/tool`

The heading and copy describe the actual whole-component formatter. Do not position the product as an HTML-only formatter or claim it executes, previews or refactors pasted source.

### Navigation

**Explore**
- Formatter — `/tool`
- How it works — `/#workflow`
- Capabilities — `/#capabilities`
- Component demo — `/#component-demo`
- Source preservation — `/#preservation`
- FAQ — `/#faq`

**Connect**
- LinkedIn profile — `https://www.linkedin.com/in/vishal-kumar-choudhary-frontend-developer/`

LinkedIn is the only social link in the current footer. Do not add a GitHub social icon/link or imply that the profile is an official ClassFuse brand account. The nav uses compact hover movement, opacity affordances and visible keyboard focus. All links remain real anchors with their existing destinations.

### Matter.js fragment scene

- The strip contains five distinct decorative chips: `JSX`, `props`, `hooks`, `expressions` and `className`. It is not a formatter preview, code execution surface or interactive game.
- The scene starts only after the reveal spacer intersects. Wait 450ms after that trigger so the footer message becomes visible before the chips begin to settle.
- Dynamically import `matter-js` when the scene is triggered; do not load or initialize its engine on initial page render.
- Use a small group of rectangular capsule-like bodies, a static floor and side boundaries, low gravity, high friction, low restitution and engine sleeping. The pieces should settle once and remain still.
- Pass `Engine.update` a delta no greater than 16.667ms. A delayed animation frame must not forward a 32ms or larger delta into Matter.
- Run a single owned `requestAnimationFrame` loop. Stop when all bodies sleep after the minimum run or at the hard frame cap. Pause while the document is hidden and restart with a fresh timestamp when visible.
- Keep the stage responsive with `ResizeObserver`; reposition boundaries and keep bodies within the resized stage.
- Matter.js owns chip position/rotation transforms only. Motion owns the content entrance and link/CTA feedback. Never let both systems write the same transform.
- No cursor force, dragging, perpetual bounce, hover-triggered physics or scroll hijacking.

### Reduced motion, fallback and cleanup

- Respect `useReducedMotion`: keep the same five labels in a static inline arrangement; do not initialize Matter.js in this case.
- Keep the server render and first client render deterministic. The physics scene is decorative and must not be required for navigation, copy or CTA content to render.
- If dynamic import or scene setup fails, show the labels in their normal static layout.
- On unmount, clear the reveal delay timeout, intersection observer, resize observer, visibility listener, animation frame, Matter composite and engine.
- Keep all nonessential animation reduced or static when the user requests reduced motion.

### Responsive and visual composition

- **Mobile:** footer/spacer height 760px; brand lockup, heading, copy and primary action appear first; Explore and Connect remain a readable two-column navigation group; all five Matter chips remain present and fit without horizontal page overflow; the physics strip stays visible above copyright; 40px bottom padding keeps the closing line clear of the viewport edge.
- **Tablet:** footer/spacer height 560px; use the compact two-column content arrangement and maintain space between navigation and the physics strip.
- **Desktop:** footer/spacer height 520px; use a wider brand/content column beside Explore and Connect; keep the chip stage and the copyright/tagline baseline clear of the lower viewport edge.
- Do not add decorative horizontal rules to separate the footer content. Use whitespace and typography to define groups.
- Keep the copyright year dynamic and the closing line **“Readable components. Intact behavior.”**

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
- Use the shared `.landing-container` for consistent max-width and gutters: 20px mobile, 32px sm, 40px lg, 56px xl and 64px 2xl.
- Use `.landing-section` (64px mobile, 80px sm, 96px lg) and `.landing-section--compact` for the proof strip.
- Use `.landing-heading` and `.landing-copy` for a shared section-title/body-copy scale. Allow local max-widths to shape line length, not create a different typographic system.
- Use `.landing-cta` for prominent landing-page actions: 44px height, 8px radius, 20px horizontal padding and 12px label size. Hero primary/secondary, component-demo Format and final CTA actions share an exact 190px desktop width and stretch full width on narrow screens.
- Keep small utility controls (parser selectors, category tabs, copy icons, carousel arrows) compact by intent; the standard size applies to primary/secondary conversion and format actions, not every button.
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
- Component demo may stack if code becomes too narrow; horizontal scrolling must stay inside code panels.
- Keep the workflow as a connected vertical sequence until the wide desktop breakpoint, with number markers centered on the rail.
- Keep the syntax category selector in its own horizontally scrollable strip and reduce the workspace sidebar width at large desktop widths.

### Mobile

- Hero copy precedes simplified parser scene.
- Use one or two incoming streams and a simplified core representation.
- Render the code example with readable text and intentional horizontal code scrolling, never page-level horizontal overflow.
- Stack input and output panels.
- Workflow becomes a vertical timeline with number boxes attached to the left rail; step text aligns in one clean content column.
- Feature/proof cards use consistent grid gaps and borders without decorative divider lines crossing cards.
- CTA pairs stack at equal full width and identical 44px height; use an exact 190px width when displayed side-by-side on larger screens.
- Keep tap targets and CTA spacing generous.
- Reduce syntax-lab minimum height and panel padding so the category/workspace demo does not dominate the mobile viewport.
- Reduce particle count, rendering resolution and animation amplitude.
- Test at narrow widths and browser zoom.

---

### 7.1 Responsive consistency implementation — 25 November 2026

The responsive layout system is now shared across the active landing page:

- `.landing-container` provides one 1600px shell with consistent gutters at each breakpoint.
- `.landing-section` and `.landing-section--compact` provide a common vertical rhythm.
- `.landing-heading` and `.landing-copy` standardize section titles and lead paragraphs while retaining controlled local max-widths.
- `.landing-cta` standardizes primary/secondary landing actions at 44px high, 8px radius, 20px horizontal padding and 12px labels. The hero actions, demo Format action and final CTA share an exact 190px desktop width and full-width mobile behavior.
- The Tailwind syntax lab uses the shared shell and typography, a narrower fluid desktop category sidebar and a shorter mobile workspace. Horizontal category/code scrolling stays inside its own surface.
- Product proof cards use consistent gaps and self-contained borders rather than stacked top/bottom divider lines.
- Testimonials navigation spacing is reduced on narrow screens. The FAQ and preservation sections use the same section/container/type scale.
- The reveal footer continues to use its fixed behind-content reveal behavior; only its content container now shares the same 1600px gutter system.

The workflow timeline is intentionally breakpoint-specific: a connected vertical rail aligned through the center of each 48px marker on mobile/tablet, and one horizontal rail through all four marker centers on wide desktop screens. The decorative background grid and redundant horizontal rules are removed. The marker boxes are visually attached to the connector instead of sitting offset beside it.


### Workflow interaction refinement — 25 November 2026

- Keep step rows visually open. Hover, focus and selection must not introduce a colored row/card background.
- Use only a restrained active marker outline/scale, title/icon color change and a progress segment along the desktop connector.
- Keep the number marker physically centered on the connector at every breakpoint; do not translate the entire row or card on hover.
- Keep icon animation attached to the full row through `useIconHover`; one short motion then settle on pointer leave.
- Align mobile descriptions under the title text (after the 32px icon and 12px gap), while the marker/rail remains in its own left column.
- On wide desktop, center the marker, icon/title group and description on the same column axis. Use spring-smoothed connector progress and short staggered entrance reveals.
- Tablet and mobile retain the vertical sequence; horizontal timeline mode starts only at the wide desktop breakpoint. Preserve reduced-motion and keyboard focus/selection behavior.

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
| `TailwindSyntax.js` | Keep the live syntax lab as a distinct section after Use Cases; use the shared responsive shell, and describe duplicate/conflict cleanup as opt-in with Tailwind ordering |
| \`TestimonialsSection.js\` | Keep the live approved/consented data behavior; refresh heading and visual treatment |
| \`FinalCTA.js\` | Replace oversized repeated workflow copy with the focused final CTA defined above |
| \`FAQ.js\` | Replace legacy class-only answers with the whole-component FAQ defined above |
| \`RevealFooter.js\` | Update the old Tailwind utility tagline and links; review fixed reveal behavior for natural scroll and mobile |

Do not delete existing section source until the new implementation is integrated and regression-checked. Reuse pieces only when they fit the new product narrative.

---

## 11. Implementation phases and acceptance gates

### Phase 0 — Foundation and inventory

- Confirm current working branch is `final`.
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

### Phase 2 — Component illustration and workflow

- Keep the homepage component demo as a fixed, local illustration unless a separate implementation decision changes it.
- Update the source example to show a safe multiline import, irregular static class whitespace, exact repeated utilities and a recognizable utility-group conflict.
- Make the JSX/TSX toggle and Tailwind option controls demonstrate the concepts without implying that they invoke the production formatter API.
- Keep the local-preview disclosure visible and accurate.
- Implement or refine the workflow section using the real formatter behavior described in the formatter specification.

**Gate:** A visitor can understand the complete-component workflow and distinguish the illustrative landing-page preview from the real formatter workspace. Every icon used by the demo/workflow follows the Animated icon system in §6.2; no static icon-library substitutions or perpetual icon loops.

### Phase 3 — Capabilities, use cases and preservation

- Replace outdated class-only feature messaging.
- Explain the supported source and Tailwind behavior accurately.
- Implement the “what changes / what stays” comparison.

**Gate:** No claim implies execution, semantic refactoring or unsupported functionality. Any capability/use-case/preservation icons follow §6.2 and use the semantic Animate Icons match with the same interaction and reduced-motion behavior.

### Phase 4 — Testimonials, FAQ, final CTA and footer

- Preserve live approved testimonial fetching and empty-state omission.
- Keep the planned ten-question FAQ content aligned in FAQ.js and cross-check every answer against the component formatter specification, CSS cascade distinction, tool page auth guard, and history quota. Preserve the accordion interaction model.
- Update final conversion section and footer.

**Gate:** Navigation destinations work, no fabricated proof/content is present, and the FAQ's ten planned questions and answers match the live formatter capabilities, CSS ordering distinction, preservation behavior, sign-in gate, five-entry history limit, and no-execution boundary.

### Phase 5 — Responsive, theme and performance refinement

- Review each section in dark and light theme.
- Verify mobile/tablet/desktop composition for every live section: Hero, Product Proof, Component Demo, Workflow, Capabilities, Use Cases, Tailwind Syntax, Preservation, Testimonials, FAQ, Final CTA and reveal Footer.
- Verify shared container widths/gutters, section spacing, heading/body typography, card radii, layering and CTA sizing in both themes.
- Verify the Workflow line and number marker remain exactly attached at mobile/tablet widths and one horizontal connector runs through marker centers on wide screens.
- Verify CTA pairs have equal height/width behavior, the final CTA stacks before its content column becomes too narrow, and syntax/code previews scroll internally rather than widening the document.
- Test reduced motion, keyboard operation, natural scroll and the static SVG state.
- Measure page load, bundle size, Core Web Vitals and animation smoothness.

**Gate:** No horizontal document overflow, clipped content, overlapping decorative rails, inconsistent primary CTA dimensions or visual regression across themes and mobile/tablet/desktop viewports.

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
13. The web formatter is the current product surface. A VS Code extension is a separate upcoming surface and must appear only in the dedicated FAQ status item until it is released.
14. Do not label all landing-page sections or current capabilities “Coming soon”. Only the specifically planned VS Code extension receives that status, and only in the FAQ.


### Workflow hover progress regression fix — 25 November 2026

- Keep the active connector progress reactive to the hovered, focused or selected step. Drive the spring MotionValue with the current progress value whenever the active index changes; do not initialize a spring once and leave it disconnected from later hover state.
- Preserve the brand accent across both themes: use the light-theme brand green and the dark-theme lime token for the active timeline trace and completed vertical segments.
- Mobile and tablet keep the vertical progress segments aligned to the marker centers; desktop keeps the horizontal spring-smoothed trace. No card background fill is introduced.
- Keep Animate Icons hover behavior on the step interaction; icons must animate on hover and settle when the pointer leaves. Respect reduced-motion preferences.


### Reveal footer rebuild — 25 November 2026

- Preserve the fixed footer behind the document and its exact matching reveal spacer heights: 760px mobile, 560px small/tablet and 520px large desktop. The spacer is the scroll trigger; do not convert the footer to normal document flow.
- Footer content closes the product story with the ClassFuse brand, the message “Make the next component easier to read.”, a concise whole-component JSX/TSX description, and the primary “Format a component” action linking to `/tool`.
- Navigation is grouped under Explore (Formatter, How it works, Capabilities, Component demo, Source preservation and FAQ) and Connect (LinkedIn only). Do not add a GitHub social link.
- The bottom line reads “Readable components. Intact behavior.” The prior animated workflow line, grid pattern and oversized `className` watermark are removed in favor of a restrained dark surface and low-contrast ambient light.
- The component-fragment strip is decorative, not a formatter preview or interactive game. Its labels (JSX, props, hooks, expressions and className) remain distinct. Matter.js gives them one short gravity/collision settle when the reveal spacer enters view; the engine is dynamically imported only when needed, uses sleeping bodies, and is stopped after settling or a hard frame cap.
- Matter.js owns only chip transforms; Motion owns the content entrance and CTA/link feedback. Do not animate the same transform with both systems. No cursor forces, drag behavior, scroll hijacking or perpetual physics loop.
- Respect reduced motion with a static inline chip arrangement. Keep initial markup stable for hydration, observe the reveal spacer rather than the always-positioned footer, and clean up the observer, resize observer, visibility listener, animation frame and Matter world/engine on unmount.
- Keep the scene contained within its strip at narrow widths; use deterministic chip ordering and responsive sizing. The scene must never be required for footer content or navigation to render.


### Footer physics timing and viewport correction — 25 November 2026

- Matter.Engine.update receives a delta capped at 16.667ms. Never pass a 32ms delta; elapsed time after a delayed frame is capped rather than forwarded as one large physics step.
- Add a 450ms pause after the reveal spacer intersects before starting the dynamic Matter.js import and falling-chip scene, so the footer content is revealed before the physical motion begins.
- Keep the component fragments enabled on mobile. Use tighter gaps and a smaller mobile label/padding scale so all five separate chips can sit within the available stage width without shrinking their physical bodies. Desktop/tablet retain the larger chip treatment.
- Increase both the mobile reveal spacer and fixed footer to 760px, keeping small/tablet at 560px and large desktop at 520px. Keep the mobile and footer heights paired exactly. Increase large-screen bottom padding so the copyright and closing tagline clear the viewport edge.
- Pause RAF work while the document is hidden; resume from a fresh timestamp to avoid a large delta on return. Preserve cleanup of the delay timeout along with the observer, listeners, RAF and Matter engine.


### Footer rule removal and mobile safe spacing — 25 November 2026

- Remove the decorative top reflection rule and the border lines around the Matter.js fragment stage. Do not add replacement separators; the stage is defined by spacing and the chips themselves.
- Set the mobile fixed footer and its reveal spacer to 760px together. Increase mobile bottom padding to 40px so the copyright and final tagline have clear space from the viewport edge.
- Keep the small/tablet height at 560px and large desktop at 520px, with the reveal spacer always matching the fixed footer at every breakpoint.


### Navbar and footer implementation alignment — 25 November 2026

- Treat the current `Navbar.js`, `Logo.js` and `BrandInfo.js` implementations as the source for the global navigation and shared brand lockup. The footer uses the same `Logo` and `BrandInfo` components rather than separate hard-coded logo/tagline markup.
- `BrandInfo` supports `variant="inverse"`. This preserves the exact ClassFuse wordmark, JSX / TSX badge and “Complete components. Intact behavior.” tagline while switching to high-contrast colors for the dark footer. Default Navbar colors remain unchanged.
- Navbar and Footer are both documented from implemented behavior, not the older design blueprint. Keep their actual routes, breakpoints, scroll behavior, menu interaction, brand treatment and footer physics lifecycle synchronized with this file.


### Tailwind syntax mobile tab rail — 25 November 2026

- `TailwindSyntax.js` uses a single horizontal, touch-scrollable category row below the `sm` breakpoint. The five existing categories remain in their current order and retain their current labels, icons, content, copy action and active-state behavior.
- Mobile buttons use fixed width and center snap alignment to make horizontal swiping predictable. Hide only the scrollbar decoration; retain native horizontal scrolling for touch and trackpads.
- On category change, center the selected button in the visible rail using the button and rail bounding rectangles plus the current scroll offset. Clamp the scroll target to the actual scrollable range so first and last tabs remain reachable without overscrolling.
- Use smooth scrolling when motion is allowed and immediate scrolling under reduced-motion preference.
- Tablet continues to use the three-column grid and large desktop continues to use the five-column grid. Do not alter the category content panel, clipboard behavior or formatter API.


### Final CTA section layout, typography and interaction — 25 November 2026

- Use one contained CTA surface as the section's visual focal point. Keep the surrounding section open and quiet; do not add a second nested card, access note, extra feature list, testimonials, or filler copy that repeats the Hero.
- Reuse the shared `SectionTitle` treatment for the numbered overline and the site's `landing-heading` / `landing-copy` typography for the heading and supporting sentence. Keep the headline measure constrained (about 540px maximum) so it reads as a deliberate two-line statement rather than stretching across the panel.
- Keep one concise supporting sentence directly beneath the headline: “Format a complete JSX or TSX component while keeping its logic, props and dynamic expressions intact.” Maintain a close but distinct vertical rhythm between heading and supporting copy; the copy should explain the action, not repeat the headline.
- The panel uses a restrained theme-aware surface, thin border, soft shadow, a single brand-gradient hairline at the top, and one low-contrast diffused brand glow behind the content. These layers establish depth without competing with the headline or CTA. Do not add a grid pattern, multiple floating ornaments, or continuous ambient animation.
- At mobile widths, stack the text block and full-width action with clear spacing. From the medium breakpoint, place the text block and 190px action in two columns with vertical centering; keep the heading and paragraph grouped as one message unit. Keep panel padding fluid so content never collides or overflows.
- Reveal the panel once when it enters view (`once: true`): a small opacity/upward settle, followed by a short stagger for the overline, headline, supporting sentence and action. The top accent line may sweep once as part of that entrance. Do not replay on re-entry, tie motion to scroll progress, or add perpetual animation.
- Make the action feel intentional: a restrained 2px lift on pointer hover, a subtle focus lift for keyboard users, a brief press scale, and a one-shot arrow hover/focus animation. The existing glow becomes visible on hover and keyboard focus. Keep the motion quick and tactile, not bouncy or attention-seeking.
- Respect reduced-motion preferences for the panel entrance, child stagger, accent sweep, CTA lift/tap/focus feedback and icon trigger. The static panel and action remain fully visible and usable.
- The “Format a component” action keeps the existing session-aware behavior: authenticated users navigate to `/tool`; signed-out users go through the existing transition and login modal with `/tool` as callback; loading/transition states disable the action. Do not change authentication, route or formatter behavior.
- Keep the shared CTA at 44px height, 8px radius, 20px horizontal padding and its existing typography. It spans the content width on mobile and uses a 190px width from tablet through desktop.


### Hero CTA icon interaction and responsive sizing — 25 November 2026

- Preserve the existing Hero primary action exactly: authenticated visitors navigate to `/tool`; signed-out visitors enter the existing transition and login-modal flow with `/tool` as the callback destination. Keep the current loading/transition disabled state. This refinement changes presentation only.
- The primary `ArrowRightIcon` uses the project's Animate Icons `useIconHover` interaction. Attach the trigger to the semantic button and the returned ref to the icon so pointer hover and keyboard focus each trigger one short animation. The icon remains still at rest; there is no automatic or perpetual loop.
- Respect reduced-motion preferences by not attaching the hover/focus animation trigger and by disabling the button's lift/tap motion when reduced motion is requested. Keep the button's accessible text, focus treatment, disabled state and action unchanged.
- Keep the secondary `See the transformation` arrow directional, with its existing subtle downward hover movement toward the demo section.
- Keep the shared landing CTA treatment: 44px height, 8px radius, 20px horizontal padding and 12px label size. The pair stacks with full-width actions below 640px; from 640px through tablet widths it becomes a centered row with two equal flexible actions capped at 220px each; from 1024px upward each action returns to the established fixed 190px width.
- The tablet row is constrained to 460px so it remains visually grouped rather than stretching across the full content column. Retain the existing 10–12px inter-button gap and the current mobile stacking order.
- Do not change the shared CTA component, authentication logic, page-transition behavior, formatter routes or CTA copy as part of this Hero-only refinement.


### Hero secondary CTA icon scale correction — 25 November 2026

- The Hero's “See the transformation” down arrow is explicitly rendered at 14px so its vertical silhouette has a similar perceived footprint to the primary “Format a component” arrow at 16px. Match optical size, not only numeric SVG dimensions; do not rely on the SVG component's default 24px size or font-size alone to scale it.
- `CTALinkButton` accepts an optional `iconSize` prop for callers that need a deliberate icon scale. When omitted, existing call sites retain their prior icon sizing; do not globally resize shared CTA icons.

### Final CTA typography and width refinement — 25 November 2026

- Match the two-tone headline treatment used by other landing sections: “Your next component,” on the primary foreground line, followed by “easier to read.” on a muted second line. Keep both lines in the shared `landing-heading` style; the second line is a color treatment, not a smaller subtitle.
- Center the CTA surface inside the standard landing container with a fluid width and a `1120px` maximum. Avoid the previous `960px` cap, which made the panel feel too narrow beside the other section compositions.
- Keep the heading measure generous (up to `640px`) and the supporting copy at `440px`, while preserving the grouped text column and separate 190px CTA action column at medium and larger widths.
- Preserve the existing section copy, CTA behavior, interaction, entrance motion, theme treatment and standard outer landing-container gutters.

### Mobile reveal footer compaction — 28 November 2026

This section supersedes the earlier mobile footer height and bottom-padding values above. The fixed footer and reveal spacer must continue to share the same responsive height utility so the reveal geometry cannot drift.

- Mobile uses `clamp(520px, 82svh, 640px)`; small/tablet remains 560px and large desktop remains 520px. The same responsive height class is applied to both the spacer and fixed footer.
- Keep the fixed-behind-content architecture. The footer remains mounted after the homepage main content, and the spacer remains the IntersectionObserver trigger. Do not move the footer into normal document flow.
- Compact the mobile content rhythm: reduce the top and inter-column gaps, tighten heading/copy/CTA spacing, and keep Explore and Connect in two columns. Preserve all six Explore destinations and LinkedIn as the only external social destination.
- Remove the redundant secondary microcopy beside “Every part stays yours.” Keep the single caption, reduce the mobile chip stage to 52px, and use a compact wrapping bottom row for copyright and “Readable components. Intact behavior.”
- Mobile bottom padding uses the device safe-area inset plus a small base inset instead of a fixed 40px. Tablet and desktop spacing remain unchanged.
- Keep Matter.js dynamically imported after the 450ms reveal delay, sleeping bodies, capped 16.667ms updates, the 180-frame hard stop, hidden-tab pause/resume, reduced-motion static chips and complete cleanup. On stage resize, recenter the five fragments inside the available width; never add a second animation system or a perpetual simulation.
- Matter.js remains the sole owner of fragment transforms. Motion remains responsible for the content entrance and CTA/link interaction. The physics scene is decorative and must never gate footer content or navigation.
- Recheck narrow widths, short mobile viewports, orientation changes, safe-area devices, reduced motion and the final CTA/footer reveal boundary before merging.
