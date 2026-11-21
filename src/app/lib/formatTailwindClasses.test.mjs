import assert from "node:assert/strict";
import test from "node:test";

import {
    isMarkupSource,
    normalizeClasses,
} from "./formatTailwindClasses.js";

test("normalizes a plain multiline Tailwind class string", () => {
    assert.equal(
        normalizeClasses("\n  flex\n  items-center\n  gap-4  "),
        "flex items-center gap-4"
    );
});

test("compacts only a static HTML class attribute", () => {
    const input = [
        "<button",
        '  type="button"',
        '  class="',
        "    inline-flex",
        "    items-center",
        "    gap-2",
        "    rounded-xl",
        '  "',
        '  aria-label="Open menu"',
        ">",
        "  Open",
        "</button>",
    ].join("\n");

    const expected = [
        "<button",
        '  type="button"',
        '  class="inline-flex items-center gap-2 rounded-xl"',
        '  aria-label="Open menu"',
        ">",
        "  Open",
        "</button>",
    ].join("\n");

    assert.equal(normalizeClasses(input), expected);
});

test("preserves JSX, Motion props, and arbitrary Tailwind syntax", () => {
    const input = [
        "<motion.div",
        "  initial={{ opacity: 0, y: 12 }}",
        "  animate={{ opacity: 1, y: 0 }}",
        "  transition={{ duration: 0.35 }}",
        "  whileHover={{ scale: 1.02 }}",
        '  className="',
        "    relative",
        "    max-md:-right-[55%]",
        "    dark:bg-zinc-950",
        "    [&>span]:text-white",
        '  "',
        ">",
        "  Content",
        "</motion.div>",
    ].join("\n");

    const expected = [
        "<motion.div",
        "  initial={{ opacity: 0, y: 12 }}",
        "  animate={{ opacity: 1, y: 0 }}",
        "  transition={{ duration: 0.35 }}",
        "  whileHover={{ scale: 1.02 }}",
        '  className="relative max-md:-right-[55%] dark:bg-zinc-950 [&>span]:text-white"',
        ">",
        "  Content",
        "</motion.div>",
    ].join("\n");

    assert.equal(normalizeClasses(input), expected);
});

test("does not rewrite dynamic JSX className expressions", () => {
    const input = [
        "<div",
        '  className={active ? "bg-green-500" : "bg-zinc-500"}',
        '  data-state={active ? "open" : "closed"}',
        ">",
        "  Dynamic",
        "</div>",
    ].join("\n");

    assert.equal(normalizeClasses(input), input);
});

test("does not collapse markup that has no static class attribute", () => {
    const input = [
        "<motion.section",
        "  initial={{ opacity: 0 }}",
        "  animate={{ opacity: 1 }}",
        ">",
        "  <span>Keep source layout</span>",
        "</motion.section>",
    ].join("\n");

    assert.equal(normalizeClasses(input), input);
});

test("recognizes markup without mistaking normal class strings for markup", () => {
    assert.equal(isMarkupSource('<div className="flex" />'), true);
    assert.equal(isMarkupSource("flex items-center gap-4"), false);
});

test("returns an empty string for non-string input", () => {
    assert.equal(normalizeClasses(null), "");
    assert.equal(normalizeClasses(undefined), "");
    assert.equal(normalizeClasses(42), "");
});
