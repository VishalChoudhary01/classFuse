import * as prettier from "prettier";
import * as prettierPluginBabel from "prettier/plugins/babel";
import * as prettierPluginEstree from "prettier/plugins/estree";
import { normalizeStaticClassWhitespace } from "./component-class-normalizer.js";
import {
  countComponentClassUtilities,
  parseComponentSource,
} from "./component-parser.js";
import { sortStaticClassSegments } from "./component-tailwind-sorter.js";
import { getTailwindSorter } from "./tailwind-service.js";

export const COMPONENT_FORMAT_OPTIONS = Object.freeze({
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: false,
  trailingComma: "all",
  singleAttributePerLine: false,
  bracketSameLine: false,
});

function hasCommentInside(node, comments) {
  return comments.some(
    (comment) => comment.start >= node.start && comment.end <= node.end,
  );
}

function getSpecifierSource(source, specifier) {
  return source.slice(specifier.start, specifier.end).trim();
}

function createImportReplacement(source, node, comments) {
  if (
    node.type !== "ImportDeclaration" ||
    !node.source ||
    hasCommentInside(node, comments) ||
    (node.attributes && node.attributes.length > 0) ||
    (node.assertions && node.assertions.length > 0)
  ) {
    return null;
  }

  if (node.specifiers.length === 0) {
    return null;
  }

  const defaultSpecifiers = node.specifiers.filter(
    (specifier) => specifier.type === "ImportDefaultSpecifier",
  );
  const namespaceSpecifiers = node.specifiers.filter(
    (specifier) => specifier.type === "ImportNamespaceSpecifier",
  );
  const namedSpecifiers = node.specifiers.filter(
    (specifier) => specifier.type === "ImportSpecifier",
  );

  if (
    defaultSpecifiers.length > 1 ||
    namespaceSpecifiers.length > 1 ||
    (namespaceSpecifiers.length > 0 && namedSpecifiers.length > 0)
  ) {
    return null;
  }

  const specifierGroups = [];

  if (defaultSpecifiers.length === 1) {
    specifierGroups.push(getSpecifierSource(source, defaultSpecifiers[0]));
  }

  if (namespaceSpecifiers.length === 1) {
    specifierGroups.push(getSpecifierSource(source, namespaceSpecifiers[0]));
  }

  if (namedSpecifiers.length > 0) {
    const named = namedSpecifiers
      .map((specifier) => getSpecifierSource(source, specifier))
      .join(", ");

    specifierGroups.push(`{ ${named} }`);
  }

  if (specifierGroups.length === 0) {
    return null;
  }

  const sourceLiteral = source.slice(node.source.start, node.source.end);
  const hasSemicolon = source
    .slice(node.start, node.end)
    .trimEnd()
    .endsWith(";");
  const importKind = node.importKind === "type" ? "type " : "";
  const replacement = `import ${importKind}${specifierGroups.join(", ")} from ${sourceLiteral}${hasSemicolon ? ";" : ""}`;

  if (replacement === source.slice(node.start, node.end)) {
    return null;
  }

  return {
    start: node.start,
    end: node.end,
    replacement,
  };
}

function countImportsCompactedByPrettier(
  originalSource,
  originalAst,
  formattedSource,
  formattedAst,
) {
  const originalImports = originalAst.program.body.filter(
    (node) => node.type === "ImportDeclaration",
  );
  const formattedImports = formattedAst.program.body.filter(
    (node) => node.type === "ImportDeclaration",
  );

  if (originalImports.length !== formattedImports.length) {
    return 0;
  }

  return originalImports.reduce((count, node, index) => {
    const originalText = originalSource.slice(node.start, node.end);
    const formattedNode = formattedImports[index];
    const formattedText = formattedSource.slice(
      formattedNode.start,
      formattedNode.end,
    );

    const isSafeImport =
      !hasCommentInside(node, originalAst.comments || []) &&
      !(node.attributes && node.attributes.length > 0) &&
      !(node.assertions && node.assertions.length > 0);

    if (
      isSafeImport &&
      /[\r\n]/.test(originalText) &&
      !/[\r\n]/.test(formattedText)
    ) {
      return count + 1;
    }

    return count;
  }, 0);
}

function compactImportDeclarations(source, ast) {
  const comments = ast.comments || [];
  const edits = [];

  for (const node of ast.program.body) {
    if (node.type !== "ImportDeclaration") {
      continue;
    }

    const edit = createImportReplacement(source, node, comments);

    if (edit) {
      edits.push(edit);
    }
  }

  if (edits.length === 0) {
    return {
      output: source,
      importsCompacted: 0,
    };
  }

  const ordered = edits.sort((left, right) => right.start - left.start);
  let output = source;

  for (const edit of ordered) {
    output =
      output.slice(0, edit.start) + edit.replacement + output.slice(edit.end);
  }

  return {
    output,
    importsCompacted: edits.length,
  };
}

export async function formatComponentSource(
  source,
  { parser = "jsx", sortEnabled = false, removeDuplicates = false } = {},
) {
  const originalAst = parseComponentSource(source, parser);
  const normalized = normalizeStaticClassWhitespace(source, { parser });
  const sorter = sortEnabled ? await getTailwindSorter() : null;
  const staticFormatting = sortEnabled
    ? await sortStaticClassSegments(normalized.output, {
        parser,
        sorter,
        removeDuplicates: removeDuplicates === true,
      })
    : {
        output: normalized.output,
        changes: {
          staticClassSegmentsSorted: 0,
          duplicatesRemoved: 0,
          skippedUnsafeSegments: 0,
        },
      };
  const prettierParser = parser === "tsx" ? "babel-ts" : "babel";
  const formatted = await prettier.format(staticFormatting.output, {
    ...COMPONENT_FORMAT_OPTIONS,
    parser: prettierParser,
    plugins: [prettierPluginBabel, prettierPluginEstree],
  });

  // Prettier can reflow long template-literal class values after the initial
  // normalization. Compact only safe class/className values again so Tailwind
  // utilities remain on one line without touching dynamic expressions.
  const compactedClassValues = normalizeStaticClassWhitespace(formatted, {
    parser,
  }).output;

  // Run a final AST-based pass against Prettier's actual output. This protects
  // static class values if formatting changes template-literal source ranges,
  // while keeping every dynamic interpolation isolated and untouched.
  const finalStaticFormatting = sortEnabled
    ? await sortStaticClassSegments(compactedClassValues, {
        parser,
        sorter,
        removeDuplicates: removeDuplicates === true,
      })
    : {
        output: compactedClassValues,
        changes: {
          staticClassSegmentsSorted: 0,
          duplicatesRemoved: 0,
          skippedUnsafeSegments: 0,
        },
      };
  const finalOutput = finalStaticFormatting.output;
  const parsedFormatted = parseComponentSource(finalOutput, parser);
  const importsCompactedByPrettier = countImportsCompactedByPrettier(
    source,
    originalAst,
    finalOutput,
    parsedFormatted,
  );
  const compacted = compactImportDeclarations(finalOutput, parsedFormatted);
  const output = compacted.output;

  parseComponentSource(output, parser);

  return {
    output,
    classCount: countComponentClassUtilities(output, { parser }),
    removedCount:
      staticFormatting.changes.duplicatesRemoved +
      finalStaticFormatting.changes.duplicatesRemoved,
    changes: {
      ...normalized.changes,
      ...staticFormatting.changes,
      staticClassSegmentsSorted:
        staticFormatting.changes.staticClassSegmentsSorted +
        finalStaticFormatting.changes.staticClassSegmentsSorted,
      duplicatesRemoved:
        staticFormatting.changes.duplicatesRemoved +
        finalStaticFormatting.changes.duplicatesRemoved,
      skippedUnsafeSegments:
        staticFormatting.changes.skippedUnsafeSegments +
        finalStaticFormatting.changes.skippedUnsafeSegments,
      importsCompacted: importsCompactedByPrettier + compacted.importsCompacted,
    },
  };
}
