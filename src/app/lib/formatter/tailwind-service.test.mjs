import assert from "node:assert/strict";
import test from "node:test";

import {
  countTailwindClasses,
  formatTailwindInput,
  formatTailwindValue,
} from "./tailwind-service.js";

function createSorter(transform = (value) => value) {
  return {
    sortClassAttributes(values) {
      return values.map(transform);
    },
  };
}

test("normalizes one class value before applying the sorter", async () => {
  const result = await formatTailwindValue("  flex\n  items-center   gap-4 ", {
    sorter: createSorter((value) => value),
  });

  assert.deepEqual(result, {
    output: "flex items-center gap-4",
    removedCount: 0,
  });
});

test("keeps duplicate removal disabled unless explicitly requested", async () => {
  const result = await formatTailwindValue("px-4 px-2 text-sm", {
    sorter: createSorter((value) => value),
    removeDuplicates: false,
  });

  assert.deepEqual(result, {
    output: "px-4 px-2 text-sm",
    removedCount: 0,
  });
});

test("uses tailwind-merge only when duplicate removal is enabled", async () => {
  const result = await formatTailwindValue("px-4 px-2 text-sm", {
    sorter: createSorter((value) => value),
    removeDuplicates: true,
  });

  assert.deepEqual(result, {
    output: "px-2 text-sm",
    removedCount: 1,
  });
});

test("formats multiple static class attributes without changing surrounding markup", async () => {
  const source = [
    "<button",
    '  type="button"',
    '  class="',
    "    flex",
    "    items-center",
    "    gap-2",
    '  "',
    '  className="',
    "    rounded-xl",
    "    bg-lime-500",
    '  "',
    '  aria-label="Save item"',
    ">",
    "  Save",
    "</button>",
  ].join("\n");

  const result = await formatTailwindInput(source, {
    sorter: createSorter((value) => value.split(" ").reverse().join(" ")),
  });

  const expected = [
    "<button",
    '  type="button"',
    '  class="gap-2 items-center flex"',
    '  className="bg-lime-500 rounded-xl"',
    '  aria-label="Save item"',
    ">",
    "  Save",
    "</button>",
  ].join("\n");

  assert.deepEqual(result, {
    output: expected,
    removedCount: 0,
  });
});

test("leaves markup without static quoted class attributes unchanged", async () => {
  let sorterCalled = false;

  const result = await formatTailwindInput(
    [
      "<motion.div",
      '  className={active ? "block" : "hidden"}',
      "  initial={{ opacity: 0 }}",
      ">",
      "  Content",
      "</motion.div>",
    ].join("\n"),
    {
      sorter: {
        sortClassAttributes() {
          sorterCalled = true;
          throw new Error("The sorter must not receive dynamic markup.");
        },
      },
    },
  );

  assert.equal(sorterCalled, false);
  assert.equal(
    result.output,
    [
      "<motion.div",
      '  className={active ? "block" : "hidden"}',
      "  initial={{ opacity: 0 }}",
      ">",
      "  Content",
      "</motion.div>",
    ].join("\n"),
  );
  assert.equal(result.removedCount, 0);
});

test("formats a plain Tailwind string through the same value service", async () => {
  const result = await formatTailwindInput("flex items-center gap-4", {
    sorter: createSorter((value) => value.split(" ").reverse().join(" ")),
  });

  assert.deepEqual(result, {
    output: "gap-4 items-center flex",
    removedCount: 0,
  });
});

test("counts non-empty Tailwind tokens", () => {
  assert.equal(countTailwindClasses("  flex   items-center\n gap-4 "), 3);
  assert.equal(countTailwindClasses(""), 0);
  assert.equal(countTailwindClasses(null), 0);
});

test("returns empty output for an empty class value", async () => {
  const result = await formatTailwindValue("  \n  ", {
    sorter: createSorter(),
    removeDuplicates: true,
  });

  assert.deepEqual(result, {
    output: "",
    removedCount: 0,
  });
});
