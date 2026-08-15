"use client";

function StoryParagraph({ children, className = "",}) {
    return (
        <p className={`mt-5 max-w-[450px] text-[12px] leading-6 text-foreground-muted dark:text-dark-foreground-muted sm:mt-6 sm:text-[15px] sm:leading-7 ${className} `} >
            {children}
        </p>
    );
}

export default StoryParagraph