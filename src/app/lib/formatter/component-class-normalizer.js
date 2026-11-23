import { inspectComponentSource } from "./component-parser.js";

function createStringLiteralEdit(source, literalRange) {
  const start = literalRange?.start;
  const end = literalRange?.end;

  if (
    !Number.isInteger(start) ||
    !Number.isInteger(end) ||
    start < 0 ||
    end > source.length ||
    end - start < 2
  ) {
    return null;
  }

  const rawLiteral = source.slice(start, end);
  const quote = rawLiteral[0];

  if ((quote !== '"' && quote !== "'") || rawLiteral.at(-1) !== quote) {
    return null;
  }

  const rawValue = rawLiteral.slice(1, -1);

  if (rawValue.includes("\\")) {
    return null;
  }

  const normalized = rawValue.replace(/\s+/g, " ").trim();

  if (normalized === rawValue) {
    return null;
  }

  return {
    start: start + 1,
    end: end - 1,
    replacement: normalized,
  };
}

function createTemplateQuasiEdits(source, value) {
  const literalStart = value.literalRange?.start;
  const literalEnd = value.literalRange?.end;

  if (
    !Number.isInteger(literalStart) ||
    !Number.isInteger(literalEnd) ||
    literalStart < 0 ||
    literalEnd > source.length ||
    source[literalStart] !== "`" ||
    source[literalEnd - 1] !== "`"
  ) {
    return { edits: [], skipped: true };
  }

  const quasis = value.quasis || [];

  if (quasis.length === 0) {
    return { edits: [], skipped: true };
  }

  const edits = [];

  for (let index = 0; index < quasis.length; index++) {
    const quasi = quasis[index];

    if (
      !Number.isInteger(quasi.start) ||
      !Number.isInteger(quasi.end) ||
      quasi.start < literalStart ||
      quasi.end > literalEnd ||
      quasi.end < quasi.start
    ) {
      return { edits: [], skipped: true };
    }

    const raw = source.slice(quasi.start, quasi.end);

    if (raw !== quasi.raw || raw.includes("\\") || quasi.cooked === null) {
      return { edits: [], skipped: true };
    }

    let normalized = raw.replace(/\s+/g, " ");

    if (index === 0) {
      normalized = normalized.replace(/^ /, "");
    }

    if (index === quasis.length - 1) {
      normalized = normalized.replace(/ $/, "");
    }

    if (normalized !== raw) {
      edits.push({
        start: quasi.start,
        end: quasi.end,
        replacement: normalized,
      });
    }
  }

  return {
    edits,
    skipped: false,
  };
}

function applySourceEdits(source, edits) {
  if (edits.length === 0) {
    return source;
  }

  const ordered = [...edits].sort((left, right) => right.start - left.start);
  let output = source;

  for (const edit of ordered) {
    output =
      output.slice(0, edit.start) + edit.replacement + output.slice(edit.end);
  }

  return output;
}

export function normalizeStaticClassWhitespace(
  source,
  { parser = "jsx" } = {},
) {
  const inspection = inspectComponentSource(source, { parser });
  const edits = [];
  let classAttributesCompacted = 0;
  let templateLiteralsCompacted = 0;
  let templateQuasisCompacted = 0;
  let skippedDynamicAttributes = 0;
  let skippedUnsafeAttributes = 0;

  for (const attribute of inspection.attributes) {
    if (attribute.value.kind === "string") {
      const edit = createStringLiteralEdit(
        source,
        attribute.value.literalRange,
      );

      if (edit) {
        edits.push(edit);
        classAttributesCompacted += 1;
      } else if (
        attribute.value.literalRange &&
        source
          .slice(
            attribute.value.literalRange.start,
            attribute.value.literalRange.end,
          )
          .includes("\\")
      ) {
        skippedUnsafeAttributes += 1;
      }

      continue;
    }

    if (attribute.value.kind === "template") {
      const result = createTemplateQuasiEdits(source, attribute.value);

      if (result.skipped) {
        skippedUnsafeAttributes += 1;
        continue;
      }

      if (result.edits.length > 0) {
        edits.push(...result.edits);
        templateLiteralsCompacted += 1;
        templateQuasisCompacted += result.edits.length;
      }

      continue;
    }

    if (attribute.value.kind === "dynamic-expression") {
      skippedDynamicAttributes += 1;
    }
  }

  return {
    output: applySourceEdits(source, edits),
    changes: {
      classAttributesCompacted,
      templateLiteralsCompacted,
      templateQuasisCompacted,
      skippedDynamicAttributes,
      skippedUnsafeAttributes,
    },
  };
}
