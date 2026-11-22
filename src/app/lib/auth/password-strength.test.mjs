import assert from "node:assert/strict";
import test from "node:test";

import { getPasswordStrength } from "./password-strength.mjs";

test("empty values do not show a password strength", () => {
    const result = getPasswordStrength("");

    assert.equal(result.score, 0);
    assert.equal(result.label, "Not set");
});

test("a password below the minimum length cannot pass the length check", () => {
    const result = getPasswordStrength("Short1!");

    assert.equal(result.checks[0].passed, false);
    assert.notEqual(result.label, "Good");
    assert.notEqual(result.label, "Strong");
});

test("a 12-character password with all character groups is strong", () => {
    const result = getPasswordStrength("ClassFuse123!");

    assert.equal(result.score, 5);
    assert.equal(result.label, "Strong");
    assert.ok(result.checks.every((check) => check.passed));
});

test("a 12-character password with four checks is good", () => {
    const result = getPasswordStrength("ClassFuse1234");

    assert.equal(result.score, 4);
    assert.equal(result.label, "Good");
    assert.equal(result.checks[0].passed, true);
    assert.equal(result.checks[4].passed, false);
});
