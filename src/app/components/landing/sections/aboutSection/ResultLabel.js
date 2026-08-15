function ResultLabel({ children }) {
    return (
        <div
            className="
                flex
                items-center
                gap-2

                font-mono
                text-[8px]
                font-semibold
                uppercase
                tracking-[0.14em]

                text-editor-success
                dark:text-dark-editor-success

                sm:text-[9px]
            "
        >
            <span
                className="
                    h-1
                    w-1

                    shrink-0

                    rounded-full

                    bg-current
                "
            />

            {children}
        </div>
    );
}

export default ResultLabel;