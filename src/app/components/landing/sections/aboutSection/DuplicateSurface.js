import { INPUT_CLASSES } from "@/app/constants/howItWork";

function DuplicateSurface() {
    const seen = new Set();

    return (
        <div
            className="
                relative
                overflow-hidden

                rounded-lg

                border
                border-editor-border

                bg-editor-surface-subtle

                px-3
                py-2.5

                shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]

                dark:border-dark-editor-border
                dark:bg-dark-editor-surface-subtle
                dark:shadow-none

                sm:px-4
                sm:py-3
            "
        >
            <div
                className="
                    classfuse-scrollbar

                    overflow-x-auto
                    overflow-y-hidden

                    pb-1

                    font-mono
                    text-[10px]
                    font-medium
                    leading-6

                    sm:text-[12px]
                    sm:leading-7
                "
            >
                <div
                    className="
                        flex
                        w-max
                        items-center
                        gap-2

                        whitespace-nowrap
                    "
                >
                    {INPUT_CLASSES.map(
                        (utility, index) => {
                            const duplicate =
                                seen.has(
                                    utility
                                );

                            seen.add(
                                utility
                            );

                            return (
                                <span
                                    key={`${utility}-${index}`}
                                    className={`
                                        relative

                                        ${duplicate
                                            ? `
                                                    text-editor-code-danger
                                                    dark:text-dark-editor-code-danger

                                                    opacity-70
                                                `
                                            : `
                                                    text-editor-text
                                                    dark:text-dark-editor-text
                                                `
                                        }
                                    `}
                                >
                                    {utility}

                                    {duplicate && (
                                        <>
                                            {/* DUPLICATE STRIKE */}

                                            <span
                                                aria-hidden="true"
                                                className="
                                                    absolute
                                                    left-0
                                                    top-1/2

                                                    h-px
                                                    w-full

                                                    -translate-y-1/2

                                                    bg-current
                                                "
                                            />

                                            {/* DUPLICATE LABEL */}

                                            <span
                                                className="
                                                    ml-1

                                                    align-middle

                                                    font-mono
                                                    text-[7px]
                                                    font-semibold
                                                    uppercase
                                                    tracking-[0.08em]
                                                "
                                            >
                                                duplicate
                                            </span>
                                        </>
                                    )}
                                </span>
                            );
                        }
                    )}
                </div>
            </div>
        </div>
    );
}

export default DuplicateSurface;