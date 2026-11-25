import {
  MAX_COMPONENT_BODY_BYTES,
  validateComponentFormatPayload,
} from "../../lib/formatter/component-request.js";
import { formatComponentSource } from "../../lib/formatter/component-source-formatter.js";
import { parseComponentSource } from "../../lib/formatter/component-parser.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMPTY_CHANGES = Object.freeze({
  classAttributesCompacted: 0,
  templateLiteralsCompacted: 0,
  templateQuasisCompacted: 0,
  skippedDynamicAttributes: 0,
  skippedUnsafeAttributes: 0,
  staticClassSegmentsSorted: 0,
  duplicatesRemoved: 0,
  skippedUnsafeSegments: 0,
  importsCompacted: 0,
});

function createErrorResponse({ code, error, status, line, column }) {
  return Response.json(
    {
      code,
      error,
      ...(Number.isInteger(line) ? { line } : {}),
      ...(Number.isInteger(column) ? { column } : {}),
    },
    {
      status,
      headers: { "Cache-Control": "no-store" },
    },
  );
}

export async function POST(request) {
  let rawBody;

  try {
    rawBody = await request.text();
  } catch {
    return createErrorResponse({
      code: "INVALID_REQUEST",
      error: "The component formatting request could not be read.",
      status: 400,
    });
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_COMPONENT_BODY_BYTES) {
    return createErrorResponse({
      code: "SOURCE_TOO_LARGE",
      error:
        "The component formatting request exceeds the 512 KB request limit.",
      status: 413,
    });
  }

  let body;

  try {
    body = JSON.parse(rawBody);
  } catch {
    return createErrorResponse({
      code: "INVALID_REQUEST",
      error: "Send a valid JSON request body.",
      status: 400,
    });
  }

  const validation = validateComponentFormatPayload(body);

  if (!validation.ok) {
    return createErrorResponse(validation);
  }

  const { code, parser, sortEnabled, removeDuplicates } = validation.data;

  if (!code.trim()) {
    return Response.json(
      {
        output: "",
        classCount: 0,
        removedCount: 0,
        changes: EMPTY_CHANGES,
      },
      {
        headers: { "Cache-Control": "no-store" },
      },
    );
  }

  try {
    const result = await formatComponentSource(code, {
      parser,
      sortEnabled,
      removeDuplicates,
    });

    return Response.json(
      {
        output: result.output,
        classCount: result.classCount,
        removedCount: result.removedCount || 0,
        changes: result.changes,
      },
      {
        headers: { "Cache-Control": "no-store" },
      },
    );
  } catch (error) {
    if (error?.code === "UNSUPPORTED_PARSER") {
      return createErrorResponse({
        code: "UNSUPPORTED_PARSER",
        error: "Choose either the JSX or TSX parser.",
        status: 400,
      });
    }

    if (error?.code === "INVALID_COMPONENT_SYNTAX") {
      const line = Number.isInteger(error.loc?.line)
        ? error.loc.line
        : undefined;
      const column = Number.isInteger(error.loc?.column)
        ? error.loc.column + 1
        : undefined;
      let message =
        "The component source could not be parsed. Check the JSX/TSX syntax and try again.";

      // Do not silently change parser modes. Instead, recognize valid TSX
      // pasted while JSX is selected and tell the user how to proceed.
      if (parser === "jsx") {
        try {
          parseComponentSource(code, "tsx");
          message =
            "This source contains TypeScript syntax. Select the TSX parser and try again.";
        } catch {
          // Keep the normal JSX syntax error when the source is not valid TSX.
        }
      }

      return createErrorResponse({
        code: "INVALID_COMPONENT_SYNTAX",
        error: message,
        status: 422,
        line,
        column,
      });
    }

    console.error("[ClassFuse] Component formatting failed:", {
      parser,
      sortEnabled,
      removeDuplicates,
      name: error?.name || "UnknownError",
      code: error?.code || null,
      message: error?.message || "No error message provided.",
      path: error?.path || error?.filePath || null,
    });

    return createErrorResponse({
      code: "COMPONENT_FORMAT_FAILED",
      error:
        "The component could not be formatted. Your original source has not been changed.",
      status: 500,
    });
  }
}
