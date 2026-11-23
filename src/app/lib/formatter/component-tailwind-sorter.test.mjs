import assert from "node:assert/strict";
import test from "node:test";

import { sortStaticClassSegments } from "./component-tailwind-sorter.js";

const interpolation = "\u0024{";

function createSorter(transform = (value) => value) {
  const received = [];

  return {
    received,
    sortClassAttributes(values) {
      received.push(...values);
      return values.map(transform);
    },
  };
}

test("sorts static quoted class values without touching surrounding JSX", async () => {
  const source = [
    "export function Card() {",
    '  return <section className="flex items-center gap-4" aria-label="Card" />;',
    "}",
  ].join("\n");
  const sorter = createSorter((value) => value.split(" ").reverse().join(" "));

  const result = await sortStaticClassSegments(source, { sorter });

  assert.equal(
    result.output,
    [
      "export function Card() {",
      '  return <section className="gap-4 items-center flex" aria-label="Card" />;',
      "}",
    ].join("\n"),
  );
  assert.deepEqual(sorter.received, ["flex items-center gap-4"]);
  assert.deepEqual(result.changes, {
    staticClassSegmentsSorted: 1,
    duplicatesRemoved: 0,
    skippedUnsafeSegments: 0,
  });
});

test("sorts each template quasi independently and preserves interpolation boundaries", async () => {
  const source = [
    "const view = (",
    "  <div",
    `    className={\`flex items-center ${interpolation}condition ? "bg-lime-500" : "bg-zinc-900"} rounded-xl gap-4\`}`,
    "  />",
    ");",
  ].join("\n");
  const sorter = createSorter((value) => value.split(" ").reverse().join(" "));

  const result = await sortStaticClassSegments(source, { sorter });

  assert.equal(
    result.output,
    [
      "const view = (",
      "  <div",
      `    className={\`items-center flex ${interpolation}condition ? "bg-lime-500" : "bg-zinc-900"} gap-4 rounded-xl\`}`,
      "  />",
      ");",
    ].join("\n"),
  );
  assert.deepEqual(sorter.received, ["flex items-center", "rounded-xl gap-4"]);
  assert.equal(result.changes.staticClassSegmentsSorted, 2);
});

test("duplicate removal stays inside each static segment and never crosses interpolation", async () => {
  const source = `<div className={\`px-4 px-2 ${interpolation}spacing} px-4 px-2\`} />;`;
  const sorter = createSorter((value) => value);

  const result = await sortStaticClassSegments(source, {
    sorter,
    removeDuplicates: true,
  });

  assert.equal(
    result.output,
    `<div className={\`px-2 ${interpolation}spacing} px-2\`} />;`,
  );
  assert.deepEqual(sorter.received, ["px-4 px-2", "px-4 px-2"]);
  assert.equal(result.changes.duplicatesRemoved, 2);
  assert.equal(result.changes.staticClassSegmentsSorted, 2);
});

test("does not merge utilities on opposite sides of a dynamic interpolation", async () => {
  const source = `<div className={\`px-4 ${interpolation}spacing} px-2\`} />;`;
  const sorter = createSorter((value) => value);

  const result = await sortStaticClassSegments(source, {
    sorter,
    removeDuplicates: true,
  });

  assert.equal(result.output, source);
  assert.equal(result.changes.duplicatesRemoved, 0);
});

test("leaves escaped literal values unchanged and reports skipped segments", async () => {
  const source = String.raw`<div className="flex\n gap-4" />;`;
  const sorter = createSorter();

  const result = await sortStaticClassSegments(source, { sorter });

  assert.equal(result.output, source);
  assert.equal(sorter.received.length, 0);
  assert.equal(result.changes.skippedUnsafeSegments, 1);
});
