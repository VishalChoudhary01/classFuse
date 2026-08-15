"use client";

import {
    createContext,
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";

import {
    usePathname,
    useRouter,
} from "next/navigation";

import PageTransition from "@/app/components/pageTransition/PageTransition";
import HistoryTransition from "@/app/components/pageTransition/HistoryTransition";
import InitialLoader from "@/app/components/UI/loader/InitialLoader";

export const TransitionContext = createContext(null);

export default function TransitionProvider({ children }) {
    const router = useRouter();
    const pathname = usePathname();

    const [phase, setPhase] = useState("idle");

    const [historyTransition, setHistoryTransition] =
        useState(false);

    // Controls initial page animations
    const [introComplete, setIntroComplete] =
        useState(false);

    const nextRoute = useRef(null);
    const transitioning = useRef(false);

    const previousPathname = useRef(pathname);

    // ==========================================
    // CUSTOM NAVIGATION
    // ==========================================

    const navigate = useCallback(
        (href) => {
            if (transitioning.current) return;

            if (href === pathname) return;

            transitioning.current = true;
            nextRoute.current = href;

            setPhase("covering");
        },
        [pathname]
    );

    // ==========================================
    // COVER FINISHED
    // ==========================================

    const handleCovered = useCallback(() => {
        if (!nextRoute.current) return;

        router.push(nextRoute.current);
    }, [router]);

    // ==========================================
    // WATCH ROUTE CHANGE
    // ==========================================

    useEffect(() => {
        // Navigation started by our transition
        if (transitioning.current) {
            if (pathname === nextRoute.current) {
                setPhase("revealing");
            }

            previousPathname.current = pathname;

            return;
        }

        // Browser back / forward
        if (previousPathname.current !== pathname) {
            setHistoryTransition(true);

            previousPathname.current = pathname;
        }
    }, [pathname]);

    // ==========================================
    // REVEAL FINISHED
    // ==========================================

    const handleRevealed = useCallback(() => {
        setPhase("idle");

        nextRoute.current = null;
        transitioning.current = false;
    }, []);

    // ==========================================
    // INITIAL LOADER FINISHED
    // ==========================================

    const handleIntroComplete = useCallback(() => {
        setIntroComplete(true);
    }, []);

    return (
        <TransitionContext.Provider
            value={{
                navigate,
                phase,
                introComplete,
            }}
        >
            {children}

            {/* Initial website loader */}
            <InitialLoader
                onComplete={handleIntroComplete}
            />

            {/* Link navigation */}
            <PageTransition
                phase={phase}
                onCovered={handleCovered}
                onRevealed={handleRevealed}
            />

            {/* Browser back / forward */}
            <HistoryTransition
                active={historyTransition}
                onComplete={() =>
                    setHistoryTransition(false)
                }
            />
        </TransitionContext.Provider>
    );
}