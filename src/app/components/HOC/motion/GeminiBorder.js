"use client";


export default function GeminiBorder({
    children,
    active = true,
    continuous = false,
    className = "",
    radius = "20px",
    borderWidth = 2,
}) {
    const shouldAnimate =
        active || continuous;
    return (
        <div
            className={`
                gemini-border-wrapper
                relative
                min-h-0
                min-w-0
                w-full
                self-stretch
                ${className}
            `}
            style={{
                "--gemini-border-width": `${borderWidth}px`,
                "--gemini-border-radius": radius,
            }}
        >
            <div
                className="
                    relative
                    flex
                    h-full
                    min-h-0
                    min-w-0
                    w-full
                    flex-col
                "
            >
                {children}
            </div>

            <div
                aria-hidden="true"
                className={`
                    gemini-border-overlay
                    pointer-events-none
                    absolute
                    inset-0
                    z-50
                    ${shouldAnimate ? "is-active" : ""}
                    ${continuous ? "is-continuous" : ""}
                `}
            />
        </div>
    );
}