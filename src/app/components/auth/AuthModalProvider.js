"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";

import AuthModal from "@/app/components/auth/AuthModal";

const AuthModalContext = createContext(null);

const VALID_MODES = new Set([
    "login",
    "register",
    "forgot",
    "reset",
]);

function sanitizeCallbackUrl(value) {
    if (
        typeof value !== "string" ||
        !value.startsWith("/") ||
        value.startsWith("//") ||
        value.includes("\\")
    ) {
        return "/tool";
    }

    try {
        const url = new URL(value, window.location.origin);

        if (url.origin !== window.location.origin) {
            return "/tool";
        }

        return url.pathname + url.search + url.hash;
    } catch {
        return "/tool";
    }
}

export function useAuthModal() {
    const context = useContext(AuthModalContext);

    if (!context) {
        throw new Error(
            "useAuthModal must be used within AuthModalProvider."
        );
    }

    return context;
}

export default function AuthModalProvider({ children }) {
    const [mode, setMode] = useState(null);
    const [callbackUrl, setCallbackUrl] = useState("/tool");
    const [resetToken, setResetToken] = useState("");
    const [verificationStatus, setVerificationStatus] = useState(null);
    const [authError, setAuthError] = useState("");

    const syncFromLocation = useCallback(() => {
        const params = new URLSearchParams(window.location.search);
        const requestedMode = params.get("auth");
        const providerError = params.get("error");

        if (VALID_MODES.has(requestedMode)) {
            setMode(requestedMode);
        } else if (providerError) {
            setMode("login");
        } else {
            setMode(null);
        }

        setCallbackUrl(
            sanitizeCallbackUrl(params.get("callbackUrl") || "/tool")
        );

        setResetToken(
            requestedMode === "reset"
                ? params.get("token") || ""
                : ""
        );

        setVerificationStatus(
            params.get("verified") === "1"
                ? "success"
                : params.get("verified") === "0"
                    ? "invalid"
                    : null
        );

        setAuthError(providerError || "");
    }, []);

    useEffect(() => {
        syncFromLocation();

        window.addEventListener(
            "popstate",
            syncFromLocation
        );

        return () => {
            window.removeEventListener(
                "popstate",
                syncFromLocation
            );
        };
    }, [syncFromLocation]);

    const openAuth = useCallback((nextMode = "login", nextCallbackUrl = "/tool") => {
        if (!VALID_MODES.has(nextMode)) {
            return;
        }

        const url = new URL(window.location.href);
        url.searchParams.set("auth", nextMode);
        url.searchParams.set(
            "callbackUrl",
            sanitizeCallbackUrl(nextCallbackUrl)
        );
        url.searchParams.delete("token");
        url.searchParams.delete("verified");
        url.searchParams.delete("error");

        window.history.pushState(
            { classFuseAuthModal: true },
            "",
            url
        );

        setMode(nextMode);
        setCallbackUrl(sanitizeCallbackUrl(nextCallbackUrl));
        setResetToken("");
        setVerificationStatus(null);
        setAuthError("");
    }, []);

    const changeMode = useCallback((nextMode) => {
        if (!VALID_MODES.has(nextMode)) {
            return;
        }

        const url = new URL(window.location.href);
        url.searchParams.set("auth", nextMode);

        if (nextMode !== "reset") {
            url.searchParams.delete("token");
        }

        url.searchParams.delete("error");

        window.history.replaceState(
            window.history.state,
            "",
            url
        );

        setMode(nextMode);
        setResetToken(
            nextMode === "reset"
                ? url.searchParams.get("token") || ""
                : ""
        );
        setAuthError("");
    }, []);

    const closeAuth = useCallback(() => {
        const url = new URL(window.location.href);

        url.searchParams.delete("auth");
        url.searchParams.delete("callbackUrl");
        url.searchParams.delete("token");
        url.searchParams.delete("verified");
        url.searchParams.delete("error");

        window.history.replaceState(
            window.history.state,
            "",
            url
        );

        setMode(null);
        setResetToken("");
        setVerificationStatus(null);
        setAuthError("");
    }, []);

    const value = useMemo(
        () => ({
            mode,
            callbackUrl,
            openAuth,
            closeAuth,
        }),
        [
            mode,
            callbackUrl,
            openAuth,
            closeAuth,
        ]
    );

    return (
        <AuthModalContext.Provider value={value}>
            {children}

            <AuthModal
                mode={mode}
                callbackUrl={callbackUrl}
                resetToken={resetToken}
                verificationStatus={verificationStatus}
                authError={authError}
                onClose={closeAuth}
                onModeChange={changeMode}
            />
        </AuthModalContext.Provider>
    );
}
