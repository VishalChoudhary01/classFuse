const MARKUP_PATTERN =
    /<\s*\/?\s*[A-Za-z][\w:.-]*(?=[\s/>])/;

/*
 * This intentionally targets only static, quoted HTML/JSX class attributes.
 * Dynamic expressions such as className={condition ? "..." : "..."} are
 * deliberately left untouched.
 */
const STATIC_CLASS_ATTRIBUTE_PATTERN =
    /(^|\s)(className|class)(\s*=\s*)(["'])([\s\S]*?)\4/g;

export function isMarkupSource(input) {
    return typeof input === "string" &&
        MARKUP_PATTERN.test(input);
}

export function normalizeMarkupClassAttributes(source) {
    if (typeof source !== "string") {
        return "";
    }

    return source.replace(
        STATIC_CLASS_ATTRIBUTE_PATTERN,
        (
            match,
            whitespace,
            attributeName,
            assignment,
            quote,
            value
        ) => {
            const normalizedValue = value
                .trim()
                .replace(/\s+/g, " ");

            return (
                whitespace +
                attributeName +
                assignment +
                quote +
                normalizedValue +
                quote
            );
        }
    );
}

export function normalizeClasses(input) {
    if (typeof input !== "string") {
        return "";
    }

    /*
     * Source markup must keep its original formatting. Only static quoted
     * class/className values are compacted; the surrounding JSX/HTML, Motion
     * props, comments and dynamic expressions are not normalized.
     */
    if (isMarkupSource(input)) {
        return normalizeMarkupClassAttributes(input);
    }

    return input
        .trim()
        .replace(/\s+/g, " ");
}


/**
 * Apply Tailwind ordering.
 *
 * removeDuplicates:
 * false -> only sort
 * true  -> sort + resolve conflicting
 *          Tailwind utilities
 *
 * Returns:
 *
 * {
 *   output: string,
 *   removedCount: number
 * }
 */
export async function sortTailwindClasses(
    input,
    {
        removeDuplicates = false,
    } = {}
) {
    const normalized =
        normalizeClasses(input);

    if (!normalized.trim()) {
        return {
            output: "",
            removedCount: 0,
        };
    }

    const response = await fetch(
        "/api/format-tailwind",
        {
            method: "POST",
            headers: {
                "Content-Type":
                    "application/json",
            },
            body: JSON.stringify({
                classes: normalized,
                removeDuplicates,
            }),
        }
    );

    if (!response.ok) {
        throw new Error(
            "Unable to format Tailwind classes."
        );
    }

    const data =
        await response.json();

    return {
        output:
            typeof data.output ===
                "string"
                ? data.output
                : "",

        removedCount:
            Number.isFinite(
                data.removedCount
            )
                ? data.removedCount
                : 0,
    };
}
