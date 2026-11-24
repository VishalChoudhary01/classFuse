import { MongoDBAdapter } from "@auth/mongodb-adapter";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import {
  AUTH_COLLECTIONS,
  ensureApplicationProfile,
  ensureAuthIndexes,
  normalizeEmail,
} from "@/app/lib/auth/auth-data";
import { verifyPassword } from "@/app/lib/auth/passwords";
import { checkAuthRateLimit } from "@/app/lib/auth/rate-limit";
import {
  DATABASE_NAME,
  getConnectedMongoClient,
  getMongoClient,
} from "@/app/lib/mongodb";

// ------------------------------------------------------------
// AUTH PROVIDERS
// ------------------------------------------------------------

const providers = [];

if (process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET) {
  providers.push(GitHub);
}

if (process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET) {
  providers.push(Google);
}

// ------------------------------------------------------------
// CUSTOM AUTH.JS LOGGER
// ------------------------------------------------------------

const authLogger = {
  error(error) {
    const cause = error?.cause?.err;

    console.error("\n========== AUTH.JS ERROR ==========");

    console.error("Name:", error?.name);
    console.error("Type:", error?.type);
    console.error("Message:", error?.message);

    if (cause) {
      console.error("\n========== ROOT CAUSE ==========");

      console.error("Cause name:", cause.name);
      console.error("Cause message:", cause.message);
      console.error("Cause code:", cause.code ?? "N/A");

      if (cause.stack) {
        console.error("\nCause stack:");
        console.error(cause.stack);
      }
    }

    console.error("===================================\n");
  },

  warn(code) {
    console.warn("[AUTH.JS WARNING]", code);
  },

  debug(message) {
    // Deliberately omit metadata because it can contain
    // sensitive OAuth tokens or user information.
    console.log("[AUTH.JS DEBUG]", message);
  },
};

// ------------------------------------------------------------
// EMAIL + PASSWORD PROVIDER
// ------------------------------------------------------------

providers.push(
  Credentials({
    id: "credentials",
    name: "Email and password",

    credentials: {
      email: {
        label: "Email",
        type: "email",
        placeholder: "you@example.com",
      },

      password: {
        label: "Password",
        type: "password",
      },
    },

    async authorize(credentials, request) {
      const email = normalizeEmail(credentials?.email);
      const password = credentials?.password;

      if (
        !email ||
        typeof password !== "string" ||
        email.length > 320 ||
        password.length === 0 ||
        Buffer.byteLength(password, "utf8") > 1024
      ) {
        return null;
      }

      const limit = await checkAuthRateLimit({
        request,
        scope: "credentials-login",
        identifier: email,
        maxAttempts: 8,
        windowMs: 15 * 60 * 1000,
      });

      if (!limit.allowed) {
        return null;
      }

      await ensureAuthIndexes();

      const db = getMongoClient().db(DATABASE_NAME);

      const user = await db
        .collection(AUTH_COLLECTIONS.users)
        .findOne({ email });

      if (!user?.emailVerified) {
        return null;
      }

      const authUserId = String(user._id);

      const [credential, appProfile] = await Promise.all([
        db.collection(AUTH_COLLECTIONS.passwords).findOne({
          authUserId,
        }),

        db.collection(AUTH_COLLECTIONS.profiles).findOne({
          authUserId,
        }),
      ]);

      if (
        !credential?.passwordHash ||
        !appProfile ||
        appProfile.status !== "active"
      ) {
        return null;
      }

      const isValid = await verifyPassword(password, credential.passwordHash);

      if (!isValid) {
        return null;
      }

      return {
        id: authUserId,
        name: user.name || null,
        email: user.email,
        image: user.image || null,
      };
    },
  }),
);

// ------------------------------------------------------------
// NEXT AUTH CONFIGURATION
// ------------------------------------------------------------

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: MongoDBAdapter(getConnectedMongoClient, {
    databaseName: DATABASE_NAME,
    // The client is cached and shared across warm serverless invocations.
    // Never let an adapter operation close that shared connection.
    onClose: async () => {},
  }),

  providers,

  secret: process.env.AUTH_SECRET,

  trustHost: true,

  // Custom logger handles development diagnostics.
  logger: authLogger,

  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60,
  },

  pages: {
    signIn: "/",
    error: "/",
  },

  callbacks: {
    // ----------------------------------------------------
    // SIGN IN
    // ----------------------------------------------------

    async signIn({ account, profile }) {
      // Google must verify the user's email.
      if (account?.provider === "google" && profile?.email_verified !== true) {
        return false;
      }

      // Do not enable dangerous automatic email linking.
      // Auth.js will link GitHub when the user is already
      // authenticated with the existing ClassFuse account.

      return true;
    },

    // ----------------------------------------------------
    // JWT
    // ----------------------------------------------------

    async jwt({ token, user, account }) {
      if (user?.id) {
        token.sub = String(user.id);
      }

      if (token.sub && (user || account)) {
        const appProfile = await ensureApplicationProfile({
          authUserId: token.sub,
          user,
          account,
        });

        token.sessionVersion = appProfile.sessionVersion;
        token.role = appProfile.role;
      }

      return token;
    },

    // ----------------------------------------------------
    // SESSION
    // ----------------------------------------------------

    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;

        session.user.role =
          typeof token.role === "string" ? token.role : "user";

        session.user.sessionVersion = Number.isInteger(token.sessionVersion)
          ? token.sessionVersion
          : 0;
      }

      return session;
    },
  },
});
