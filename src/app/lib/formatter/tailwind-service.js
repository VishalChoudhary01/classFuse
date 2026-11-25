import { createSorter } from "prettier-plugin-tailwindcss/sorter";
import { twMerge } from "tailwind-merge";
import { isMarkupSource } from "../formatTailwindClasses.js";

let sorterPromise = null;

export function getTailwindSorter() {
  if (!sorterPromise) {
    sorterPromise = createSorter({
      base: process.cwd(),
      stylesheetPath: "./src/app/globals.css",
      preserveWhitespace: false,
      preserveDuplicates: true,
    }).catch((error) => {
      // Do not cache a rejected initialization promise in a warm serverless process.
      sorterPromise = null;
      throw error;
    });
  }

  return sorterPromise;
}

export function countTailwindClasses(classes) {
  if (!classes) {
    return 0;
  }

  return classes.trim().split(/\s+/).filter(Boolean).length;
}

export async function formatTailwindValue(
  value,
  { sorter, removeDuplicates = false },
) {
  const normalized = value.trim().replace(/\s+/g, " ");

  if (!normalized) {
    return {
      output: "",
      removedCount: 0,
    };
  }

  const [sorted] = sorter.sortClassAttributes([normalized]);

  if (!removeDuplicates) {
    return {
      output: sorted,
      removedCount: 0,
    };
  }

  const merged = twMerge(sorted);
  const beforeCount = countTailwindClasses(sorted);
  const afterCount = countTailwindClasses(merged);

  return {
    output: merged,
    removedCount: Math.max(0, beforeCount - afterCount),
  };
}

export async function formatTailwindInput(
  source,
  { sorter, removeDuplicates = false },
) {
  let removedCount = 0;

  const attributeRegex = /(\b(?:className|class)\s*=\s*)(["'])([\s\S]*?)\2/g;
  const matches = [...source.matchAll(attributeRegex)];

  if (matches.length === 0) {
    if (isMarkupSource(source)) {
      return {
        output: source,
        removedCount: 0,
      };
    }

    return formatTailwindValue(source, {
      sorter,
      removeDuplicates,
    });
  }

  let output = source;

  for (let index = matches.length - 1; index >= 0; index--) {
    const match = matches[index];
    const fullMatch = match[0];
    const prefix = match[1];
    const quote = match[2];
    const classValue = match[3];

    const result = await formatTailwindValue(classValue, {
      sorter,
      removeDuplicates,
    });

    removedCount += result.removedCount;

    const replacement = `${prefix}${quote}${result.output}${quote}`;
    const start = match.index;
    const end = start + fullMatch.length;

    output = output.slice(0, start) + replacement + output.slice(end);
  }

  return {
    output,
    removedCount,
  };
}
