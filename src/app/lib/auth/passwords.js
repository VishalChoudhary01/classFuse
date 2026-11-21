import argon2 from "argon2";

const ARGON2_OPTIONS = {
    type: argon2.argon2id,
    memoryCost: 65536,
    timeCost: 3,
    parallelism: 1,
};

export async function hashPassword(password) {
    if (typeof password !== "string" || password.length < 12) {
        throw new Error("Password does not meet the minimum length.");
    }

    if (Buffer.byteLength(password, "utf8") > 1024) {
        throw new Error("Password is too long.");
    }

    return argon2.hash(password, ARGON2_OPTIONS);
}

export async function verifyPassword(password, passwordHash) {
    if (
        typeof password !== "string" ||
        typeof passwordHash !== "string" ||
        password.length === 0 ||
        Buffer.byteLength(password, "utf8") > 1024
    ) {
        return false;
    }

    try {
        return await argon2.verify(passwordHash, password);
    } catch {
        return false;
    }
}
