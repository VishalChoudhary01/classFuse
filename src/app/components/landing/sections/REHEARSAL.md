# Rehearsal: Capabilities bento grid

Gold: Stageshow `examples/bento` and `examples/dark-bento`.

## What was kept and changed

- Kept the one-lead asymmetrical bento: the source-formatting tile leads; the five other capabilities support it at smaller spans.
- Changed the content and artwork to ClassFuse's six source-of-truth capabilities.
- Kept one editor-like scene only. Supporting tiles use a structure flow, class-value normalization, utility categories, opt-in cleanup and a compact preservation statement.
- Reused ClassFuse's existing surface, text, editor and lime tokens, its `motion/react` animation system and `@animateicons/react` icons.
- Did not copy the full Stageshow kit or add a new runtime dependency. Artwork is authored in the host React component and CSS utilities.

## Motion

- Grid cards reveal once in reading order with a short stagger and low-distance entrance.
- Hover raises only the active card by 2px; the icon, accent wash and underline are local to that card.
- Artwork itself is still. There is no cursor story, drag, perpetual loop or animated data.

## Validation record

- Preview commit: `8e1cb6302c87e581e5eb330b5ad2810df4c1f958`.
- Vercel preview: READY; Vercel commit status: success.
- The successful deployment confirms the Next.js build completed.
- Repository `biome check`, `node --test` and the visual film/rehearsal scripts have **not** been run from a local checkout in this environment.
- No screenshots have been captured or independently inspected at desktop, 390px or the narrowest 320px viewport.
- Light-theme visual comparison, reduced-motion behavior, keyboard focus and real-device touch behavior still need a visual pass.

## Not checked / outstanding

- Inspect the deployed `#capabilities` section at desktop, 390px and 320px, plus tablet and a narrow article column.
- Compare the rendered composition side-by-side with the Stageshow bento gold at the host's actual card widths.
- Confirm no title, artwork label or glyph wraps/clips; verify the section remains overflow-free.
- Check light and dark themes, reduced motion, keyboard focus and hover entry/leave.
- Run `npm run lint` and `npm test` from a local checkout. Re-run the visual pass after any resulting fixes.

Gate: **pending** — deployment is built, but visual rehearsal and repository lint/tests are not yet complete.
