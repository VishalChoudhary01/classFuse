"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import {
    FiArrowLeft,
    FiCheck,
    FiInfo,
    FiLink2,
    FiMail,
    FiShield,
} from "react-icons/fi";

function ProviderCard({
    provider,
    title,
    description,
    available,
    connected,
    onConnect,
    busy,
}) {
    const Icon = provider === "github"
        ? FaGithub
        : provider === "google"
            ? FcGoogle
            : FiMail;

    return (
        <section className="flex flex-col gap-4 rounded-xl border border-[#E0E6DC] bg-white/75 p-4 dark:border-[#2C362C] dark:bg-[#131A13] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E0E6DC] bg-[#F6F8F3] text-[#45533D] dark:border-[#344034] dark:bg-[#1A231A] dark:text-[#D8E6CF]">
                    <Icon className="text-[17px]" aria-hidden="true" />
                </span>

                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[13px] font-semibold text-[#293126] dark:text-[#E5ECE1]">
                            {title}
                        </h3>
                        {connected ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#CFE0C6] bg-[#F0F7EB] px-2 py-0.5 text-[9px] font-semibold text-[#587A3D] dark:border-[#3A5235] dark:bg-[#182418] dark:text-[#B8D399]">
                                <FiCheck aria-hidden="true" />
                                Connected
                            </span>
                        ) : available ? (
                            <span className="rounded-full border border-[#E0E6DC] bg-[#F6F8F3] px-2 py-0.5 text-[9px] font-medium text-[#7D8776] dark:border-[#344034] dark:bg-[#1A231A] dark:text-[#9DAA96]">
                                Not connected
                            </span>
                        ) : (
                            <span className="rounded-full border border-[#E8E1D2] bg-[#FAF6EC] px-2 py-0.5 text-[9px] font-medium text-[#987A42] dark:border-[#4C412D] dark:bg-[#241F15] dark:text-[#D6BD84]">
                                Not configured
                            </span>
                        )}
                    </div>

                    <p className="mt-1 max-w-xl text-[11px] leading-5 text-[#788273] dark:text-[#9DA997]">
                        {description}
                    </p>
                </div>
            </div>

            {!connected && available && onConnect && (
                <button
                    type="button"
                    onClick={onConnect}
                    disabled={busy}
                    className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#A8C83A] bg-brand-lime px-3.5 text-[11px] font-semibold text-[#202816] transition-colors hover:bg-[#C0E34C] disabled:cursor-wait disabled:opacity-60"
                >
                    <FiLink2 aria-hidden="true" />
                    {busy ? "Connecting..." : "Connect " + title}
                </button>
            )}

            {connected && (
                <span className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-[#DDE5D7] px-3.5 text-[10px] font-medium text-[#6C7D60] dark:border-[#344034] dark:text-[#B0C49E]">
                    <FiShield aria-hidden="true" />
                    Active
                </span>
            )}
        </section>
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

        if (authError === "OAuthAccountNotLinked" || authError === "AccountNotLinked") {
            setError(
                "This provider is already connected to another ClassFuse account. Sign in to that account to use it."
            );
        } else if (authError === "AccessDenied") {
            setError("The provider did not approve this connection.");
        } else if (authError) {
            setError("The provider connection could not be completed. Please try again.");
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
            setError(
                "We couldn't start the provider connection. Please try again."
            );
            setConnectingProvider("");
        }
    };

    return (
        <main className="mx-auto min-h-[calc(100vh-80px)] w-full max-w-[1040px] px-4 pb-20 pt-12 sm:px-6 lg:px-8">
            <div className="mb-7">
                <Link
                    href="/tool"
                    className="mb-5 inline-flex items-center gap-2 text-[11px] text-[#788273] transition-colors hover:text-[#3E5631] dark:text-[#9DA997] dark:hover:text-[#C6DDB3]"
                >
                    <FiArrowLeft aria-hidden="true" />
                    Back to workspace
                </Link>

                <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#8A9584] dark:text-[#879482]">
                    ACCOUNT
                </p>
                <h1 className="mt-2 text-[27px] font-semibold tracking-[-0.045em] text-[#20261E] dark:text-[#EDF2E9]">
                    Account settings
                </h1>
                <p className="mt-2 max-w-xl text-[12px] leading-5 text-[#788273] dark:text-[#9DA997]">
                    Manage the sign-in methods connected to your ClassFuse account.
                </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
                <div className="space-y-3">
                    <div className="mb-4">
                        <h2 className="text-[13px] font-semibold text-[#30382D] dark:text-[#E0E9DA]">
                            Connected sign-in methods
                        </h2>
                        <p className="mt-1 text-[10.5px] text-[#879181] dark:text-[#8F9B8B]">
                            Connect another provider while signed in to link it to this account.
                        </p>
                    </div>

                    <ProviderCard
                        provider="email"
                        title="Email and password"
                        description={user.email || "Password-based sign-in"}
                        available={hasPassword}
                        connected={hasPassword}
                    />

                    <ProviderCard
                        provider="github"
                        title="GitHub"
                        description="Use your GitHub account to sign in to this same ClassFuse workspace."
                        available={availableProviders.github}
                        connected={connected.has("github")}
                        onConnect={() => connectProvider("github")}
                        busy={connectingProvider === "github"}
                    />

                    <ProviderCard
                        provider="google"
                        title="Google"
                        description="Connect Google sign-in when Google OAuth is configured for ClassFuse."
                        available={availableProviders.google}
                        connected={connected.has("google")}
                        onConnect={() => connectProvider("google")}
                        busy={connectingProvider === "google"}
                    />

                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg border border-[#E8CFCB] bg-[#FBF1EF] px-3 py-2.5 text-[11px] leading-5 text-[#A04D42] dark:border-[#57342F] dark:bg-[#261714] dark:text-[#E2A49B]"
                        >
                            {error}
                        </p>
                    )}

                    {notice && (
                        <p
                            role="status"
                            className="rounded-lg border border-[#CFE0C6] bg-[#F0F7EB] px-3 py-2.5 text-[11px] leading-5 text-[#49663C] dark:border-[#365336] dark:bg-[#162216] dark:text-[#B9D5A8]"
                        >
                            {notice}
                        </p>
                    )}
                </div>

                <aside className="h-fit rounded-xl border border-[#E0E6DC] bg-[#F7F9F4] p-4 dark:border-[#2C362C] dark:bg-[#121912]">
                    <div className="flex items-center gap-2 text-[#59743F] dark:text-[#B8D399]">
                        <FiShield aria-hidden="true" className="text-[15px]" />
                        <h2 className="text-[11px] font-semibold">
                            Linking is protected
                        </h2>
                    </div>
                    <p className="mt-2 text-[10.5px] leading-5 text-[#788273] dark:text-[#9DA997]">
                        Only connect providers from this signed-in settings page. ClassFuse links the provider to your current account instead of merging accounts just because their email addresses match.
                    </p>
                    <div className="mt-4 flex items-start gap-2 border-t border-[#E2E8DE] pt-3 text-[10px] leading-5 text-[#899382] dark:border-[#2A342A] dark:text-[#879483]">
                        <FiInfo className="mt-0.5 shrink-0" aria-hidden="true" />
                        <span>Never share your provider password or verification codes.</span>
                    </div>
                </aside>
            </div>
        </main>
    );
}
