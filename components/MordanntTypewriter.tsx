// components/MordanntTypewriter.tsx - Updated to use JSON
"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { TypewriterEffect } from "./ui/typewriter-effect";
import content from '@/data/content.json';

const MordanntTypewriter = () => {
    const { site, homepage } = content;
    const controls = useAnimation();

    useEffect(() => {
        controls.start("visible");
    }, [controls]);

    return (
        <div className="relative">
            {/* Animated background elements */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-r from-emerald-600/10 to-teal-600/10 rounded-full blur-3xl"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-r from-teal-600/10 to-green-600/10 rounded-full blur-3xl"
            />

            {/* Main content container */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 backdrop-blur-sm bg-gray-900/30 border border-emerald-900/30 rounded-3xl p-8 md:p-12 shadow-2xl shadow-emerald-900/10"
            >
                {/* Logo/Brand */}
                <div className="mb-12">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col items-center mb-8"
                    >
                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl blur opacity-30"></div>
                            <h1 className="relative text-5xl md:text-7xl font-bold bg-gradient-to-r from-emerald-400 via-teal-300 to-green-400 bg-clip-text text-transparent">
                                {homepage.hero.companyName}
                            </h1>
                        </div>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="text-xl md:text-2xl text-emerald-200/80 font-light tracking-widest mt-2"
                        >
                            {homepage.hero.companyType}
                        </motion.p>
                    </motion.div>

                    {/* Tagline */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-center mb-12"
                    >
                        <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-900/40 to-teal-900/40 border border-emerald-800/30">
                            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-emerald-400 to-green-400 animate-pulse"></div>
                            <span className="text-emerald-200 font-medium tracking-wide">
                                {site.tagline}
                            </span>
                        </div>
                    </motion.div>
                </div>

                {/* Typewriter sections */}
                <div className="space-y-16">
                    {homepage.typewriter.sequences.map((sequence, index) => (
                        <div key={index}>
                            {/* Sequence Header */}
                            <div className="text-center">
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.8 + (index * 0.3) }}
                                    className="mb-4"
                                >
                                    <span className="text-emerald-400/70 text-sm font-semibold tracking-widest uppercase">
                                        {sequence.title}
                                    </span>
                                </motion.div>

                                {/* Typewriter Effect */}
                                <TypewriterEffect
                                    words={sequence.words}
                                    className="text-3xl md:text-5xl font-bold"
                                    cursorClassName={`bg-gradient-to-b ${index === 0 ? "from-emerald-400 to-green-500" :
                                        index === 1 ? "from-teal-400 to-emerald-500" :
                                            "from-green-400 to-emerald-500"
                                        }`}
                                    delay={index * 2000}
                                />
                            </div>

                            {/* Divider between sequences (except last) */}
                            {index < homepage.typewriter.sequences.length - 1 && (
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "100%" }}
                                    transition={{
                                        delay: 1.2 + (index * 1.3),
                                        duration: 1.5
                                    }}
                                    className="h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent mx-auto mt-8"
                                />
                            )}
                        </div>
                    ))}
                </div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 4.5 }}
                    className="mt-16 text-center"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-10 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold text-lg shadow-2xl shadow-emerald-900/30 hover:shadow-emerald-900/50 transition-all duration-300 group"
                    >
                        <span className="flex items-center justify-center gap-3">
                            <span>{homepage.typewriter.ctaButton}</span>
                            <motion.span
                                animate={{ x: [0, 5, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                                className="group-hover:translate-x-1 transition-transform"
                            >
                                →
                            </motion.span>
                        </span>
                    </motion.button>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default MordanntTypewriter;