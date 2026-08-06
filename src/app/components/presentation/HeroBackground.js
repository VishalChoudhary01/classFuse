function HeroBackground() {
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-10 " >
            {/* PAGE GRID */}

            <div className="absolute inset-0 [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:56px_56px] text-foreground opacity-[0.022] dark:text-dark-foreground dark:opacity-[0.045] " />

            {/* LEFT WARM ATMOSPHERE */}

            <div   className="absolute top-[5%] -left-[15%] h-[500px] w-[500px] rounded-full bg-brand-yellow/[0.025] blur-[120px] dark:bg-brand-yellow/[0.02]  " />

            {/* RIGHT BRAND ATMOSPHERE */}

            <div  className="absolute top-[12%] right-[-10%] h-[600px] w-[600px] rounded-full bg-brand-lime/[0.04] blur-[140px] lg:h-[800px] lg:w-[800px] dark:bg-brand-lime/[0.03]" />

            {/* BOTTOM FADE */}

            <div  className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-r from-background to-transparent dark:from-dark-background " />
        </div>
    );
}

export default HeroBackground