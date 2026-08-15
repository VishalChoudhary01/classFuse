import { IoCheckmarkDone } from "react-icons/io5";

function ResultCheck({ children }) {
    return (
        <span
            className="
                flex
                items-center
                gap-1.5

                font-mono
                text-[7px]
                font-medium

                text-editor-text-muted
                dark:text-dark-editor-text-muted

                sm:text-[8px]
            "
        >
            <span
                className="
                    flex
                    h-3
                    w-3
                    shrink-0

                    items-center
                    justify-center

                    rounded-full

                    bg-editor-surface-success

                    text-[7px]
                    text-editor-success

                    dark:bg-dark-editor-surface-success
                    dark:text-dark-editor-success

                    sm:h-3.5
                    sm:w-3.5
                    sm:text-[8px]
                "
            >
                <IoCheckmarkDone
                    aria-hidden="true"
                />
            </span>

            {children}
        </span>
    );
}

export default ResultCheck;