import nodemailer from "nodemailer";

const globalForEmail = globalThis;

function getEmailConfiguration() {
  const user = process.env.GMAIL_SMTP_USER?.trim();
  const password = process.env.GMAIL_SMTP_APP_PASSWORD?.replace(/\s+/g, "");
  const baseUrl = process.env.APP_BASE_URL?.trim();

  if (!user || !password || !baseUrl) {
    throw new Error(
      "Configure GMAIL_SMTP_USER, GMAIL_SMTP_APP_PASSWORD, and APP_BASE_URL.",
    );
  }

  let parsedBaseUrl;

  try {
    parsedBaseUrl = new URL(baseUrl);
  } catch {
    throw new Error("APP_BASE_URL must be a valid absolute URL.");
  }

  if (
    process.env.NODE_ENV === "production" &&
    parsedBaseUrl.protocol !== "https:"
  ) {
    throw new Error("APP_BASE_URL must use HTTPS in production.");
  }

  return {
    user,
    password,
    from: process.env.AUTH_EMAIL_FROM?.trim() || user,
    baseUrl: parsedBaseUrl.origin,
  };
}

function getTransporter({ user, password }) {
  const cached = globalForEmail.__classFuseGmailTransport;

  if (
    cached?.user === user &&
    cached?.password === password &&
    cached?.transporter
  ) {
    return cached.transporter;
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user,
      pass: password,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  globalForEmail.__classFuseGmailTransport = {
    user,
    password,
    transporter,
  };

  return transporter;
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getSafeSmtpError(error) {
  const rawMessage =
    typeof error?.message === "string" ? error.message : "Unknown SMTP error";

  const message = rawMessage
    .replace(/\b[a-f0-9]{64}\b/gi, "[redacted-token]")
    .replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, "[redacted-email]")
    .replace(/(password|pass|secret|token)=([^\s&]+)/gi, "$1=[redacted]")
    .slice(0, 400);

  return {
    name: error?.name || "UnknownError",
    code: error?.code ?? null,
    responseCode: error?.responseCode ?? null,
    command: error?.command ?? null,
    message,
  };
}

async function sendEmail({ to, subject, text, html }) {
  const config = getEmailConfiguration();
  const transporter = getTransporter(config);

  try {
    const info = await transporter.sendMail({
      from: config.from,
      to,
      subject,
      text,
      html,
    });

    const acceptedRecipients = Array.isArray(info.accepted)
      ? info.accepted.length
      : 0;

    if (acceptedRecipients === 0) {
      const error = new Error("Gmail SMTP did not accept the recipient.");
      error.code = "EMAIL_NOT_ACCEPTED";
      throw error;
    }

    console.info("[ClassFuse] Gmail SMTP accepted outgoing email.", {
      messageId: info.messageId || null,
      acceptedRecipients,
      subject,
    });

    return info;
  } catch (error) {
    console.error(
      "[ClassFuse] Gmail SMTP delivery failed:",
      getSafeSmtpError(error),
    );
    throw error;
  }
}

export async function sendVerificationEmail({ email, name, token }) {
  const { baseUrl } = getEmailConfiguration();
  const verificationUrl = new URL("/api/auth/verify-email", baseUrl);

  verificationUrl.searchParams.set("token", token);

  const safeName = escapeHtml(name || "there");
  const greeting = `Hi ${name || "there"},`;
  const html = [
    `<p>Hi ${safeName},</p>`,
    "<p>Verify your email address to activate your ClassFuse workspace.</p>",
    `<p><a href="${verificationUrl.toString()}">Verify email address</a></p>`,
    "<p>This link expires in 30 minutes. If you did not create this account, you can ignore this email.</p>",
  ].join("");

  await sendEmail({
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
}

export async function sendPasswordResetEmail({ email, name, token }) {
  const { baseUrl } = getEmailConfiguration();
  const resetUrl = new URL("/", baseUrl);

  resetUrl.searchParams.set("auth", "reset");
  resetUrl.searchParams.set("token", token);

  const safeName = escapeHtml(name || "there");
  const greeting = `Hi ${name || "there"},`;
  const html = [
    `<p>Hi ${safeName},</p>`,
    `<p>A request was made to reset your ClassFuse password.</p>`,
    `<p><a href="${resetUrl.toString()}">Reset password</a></p>`,
    `<p>This link expires in 20 minutes. If you did not request a reset, you can ignore this email.</p>`,
  ].join("");

  await sendEmail({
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
}
