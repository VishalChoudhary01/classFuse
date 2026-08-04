export function normalizeClasses(input) {
    return input
        .trim()
        .replace(/\s+/g, " ");
}

export async function sortTailwindClasses(
    input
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
            }),
        }
    );

    if (!response.ok) {
        throw new Error(
            "Unable to sort Tailwind classes."
        );
    }

    const data =
        await response.json();

    return data.output;
}