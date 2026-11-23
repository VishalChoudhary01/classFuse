"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useEffect, useRef, useState } from "react";
import HistoryTransition from "@/app/components/pageTransition/HistoryTransition";
import PageTransition from "@/app/components/pageTransition/PageTransition";
import InitialLoader from "@/app/components/UI/loader/InitialLoader";

export const TransitionContext = createContext(null);

export default function TransitionProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  const [phase, setPhase] = useState("idle");

  const [historyTransition, setHistoryTransition] = useState(false);

  // Controls initial page animations
  const [introComplete, setIntroComplete] = useState(false);

  const nextRoute = useRef(null);
  const nextAction = useRef(null);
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
      nextAction.current = null;
      setPhase("covering");
    },
    [pathname],
  );

  // Run a modal action after the cover animation, then reveal the current page.
  const transitionThen = useCallback((action) => {
    if (transitioning.current || typeof action !== "function") return;
    transitioning.current = true;
    nextRoute.current = null;
    nextAction.current = action;
    setPhase("covering");
  }, []);

  // ==========================================
  // COVER FINISHED
  // ==========================================

  const handleCovered = useCallback(() => {
    if (nextAction.current) {
      const action = nextAction.current;
      nextAction.current = null;
      try {
        action();
      } finally {
        setPhase("revealing");
      }
      return;
    }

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
    nextAction.current = null;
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
        transitionThen,
        phase,
        introComplete,
      }}
    >
      {children}

      {/* Initial website loader */}
      <InitialLoader onComplete={handleIntroComplete} />

      {/* Link navigation */}
      <PageTransition
        phase={phase}
        onCovered={handleCovered}
        onRevealed={handleRevealed}
      />

      {/* Browser back / forward */}
      <HistoryTransition
        active={historyTransition}
        onComplete={() => setHistoryTransition(false)}
      />
    </TransitionContext.Provider>
  );
}
