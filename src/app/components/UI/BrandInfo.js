export default function BrandInfo() {
    return (
        <div className="min-w-0">
            <div className="flex items-center gap-2">
                <span
                    className="font-brandLogo truncate text-[17px] font-semibold tracking-[-0.03em] text-[#182116] sm:text-[18px] dark:text-dark-foreground "
                >
                    ClassFuse
                </span>

                <span
                    className="hidden items-center font-body gap-1.5 rounded-full border border-[#B7DDF0]/80 bg-[#EDF8FD]/80 px-2 py-[3px] text-[9px] font-semibold uppercase tracking-[0.08em] text-[#026288] dark:border-dark-primary/12 dark:bg-dark-primary-soft/50 dark:text-dark-primary sm:inline-flex "
                >
                <span className="w-1 h-1 bg-[#32b1fa] rounded-full animate-pulse"/>

                    Tailwind
                </span>
            </div>

            <p
                className="text-foreground-secondary dark:text-dark-foreground-secondary mt-0.5 hidden truncate text-[11px] font-normal tracking-[-0.01em] sm:block "
            >
                Multiline in. Clean One line Tsilwind.
            </p>
        </div>
    );
}