const PASSWORD_CHECKS = [
    {
        id: "length",
        label: "At least 12 characters",
        test: (value) => value.length >= 12,
    },
    {
        id: "lowercase",
        label: "Lowercase letter",
        test: (value) => /[a-z]/.test(value),
    },
    {
        id: "uppercase",
        label: "Uppercase letter",
        test: (value) => /[A-Z]/.test(value),
    },
    {
        id: "number",
        label: "At least one number",
        test: (value) => /[0-9]/.test(value),
    },
    {
        id: "symbol",
        label: "A symbol",
        test: (value) => /[^A-Za-z0-9]/.test(value),
    },
];

export function getPasswordStrength(password) {
    const value = typeof password === "string" ? password : "";
    const checks = PASSWORD_CHECKS.map((check) => ({
        id: check.id,
        label: check.label,
        passed: check.test(value),
    }));
    const score = checks.filter((check) => check.passed).length;

    let label = "Not set";

    if (value.length > 0) {
        if (score === 5) {
            label = "Strong";
        } else if (score === 4 && checks[0].passed) {
            label = "Good";
        } else if (score >= 3) {
            label = "Fair";
        } else {
            label = "Weak";
        }
    }

    return {
        score,
        label,
        checks,
    };
}
