import assert from "node:assert/strict";
import test from "node:test";

import { formatComponentSource } from "./component-source-formatter.js";
import { inspectComponentSource } from "./component-parser.js";

const interpolation = `\${`;

test("formats complete TSX source and keeps each safe import on one line", async () => {
  const source = [
    "import React, {",
    "  memo as memoComponent,",
    "  useState,",
    "} from 'react';",
    "",
    'import * as Motion from "motion/react";',
    "",
    "import type {",
    "  CSSProperties,",
    "  ReactNode,",
    '} from "types";',
    "",
    'import "some-library/styles.css";',
    "",
    "export default function Example({ active }: { active: boolean }) {",
    "  const [open, setOpen] = useState(false);",
    "  return (",
    "    <Motion.div",
    "      className={`",
    "        relative",
    "        flex",
    `        ${interpolation}active ? "bg-lime-500" : "bg-zinc-900"}`,
    "        items-center",
    "      `}",
    "      initial={{ opacity: 0, y: 12 }}",
    "      animate={{ opacity: 1, y: 0 }}",
    "    >",
    "      <button onClick={() => setOpen((value) => !value)}>{open ? 'Close' : 'Open'}</button>",
    "    </Motion.div>",
    "  );",
    "}",
  ].join("\n");

  const result = await formatComponentSource(source, { parser: "tsx" });

  assert.match(
    result.output,
    /import React, \{ memo as memoComponent, useState \} from "react";/,
  );
  assert.match(result.output, /import \* as Motion from "motion\/react";/);
  assert.match(
    result.output,
    /import type \{ CSSProperties, ReactNode \} from "types";/,
  );
  assert.match(result.output, /import "some-library\/styles\.css";/);

  const importLines = result.output
    .split("\n")
    .filter((line) => line.startsWith("import "));
  assert.equal(importLines.length, 4);
  assert.ok(importLines.every((line) => !line.endsWith("{")));

  assert.ok(
    result.output.includes(
      `className={\`relative flex ${interpolation}active ? "bg-lime-500" : "bg-zinc-900"} items-center\`}`,
    ),
  );
  assert.match(result.output, /initial=\{\{ opacity: 0, y: 12 \}\}/);
  assert.match(result.output, /animate=\{\{ opacity: 1, y: 0 \}\}/);
  assert.match(
    result.output,
    /onClick=\{\(\) => setOpen\(\(value\) => !value\)\}/,
  );
  assert.ok(
    result.output.indexOf("useState(false)") <
      result.output.indexOf("setOpen((value)"),
  );
  assert.equal(result.changes.importsCompacted, 2);
  assert.equal(result.changes.templateLiteralsCompacted, 1);
});

test("keeps each import declaration separate and preserves specifier order", async () => {
  const source = [
    "import {",
    "  firstUtility,",
    "  secondUtility as renamedUtility,",
    "  thirdUtility,",
    '} from "first-package";',
    "import defaultThing, {",
    "  namedThing,",
    '} from "second-package";',
    'import * as Namespace from "third-package";',
    'import type { FirstType, SecondType } from "types";',
    'import "styles.css";',
  ].join("\n");

  const result = await formatComponentSource(source, { parser: "tsx" });
  const imports = result.output
    .split("\n")
    .filter((line) => line.startsWith("import "));

  assert.deepEqual(imports, [
    'import { firstUtility, secondUtility as renamedUtility, thirdUtility } from "first-package";',
    'import defaultThing, { namedThing } from "second-package";',
    'import * as Namespace from "third-package";',
    'import type { FirstType, SecondType } from "types";',
    'import "styles.css";',
  ]);
});

test("keeps comments inside imports and does not force unsafe compaction", async () => {
  const source = [
    "import {",
    "  // Keep this explanation next to the imported item.",
    "  motion,",
    '} from "motion/react";',
    "",
    "export function Example() {",
    "  return <motion.div />;",
    "}",
  ].join("\n");

  const result = await formatComponentSource(source);

  assert.ok(
    result.output.includes(
      "// Keep this explanation next to the imported item.",
    ),
  );
  assert.ok(result.output.includes("motion"));
  assert.equal(result.changes.importsCompacted, 0);
});

test("compacts long safe imports to one line even beyond print width", async () => {
  const source = [
    "import {",
    "  FirstVeryLongComponentName,",
    "  SecondVeryLongComponentName,",
    "  ThirdVeryLongComponentName,",
    "  FourthVeryLongComponentName,",
    "  FifthVeryLongComponentName,",
    "  SixthVeryLongComponentName,",
    "  SeventhVeryLongComponentName,",
    "  EighthVeryLongComponentName,",
    ' } from "a-very-long-package-name-for-component-utilities";',
    "export const value = true;",
  ].join("\n");

  const result = await formatComponentSource(source);
  const imports = result.output
    .split("\n")
    .filter((line) => line.startsWith("import "));

  assert.equal(imports.length, 1);
  assert.ok(imports[0].length > 100);
  assert.ok(imports[0].includes("FirstVeryLongComponentName"));
  assert.ok(imports[0].includes("EighthVeryLongComponentName"));
  assert.equal(result.changes.importsCompacted, 1);
});

test("formats TSX source using the TSX parser", async () => {
  const source = [
    'import type { ReactNode } from "react";',
    "type Props = {",
    "  children: ReactNode;",
    "  active: boolean;",
    "};",
    "",
    "export function Panel({ children, active }: Props) {",
    '  return <section className="',
    "    flex",
    "    flex-col",
    "    gap-4",
    '  ">{children}</section>;',
    "}",
  ].join("\n");

  const result = await formatComponentSource(source, { parser: "tsx" });

  assert.ok(result.output.includes('className="flex flex-col gap-4"'));
  assert.ok(result.output.includes("children: ReactNode"));
  assert.ok(result.output.includes("active: boolean"));
});

test("formats deterministically and is idempotent", async () => {
  const source = [
    "import {",
    "  motion,",
    '} from "motion/react";',
    "export function Card({ active }) {",
    "  return <motion.div className={`",
    "    flex",
    `    ${interpolation}active && "bg-lime-500"}`,
    "    gap-4",
    "  `} />;",
    "}",
  ].join("\n");

  const first = await formatComponentSource(source);
  const second = await formatComponentSource(first.output);

  assert.equal(second.output, first.output);
});


test("removes repeated Tailwind utilities from a static template-literal className after full formatting", async () => {
  const source = [
    "export function LocalOnlyAnimatedBadgeCard() {",
    "  return (",
    "    <motion.div",
    "      className={`",
    "        gap-3 rounded-xl border border-slate-800",
    "        relative z-10 mb-5 flex items-center justify-between",
    "        bg-slate-950/90 px-4 py-3.5 font-mono text-sm",
    "        border-slate-800 rounded-xl px-4 py-3.5",
    "      `}",
    "      animate={{ opacity: 1, x: 0 }}",
    "      transition={{ duration: 0.2 }}",
    "    />",
    "  );",
    "}",
  ].join("\n");

  const result = await formatComponentSource(source, {
    sortEnabled: true,
    removeDuplicates: true,
  });
  const classAttribute = inspectComponentSource(result.output).attributes[0];
  const classValue = classAttribute.value.quasis.map((quasi) => quasi.raw).join("");

  assert.equal(classAttribute.value.kind, "template");
  for (const utility of [
    "border-slate-800",
    "rounded-xl",
    "px-4",
    "py-3.5",
  ]) {
    assert.equal(classValue.split(utility).length - 1, 1, utility);
  }
  assert.equal(result.removedCount, 4);
  assert.match(result.output, /animate=\{\{ opacity: 1, x: 0 \}\}/);
  assert.match(result.output, /transition=\{\{ duration: 0\.2 \}\}/);
  assert.equal(
    (await formatComponentSource(result.output, {
      sortEnabled: true,
      removeDuplicates: true,
    })).output,
    result.output,
  );
});

test("deduplicates a JSX expression string literal without changing the component source", async () => {
  const source = 'export function Card() { return <div className={"gap-4 flex flex gap-4 px-4 px-2"} data-state="ready" />; }';
  const result = await formatComponentSource(source, {
    sortEnabled: true,
    removeDuplicates: true,
  });
  const classAttribute = inspectComponentSource(result.output).attributes[0];
  const classValue =
    classAttribute.value.kind === "template"
      ? classAttribute.value.quasis.map((quasi) => quasi.raw).join("")
      : classAttribute.value.value;

  assert.equal(classValue.split(/\s+/).filter(Boolean).length, 3);
  assert.equal(classValue.split("flex").length - 1, 1);
  assert.equal(classValue.split("gap-4").length - 1, 1);
  assert.ok(classValue.includes("px-2"));
  assert.ok(!classValue.includes("px-4"));
  assert.equal(result.removedCount, 3);
  assert.match(result.output, /data-state="ready"/);
});

test("deduplicates each template quasi independently and preserves dynamic boundaries in the full pipeline", async () => {
  const source = [
    "export function Card({ spacing, active }) {",
    "  return (",
    "    <div",
    "      className={`",
    "        px-4 px-2",
    "        ${spacing}",
    "        px-4 px-2 rounded-xl rounded-xl",
    "        ${active ? \"bg-lime-500\" : \"bg-zinc-900\"}",
    "        gap-4 gap-4",
    "      `}",
    "    />",
    "  );",
    "}",
  ].join("\n");

  const result = await formatComponentSource(source, {
    sortEnabled: true,
    removeDuplicates: true,
  });
  const classAttribute = inspectComponentSource(result.output).attributes[0];
  const classValue = classAttribute.value.quasis.map((quasi) => quasi.raw).join("");

  assert.equal(classAttribute.value.kind, "template");
  assert.ok(result.output.includes("${spacing}"));
  assert.ok(result.output.includes('${active ? "bg-lime-500" : "bg-zinc-900"}'));
  assert.equal(classValue.split("px-2").length - 1, 2);
  assert.equal(classValue.split("px-4").length - 1, 0);
  assert.equal(classValue.split("rounded-xl").length - 1, 1);
  assert.equal(classValue.split("gap-4").length - 1, 1);
  assert.equal(result.removedCount, 5);
});

test("keeps long template-literal className values on one line after Prettier", async () => {
  const classes = [
    "w-full",
    "rounded-2xl",
    "p-7",
    "border-slate-800",
    "relative",
    "max-w-lg",
    "overflow-hidden",
    "bg-slate-900/90",
    "border",
    "text-slate-100",
    "shadow-2xl",
    "rounded-2xl",
    "p-7",
    "relative",
    "border-slate-800",
  ].join(" ");

  const source = [
    "export function LongClassName() {",
    "  return (",
    "    <div",
    "      className={`",
    ...classes.split(" ").map((utility) => `        ${utility}`),
    "      `}",
    "    />",
    "  );",
    "}",
  ].join("\n");

  const result = await formatComponentSource(source, {
    sortEnabled: true,
    removeDuplicates: true,
  });
  const classNameStart = result.output.indexOf("className={`");
  const templateEnd = result.output.indexOf("`}", classNameStart);

  assert.notEqual(classNameStart, -1);
  assert.ok(templateEnd > classNameStart);
  assert.equal(
    result.output.slice(classNameStart, templateEnd).includes("\n"),
    false,
  );
  assert.ok(result.output.includes("w-full"));
  assert.ok(result.output.includes("bg-slate-900/90"));
});
