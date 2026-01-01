import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
    return (
        <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{
                    scale: [0.8, 1.1, 1],
                    opacity: 1,
                    textShadow: [
                        "0px 0px 0px rgba(234, 179, 8, 0)",
                        "0px 0px 20px rgba(234, 179, 8, 0.5)",
                        "0px 0px 0px rgba(234, 179, 8, 0)"
                    ]
                }}
                transition={{
                    duration: 2,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatType: "reverse"
                }}
                className="text-5xl md:text-7xl font-black italic tracking-tighter text-yellow-500"
            >
                WRAPSTIC<span className="text-red-600">.</span>
            </motion.div>
        </motion.div>
    );
};

export default Loader;
