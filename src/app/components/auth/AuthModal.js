"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import {
  FiAlertCircle,
  FiArrowRight,
  FiCheckCircle,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiUser,
  FiX,
} from "react-icons/fi";

import {
  CTA_BUTTON_BASE_CLASSES,
  CTA_BUTTON_GLOW_CLASS,
  CTA_BUTTON_PRIMARY_CLASSES,
} from "@/app/components/UI/ctaButtonStyles.js";
import Logo from "@/app/components/UI/Logo";
import PasswordField from "@/app/components/auth/PasswordField";

function getProviderErrorMessage(error) {
  if (error === "OAuthAccountNotLinked") {
    return "This GitHub account is not linked yet. Sign in with your existing method, then connect GitHub from Account settings.";
  }

  if (error === "AccessDenied") {
    return "The provider did not approve this sign-in. Please try again.";
  }

  return error ? "We couldn't complete that sign-in. Please try again." : "";
}

function Field({ label, icon: Icon, trailing, ...props }) {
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

function PasswordVisibilityToggle({ visible, onToggle, label }) {
  const Icon = visible ? FiEyeOff : FiEye;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={visible ? `Hide ${label}` : `Show ${label}`}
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
  const shouldReduceMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isResetComplete, setIsResetComplete] = useState(false);
  const [isRegistrationAccepted, setIsRegistrationAccepted] = useState(false);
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
    if (!mode) return;

    clearFeedback();
    setPassword("");
    setConfirmPassword("");
    setConfirmPasswordVisible(false);
    setIsResetComplete(false);
    setIsRegistrationAccepted(false);
  }, [mode, clearFeedback]);
  useEffect(() => {
    if (!mode) {
      return undefined;
    }

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = window.requestAnimationFrame(() => {
      dialogRef.current?.querySelector("input")?.focus();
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
          "button:not([disabled]), input:not([disabled]), a[href]",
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
      } else if (!event.shiftKey && document.activeElement === last) {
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
        "The sign-in provider is temporarily unavailable. Please try again.",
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
            "Email or password is incorrect. Check your details and try again.",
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
        setError(result.error || "Something went wrong. Please try again.");
        setIsSubmitting(false);
        return;
      }

      if (mode === "register") {
        setMessage("");
        setPassword("");
        setConfirmPassword("");
        setIsRegistrationAccepted(true);
        setIsSubmitting(false);
      } else if (mode === "forgot") {
        setMessage(
          "If an account matches that email, password reset instructions will be sent.",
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
        "We couldn't reach ClassFuse. Check your connection and try again.",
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
      const response = await fetch("/api/auth/resend-verification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(
          result.error ||
            "Verification email could not be sent. Try again later.",
        );
      } else if (Number.isFinite(result.retryAfter) && result.retryAfter > 0) {
        const waitMinutes = Math.max(1, Math.ceil(result.retryAfter / 60));
        setMessage(
          `Please wait ${waitMinutes} minute${waitMinutes === 1 ? "" : "s"} before requesting another link. If this address still needs verification, try again after that.`,
        );
      } else {
        setMessage(
          "If this address still needs verification, a fresh link will be sent. Check your inbox and Spam folder.",
        );
      }
    } catch {
      setError("We couldn't send the verification email right now.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isLogin = mode === "login";
  const hasOAuthProviders = oauthProviders.github || oauthProviders.google;
  const hasBothOAuthProviders = oauthProviders.github && oauthProviders.google;
  const isRegister = mode === "register";
  const isForgot = mode === "forgot";
  const isReset = mode === "reset";
  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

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
                That verification link is invalid or expired. Request a fresh
                one below.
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

            {isRegister && isRegistrationAccepted ? (
              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0.08 : 0.18, ease: "easeOut" }}
                className="space-y-4"
              >
                <div className="flex items-start gap-2.5">
                  <FiMail
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[16px] text-[#648443] dark:text-[#B5D18D]"
                  />
                  <div className="min-w-0 space-y-1">
                    <p className="text-[13px] font-semibold text-[#30382D] dark:text-[#E0E9DA]">
                      Continue with your email
                    </p>
                    <p className="text-[11px] leading-[1.6] text-[#788273] dark:text-[#A1AC9A]">
                      Your request has been received. For a new account, check your inbox for the verification link. If you already have a ClassFuse account, sign in instead.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onModeChange("login")}
                    className="group relative inline-flex h-10 flex-1 items-center justify-center gap-2 overflow-hidden rounded-lg bg-brand-lime px-4 text-[11.5px] font-semibold text-[#202816] transition-colors hover:bg-[#C0E34C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91C826] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#101510]"
                  >
                    <span
                      aria-hidden="true"
                      className={CTA_BUTTON_GLOW_CLASS}
                    />
                    <span className="relative z-10">Sign in</span>
                    <FiArrowRight
                      aria-hidden="true"
                      className="relative z-10 text-[13px]"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={handleResendVerification}
                    disabled={isSubmitting}
                    className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg border border-[#DCE2D8] bg-white px-3 text-[11px] font-semibold text-[#45533D] transition-colors hover:border-[#BBC7B4] hover:bg-[#F6F8F4] disabled:cursor-wait disabled:opacity-50 dark:border-[#303B30] dark:bg-[#171D17] dark:text-[#D8E6CF] dark:hover:border-[#4B5A49] dark:hover:bg-[#1D271D]"
                  >
                    <FiMail aria-hidden="true" className="text-[13px]" />
                    {isSubmitting ? "Sending..." : "Resend verification"}
                  </button>
                </div>

                <AnimatePresence initial={false} mode="wait">
                  {(error || message) && (
                    <motion.div
                      key={error ? "registration-error" : "registration-message"}
                      initial={{
                        opacity: 0,
                        height: 0,
                        y: shouldReduceMotion ? 0 : 3,
                      }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{
                        opacity: 0,
                        height: 0,
                        y: shouldReduceMotion ? 0 : -2,
                      }}
                      transition={{
                        duration: shouldReduceMotion ? 0.08 : 0.16,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex min-w-0 items-start gap-2 overflow-hidden text-[11px] leading-[1.5]"
                    >
                      {error ? (
                        <>
                          <FiAlertCircle
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-[13px] text-[#B96558] dark:text-[#E2A49B]"
                          />
                          <p role="alert" className="min-w-0 text-[#A04D42] dark:text-[#E2A49B]">
                            {error}
                          </p>
                        </>
                      ) : (
                        <>
                          <FiCheckCircle
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-[13px] text-[#648443] dark:text-[#B9D5A8]"
                          />
                          <p role="status" aria-live="polite" className="min-w-0 text-[#49663C] dark:text-[#B9D5A8]">
                            {message}
                          </p>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
                <p className="text-[10px] leading-4 text-[#929B8B] dark:text-[#879483]">
                  Open the verification email to confirm your address. The link will return you to sign in.
                </p>
              </motion.div>
            ) : isReset && isResetComplete
              ? <output
                  aria-live="polite"
                  className="block rounded-lg border border-[#CFE0C6] bg-[#F0F7EB] px-3.5 py-3 text-[12px] leading-5 text-[#49663C] dark:border-[#365336] dark:bg-[#162216] dark:text-[#B9D5A8]"
                >
                  {message}
                </output>
              : <form onSubmit={handleSubmit} className="space-y-3.5">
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

                  {(isLogin || isRegister || isReset) &&
                    (isLogin ? (
                      <Field
                        label="Password"
                        icon={FiLock}
                        type="password"
                        name="password"
                        autoComplete="current-password"
                        placeholder="Your password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                        maxLength={128}
                      />
                    ) : (
                      <PasswordField
                        label={isReset ? "New password" : "Create password"}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        disabled={isSubmitting || isResetComplete}
                      />
                    ))}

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
                        onChange={(event) =>
                          setConfirmPassword(event.target.value)
                        }
                        trailing={
                          <PasswordVisibilityToggle
                            visible={confirmPasswordVisible}
                            onToggle={() =>
                              setConfirmPasswordVisible((visible) => !visible)
                            }
                            label="confirm password"
                          />
                        }
                        required
                        minLength={8}
                        maxLength={128}
                      />

                      {confirmPassword.length > 0 && (
                        <output
                          aria-live="polite"
                          className={[
                            "block -mt-1 text-[10px]",
                            passwordsMatch
                              ? "text-[#648443] dark:text-[#B5D18D]"
                              : "text-[#B96558] dark:text-[#DB958A]",
                          ].join(" ")}
                        >
                          {passwordsMatch
                            ? "Passwords match."
                            : "Passwords do not match."}
                        </output>
                      )}
                    </>
                  )}

                  <AnimatePresence initial={false} mode="wait">
                    {(error || message) && (
                      <motion.div
                        key={error ? "auth-error" : "auth-message"}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, height: 0, y: 3 }
                        }
                        animate={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 1, height: "auto", y: 0 }
                        }
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, height: 0, y: -2 }
                        }
                        transition={{
                          duration: shouldReduceMotion ? 0.08 : 0.16,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex min-w-0 items-start gap-2 overflow-hidden text-[11px] leading-[1.5]"
                      >
                        {error ? (
                          <>
                            <FiAlertCircle
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[13px] text-[#B96558] dark:text-[#E2A49B]"
                            />
                            <p
                              role="alert"
                              className="min-w-0 text-[#A04D42] dark:text-[#E2A49B]"
                            >
                              {error}
                            </p>
                          </>
                        ) : (
                          <>
                            <FiCheckCircle
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[13px] text-[#648443] dark:text-[#B9D5A8]"
                            />
                            <p
                              role="status"
                              aria-live="polite"
                              className="min-w-0 text-[#49663C] dark:text-[#B9D5A8]"
                            >
                              {message}
                            </p>
                          </>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={
                      isSubmitting ||
                      ((isRegister || isReset) &&
                        (password.length < 8 || !passwordsMatch))
                    }
                    className={`${CTA_BUTTON_BASE_CLASSES} h-11 w-full px-4 text-[12px] ${CTA_BUTTON_PRIMARY_CLASSES} disabled:cursor-not-allowed disabled:opacity-60`}
                  >
                    <span
                      aria-hidden="true"
                      className={CTA_BUTTON_GLOW_CLASS}
                    />
                    <span className="relative z-10">
                      {isSubmitting
                        ? "Please wait..."
                        : isLogin
                          ? "Sign in to ClassFuse"
                          : isRegister
                            ? "Create account"
                            : isForgot
                              ? "Send reset link"
                              : "Update password"}
                    </span>

                    {!isSubmitting && (
                      <FiArrowRight
                        aria-hidden="true"
                        className="relative z-10 text-[14px] transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    )}
                  </button>
                </form>}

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
                  {isSubmitting ? "Sending..." : "Resend verification"}
                </button>
              </div>
            )}

            {(isLogin || isRegister) && (
              <p className="mt-5 border-t border-[#E8ECE5] pt-4 text-center text-[11.5px] text-[#7C8577] dark:border-[#293229] dark:text-[#9AA494]">
                {isLogin ? "New to ClassFuse?" : "Already have an account?"}{" "}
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
                Remember your password?{" "}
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
