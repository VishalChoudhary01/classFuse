"use client";

function ResultSurface({
    value,
    muted = false,
    success = false,
}) {
    const surfaceClasses = success
        ? `
            border-editor-border-success
            bg-editor-surface-success

            dark:border-dark-editor-border-success
            dark:bg-dark-editor-surface-success
        `
        : `
            border-editor-border
            bg-editor-surface-subtle

            dark:border-dark-editor-border
            dark:bg-dark-editor-surface-subtle
        `;

    const fadeClasses = success
        ? `
            from-editor-surface-success
            dark:from-dark-editor-surface-success
        `
        : `
            from-editor-surface-subtle
            dark:from-dark-editor-surface-subtle
        `;

    return (
        <div
            className={`
                relative
                overflow-hidden

                rounded-lg

                border

                px-3
                pt-2.5

                shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]

                sm:px-4
                sm:pt-3

                ${surfaceClasses}

                ${muted
                    ? "opacity-70"
                    : "opacity-100"
                }

                dark:shadow-none
            `}
        >
            {/* =====================================================
                RESULT CONTENT
            ===================================================== */}

            <div
                className="
                    classfuse-scrollbar

                    overflow-x-auto
                    overflow-y-hidden

                    pb-2

                    font-mono
                    text-[10px]
                    font-medium
                    leading-6

                    text-editor-text

                    sm:pb-3
                    sm:text-[12px]
                    sm:leading-7

                    dark:text-dark-editor-text
                "
            >
                <div
                    className="
                        w-max
                        whitespace-nowrap
                    "
                >
                    {value}
                </div>
            </div>

            {/* =====================================================
                RIGHT FADE
            ===================================================== */}

            <div
                aria-hidden="true"
                className={`
                    pointer-events-none

                    absolute
                    inset-y-0
                    right-0

                    w-10

                    bg-linear-to-l
                    to-transparent

                    sm:w-12

                    ${fadeClasses}
                `}
            />

            {/* =====================================================
                SUCCESS ACCENT
            ===================================================== */}

            {success && (
                <div
                    aria-hidden="true"
                    className="
            absolute
            inset-x-0
            bottom-0

            h-px

            bg-brand-gradient

            opacity-70
        "
                />
            )}
        </div>
    );
}

export default ResultSurface;