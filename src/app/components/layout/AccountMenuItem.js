"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function AccountMenuItem({
  href,
  Icon,
  active = false,
  tone = "default",
  onClick,
  children,
}) {
  const iconRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (active) iconRef.current?.startAnimation();
  }, [active]);

  useEffect(() => {
    const icon = iconRef.current;
    if (!icon) return;

    if (hovered || focused) icon.startAnimation();
    else if (!active) icon.stopAnimation();
  }, [hovered, focused, active]);

  const toneClass =
    tone === "danger"
      ? "text-[#8C5148] hover:bg-[#F8EEEB] dark:text-[#D79A90] dark:hover:bg-[#2A1D1A]"
      : active
        ? "bg-[#EEF3E9] font-semibold text-[#315E26] dark:bg-[#202A20] dark:text-[#C4E39A]"
        : tone === "brand"
          ? "font-semibold text-[#54752E] hover:bg-[#EEF3E9] dark:text-[#C4E39A] dark:hover:bg-[#202A20]"
          : "text-[#475141] hover:bg-[#EEF3E9] dark:text-[#D1DCCB] dark:hover:bg-[#202A20]";

  const iconClass =
    tone === "danger"
      ? "text-[#9A5B51] dark:text-[#D79A90]"
      : active
        ? "text-[#54752E] dark:text-[#C4E39A]"
        : tone === "brand"
          ? "text-[#54752E] dark:text-[#C4E39A]"
          : "text-current";

  const rowProps = {
    role: "menuitem",
    onClick,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    className: `group relative flex min-h-11 w-full items-center gap-2 overflow-hidden rounded-[7px] px-2.5 py-2.5 text-left text-[11px] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-brand-lime/35 motion-reduce:transition-none ${toneClass}`,
  };

  const content = (
    <>
      {active && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 left-0.5 top-2.5 w-[2px] rounded-full bg-brand-green dark:bg-brand-lime"
        />
      )}
      <span className="relative z-10 flex size-5 shrink-0 items-center justify-center">
        <Icon
          ref={iconRef}
          size={15}
          duration={0.85}
          aria-hidden="true"
          className={`relative z-10 transition-transform duration-200 group-hover:scale-[1.04] motion-reduce:transition-none ${iconClass}`}
        />
      </span>
      <span className="relative z-10 min-w-0 flex-1">{children}</span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        {...rowProps}
      >
        {content}
      </Link>
    );
  }

  return (
    <button type="button" {...rowProps}>
      {content}
    </button>
  );
}
