export function normalizeClasses(input) {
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
        return "";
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

    return data.output;
}