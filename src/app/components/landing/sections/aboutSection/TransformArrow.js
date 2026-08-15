import { IoIosArrowRoundDown } from "react-icons/io";

function TransformArrow() {
    return (
        <div
            className="
                flex
                h-6
                w-6
                shrink-0

                items-center
                justify-center

                rounded-full

                border
                border-editor-border-success

                bg-editor-surface-success

                font-mono
                text-[12px]

                text-editor-code-green

                dark:border-dark-editor-border-success
                dark:bg-dark-editor-surface-success
                dark:text-dark-editor-success

                sm:h-7
                sm:w-7
                sm:text-[13px]
            "
        >
            <IoIosArrowRoundDown
                aria-hidden="true"
            />
        </div>
    );
}

export default TransformArrow;