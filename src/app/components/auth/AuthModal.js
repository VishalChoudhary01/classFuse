"use client";

import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";

import {
    AnimatePresence,
    motion,
} from "motion/react";

import {
    FiArrowRight,
    FiCheckCircle,
    FiEye,
    FiEyeOff,
    FiLock,
    FiMail,
    FiUser,
    FiX,
} from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

import Logo from "@/app/components/UI/Logo";
import { getPasswordStrength } from "@/app/lib/auth/password-strength.mjs";

function getProviderErrorMessage(error) {
    if (error === "OAuthAccountNotLinked") {
        return "This GitHub account is not linked yet. Sign in with your existing method, then connect GitHub from Account settings.";
    }

    if (error === "AccessDenied") {
        return "The provider did not approve this sign-in. Please try again.";
    }

    return error
        ? "We couldn't complete that sign-in. Please try again."
        : "";
}

function Field({
    label,
    icon: Icon,
    trailing,
    ...props
}) {
    const inputId = props.id || props.name;

    return (
        <div className="block space-y-1.5">
            <label
                htmlFor={inputId}
                className="block text-[11px] font-semibold uppercase tracking-[0.09em] text-[#626A5E] dark:text-[#A0AA9B]"
            >
                {label}
            </label>

            <span className="relative block">
                {Icon && (
                    <Icon
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] text-[#929A8C] dark:text-[#7F897D]"
                    />
                )}

                <input
                    {...props}
                    id={inputId}
                    className={[
                        "h-11 w-full rounded-lg border border-editor-border bg-white/90 px-3.5 text-[13px] text-editor-text outline-none transition-[border-color,box-shadow,background-color] duration-150",
                        "placeholder:text-editor-text-muted focus:border-brand-green focus:ring-2 focus:ring-brand-green/15",
                        "dark:border-dark-editor-border dark:bg-[#111511] dark:text-dark-editor-text dark:placeholder:text-dark-editor-text-muted dark:focus:border-dark-editor-success dark:focus:ring-dark-editor-success/15",
                        Icon ? "pl-10" : "",
                        trailing ? "pr-11" : "",
                    ].join(" ")}
                />

                {trailing && (
                    <span className="absolute inset-y-0 right-2 flex items-center">
                        {trailing}
                    </span>
                )}
            </span>
        </div>
    );
}

function PasswordVisibilityToggle({
    visible,
    onToggle,
    label,
}) {
    const Icon = visible ? FiEyeOff : FiEye;

    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label={visible ? "Hide " + label : "Show " + label}
            aria-pressed={visible}
            className="flex h-8 w-8 items-center justify-center rounded-md text-[#879181] transition-colors hover:bg-[#E8EEE3] hover:text-[#3E5034] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40 dark:text-[#879383] dark:hover:bg-[#202A20] dark:hover:text-[#D8E6CD]"
        >
            <Icon aria-hidden="true" className="text-[15px]" />
        </button>
    );
}

export default function AuthModal({
    mode,
    callbackUrl,
    resetToken,
    verificationStatus,
    authError,
    onClose,
    onModeChange,
}) {
    const router = useRouter();
    const dialogRef = useRef(null);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [isResetComplete, setIsResetComplete] = useState(false);
    const [oauthProviders, setOAuthProviders] = useState({
        github: false,
        google: false,
    });

    useEffect(() => {
        let isCurrent = true;

        fetch("/api/auth/config", {
            cache: "no-store",
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Auth configuration unavailable.");
                }

                return response.json();
            })
            .then((configuration) => {
                if (!isCurrent) {
                    return;
                }

                setOAuthProviders({
                    github: configuration.providers?.github === true,
                    google: configuration.providers?.google === true,
                });
            })
            .catch(() => {
                if (isCurrent) {
                    setOAuthProviders({
                        github: false,
                        google: false,
                    });
                }
            });

        return () => {
            isCurrent = false;
        };
    }, []);

    const clearFeedback = useCallback(() => {
        setError("");
        setMessage("");
    }, []);

    useEffect(() => {
        clearFeedback();
        setPassword("");
        setConfirmPassword("");
        setPasswordVisible(false);
        setConfirmPasswordVisible(false);
        setIsResetComplete(false);
    }, [mode, clearFeedback]);

    useEffect(() => {
        if (!mode) {
            return undefined;
        }

        const previousFocus = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const frame = window.requestAnimationFrame(() => {
            dialogRef.current
                ?.querySelector("input")
                ?.focus();
        });

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                event.preventDefault();
                onClose();
                return;
            }

            if (event.key !== "Tab" || !dialogRef.current) {
                return;
            }

            const focusable = [
                ...dialogRef.current.querySelectorAll(
                    'button:not([disabled]), input:not([disabled]), a[href]'
                ),
            ];

            if (focusable.length === 0) {
                return;
            }

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (
                !event.shiftKey &&
                document.activeElement === last
            ) {
                event.preventDefault();
                first.focus();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.cancelAnimationFrame(frame);
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;

            if (previousFocus instanceof HTMLElement) {
                previousFocus.focus();
            }
        };
    }, [mode, onClose]);

    const handleOAuth = async (provider) => {
        clearFeedback();
        setIsSubmitting(true);

        try {
            await signIn(provider, {
                callbackUrl,
            });
        } catch {
            setError(
                "The sign-in provider is temporarily unavailable. Please try again."
            );
            setIsSubmitting(false);
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        clearFeedback();

        if (
            (mode === "register" || mode === "reset") &&
            password !== confirmPassword
        ) {
            setError("Your passwords do not match.");
            return;
        }

        setIsSubmitting(true);

        try {
            if (mode === "login") {
                const result = await signIn("credentials", {
                    email,
                    password,
                    redirect: false,
                    callbackUrl,
                });

                if (!result?.ok || result.error) {
                    setError(
                        "Email or password is incorrect. Verify your email address or request a new verification link."
                    );
                    setIsSubmitting(false);
                    return;
                }

                onClose();
                router.push(callbackUrl);
                router.refresh();
                return;
            }

            let endpoint = "/api/auth/register";
            let payload = { name, email, password };

            if (mode === "forgot") {
                endpoint = "/api/auth/forgot-password";
                payload = { email };
            } else if (mode === "reset") {
                endpoint = "/api/auth/reset-password";
                payload = {
                    token: resetToken,
                    password,
                };
            }

            const response = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const result = await response.json();

            if (!response.ok) {
                setError(
                    result.error ||
                    "Something went wrong. Please try again."
                );
                setIsSubmitting(false);
                return;
            }

            if (mode === "register") {
                setMessage(
                    "If this email can be registered, a verification link will be sent. Check your inbox to continue."
                );
                setPassword("");
                setConfirmPassword("");
                setIsSubmitting(false);
            } else if (mode === "forgot") {
                setMessage(
                    "If an account matches that email, password reset instructions will be sent."
                );
                setIsSubmitting(false);
            } else if (mode === "reset") {
                setMessage("Your password has been updated. You can now sign in.");
                setPassword("");
                setConfirmPassword("");
                setIsResetComplete(true);
                setIsSubmitting(false);
            }
        } catch {
            setError(
                "We couldn't reach ClassFuse. Check your connection and try again."
            );
            setIsSubmitting(false);
        }
    };

    const handleResendVerification = async () => {
        clearFeedback();

        if (!email.trim()) {
            setError("Enter your email address first.");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch(
                "/api/auth/resend-verification",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                setError(
                    result.error ||
                    "Verification email could not be sent. Try again later."
                );
            } else {
                setMessage(
                    result.message ||
                    "If the account needs verification, a new link will be sent."
                );
            }
        } catch {
            setError("We couldn't send the verification email right now.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const isLogin = mode === "login";
    const hasOAuthProviders =
        oauthProviders.github || oauthProviders.google;
    const hasBothOAuthProviders =
        oauthProviders.github && oauthProviders.google;
    const isRegister = mode === "register";
    const isForgot = mode === "forgot";
    const isReset = mode === "reset";
    const passwordFeedback = getPasswordStrength(password);
    const passwordsMatch =
        confirmPassword.length > 0 && password === confirmPassword;
    const passwordStrengthFill =
        passwordFeedback.label === "Strong"
            ? "bg-[#84B547]"
            : passwordFeedback.label === "Good"
                ? "bg-[#A6C63B]"
                : passwordFeedback.label === "Fair"
                    ? "bg-[#D4AB4E]"
                    : "bg-[#C97366]";
    const passwordStrengthText =
        passwordFeedback.label === "Strong" || passwordFeedback.label === "Good"
            ? "text-[#6F9841] dark:text-[#B4D28D]"
            : passwordFeedback.label === "Fair"
                ? "text-[#A17D34] dark:text-[#D8BB75]"
                : "text-[#B96558] dark:text-[#DB958A]";

    const title = isRegister
        ? "Create your workspace"
        : isForgot
            ? "Reset your password"
            : isReset
                ? "Choose a new password"
                : "Welcome back";

    if (!mode) {
        return null;
    }

    return (
        <AnimatePresence>
            <motion.div
                key="classfuse-auth-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                data-lenis-prevent
                className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#11170F]/45 p-3 backdrop-blur-[5px] sm:p-6"
                onMouseDown={(event) => {
                    if (event.target === event.currentTarget) {
                        onClose();
                    }
                }}
            >
                <motion.section
                    ref={dialogRef}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="classfuse-auth-title"
                    initial={{ opacity: 0, y: 16, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.99 }}
                    transition={{
                        duration: 0.24,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative my-auto w-full max-w-[430px] overflow-hidden rounded-[18px] border border-[#DDE3D8] bg-[#FAFBF8] shadow-[0_26px_90px_rgba(8,15,7,0.24)] dark:border-[#293329] dark:bg-[#101510] dark:shadow-[0_30px_100px_rgba(0,0,0,0.55)]"
                >
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-lime/70 to-transparent"
                    />

                    <div className="flex items-center justify-between border-b border-[#E7EBE3] px-5 py-4 dark:border-[#252D25] sm:px-6">
                        <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE5D6] bg-white dark:border-[#344032] dark:bg-[#171F16]">
                                <Logo className="h-4 w-9" />
                            </span>

                            <div>
                                <p className="text-[12px] font-semibold tracking-[-0.01em] text-[#20261E] dark:text-[#E8EEE5]">
                                    ClassFuse
                                </p>
                                <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#899184] dark:text-[#788376]">
                                    ACCOUNT ACCESS
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close sign-in dialog"
                            className="flex h-8 w-8 items-center justify-center rounded-md text-[#7B8476] transition-colors hover:bg-[#EEF2EA] hover:text-[#2D352A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40 dark:text-[#9AA495] dark:hover:bg-[#1C251C] dark:hover:text-[#E5ECE1]"
                        >
                            <FiX aria-hidden="true" className="text-[16px]" />
                        </button>
                    </div>

                    <div className="px-5 pb-6 pt-6 sm:px-7 sm:pb-7">
                        <div className="mb-5">
                            <h2
                                id="classfuse-auth-title"
                                className="text-[24px] font-semibold leading-[1.15] tracking-[-0.045em] text-[#20261E] dark:text-[#EDF2E9]"
                            >
                                {title}
                            </h2>
                        </div>

                        {verificationStatus === "success" && isLogin && (
                            <div className="mb-4 flex items-start gap-2 rounded-lg border border-[#CFE0C6] bg-[#F0F7EB] px-3 py-2.5 text-[11.5px] leading-5 text-[#49663C] dark:border-[#365336] dark:bg-[#162216] dark:text-[#B9D5A8]">
                                <FiCheckCircle className="mt-0.5 shrink-0" />
                                Your email is verified. You can sign in now.
                            </div>
                        )}

                        {verificationStatus === "invalid" && isLogin && (
                            <div className="mb-4 rounded-lg border border-[#E8D8BE] bg-[#FBF5EA] px-3 py-2.5 text-[11.5px] leading-5 text-[#8A6934] dark:border-[#5A482D] dark:bg-[#261F13] dark:text-[#D5B982]">
                                That verification link is invalid or expired. Request a fresh one below.
                            </div>
                        )}

                        {getProviderErrorMessage(authError) && (isLogin || isRegister) && (
                            <div className="mb-4 rounded-lg border border-[#E8D8BE] bg-[#FBF5EA] px-3 py-2.5 text-[11.5px] leading-5 text-[#8A6934] dark:border-[#5A482D] dark:bg-[#261F13] dark:text-[#D5B982]">
                                {getProviderErrorMessage(authError)}
                            </div>
                        )}

                        {(isLogin || isRegister) && hasOAuthProviders && (
                            <>
                                <div
                                    className={
                                        hasBothOAuthProviders
                                            ? "grid grid-cols-2 gap-2.5"
                                            : "grid grid-cols-1 gap-2.5"
                                    }
                                >
                                    {oauthProviders.github && (
                                        <button
                                            type="button"
                                            disabled={isSubmitting}
                                            onClick={() => handleOAuth("github")}
                                            className="flex h-10 items-center justify-center gap-2 rounded-lg border border-[#DCE2D8] bg-white text-[11.5px] font-medium text-[#30382C] transition-colors hover:border-[#BBC7B4] hover:bg-[#F6F8F4] disabled:opacity-50 dark:border-[#303B30] dark:bg-[#171D17] dark:text-[#E1E9DC] dark:hover:border-[#4B5A49] dark:hover:bg-[#1D271D]"
                                        >
                                            <FaGithub aria-hidden="true" className="text-[15px]" />
                                            GitHub
                                        </button>
                                    )}

                                    {oauthProviders.google && (
                                        <button
                                            type="button"
                                            disabled={isSubmitting}
                                            onClick={() => handleOAuth("google")}
                                            className="flex h-10 items-center justify-center gap-2 rounded-lg border border-[#DCE2D8] bg-white text-[11.5px] font-medium text-[#30382C] transition-colors hover:border-[#BBC7B4] hover:bg-[#F6F8F4] disabled:opacity-50 dark:border-[#303B30] dark:bg-[#171D17] dark:text-[#E1E9DC] dark:hover:border-[#4B5A49] dark:hover:bg-[#1D271D]"
                                        >
                                            <FcGoogle aria-hidden="true" className="text-[15px]" />
                                            Google
                                        </button>
                                    )}
                                </div>

                                <div className="my-5 flex items-center gap-3">
                                    <span className="h-px flex-1 bg-[#E6EBE2] dark:bg-[#293229]" />
                                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#9AA293] dark:text-[#748071]">
                                        or use email
                                    </span>
                                    <span className="h-px flex-1 bg-[#E6EBE2] dark:bg-[#293229]" />
                                </div>
                            </>
                        )}

                        {isReset && isResetComplete ? (
                            <div
                                role="status"
                                className="rounded-lg border border-[#CFE0C6] bg-[#F0F7EB] px-3.5 py-3 text-[12px] leading-5 text-[#49663C] dark:border-[#365336] dark:bg-[#162216] dark:text-[#B9D5A8]"
                            >
                                {message}
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-3.5">
                            {isRegister && (
                                <Field
                                    label="Your name"
                                    icon={FiUser}
                                    type="text"
                                    name="name"
                                    autoComplete="name"
                                    placeholder="Your name"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    required
                                    minLength={2}
                                    maxLength={80}
                                />
                            )}

                            {!isReset && (
                                <Field
                                    label="Email address"
                                    icon={FiMail}
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    required
                                    maxLength={320}
                                />
                            )}

                            {(isLogin || isRegister || isReset) && (
                                <Field
                                    label={isLogin ? "Password" : "Create password"}
                                    icon={FiLock}
                                    type={passwordVisible ? "text" : "password"}
                                    name="password"
                                    autoComplete={isLogin ? "current-password" : "new-password"}
                                    placeholder={isLogin ? "Your password" : "At least 12 characters"}
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    trailing={
                                        <PasswordVisibilityToggle
                                            visible={passwordVisible}
                                            onToggle={() => setPasswordVisible((visible) => !visible)}
                                            label="password"
                                        />
                                    }
                                    required
                                    minLength={12}
                                    maxLength={128}
                                />
                            )}

                            {(isRegister || isReset) && password.length > 0 && (
                                <div
                                    className="space-y-2 rounded-lg border border-[#E5EAE1] bg-[#F5F7F2] px-3 py-2.5 dark:border-[#293329] dark:bg-[#151C15]"
                                    aria-live="polite"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-[10px] font-medium text-[#788273] dark:text-[#A1AC9A]">
                                            Password strength
                                        </span>
                                        <span className={"text-[10px] font-semibold " + passwordStrengthText}>
                                            {passwordFeedback.label}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-5 gap-1">
                                        {passwordFeedback.checks.map((check, index) => (
                                            <span
                                                key={check.id}
                                                className={[
                                                    "h-1 rounded-full transition-colors duration-150",
                                                    index < passwordFeedback.score
                                                        ? passwordStrengthFill
                                                        : "bg-[#DDE3D8] dark:bg-[#303A30]",
                                                ].join(" ")}
                                            />
                                        ))}
                                    </div>

                                    <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                                        {passwordFeedback.checks.map((check) => (
                                            <span
                                                key={check.id}
                                                className={[
                                                    "flex items-center gap-1.5 text-[9.5px]",
                                                    check.passed
                                                        ? "text-[#648443] dark:text-[#B5D18D]"
                                                        : "text-[#929B8B] dark:text-[#788475]",
                                                ].join(" ")}
                                            >
                                                <FiCheckCircle
                                                    aria-hidden="true"
                                                    className="shrink-0 text-[10px]"
                                                />
                                                {check.label}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {(isRegister || isReset) && (
                                <>
                                    <Field
                                        label="Confirm password"
                                        icon={FiLock}
                                        type={confirmPasswordVisible ? "text" : "password"}
                                        name="confirmPassword"
                                        autoComplete="new-password"
                                        placeholder="Enter your password again"
                                        value={confirmPassword}
                                        onChange={(event) => setConfirmPassword(event.target.value)}
                                        trailing={
                                            <PasswordVisibilityToggle
                                                visible={confirmPasswordVisible}
                                                onToggle={() => setConfirmPasswordVisible((visible) => !visible)}
                                                label="confirm password"
                                            />
                                        }
                                        required
                                        minLength={12}
                                        maxLength={128}
                                    />

                                    {confirmPassword.length > 0 && (
                                        <p
                                            role="status"
                                            className={[
                                                "-mt-1 text-[10px]",
                                                passwordsMatch
                                                    ? "text-[#648443] dark:text-[#B5D18D]"
                                                    : "text-[#B96558] dark:text-[#DB958A]",
                                            ].join(" ")}
                                        >
                                            {passwordsMatch
                                                ? "Passwords match."
                                                : "Passwords do not match."}
                                        </p>
                                    )}
                                </>
                            )}

                            {error && (
                                <p
                                    role="alert"
                                    className="rounded-lg border border-[#E8CFCB] bg-[#FBF1EF] px-3 py-2.5 text-[11.5px] leading-5 text-[#A04D42] dark:border-[#57342F] dark:bg-[#261714] dark:text-[#E2A49B]"
                                >
                                    {error}
                                </p>
                            )}

                            {message && (
                                <p
                                    role="status"
                                    className="rounded-lg border border-[#CFE0C6] bg-[#F0F7EB] px-3 py-2.5 text-[11.5px] leading-5 text-[#49663C] dark:border-[#365336] dark:bg-[#162216] dark:text-[#B9D5A8]"
                                >
                                    {message}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={
                                    isSubmitting ||
                                    ((isRegister || isReset) &&
                                        (
                                            password.length < 12 ||
                                            !passwordsMatch
                                        ))
                                }
                                className="group flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#9DBA2E] bg-brand-lime px-4 text-[12px] font-semibold text-[#1D2514] shadow-[0_2px_8px_rgba(94,129,24,0.13)] transition-[transform,box-shadow,background-color] duration-150 hover:-translate-y-px hover:bg-[#B9D94A] hover:shadow-[0_5px_14px_rgba(94,129,24,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFBF8] disabled:cursor-not-allowed disabled:opacity-60 dark:focus-visible:ring-offset-[#101510]"
                            >
                                {isSubmitting
                                    ? "Please wait..."
                                    : isLogin
                                        ? "Sign in to ClassFuse"
                                        : isRegister
                                            ? "Create account"
                                            : isForgot
                                                ? "Send reset link"
                                                : "Update password"}

                                {!isSubmitting && (
                                    <FiArrowRight
                                        aria-hidden="true"
                                        className="text-[14px] transition-transform duration-150 group-hover:translate-x-0.5"
                                    />
                                )}
                            </button>
                        </form>
                        )}

                        {isLogin && (
                            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                                <button
                                    type="button"
                                    onClick={() => onModeChange("forgot")}
                                    className="text-[#728067] underline decoration-[#BCC8B4] underline-offset-4 transition-colors hover:text-[#405C32] dark:text-[#A3B197] dark:decoration-[#46533F] dark:hover:text-[#C5D7B6]"
                                >
                                    Forgot password?
                                </button>

                                <button
                                    type="button"
                                    onClick={handleResendVerification}
                                    disabled={isSubmitting}
                                    className="text-[#728067] underline decoration-[#BCC8B4] underline-offset-4 transition-colors hover:text-[#405C32] disabled:opacity-50 dark:text-[#A3B197] dark:decoration-[#46533F] dark:hover:text-[#C5D7B6]"
                                >
                                    Resend verification
                                </button>
                            </div>
                        )}

                        {(isLogin || isRegister) && (
                            <p className="mt-5 border-t border-[#E8ECE5] pt-4 text-center text-[11.5px] text-[#7C8577] dark:border-[#293229] dark:text-[#9AA494]">
                                {isLogin ? "New to ClassFuse?" : "Already have an account?"}

                                {" "}

                                <button
                                    type="button"
                                    onClick={() => onModeChange(isLogin ? "register" : "login")}
                                    className="font-semibold text-[#587A38] underline decoration-[#AFC58F] underline-offset-4 transition-colors hover:text-[#344F22] dark:text-[#B6D18F] dark:decoration-[#596E42] dark:hover:text-[#D1E6B0]"
                                >
                                    {isLogin ? "Create an account" : "Sign in"}
                                </button>
                            </p>
                        )}

                        {(isForgot || isReset) && (
                            <p className="mt-5 border-t border-[#E8ECE5] pt-4 text-center text-[11.5px] text-[#7C8577] dark:border-[#293229] dark:text-[#9AA494]">
                                Remember your password?

                                {" "}

                                <button
                                    type="button"
                                    onClick={() => onModeChange("login")}
                                    className="font-semibold text-[#587A38] underline decoration-[#AFC58F] underline-offset-4 dark:text-[#B6D18F] dark:decoration-[#596E42]"
                                >
                                    Back to sign in
                                </button>
                            </p>
                        )}

                    </div>
                </motion.section>
            </motion.div>
        </AnimatePresence>
    );
}
