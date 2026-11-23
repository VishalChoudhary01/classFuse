import assert from "node:assert/strict";
import test from "node:test";

import {
  COMPONENT_PARSERS,
  countComponentClassUtilities,
  inspectComponentSource,
  parseComponentSource,
} from "./component-parser.js";

const interpolation = `\${`;

test("supports the documented JSX and TSX parser modes", () => {
  assert.deepEqual(COMPONENT_PARSERS, ["jsx", "tsx"]);
});

test("parses a complete JSX component without changing the source", () => {
  const source = [
    'import { motion, useScroll } from "motion/react";',
    'import { useMemo, useState } from "react";',
    "",
    "export default function Example({ active }) {",
    "  const [open, setOpen] = useState(false);",
    "  const progress = useMemo(() => active ? 1 : 0, [active]);",
    "  const { scrollY } = useScroll();",
    "",
    "  return (",
    "    <motion.section",
    '      className="',
    "        relative",
    "        flex",
    "        items-center",
    '      "',
    '      data-state={open ? "open" : "closed"}',
    "      initial={{ opacity: 0, y: 12 }}",
    "      animate={{ opacity: 1, y: 0 }}",
    "    >",
    "      <motion.button",
    "        className={`",
    "          gap-3",
    `          ${interpolation}active ? "bg-lime-500" : "bg-zinc-900"}`,
    "          rounded-xl",
    `          ${interpolation}open && "shadow-lg"}`,
    "        `}",
    '        className={"text-sm"}',
    '        className={active ? "block" : "hidden"}',
    '        data-className="not-a-class-attribute"',
    "        onClick={() => setOpen((value) => !value)}",
    "        whileHover={{ scale: 1.02 }}",
    "      >",
    "        Toggle",
    "      </motion.button>",
    "      <span>{progress}</span>",
    "    </motion.section>",
    "  );",
    "}",
  ].join("\n");

  const before = source;
  const inspection = inspectComponentSource(source);

  assert.equal(source, before);
  assert.equal(inspection.parser, "jsx");
  assert.equal(inspection.sourceLength, source.length);
  assert.deepEqual(
    inspection.attributes.map((attribute) => attribute.name),
    ["className", "className", "className", "className"],
  );
  assert.deepEqual(
    inspection.attributes.map((attribute) => attribute.value.kind),
    ["string", "template", "string", "dynamic-expression"],
  );

  const template = inspection.attributes[1].value;
  assert.equal(template.quasis.length, 3);
  assert.equal(template.expressions.length, 2);
  assert.deepEqual(
    template.expressions.map((expression) => expression.type),
    ["ConditionalExpression", "LogicalExpression"],
  );

  for (const attribute of inspection.attributes) {
    assert.ok(attribute.attributeRange.start >= 0);
    assert.ok(attribute.attributeRange.end <= source.length);
    assert.ok(attribute.attributeRange.end > attribute.attributeRange.start);
  }

  for (const quasi of template.quasis) {
    assert.ok(quasi.start >= template.literalRange.start);
    assert.ok(quasi.end <= template.literalRange.end);
    assert.ok(quasi.end >= quasi.start);
  }
});

test("recognizes class attributes on nested JSX elements", () => {
  const source = [
    "export function Nested() {",
    "  return (",
    '    <main class="flex">',
    '      <span className="text-sm" />',
    "      <button className={classes}>Save</button>",
    "    </main>",
    "  );",
    "}",
  ].join("\n");

  const inspection = inspectComponentSource(source);

  assert.deepEqual(
    inspection.attributes.map((attribute) => attribute.value.kind),
    ["string", "string", "dynamic-expression"],
  );
});

test("parses TypeScript and TSX with typed props and component children", () => {
  const source = [
    'import type { ReactNode } from "react";',
    "",
    "type Props = {",
    "  active: boolean;",
    "  children: ReactNode;",
    "};",
    "",
    "export function TypedButton({ active, children }: Props) {",
    '  return <button className={active ? "active" : "idle"}>{children}</button>;',
    "}",
  ].join("\n");

  const ast = parseComponentSource(source, "tsx");
  const inspection = inspectComponentSource(source, { parser: "tsx" });

  assert.equal(ast.type, "File");
  assert.equal(inspection.parser, "tsx");
  assert.equal(inspection.attributes.length, 1);
  assert.equal(inspection.attributes[0].value.kind, "dynamic-expression");
});

test("counts only static Tailwind values from class attributes and template quasis", () => {
  const source = [
    'const view = <div className="flex items-center" />;',
    `const card = <section className={\`gap-4 ${interpolation}active && "bg-lime-500"} rounded-xl\`} />;`,
    'const label = <span data-className="not-a-class" />;',
    "const dynamic = <div className={classes} />;",
  ].join("\n");

  assert.equal(countComponentClassUtilities(source), 4);
});

test("rejects unsupported parser modes explicitly", () => {
  assert.throws(
    () => parseComponentSource("<div />", "html"),
    (error) => error.code === "UNSUPPORTED_PARSER",
  );
});

test("rejects non-string source before parsing", () => {
  assert.throws(() => parseComponentSource(null), {
    name: "TypeError",
    message: "Component source must be a string.",
  });
});

test("returns a syntax error for malformed JSX without recovering", () => {
  assert.throws(
    () => inspectComponentSource('<section className="flex"><span /></section'),
    (error) => error.code === "INVALID_COMPONENT_SYNTAX",
  );
});
