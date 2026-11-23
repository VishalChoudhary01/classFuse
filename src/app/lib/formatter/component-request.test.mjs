import assert from "node:assert/strict";
import test from "node:test";

import {
  MAX_COMPONENT_BODY_BYTES,
  MAX_COMPONENT_SOURCE_LENGTH,
  validateComponentFormatPayload,
} from "./component-request.js";

test("defaults to JSX and disables Tailwind sorting and duplicate removal", () => {
  const result = validateComponentFormatPayload({
    code: "export function Button() { return <button />; }",
  });

  assert.equal(result.ok, true);
  assert.deepEqual(result.data, {
    code: "export function Button() { return <button />; }",
    parser: "jsx",
    sortEnabled: false,
    removeDuplicates: false,
  });
});

test("accepts TSX and enables duplicate removal only with sorting", () => {
  const result = validateComponentFormatPayload({
    code: "type Props = { active: boolean };",
    parser: "tsx",
    sortEnabled: true,
    removeDuplicates: true,
  });

  assert.equal(result.ok, true);
  assert.equal(result.data.parser, "tsx");
  assert.equal(result.data.sortEnabled, true);
  assert.equal(result.data.removeDuplicates, true);
});

test("does not enable duplicate removal while Tailwind sorting is disabled", () => {
  const result = validateComponentFormatPayload({
    code: "<div className=\"px-4 px-2\" />",
    sortEnabled: false,
    removeDuplicates: true,
  });

  assert.equal(result.ok, true);
  assert.equal(result.data.removeDuplicates, false);
});

test("rejects null, arrays, and non-object request bodies", () => {
  for (const body of [null, [], "source", 12]) {
    const result = validateComponentFormatPayload(body);

    assert.equal(result.ok, false);
    assert.equal(result.status, 400);
    assert.equal(result.code, "INVALID_REQUEST");
  }
});

test("rejects a non-string code field", () => {
  const result = validateComponentFormatPayload({ code: 123 });

  assert.equal(result.ok, false);
  assert.equal(result.code, "INVALID_REQUEST");
  assert.equal(result.status, 400);
});

test("rejects unsupported parser values", () => {
  const result = validateComponentFormatPayload({
    code: "<div />",
    parser: "html",
  });

  assert.equal(result.ok, false);
  assert.equal(result.code, "UNSUPPORTED_PARSER");
  assert.equal(result.status, 400);
});

test("rejects non-boolean formatting options", () => {
  for (const body of [
    { code: "const value = 1;", sortEnabled: "yes" },
    { code: "const value = 1;", removeDuplicates: 1 },
  ]) {
    const result = validateComponentFormatPayload(body);

    assert.equal(result.ok, false);
    assert.equal(result.code, "INVALID_REQUEST");
    assert.equal(result.status, 400);
  }
});

test("enforces the component source character limit", () => {
  const result = validateComponentFormatPayload({
    code: "x".repeat(MAX_COMPONENT_SOURCE_LENGTH + 1),
  });

  assert.equal(result.ok, false);
  assert.equal(result.status, 413);
  assert.equal(result.code, "SOURCE_TOO_LARGE");
});

test("documents a separate byte limit for the JSON request body", () => {
  assert.equal(MAX_COMPONENT_BODY_BYTES, 512 * 1024);
});
