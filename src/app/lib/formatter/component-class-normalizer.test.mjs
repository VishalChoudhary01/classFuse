import assert from "node:assert/strict";
import test from "node:test";

import { normalizeStaticClassWhitespace } from "./component-class-normalizer.js";

const interpolation = String.fromCharCode(36) + "{";

test("compacts quoted class attributes and JSX string expressions only", () => {
  const source = [
    "export function Button() {",
    "  return (",
    "    <button",
    '      class="',
    "        inline-flex",
    "        items-center",
    "        gap-2",
    '      "',
    '      className={"  rounded-xl   bg-lime-500  "}',
    '      aria-label="Save button"',
    "    >",
    "      Save",
    "    </button>",
    "  );",
    "}",
  ].join("\n");

  const expected = [
    "export function Button() {",
    "  return (",
    "    <button",
    '      class="inline-flex items-center gap-2"',
    '      className={"rounded-xl bg-lime-500"}',
    '      aria-label="Save button"',
    "    >",
    "      Save",
    "    </button>",
    "  );",
    "}",
  ].join("\n");

  const result = normalizeStaticClassWhitespace(source);

  assert.equal(result.output, expected);
  assert.deepEqual(result.changes, {
    classAttributesCompacted: 2,
    templateLiteralsCompacted: 0,
    templateQuasisCompacted: 0,
    skippedDynamicAttributes: 0,
    skippedUnsafeAttributes: 0,
  });
});

test("compacts template quasis without changing interpolation expressions", () => {
  const source = [
    "export function Button({ active, open }) {",
    "  return (",
    "    <motion.button",
    "      className={`",
    "        gap-3",
    "        " + interpolation + 'active ? "bg-lime-500" : "bg-zinc-900"}',
    "        rounded-xl",
    "        " + interpolation + 'open && "shadow-lg"}',
    "      `}",
    '      className={active ? "block" : "hidden"}',
    '      className={cn("underline", open && "shadow-sm")}',
    "      data-label={`",
    "        Save this item",
    "      `}",
    "      whileHover={{ scale: 1.02 }}",
    "    >",
    "      Save",
    "    </motion.button>",
    "  );",
    "}",
  ].join("\n");

  const expected = [
    "export function Button({ active, open }) {",
    "  return (",
    "    <motion.button",
    "      className={`gap-3 " + interpolation + 'active ? "bg-lime-500" : "bg-zinc-900"}' + " rounded-xl " + interpolation + 'open && "shadow-lg"}' + "`}",
    '      className={active ? "block" : "hidden"}',
    '      className={cn("underline", open && "shadow-sm")}',
    "      data-label={`",
    "        Save this item",
    "      `}",
    "      whileHover={{ scale: 1.02 }}",
    "    >",
    "      Save",
    "    </motion.button>",
    "  );",
    "}",
  ].join("\n");

  const result = normalizeStaticClassWhitespace(source);

  assert.equal(result.output, expected);
  assert.deepEqual(result.changes, {
    classAttributesCompacted: 0,
    templateLiteralsCompacted: 1,
    templateQuasisCompacted: 3,
    skippedDynamicAttributes: 2,
    skippedUnsafeAttributes: 0,
  });
});

test("does not invent whitespace at template interpolation boundaries", () => {
  const source = "const view = <div className={`prefix" + interpolation + "suffix}tail`} />;";
  const result = normalizeStaticClassWhitespace(source);

  assert.equal(result.output, source);
  assert.deepEqual(result.changes, {
    classAttributesCompacted: 0,
    templateLiteralsCompacted: 0,
    templateQuasisCompacted: 0,
    skippedDynamicAttributes: 0,
    skippedUnsafeAttributes: 0,
  });
});

test("preserves existing spaces around template interpolations", () => {
  const source = [
    "const view = (",
    "  <div",
    "    className={`",
    "      one",
    "      " + interpolation + "dynamic}",
    "      two",
    "    `}",
    "  />",
    ");",
  ].join("\n");

  const expected = [
    "const view = (",
    "  <div",
    "    className={`one " + interpolation + "dynamic} two`}",
    "  />",
    ");",
  ].join("\n");

  const result = normalizeStaticClassWhitespace(source);

  assert.equal(result.output, expected);
  assert.equal(result.changes.templateLiteralsCompacted, 1);
});

test("leaves escaped class strings and template quasis unchanged", () => {
  const source = [
    'const view = <div className={"foo\\\\n  bar"} data-state="open" />;',
    "const another = <span className={`foo\\\\n  bar`} />;",
  ].join("\n");

  const result = normalizeStaticClassWhitespace(source);

  assert.equal(result.output, source);
  assert.equal(result.changes.skippedUnsafeAttributes, 2);
});

test("ignores templates outside class attributes and non-class JSX attributes", () => {
  const source = [
    "const label = `",
    "  Keep this template",
    "`;",
    "const view = (",
    "  <div",
    "    data-label={`",
    "      Keep this attribute",
    "    `}",
    '    className="',
    "      flex",
    "      gap-4",
    '    "',
    "  />",
    ");",
  ].join("\n");

  const expected = [
    "const label = `",
    "  Keep this template",
    "`;",
    "const view = (",
    "  <div",
    "    data-label={`",
    "      Keep this attribute",
    "    `}",
    '    className="flex gap-4"',
    "  />",
    ");",
  ].join("\n");

  assert.equal(normalizeStaticClassWhitespace(source).output, expected);
});

test("supports TSX source using the selected parser", () => {
  const source = [
    'import type { ReactNode } from "react";',
    "type Props = { children: ReactNode };",
    "export function Panel({ children }: Props) {",
    '  return <section className="',
    "    flex",
    "    flex-col",
    '  ">{children}</section>;',
    "}",
  ].join("\n");

  const expected = [
    'import type { ReactNode } from "react";',
    "type Props = { children: ReactNode };",
    "export function Panel({ children }: Props) {",
    '  return <section className="flex flex-col">{children}</section>;',
    "}",
  ].join("\n");

  const result = normalizeStaticClassWhitespace(source, { parser: "tsx" });

  assert.equal(result.output, expected);
});

test("is idempotent for the same component source", () => {
  const source = [
    "export function Card({ active }) {",
    "  return (",
    "    <div",
    '      className={`',
    "        flex",
    "        " + interpolation + 'active && "bg-lime-500"}',
    "        gap-4",
    "      `}",
    "    />",
    "  );",
    "}",
  ].join("\n");

  const first = normalizeStaticClassWhitespace(source);
  const second = normalizeStaticClassWhitespace(first.output);

  assert.equal(second.output, first.output);
  assert.equal(second.changes.templateLiteralsCompacted, 0);
  assert.equal(second.changes.templateQuasisCompacted, 0);
});

test("does not return transformed output when component syntax is invalid", () => {
  assert.throws(
    () => normalizeStaticClassWhitespace('<div className="flex"><span /></div'),
    (error) => error.code === "INVALID_COMPONENT_SYNTAX",
  );
});
