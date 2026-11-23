import { COMPONENT_PARSERS } from "./component-parser.js";

export const MAX_COMPONENT_SOURCE_LENGTH = 160_000;
export const MAX_COMPONENT_BODY_BYTES = 512 * 1024;

export function validateComponentFormatPayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_REQUEST",
      error: "Send a JSON object containing the component source.",
    };
  }

  if (typeof body.code !== "string") {
    return {
      ok: false,
      status: 400,
      code: "INVALID_REQUEST",
      error: "The code field must be a string.",
    };
  }

  if (body.code.length > MAX_COMPONENT_SOURCE_LENGTH) {
    return {
      ok: false,
      status: 413,
      code: "SOURCE_TOO_LARGE",
      error: `Component source must be ${MAX_COMPONENT_SOURCE_LENGTH.toLocaleString("en-US")} characters or fewer.`,
    };
  }

  const parser = body.parser === undefined ? "jsx" : body.parser;

  if (!COMPONENT_PARSERS.includes(parser)) {
    return {
      ok: false,
      status: 400,
      code: "UNSUPPORTED_PARSER",
      error: "Choose either the JSX or TSX parser.",
    };
  }

  if (
    body.sortEnabled !== undefined &&
    typeof body.sortEnabled !== "boolean"
  ) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_REQUEST",
      error: "sortEnabled must be a boolean.",
    };
  }

  if (
    body.removeDuplicates !== undefined &&
    typeof body.removeDuplicates !== "boolean"
  ) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_REQUEST",
      error: "removeDuplicates must be a boolean.",
    };
  }

  const sortEnabled = body.sortEnabled === true;

  return {
    ok: true,
    data: {
      code: body.code,
      parser,
      sortEnabled,
      removeDuplicates: sortEnabled && body.removeDuplicates === true,
    },
  };
}
