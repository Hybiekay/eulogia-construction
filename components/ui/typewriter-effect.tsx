// components/ui/typewriter-effect.tsx
"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TypewriterEffectProps {
    words: {
        text: string;
        className?: string;
    }[];
    className?: string;
    cursorClassName?: string;
    delay?: number;
}

export const TypewriterEffect = ({
    words,
    className,
    cursorClassName,
    delay = 0,
}: TypewriterEffectProps) => {
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [currentText, setCurrentText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [isPaused, setIsPaused] = useState(true);
    const controls = useAnimation();

    useEffect(() => {
        // Start animation after delay
        const startTimeout = setTimeout(() => {
            setIsPaused(false);
        }, delay);

        return () => clearTimeout(startTimeout);
    }, [delay]);

    useEffect(() => {
        if (isPaused || words.length === 0) return;

        const currentWord = words[currentWordIndex].text;
        const typingSpeed = isDeleting ? 50 : 100;
        const pauseDuration = isDeleting ? 500 : 1500;

        if (!isDeleting && currentText === currentWord) {
            // Finished typing a word, pause then start deleting
            setTimeout(() => setIsDeleting(true), pauseDuration);
            return;
        }

        if (isDeleting && currentText === "") {
            // Finished deleting a word, move to next word
            setIsDeleting(false);
            setCurrentWordIndex((prev) => (prev + 1) % words.length);
            return;
        }

        const timer = setTimeout(() => {
            if (isDeleting) {
                setCurrentText(currentWord.substring(0, currentText.length - 1));
            } else {
                setCurrentText(currentWord.substring(0, currentText.length + 1));
            }
        }, typingSpeed);

        return () => clearTimeout(timer);
    }, [currentText, isDeleting, currentWordIndex, words, isPaused]);

    // Animate the cursor
    useEffect(() => {
        if (!isPaused) {
            controls.start({
                opacity: [1, 1, 0, 0],
                transition: {
                    duration: 1,
                    repeat: Infinity,
                    repeatDelay: 0,
                    times: [0, 0.5, 0.5, 1],
                },
            });
        }
    }, [controls, isPaused]);

    return (
        <div className={cn("flex items-center justify-center", className)}>
            <div className="flex flex-wrap items-center justify-center gap-2">
                {words.map((word, wordIndex) => {
                    const isCurrentWord = wordIndex === currentWordIndex;
                    const isTypedWord = wordIndex < currentWordIndex;

                    return (
                        <div key={wordIndex} className="inline-flex">
                            {word.text.split("").map((char, charIndex) => {
                                const isTypedChar = isTypedWord ||
                                    (isCurrentWord && charIndex < currentText.length);

                                return (
                                    <motion.span
                                        key={`${wordIndex}-${charIndex}`}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{
                                            opacity: isTypedChar ? 1 : 0.3,
                                            y: isTypedChar ? 0 : 0,
                                        }}
                                        transition={{ duration: 0.2 }}
                                        className={cn(
                                            "text-3xl md:text-5xl font-bold",
                                            word.className,
                                            !isTypedChar && "text-gray-700"
                                        )}
                                    >
                                        {char}
                                    </motion.span>
                                );
                            })}

                            {/* Space between words */}
                            {wordIndex < words.length - 1 && (
                                <span className="w-3"></span>
                            )}
                        </div>
                    );
                })}

                {/* Cursor */}
                {!isPaused && (
                    <motion.span
                        animate={controls}
                        className={cn(
                            "inline-block h-10 w-1 md:h-14 md:w-[3px] ml-1",
                            cursorClassName || "bg-emerald-500"
                        )}
                    />
                )}
            </div>
        </div>
    );
};