"use client";


import CoverTransition from "./CoverTransition";
import RevealTransition from "./RevealTransition";



export default function PageTransition({
    phase,
    onCovered,
    onRevealed,
}) {
    if (phase === "idle") return null;

    const covering = phase === "covering";

    return (
        <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
            {covering ? (
                <CoverTransition onComplete={onCovered} />
            ) : (
                <RevealTransition onComplete={onRevealed} />
            )}
        </div>
    );
}