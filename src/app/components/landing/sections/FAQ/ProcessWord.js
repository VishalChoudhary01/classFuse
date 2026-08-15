import { motion } from "motion/react";

const processWordVariants = {
    hidden: {
        opacity: 0,
        y: 6,
        filter: "blur(3px)",
    },

    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",

        transition: {
            duration: 0.38,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

function ProcessWord({ children }) {
    return (
        <motion.span
            variants={processWordVariants}
            className="
                inline-block
                will-change-transform
            "
        >
            {children}
        </motion.span>
    );
}

export default ProcessWord;