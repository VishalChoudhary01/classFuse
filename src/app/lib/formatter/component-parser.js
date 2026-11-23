import { parse } from "@babel/parser";

export const COMPONENT_PARSERS = Object.freeze(["jsx", "tsx"]);

const IGNORED_AST_KEYS = new Set([
  "comments",
  "extra",
  "innerComments",
  "leadingComments",
  "loc",
  "tokens",
  "trailingComments",
]);

function getParserPlugins(parser) {
  return parser === "tsx" ? ["jsx", "typescript"] : ["jsx"];
}

export function parseComponentSource(source, parser = "jsx") {
  if (typeof source !== "string") {
    throw new TypeError("Component source must be a string.");
  }

  if (!COMPONENT_PARSERS.includes(parser)) {
    const error = new TypeError("Choose either the JSX or TSX parser.");
    error.code = "UNSUPPORTED_PARSER";
    throw error;
  }

  try {
    return parse(source, {
      sourceType: "unambiguous",
      plugins: getParserPlugins(parser),
      errorRecovery: false,
      attachComment: true,
      ranges: true,
      tokens: false,
    });
  } catch (error) {
    error.code = "INVALID_COMPONENT_SYNTAX";
    throw error;
  }
}

function walkAst(node, visitor) {
  if (!node || typeof node !== "object") {
    return;
  }

  if (Array.isArray(node)) {
    for (const child of node) {
      walkAst(child, visitor);
    }

    return;
  }

  if (typeof node.type === "string") {
    visitor(node);
  }

  for (const [key, value] of Object.entries(node)) {
    if (IGNORED_AST_KEYS.has(key) || !value || typeof value !== "object") {
      continue;
    }

    walkAst(value, visitor);
  }
}

function inspectStringLiteral(node) {
  return {
    kind: "string",
    value: node.value,
    literalRange: {
      start: node.start,
      end: node.end,
    },
    raw: node.extra?.raw ?? null,
  };
}

function inspectTemplateLiteral(node) {
  return {
    kind: "template",
    literalRange: {
      start: node.start,
      end: node.end,
    },
    quasis: node.quasis.map((quasi) => ({
      start: quasi.start,
      end: quasi.end,
      raw: quasi.value.raw,
      cooked: quasi.value.cooked,
      tail: quasi.tail,
    })),
    expressions: node.expressions.map((expression) => ({
      type: expression.type,
      start: expression.start,
      end: expression.end,
    })),
  };
}

function inspectAttributeValue(value) {
  if (!value) {
    return { kind: "boolean" };
  }

  if (value.type === "StringLiteral") {
    return inspectStringLiteral(value);
  }

  if (value.type !== "JSXExpressionContainer") {
    return {
      kind: "unsupported",
      valueType: value.type,
      valueRange: {
        start: value.start,
        end: value.end,
      },
    };
  }

  const expression = value.expression;

  if (expression.type === "StringLiteral") {
    return inspectStringLiteral(expression);
  }

  if (expression.type === "TemplateLiteral") {
    return inspectTemplateLiteral(expression);
  }

  return {
    kind: "dynamic-expression",
    expressionType: expression.type,
    expressionRange: {
      start: expression.start,
      end: expression.end,
    },
  };
}

export function inspectComponentSource(source, { parser = "jsx" } = {}) {
  const ast = parseComponentSource(source, parser);
  const attributes = [];

  walkAst(ast, (node) => {
    if (node.type !== "JSXAttribute" || node.name.type !== "JSXIdentifier") {
      return;
    }

    const name = node.name.name;

    if (name !== "class" && name !== "className") {
      return;
    }

    attributes.push({
      name,
      attributeRange: {
        start: node.start,
        end: node.end,
      },
      value: inspectAttributeValue(node.value),
    });
  });

  return {
    parser,
    sourceLength: source.length,
    attributes,
  };
}

function countClassTokens(value) {
  if (typeof value !== "string" || !value.trim()) {
    return 0;
  }

  return value.trim().split(/\s+/).filter(Boolean).length;
}

export function countComponentClassUtilities(source, { parser = "jsx" } = {}) {
  const { attributes } = inspectComponentSource(source, { parser });

  return attributes.reduce((total, attribute) => {
    if (attribute.value.kind === "string") {
      return total + countClassTokens(attribute.value.value);
    }

    if (attribute.value.kind === "template") {
      return (
        total +
        attribute.value.quasis.reduce(
          (segmentTotal, quasi) => segmentTotal + countClassTokens(quasi.raw),
          0,
        )
      );
    }

    return total;
  }, 0);
}
