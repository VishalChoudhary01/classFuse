import assert from "node:assert/strict";
import test from "node:test";

import {
  getPasswordStrength,
  MIN_PASSWORD_LENGTH,
} from "./password-strength.mjs";

test("empty values have no guidance and no passed checks", () => {
  const result = getPasswordStrength("");

  assert.equal(result.score, 0);
  assert.equal(result.message, "");
  assert.equal(result.isStrong, false);
});

test("passwords shorter than eight characters show the minimum guidance first", () => {
  const result = getPasswordStrength("abc");

  assert.equal(MIN_PASSWORD_LENGTH, 8);
  assert.equal(result.message, "Add 5 more characters");
  assert.equal(result.requirements.minLength, false);
});

test("eight lowercase characters request an uppercase letter", () => {
  assert.equal(
    getPasswordStrength("abcdefgh").message,
    "Add a capital letter",
  );
});

test("eight characters with uppercase and lowercase request a number", () => {
  assert.equal(getPasswordStrength("Abcdefgh").message, "Add a number");
});

test("eight characters with a number request a special character", () => {
  assert.equal(
    getPasswordStrength("Abcdefg1").message,
    "Add a special character",
  );
});

test("all five checks pass independently at eight characters", () => {
  const result = getPasswordStrength("Abcdefg1!");

  assert.equal(result.score, 5);
  assert.equal(result.message, "All strength checks passed");
  assert.equal(result.isStrong, true);
  assert.ok(Object.values(result.requirements).every(Boolean));
});

test("requirements update independently and score the passed checks", () => {
  const result = getPasswordStrength("abcdefgh1");

  assert.equal(result.score, 3);
  assert.equal(result.requirements.minLength, true);
  assert.equal(result.requirements.lowercase, true);
  assert.equal(result.requirements.uppercase, false);
  assert.equal(result.requirements.number, true);
  assert.equal(result.requirements.specialCharacter, false);
  assert.equal(result.message, "Missing a capital letter");
});

test("non-string input is handled as an empty password", () => {
  assert.equal(getPasswordStrength(null).message, "");
});

test("guidance identifies the exact first unmet meter segment", () => {
  const cases = [
    ["abc", "minLength", "Add 5 more characters"],
    ["abcdefgh", "uppercase", "Missing a capital letter"],
    ["Abcdefgh", "number", "Missing a number"],
    ["Abcdefg1", "specialCharacter", "Missing a special character"],
    ["Abcdefg1!", "complete", "All strength checks passed"],
  ];

  for (const [password, expectedId, expectedMessage] of cases) {
    const result = getPasswordStrength(password);

    assert.equal(result.nextRequirement.id, expectedId);
    assert.equal(result.message, expectedMessage);

    if (expectedId !== "complete") {
      const firstUnmetSegment = result.checks.find((check) => !check.passed);
      assert.equal(firstUnmetSegment.id, result.nextRequirement.id);
      assert.equal(firstUnmetSegment.message, result.nextRequirement.message);
    } else {
      assert.ok(result.checks.every((check) => check.passed));
      assert.equal(result.score, 5);
    }
  }
});

test("message priority advances only after the matching requirement passes", () => {
  const result = getPasswordStrength("abcdefgh1");
  const firstUnmetIndex = result.checks.findIndex((check) => !check.passed);

  assert.equal(result.nextRequirement.id, result.checks[firstUnmetIndex].id);
  assert.equal(result.message, result.checks[firstUnmetIndex].message);
  assert.equal(result.score, 3);
});

test("minimum-length guidance reports the exact number of characters still needed", () => {
  assert.equal(getPasswordStrength("1234567").message, "Add 1 more character");
  assert.equal(getPasswordStrength("123456").message, "Add 2 more characters");
  assert.equal(getPasswordStrength("abc").message, "Add 5 more characters");
  assert.equal(getPasswordStrength("abcdefgh").message, "Add a capital letter");
});

test("guidance advances one unmet requirement at a time in priority order", () => {
  const cases = [
    ["abc", "Add 5 more characters"],
    ["abcdefgh", "Add a capital letter"],
    ["ABCDEFGH1", "Add a lowercase letter"],
    ["Abcdefgh", "Add a number"],
    ["Abcdefg1", "Add a special character"],
    ["Abcdefg1!", "All strength checks passed"],
  ];

  for (const [password, message] of cases) {
    assert.equal(getPasswordStrength(password).message, message);
  }
});
