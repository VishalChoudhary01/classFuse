import { Resend } from "resend";

function getEmailConfiguration() {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.AUTH_EMAIL_FROM;
    const baseUrl = process.env.APP_BASE_URL;

    if (!apiKey || !from || !baseUrl) {
        throw new Error(
            "Configure RESEND_API_KEY, AUTH_EMAIL_FROM, and APP_BASE_URL."
        );
    }

    const parsedBaseUrl = new URL(baseUrl);

    if (
        process.env.NODE_ENV === "production" &&
        parsedBaseUrl.protocol !== "https:"
    ) {
        throw new Error("APP_BASE_URL must use HTTPS in production.");
    }

    return {
        resend: new Resend(apiKey),
        from,
        baseUrl: parsedBaseUrl.origin,
    };
}

function escapeHtml(value) {
    return String(value || "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

export async function sendVerificationEmail({
    email,
    name,
    token,
}) {
    const { resend, from, baseUrl } = getEmailConfiguration();
    const verificationUrl = new URL(
        "/api/auth/verify-email",
        baseUrl
    );

    verificationUrl.searchParams.set("token", token);

    const safeName = escapeHtml(name || "there");
    const greeting = "Hi " + (name || "there") + ",";
    const html = [
        "<p>Hi " + safeName + ",</p>",
        "<p>Verify your email address to activate your ClassFuse workspace.</p>",
        '<p><a href="' + verificationUrl.toString() + '">Verify email address</a></p>',
        "<p>This link expires in 30 minutes. If you did not create this account, you can ignore this email.</p>",
    ].join("");

    const result = await resend.emails.send({
        from,
        to: email,
        subject: "Verify your ClassFuse email",
        text: [
            greeting,
            "",
            "Verify your email address to activate your ClassFuse workspace:",
            verificationUrl.toString(),
            "",
            "This link expires in 30 minutes. If you did not create this account, you can ignore this email.",
        ].join("\n"),
        html,
    });

    if (result.error) {
        throw new Error("Verification email could not be delivered.");
    }
}


export async function sendPasswordResetEmail({
    email,
    name,
    token,
}) {
    const { resend, from, baseUrl } = getEmailConfiguration();
    const resetUrl = new URL("/", baseUrl);

    resetUrl.searchParams.set("auth", "reset");
    resetUrl.searchParams.set("token", token);

    const safeName = escapeHtml(name || "there");
    const greeting = "Hi " + (name || "there") + ",";
    const html = [
        "<p>Hi " + safeName + ",</p>",
        "<p>A request was made to reset your ClassFuse password.</p>",
        '<p><a href="' + resetUrl.toString() + '">Reset password</a></p>',
        "<p>This link expires in 20 minutes. If you did not request a reset, you can ignore this email.</p>",
    ].join("");

    const result = await resend.emails.send({
        from,
        to: email,
        subject: "Reset your ClassFuse password",
        text: [
            greeting,
            "",
            "Reset your ClassFuse password using this link:",
            resetUrl.toString(),
            "",
            "This link expires in 20 minutes. If you did not request a reset, you can ignore this email.",
        ].join("\n"),
        html,
    });

    if (result.error) {
        throw new Error("Password reset email could not be delivered.");
    }
}
