"use client";

import { LayersIcon, SettingsIcon } from "@animateicons/react/lucide";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import AnimatedBreadcrumbs from "@/app/components/layout/AnimatedBreadcrumbs";
import { signIn } from "next-auth/react";
import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import {
  FiCheck,
  FiLink2,
  FiMail,
  FiShield,
} from "react-icons/fi";

const pageTransition = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  },
};

const listTransition = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.06 } },
};

const rowTransition = {
  hidden: { opacity: 0, y: 7 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
  },
};

function getInitials(name, email) {
  const source = name?.trim() || email?.trim() || "C";
  const words = source.split(/[\s@._-]+/).filter(Boolean);

  return words.length > 1
    ? `${words[0][0]}${words[1][0]}`.toUpperCase()
    : source.slice(0, 2).toUpperCase();
}

function FeedbackMessage({ type, children }) {
  const isError = type === "error";

  return (
    <motion.div
      initial={{ opacity: 0, y: 5, height: 0 }}
      animate={{ opacity: 1, y: 0, height: "auto" }}
      exit={{ opacity: 0, y: -4, height: 0 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="overflow-hidden"
    >
      <div
        role={isError ? "alert" : undefined}
        aria-live={isError ? "assertive" : "polite"}
        className={
          isError
            ? "rounded-lg border border-[#E8CFCB] bg-[#FBF1EF] px-3.5 py-3 text-[11px] leading-5 text-[#A04D42] dark:border-[#57342F] dark:bg-[#261714] dark:text-[#E2A49B]"
            : "rounded-lg border border-[#CFE0C6] bg-[#F0F7EB] px-3.5 py-3 text-[11px] leading-5 text-[#49663C] dark:border-[#365336] dark:bg-[#162216] dark:text-[#B9D5A8]"
        }
      >
        {children}
      </div>
    </motion.div>
  );
}

function ProviderCard({
  provider,
  title,
  description,
  connected,
  onConnect,
  busy,
}) {
  const Icon =
    provider === "github"
      ? FaGithub
      : provider === "google"
        ? FcGoogle
        : FiMail;

  return (
    <motion.section
      variants={rowTransition}
      className="flex min-w-0 flex-col gap-3 rounded-xl border border-[#E0E6DC] bg-white/75 p-4 dark:border-[#2C362C] dark:bg-[#131A13] sm:flex-row sm:items-center sm:justify-between sm:gap-5"
    >
      <div className="flex min-w-0 items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E0E6DC] bg-[#F6F8F3] text-[#45533D] dark:border-[#344034] dark:bg-[#1A231A] dark:text-[#D8E6CF]">
          <Icon className="text-[17px]" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-[13px] font-semibold text-[#293126] dark:text-[#E5ECE1]">
              {title}
            </h3>
            {connected && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#CFE0C6] bg-[#F0F7EB] px-2 py-0.5 text-[9px] font-semibold text-[#587A3D] dark:border-[#3A5235] dark:bg-[#182418] dark:text-[#B8D399]">
                <FiCheck aria-hidden="true" />
                Connected
              </span>
            )}
          </div>

          <p className="mt-1 break-words text-[11px] leading-5 text-[#788273] dark:text-[#9DA997]">
            {description}
          </p>
        </div>
      </div>

      {connected ? (
        <span className="inline-flex h-9 w-fit shrink-0 items-center gap-2 self-start rounded-lg border border-[#DDE5D7] px-3.5 text-[10px] font-medium text-[#6C7D60] dark:border-[#344034] dark:text-[#B0C49E] sm:self-auto">
          <FiShield aria-hidden="true" />
          Active
        </span>
      ) : onConnect ? (
        <button
          type="button"
          onClick={onConnect}
          disabled={busy}
          className="inline-flex h-9 w-fit shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-[#A8C83A] bg-brand-lime px-3.5 text-[11px] font-semibold text-[#202816] transition-colors duration-150 hover:bg-[#C0E34C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91C826] focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-wait disabled:opacity-60 dark:focus-visible:ring-offset-[#131A13] sm:self-auto"
        >
          <FiLink2 aria-hidden="true" />
          {busy ? "Connecting..." : `Connect ${title}`}
        </button>
      ) : null}
    </motion.section>
  );
}

export default function AccountsClient({
  user,
  linkedProviders,
  availableProviders,
  hasPassword,
}) {
  const [connectingProvider, setConnectingProvider] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const connected = new Set(linkedProviders);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const authError = params.get("error");

    if (
      authError === "OAuthAccountNotLinked" ||
      authError === "AccountNotLinked"
    ) {
      setError(
        "This provider is already connected to another ClassFuse account. Sign in to that account to use it.",
      );
    } else if (authError === "AccessDenied") {
      setError("The provider did not approve this connection.");
    } else if (authError) {
      setError(
        "The provider connection could not be completed. Please try again.",
      );
    } else if (params.get("linked") === "1") {
      setNotice("Your sign-in method has been connected.");
    }
  }, []);

  const connectProvider = async (provider) => {
    if (connectingProvider) return;

    setError("");
    setNotice("");
    setConnectingProvider(provider);

    try {
      await signIn(provider, {
        callbackUrl: "/settings/accounts?linked=1",
      });
    } catch {
      setError("We couldn't start the provider connection. Please try again.");
      setConnectingProvider("");
    }
  };

  const providers = [
    {
      provider: "email",
      title: "Email and password",
      description: user.email || "Password-based sign-in",
      connected: hasPassword,
      visible: hasPassword,
    },
    {
      provider: "github",
      title: "GitHub",
      description: "Sign in to ClassFuse with your GitHub account.",
      connected: connected.has("github"),
      visible: connected.has("github") || availableProviders.github,
      onConnect: () => connectProvider("github"),
    },
    {
      provider: "google",
      title: "Google",
      description: "Sign in to ClassFuse with your Google account.",
      connected: connected.has("google"),
      visible: connected.has("google") || availableProviders.google,
      onConnect: () => connectProvider("google"),
    },
  ].filter((provider) => provider.visible);

  return (
    <MotionConfig reducedMotion="user">
      <motion.main
        variants={pageTransition}
        initial="hidden"
        animate="visible"
        className="mx-auto min-h-[calc(100vh-80px)] w-full max-w-[880px] px-4 pb-20 pt-8 sm:px-6 sm:pt-10 lg:px-8"
      >
        <div className="mb-7">
          <AnimatedBreadcrumbs
            className="mb-5"
            items={[
              { href: "/tool", label: "Workspace", Icon: LayersIcon },
              { label: "Account settings", Icon: SettingsIcon, active: true },
            ]}
          />

          <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#8A9584] dark:text-[#879482]">
            ACCOUNT
          </p>
          <h1 className="mt-2 text-[27px] font-semibold tracking-[-0.045em] text-[#20261E] dark:text-[#EDF2E9]">
            Your account
          </h1>
          <p className="mt-2 max-w-xl text-[12px] leading-5 text-[#788273] dark:text-[#9DA997]">
            Manage your account details and the ways you sign in to ClassFuse.
          </p>
        </div>

        <div className="space-y-7">
          <motion.section
            variants={rowTransition}
            initial="hidden"
            animate="visible"
            className="flex min-w-0 items-center gap-3.5 rounded-xl border border-[#E0E6DC] bg-[#F7F9F4] p-4 dark:border-[#2C362C] dark:bg-[#121912] sm:p-5"
            aria-labelledby="account-profile-heading"
          >
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D5E1CC] bg-[#EAF1E3] text-[14px] font-semibold tracking-wide text-[#526B3F] dark:border-[#3A4A35] dark:bg-[#202B1D] dark:text-[#C7DDAF]"
              aria-hidden="true"
            >
              {getInitials(user.name, user.email)}
            </div>
            <div className="min-w-0">
              <h2
                id="account-profile-heading"
                className="text-[13px] font-semibold text-[#293126] dark:text-[#E5ECE1]"
              >
                {user.name?.trim() || "ClassFuse member"}
              </h2>
              <p className="mt-1 break-all text-[11px] leading-5 text-[#788273] dark:text-[#9DA997]">
                {user.email || "No email address available"}
              </p>
            </div>
          </motion.section>

          <section aria-labelledby="sign-in-methods-heading">
            <div className="mb-3">
              <h2
                id="sign-in-methods-heading"
                className="text-[13px] font-semibold text-[#30382D] dark:text-[#E0E9DA]"
              >
                Sign-in methods
              </h2>
              <p className="mt-1 text-[10.5px] leading-5 text-[#879181] dark:text-[#8F9B8B]">
                Connect another method to make signing in to this account easier.
              </p>
            </div>

            <motion.div
              variants={listTransition}
              initial="hidden"
              animate="visible"
              className="space-y-3"
            >
              {providers.map((provider) => (
                <ProviderCard
                  key={provider.provider}
                  {...provider}
                  busy={connectingProvider === provider.provider}
                />
              ))}
            </motion.div>
          </section>

          <div className="space-y-2.5">
            <AnimatePresence mode="wait">
              {error && (
                <FeedbackMessage key="error" type="error">
                  {error}
                </FeedbackMessage>
              )}
              {notice && (
                <FeedbackMessage key="notice" type="notice">
                  {notice}
                </FeedbackMessage>
              )}
            </AnimatePresence>
          </div>

          <p className="flex items-start gap-2 border-t border-[#E3E9DF] pt-4 text-[10.5px] leading-5 text-[#879181] dark:border-[#2A342A] dark:text-[#879483]">
            <FiShield
              className="mt-0.5 shrink-0 text-[#6C8752] dark:text-[#B8D399]"
              aria-hidden="true"
            />
            <span>
              Connect sign-in methods only while signed in to your account.
              ClassFuse does not merge accounts just because their email
              addresses match.
            </span>
          </p>
        </div>
      </motion.main>
    </MotionConfig>
  );
}
