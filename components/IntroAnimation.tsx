'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const IntroAnimation = () => {
    const [isPresent, setIsPresent] = useState(true);

    // Text to type out
    const text = "Presented by Vidhai";

    useEffect(() => {
        // Determine total animation time:
        // Typewriter: 0.05s * length (~1s) + 0.5s initial delay
        // Wait: 1.5s
        // Total before exit: ~3s
        const timer = setTimeout(() => {
            setIsPresent(false);
        }, 3500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isPresent && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 1, ease: "easeInOut" } }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1B3022] text-[#f0fdf4]"
                >
                    <motion.h1
                        className="text-4xl md:text-6xl font-bold tracking-wider font-[family-name:var(--font-nunito)]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        {text.split("").map((char, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.1,
                                    delay: index * 0.05 + 0.5, // Stagger effect
                                    ease: "easeOut"
                                }}
                            >
                                {char}
                            </motion.span>
                        ))}
                    </motion.h1>

                    {/* Optional cursor effect */}
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="inline-block w-1 h-8 md:h-12 bg-[#4CAF50] ml-1 align-middle"
                    />

                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default IntroAnimation;
