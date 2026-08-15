function StoryHeading({ children }) {
    return (
        <h2 className="max-w-[520px] text-[30px] font-semibold leading-[1.02] tracking-[-0.045em] text-foreground dark:text-dark-foreground sm:text-[44px] lg:text-[48px] "  >
            {children}
        </h2>
    );
}

export default StoryHeading