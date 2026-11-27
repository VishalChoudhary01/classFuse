"use client";

import { useId, useState } from "react";
import { FiEye, FiEyeOff, FiLock } from "react-icons/fi";

import {
  getPasswordStrength,
  MIN_PASSWORD_LENGTH,
} from "@/app/lib/auth/password-strength.mjs";
import PasswordStrengthIndicator, {
  PasswordStrengthGuidance,
} from "./PasswordStrengthIndicator";

export default function PasswordField({
  id,
  label = "Create password",
  name = "password",
  value = "",
  onChange,
  placeholder = "At least 8 characters",
  autoComplete = "new-password",
  required = true,
  minLength = MIN_PASSWORD_LENGTH,
  maxLength = 128,
  disabled = false,
}) {
  const generatedId = useId();
  const inputId = id || `password-${generatedId}`;
  const [visible, setVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const strength = getPasswordStrength(value);
  const showStrength = isFocused && value.length > 0;

  return (
    <div
      className="block space-y-1.5"
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
    >
      <div className="flex min-h-[15px] min-w-0 items-center justify-between gap-3">
        <label
          htmlFor={inputId}
          className="min-w-0 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#626A5E] dark:text-[#A0AA9B]"
        >
          {label}
        </label>
        <PasswordStrengthIndicator strength={strength} visible={showStrength} />
      </div>

      <span className="relative block">
        <FiLock
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] text-[#929A8C] dark:text-[#7F897D]"
        />

        <input
          id={inputId}
          name={name}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          minLength={minLength}
          maxLength={maxLength}
          disabled={disabled}
          className={[
            "h-11 w-full rounded-lg border border-editor-border bg-white/90 px-3.5 pl-10 pr-11 text-[13px] text-editor-text outline-none transition-[border-color,box-shadow,background-color] duration-150",
            "placeholder:text-editor-text-muted focus:border-brand-green focus:ring-2 focus:ring-brand-green/15",
            "dark:border-dark-editor-border dark:bg-[#111511] dark:text-dark-editor-text dark:placeholder:text-dark-editor-text-muted dark:focus:border-dark-editor-success dark:focus:ring-dark-editor-success/15",
            "disabled:cursor-not-allowed disabled:opacity-60",
          ].join(" ")}
        />

        <span className="absolute inset-y-0 right-2 flex items-center">
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => setVisible((current) => !current)}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            className="flex h-8 w-8 items-center justify-center rounded-md text-[#879181] transition-colors hover:bg-[#E8EEE3] hover:text-[#3E5034] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40 dark:text-[#879383] dark:hover:bg-[#202A20] dark:hover:text-[#D8E6CD]"
          >
            {visible ? (
              <FiEyeOff aria-hidden="true" className="text-[15px]" />
            ) : (
              <FiEye aria-hidden="true" className="text-[15px]" />
            )}
          </button>
        </span>
      </span>

      <PasswordStrengthGuidance strength={strength} visible={showStrength} />
    </div>
  );
}
