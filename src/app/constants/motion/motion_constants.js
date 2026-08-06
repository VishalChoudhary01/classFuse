const lineVariants = {
    hidden: {
        opacity: 0,
        y: 12,
        filter: "blur(6px)",
    },

    visible: (index) => ({
        opacity: 1,
        y: 0,
        filter: "blur(0px)",

        transition: {
            duration: 0.55,
            delay: 0.42 + index * 0.055,
            ease: [0.22, 1, 0.36, 1],
        },
    }),
};


export {lineVariants}