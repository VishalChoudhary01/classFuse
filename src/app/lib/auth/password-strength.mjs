export const MIN_PASSWORD_LENGTH = 8;

const PASSWORD_CHECKS = [
  {
    id: "minLength",
    getMessage: (value) =>
      `Add ${MIN_PASSWORD_LENGTH - value.length} more ${MIN_PASSWORD_LENGTH - value.length === 1 ? "character" : "characters"}`,
    test: (value) => value.length >= MIN_PASSWORD_LENGTH,
  },
  {
    id: "uppercase",
    message: "Add a capital letter",
    test: (value) => /[A-Z]/.test(value),
  },
  {
    id: "lowercase",
    message: "Add a lowercase letter",
    test: (value) => /[a-z]/.test(value),
  },
  {
    id: "number",
    message: "Add a number",
    test: (value) => /[0-9]/.test(value),
  },
  {
    id: "specialCharacter",
    message: "Add a special character",
    test: (value) => /[^A-Za-z0-9]/.test(value),
  },
];

export function getPasswordStrength(password) {
  const value = typeof password === "string" ? password : "";

  // Evaluate every rule once. The meter and guidance both consume this
  // exact result, so the next message always matches the first empty segment.
  const checks = PASSWORD_CHECKS.map(({ id, message, getMessage, test: validate }) => ({
    id,
    message: getMessage ? getMessage(value) : message,
    passed: validate(value),
  }));

  const requirements = Object.fromEntries(
    checks.map(({ id, passed }) => [id, passed]),
  );
  const score = checks.filter(({ passed }) => passed).length;
  const nextRequirement =
    value.length > 0
      ? checks.find(({ passed }) => !passed) ?? null
      : null;
  const isStrong = checks.length > 0 && score === checks.length;

  const guidance = !value
    ? null
    : nextRequirement
      ? { id: nextRequirement.id, message: nextRequirement.message }
      : { id: "complete", message: "All strength checks passed" };

  return {
    requirements,
    checks,
    score,
    nextRequirement: guidance,
    message: guidance?.message ?? "",
    isStrong,
  };
}
