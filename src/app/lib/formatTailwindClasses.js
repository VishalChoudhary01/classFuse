export function normalizeClasses(
    input
) {
    if (typeof input !== "string") {
        return "";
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

    if (!normalized) {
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