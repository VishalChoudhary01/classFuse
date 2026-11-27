export const MIN_PASSWORD_LENGTH = 8;

const PASSWORD_CHECKS = [
  {
    id: "minLength",
    message: `Use at least ${MIN_PASSWORD_LENGTH} characters`,
    test: (value) => value.length >= MIN_PASSWORD_LENGTH,
  },
  {
    id: "uppercase",
    message: "Missing a capital letter",
    test: (value) => /[A-Z]/.test(value),
  },
  {
    id: "lowercase",
    message: "Missing a lowercase letter",
    test: (value) => /[a-z]/.test(value),
  },
  {
    id: "number",
    message: "Missing a number",
    test: (value) => /[0-9]/.test(value),
  },
  {
    id: "specialCharacter",
    message: "Missing a special character",
    test: (value) => /[^A-Za-z0-9]/.test(value),
  },
];

export function getPasswordStrength(password) {
  const value = typeof password === "string" ? password : "";
  const checks = PASSWORD_CHECKS.map((check) => ({
    id: check.id,
    passed: check.test(value),
  }));
  const requirements = Object.fromEntries(
    checks.map((check) => [check.id, check.passed]),
  );
  const score = checks.filter((check) => check.passed).length;
  const firstUnmet = PASSWORD_CHECKS.find(
    (check) => value.length > 0 && !check.test(value),
  );
  const isStrong = score === PASSWORD_CHECKS.length;

  return {
    requirements,
    checks,
    score,
    message: value.length === 0
      ? ""
      : firstUnmet?.message || "All strength checks passed",
    isStrong,
  };
}
