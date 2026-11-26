import assert from "node:assert/strict";
import test from "node:test";

import {
  MAX_COMPONENT_BODY_BYTES,
  MAX_COMPONENT_SOURCE_LENGTH,
} from "../../lib/formatter/component-request.js";
import { POST } from "./route.js";

function createRequest(body, { raw = false } = {}) {
  return new Request("http://localhost/api/format-component", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: raw ? body : JSON.stringify(body),
  });
}

test("formats full JSX source and returns diagnostics", async () => {
  const response = await POST(
    createRequest({
      code: [
        'import { motion } from "motion/react";',
        "export function Card({ active }) {",
        "  return (",
        "    <motion.div",
        '      className="',
        "        flex",
        "        items-center",
        "        gap-4",
        '      "',
        "      initial={{ opacity: 0, y: 12 }}",
        "      animate={{ opacity: 1, y: 0 }}",
        "    />",
        "  );",
        "}",
      ].join("\n"),
    }),
  );
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.ok(result.output.includes('className="flex items-center gap-4"'));
  assert.ok(result.output.includes("initial={{ opacity: 0, y: 12 }}"));
  assert.ok(result.output.includes("animate={{ opacity: 1, y: 0 }}"));
  assert.equal(result.classCount, 3);
  assert.equal(typeof result.removedCount, "number");
  assert.equal(typeof result.changes.importsCompacted, "number");
});

test("returns an empty successful result for empty source", async () => {
  const response = await POST(createRequest({ code: "  \n  " }));
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(result.output, "");
  assert.equal(result.classCount, 0);
  assert.equal(result.removedCount, 0);
  assert.equal(result.changes.importsCompacted, 0);
});

test("formats TSX when the TSX parser is explicitly selected", async () => {
  const response = await POST(
    createRequest({
      parser: "tsx",
      code: [
        'import type { ReactNode } from "react";',
        "type Props = { children: ReactNode };",
        "export function Panel({ children }: Props) {",
        '  return <section className="',
        "    flex",
        "    flex-col",
        '  ">{children}</section>;',
        "}",
      ].join("\n"),
    }),
  );
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.ok(result.output.includes('className="flex flex-col"'));
  assert.ok(result.output.includes("children: ReactNode"));
});

test("explains when TypeScript source is submitted with the JSX parser", async () => {
  const response = await POST(
    createRequest({
      parser: "jsx",
      code: [
        'import React, { useState } from "react";',
        "type Props = { label: string };",
        "export default function Card({ label }: Props): React.JSX.Element {",
        "  const [value, setValue] = useState<string>(label);",
        "  return <button onClick={() => setValue(label)}>{value}</button>;",
        "}",
      ].join("\n"),
    }),
  );
  const result = await response.json();

  assert.equal(response.status, 422);
  assert.equal(result.code, "INVALID_COMPONENT_SYNTAX");
  assert.match(result.error, /Select the TSX parser/);
  assert.equal(Object.hasOwn(result, "output"), false);
});

test("returns a useful parser error and location for invalid source", async () => {
  const response = await POST(
    createRequest({
      code: '<section className="flex"><span /></section',
    }),
  );
  const result = await response.json();

  assert.equal(response.status, 422);
  assert.equal(result.code, "INVALID_COMPONENT_SYNTAX");
  assert.equal(typeof result.error, "string");
  assert.equal(typeof result.line, "number");
  assert.equal(typeof result.column, "number");
  assert.equal(Object.hasOwn(result, "output"), false);
});

test("rejects malformed JSON", async () => {
  const response = await POST(createRequest('{"code":', { raw: true }));
  const result = await response.json();

  assert.equal(response.status, 400);
  assert.equal(result.code, "INVALID_REQUEST");
});

test("rejects an unsupported parser", async () => {
  const response = await POST(
    createRequest({
      code: "<div />",
      parser: "html",
    }),
  );
  const result = await response.json();

  assert.equal(response.status, 400);
  assert.equal(result.code, "UNSUPPORTED_PARSER");
});

test("rejects missing code and invalid option types", async () => {
  const missingCode = await POST(createRequest({ parser: "jsx" }));
  const invalidOption = await POST(
    createRequest({
      code: "<div />",
      sortEnabled: "true",
    }),
  );

  assert.equal(missingCode.status, 400);
  assert.equal((await missingCode.json()).code, "INVALID_REQUEST");
  assert.equal(invalidOption.status, 400);
  assert.equal((await invalidOption.json()).code, "INVALID_REQUEST");
});

test("enforces the source character limit before parsing", async () => {
  const response = await POST(
    createRequest({
      code: "x".repeat(MAX_COMPONENT_SOURCE_LENGTH + 1),
    }),
  );
  const result = await response.json();

  assert.equal(response.status, 413);
  assert.equal(result.code, "SOURCE_TOO_LARGE");
});

test("enforces the JSON request byte limit before parsing", async () => {
  const response = await POST(
    createRequest("x".repeat(MAX_COMPONENT_BODY_BYTES + 1), { raw: true }),
  );
  const result = await response.json();

  assert.equal(response.status, 413);
  assert.equal(result.code, "SOURCE_TOO_LARGE");
});

test("applies Tailwind sorting only when the sorting option is enabled", async () => {
  const response = await POST(
    createRequest({
      code: '<div className="gap-4 flex items-center" />;',
      sortEnabled: true,
    }),
  );
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(result.changes.staticClassSegmentsSorted, 1);
});

test("uses twMerge only when sorting and duplicate removal are enabled", async () => {
  const response = await POST(
    createRequest({
      code: '<div className="px-4 px-2" />;',
      sortEnabled: true,
      removeDuplicates: true,
    }),
  );
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(result.removedCount, 1);
  assert.ok(result.output.includes('className="px-2"'));
});

test("preserves dynamic template expressions while sorting each static segment", async () => {
  const templateDelimiter = String.fromCharCode(96);
  const interpolation = `${String.fromCharCode(36)}{`;
  const source =
    "const view = <div className={" +
    templateDelimiter +
    "text-white flex " +
    interpolation +
    'active && "bg-lime-500"} rounded-xl block' +
    templateDelimiter +
    "} />;";
  const response = await POST(
    createRequest({
      code: source,
      sortEnabled: true,
    }),
  );
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.ok(result.output.includes(`${interpolation}active && "bg-lime-500"}`));
  assert.ok(result.output.includes("flex text-white"));
  assert.ok(result.output.includes("block rounded-xl"));
  assert.equal(result.changes.staticClassSegmentsSorted, 2);
});



test("removes duplicate utilities from static template literals through the API", async () => {
  const source = [
    "export function Card() {",
    "  return <div className={`flex flex gap-4 gap-4 px-4 px-2 rounded-xl rounded-xl`} />;",
    "}",
  ].join("\\n");
  const response = await POST(
    createRequest({
      code: source,
      sortEnabled: true,
      removeDuplicates: true,
    }),
  );
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(result.removedCount, 4);
  assert.match(result.output, /className=\{\`[^\`]*flex[^\`]*gap-4[^\`]*px-2[^\`]*rounded-xl[^\`]*\`\}/);
  assert.doesNotMatch(result.output, /flex flex|gap-4 gap-4|px-4 px-2|rounded-xl rounded-xl/);
});

test("removes duplicate utilities from JSX expression string literals through the API", async () => {
  const response = await POST(
    createRequest({
      code: 'export function Card() { return <div className={"flex flex gap-4 gap-4 px-4 px-2"} />; }',
      sortEnabled: true,
      removeDuplicates: true,
    }),
  );
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(result.removedCount, 3);
  assert.match(result.output, /className=\{"[^"]*flex[^"]*gap-4[^"]*px-2[^"]*"\}/);
  assert.doesNotMatch(result.output, /flex flex|gap-4 gap-4|px-4 px-2/);
});

test("preserves duplicate utilities in static template literals when removal is disabled", async () => {
  const response = await POST(
    createRequest({
      code: "const view = <div className={`flex flex gap-4 gap-4`} />;",
      sortEnabled: true,
      removeDuplicates: false,
    }),
  );
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(result.removedCount, 0);
  assert.match(result.output, /flex flex/);
  assert.match(result.output, /gap-4 gap-4/);
});

test("formats TSX and sorts its Tailwind classes in the selected TSX mode", async () => {
  const response = await POST(
    createRequest({
      parser: "tsx",
      sortEnabled: true,
      code: [
        "type Props = { active: boolean };",
        "export function Card({ active }: Props) {",
        '  return <section className="gap-4 flex items-center" data-active={active} />;',
        "}",
      ].join("\\n"),
    }),
  );
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(result.code, undefined);
  assert.ok(result.output.includes('className="'));
  assert.ok(!result.output.includes('className="gap-4 flex items-center"'));
  assert.equal(result.changes.staticClassSegmentsSorted, 1);
});

test("formats JSX and sorts Tailwind classes without changing JSX syntax", async () => {
  const response = await POST(
    createRequest({
      parser: "jsx",
      sortEnabled: true,
      code: [
        "export function Card({ active }) {",
        '  return <section className="gap-4 flex items-center" data-active={active} />;',
        "}",
      ].join("\\n"),
    }),
  );
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.ok(result.output.includes("<section"));
  assert.ok(result.output.includes('data-active={active}'));
  assert.equal(result.changes.staticClassSegmentsSorted, 1);
});
