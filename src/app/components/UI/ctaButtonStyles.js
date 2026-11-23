export const CTA_BUTTON_BASE_CLASSES = [
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg",
  "font-semibold transition-[transform,background-color,border-color,box-shadow] duration-200",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50",
  "dark:focus-visible:ring-dark-focus/50",
].join(" ");

export const CTA_BUTTON_PRIMARY_CLASSES = [
  "border border-transparent bg-foreground text-background shadow-sm hover:shadow-md",
  "dark:bg-dark-foreground dark:text-dark-background",
].join(" ");

export const CTA_BUTTON_OUTLINE_CLASSES = [
  "border border-border bg-transparent text-foreground hover:bg-surface",
  "dark:border-dark-border dark:text-dark-foreground dark:hover:bg-dark-surface",
].join(" ");

export const CTA_BUTTON_GLOW_CLASS =
  "pointer-events-none absolute inset-0 bg-brand-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100";
