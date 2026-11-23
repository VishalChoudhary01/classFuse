import { twMerge } from "tailwind-merge";
import { inspectComponentSource } from "./component-parser.js";
import {
  countTailwindClasses,
  formatTailwindValue,
} from "./tailwind-service.js";

function applySourceEdits(source, edits) {
  if (edits.length === 0) {
    return source;
  }

  let output = source;

  for (const edit of [...edits].sort(
    (left, right) => right.start - left.start,
  )) {
    output =
      output.slice(0, edit.start) + edit.replacement + output.slice(edit.end);
  }

  return output;
}

async function formatStaticValue(value, { sorter, removeDuplicates }) {
  if (!removeDuplicates) {
    return formatTailwindValue(value, { sorter, removeDuplicates: false });
  }

  const normalized = value.trim().replace(/\s+/g, " ");

  if (!normalized) {
    return { output: "", removedCount: 0 };
  }

  // Resolve conflicts before sorting so source-order precedence is retained.
  const merged = twMerge(normalized);
  const removedCount = Math.max(
    0,
    countTailwindClasses(normalized) - countTailwindClasses(merged),
  );
  const sorted = await formatTailwindValue(merged, {
    sorter,
    removeDuplicates: false,
  });

  return {
    output: sorted.output,
    removedCount,
  };
}

export async function sortStaticClassSegments(
  source,
  { parser = "jsx", sorter, removeDuplicates = false } = {},
) {
  if (!sorter || typeof sorter.sortClassAttributes !== "function") {
    throw new TypeError(
      "A Tailwind sorter is required when component sorting is enabled.",
    );
  }

  const inspection = inspectComponentSource(source, { parser });
  const edits = [];
  let staticClassSegmentsSorted = 0;
  let duplicatesRemoved = 0;
  let skippedUnsafeSegments = 0;

  for (const attribute of inspection.attributes) {
    if (attribute.value.kind === "string") {
      const range = attribute.value.literalRange;
      const rawLiteral = source.slice(range.start, range.end);

      if (
        rawLiteral.length < 2 ||
        (rawLiteral[0] !== '"' && rawLiteral[0] !== "'") ||
        rawLiteral.at(-1) !== rawLiteral[0] ||
        rawLiteral.slice(1, -1).includes("\\")
      ) {
        skippedUnsafeSegments += 1;
        continue;
      }

      const rawValue = rawLiteral.slice(1, -1);
      const result = await formatStaticValue(rawValue, {
        sorter,
        removeDuplicates,
      });

      if (result.output !== rawValue) {
        edits.push({
          start: range.start + 1,
          end: range.end - 1,
          replacement: result.output,
        });
        staticClassSegmentsSorted += 1;
      }

      duplicatesRemoved += result.removedCount;
      continue;
    }

    if (attribute.value.kind !== "template") {
      continue;
    }

    const quasis = attribute.value.quasis || [];
    const safeQuasis = quasis.every(
      (quasi) =>
        source.slice(quasi.start, quasi.end) === quasi.raw &&
        !quasi.raw.includes("\\") &&
        quasi.cooked !== null,
    );

    if (!safeQuasis) {
      skippedUnsafeSegments += quasis.length;
      continue;
    }

    for (const quasi of quasis) {
      const raw = source.slice(quasi.start, quasi.end);
      const classValue = raw.trim();

      if (!classValue) {
        continue;
      }

      const result = await formatStaticValue(classValue, {
        sorter,
        removeDuplicates,
      });
      const leadingSeparator = /^\s/.test(raw);
      const trailingSeparator = /\s$/.test(raw);
      const replacement = `${leadingSeparator ? " " : ""}${result.output}${trailingSeparator ? " " : ""}`;

      if (replacement !== raw) {
        edits.push({
          start: quasi.start,
          end: quasi.end,
          replacement,
        });
        staticClassSegmentsSorted += 1;
      }

      duplicatesRemoved += result.removedCount;
    }
  }

  return {
    output: applySourceEdits(source, edits),
    changes: {
      staticClassSegmentsSorted,
      duplicatesRemoved,
      skippedUnsafeSegments,
    },
  };
}
