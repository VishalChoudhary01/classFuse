"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

function BreadcrumbItem({ href, label, Icon, active = false }) {
  const iconRef = useRef(null);
  const [interacting, setInteracting] = useState(false);
  const hasHref =
    (typeof href === "string" && href.trim().length > 0) ||
    (href !== null && typeof href === "object");
  const isCurrent = active || !hasHref;

  useEffect(() => {
    const icon = iconRef.current;
    if (!icon) return;

    if (isCurrent || interacting) icon.startAnimation();
    else icon.stopAnimation();
  }, [isCurrent, interacting]);

  const content = (
    <>
      <Icon
        ref={iconRef}
        size={13}
        duration={0.8}
        aria-hidden="true"
        className={`shrink-0 transition-colors duration-150 motion-reduce:transition-none ${isCurrent ? "text-[#54752E] dark:text-[#C4E39A]" : "text-current"}`}
      />
      <span>{label}</span>
    </>
  );

  const className = `group inline-flex min-h-7 items-center gap-1.5 rounded-[6px] px-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-brand-lime/35 motion-reduce:transition-none ${isCurrent ? "cursor-default text-[#54752E] dark:text-[#C4E39A]" : "text-[#829076] hover:bg-[#EEF3E9] hover:text-[#54752E] dark:text-[#8C9A84] dark:hover:bg-[#202A20] dark:hover:text-[#C4E39A]" }`;

  const interactionProps = {
    onMouseEnter: () => setInteracting(true),
    onMouseLeave: () => setInteracting(false),
    onFocus: () => setInteracting(true),
    onBlur: () => setInteracting(false),
  };

  if (isCurrent) {
    return (
      <span aria-current="page" className={className} {...interactionProps}>
        {content}
      </span>
    );
  }

  return (
    <Link href={href} className={className} {...interactionProps}>
      {content}
    </Link>
  );
}

export default function AnimatedBreadcrumbs({ items, className = "" }) {
  return (
    <nav aria-label="Breadcrumb" className={`flex min-w-0 flex-wrap items-center gap-1 ${className}`}>
      <ol className="flex min-w-0 flex-wrap items-center gap-1">
        {items.map((item, index) => (
          <li key={item.label} className="flex min-w-0 items-center gap-1">
            {index > 0 && (
              <span aria-hidden="true" className="mx-0.5 text-[#B3BBAE] dark:text-[#566252]">/</span>
            )}
            <BreadcrumbItem {...item} />
          </li>
        ))}
      </ol>
    </nav>
  );
}
