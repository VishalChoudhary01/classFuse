export default function BrandInfo({ variant = "default" }) {
  const isInverse = variant === "inverse";

  return (
    <div className="min-w-0">
      <div className="flex items-center gap-2.5">
        <span
          className={`truncate font-brandLogo text-[16px] font-semibold tracking-[-0.035em] sm:text-[18px] ${
            isInverse ? "text-white" : "text-[#182116] dark:text-dark-foreground"
          }`}
        >
          ClassFuse
        </span>

        <span
          className={`hidden items-center rounded-full border px-2 py-[3px] font-mono text-[8px] font-semibold uppercase tracking-[0.09em] sm:inline-flex ${
            isInverse
              ? "border-brand-lime/20 bg-brand-lime/[0.07] text-brand-lime"
              : "border-brand-green/20 bg-brand-green/[0.07] text-brand-text-green dark:border-brand-lime/20 dark:bg-brand-lime/[0.07] dark:text-brand-lime"
          }`}
        >
          JSX / TSX
        </span>
      </div>

      <p
        className={`mt-0.5 hidden truncate text-[10px] font-medium tracking-[-0.01em] sm:block ${
          isInverse ? "text-white/50" : "text-foreground-muted dark:text-dark-foreground-muted"
        }`}
      >
        Complete components. Intact behavior.
      </p>
    </div>
  );
}
