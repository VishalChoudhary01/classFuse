"use client";

import { useContext } from "react";
import { TransitionContext } from "@/app/Provider/TransitionProvider";

export default function usePageTransition() {
    const context = useContext(TransitionContext);

    if (!context) {
        throw new Error(
            "usePageTransition must be used inside TransitionProvider"
        );
    }

    return context;
}