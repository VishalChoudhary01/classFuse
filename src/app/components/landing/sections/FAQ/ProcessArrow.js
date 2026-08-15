import { motion } from "motion/react";
import { GoArrowRight } from "react-icons/go";

const processArrowVariants = {
    hidden: {
        opacity: 0,
        scale: 0.7,
    },

    visible: {
        opacity: 1,
        scale: 1,

        transition: {
            duration: 0.3,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

function ProcessArrow() {
    return (
        <motion.span
            variants={processArrowVariants}
            aria-hidden="true"
            className="
                inline-flex
                shrink-0
                items-center
                justify-center

                text-[#668000]
                dark:text-brand-lime

                will-change-transform
            "
        >
            <GoArrowRight
                className="
                    text-[11px]
                    sm:text-[12px]
                "
            />
        </motion.span>
    );
}

export default ProcessArrow;