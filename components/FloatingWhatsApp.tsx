// components/FloatingWhatsApp.tsx - Updated to use JSON
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { FaWhatsapp, FaTimes, FaPhone, FaEnvelope, FaCalendar } from "react-icons/fa";
import content from '@/data/content.json';
import messages from '@/data/messages.json';

const FloatingWhatsApp = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [hasInteracted, setHasInteracted] = useState(false);

    const { site, whatsapp } = messages;
    const phoneNumber = content.site.phone;
    const message = encodeURIComponent(whatsapp.initialMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=${message}`;

    const contactOptions = [
        {
            icon: <FaPhone className="text-xl" />,
            label: whatsapp.contactOptions[0].label,
            action: `tel:${phoneNumber}`,
            color: "from-emerald-500 to-teal-500",
        },
        {
            icon: <FaWhatsapp className="text-xl" />,
            label: whatsapp.contactOptions[1].label,
            action: whatsappUrl,
            color: "from-green-500 to-emerald-500",
        },
        {
            icon: <FaEnvelope className="text-xl" />,
            label: whatsapp.contactOptions[2].label,
            action: `mailto:${content.site.email}`,
            color: "from-teal-500 to-green-500",
        },
        {
            icon: <FaCalendar className="text-xl" />,
            label: whatsapp.contactOptions[3].label,
            action: "/contact",
            color: "from-emerald-600 to-teal-600",
        },
    ];

    // Auto-hide after 10 seconds if not interacted
    useEffect(() => {
        if (!hasInteracted) {
            const timer = setTimeout(() => {
                setIsVisible(false);
            }, 10000);

            return () => clearTimeout(timer);
        }
    }, [hasInteracted]);

    return (
        <>
            {/* Main WhatsApp Button */}
            <AnimatePresence>
                {isVisible && (
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="fixed bottom-6 right-6 z-50"
                    >
                        {/* Expanded Options */}
                        <AnimatePresence>
                            {isOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 20, scale: 0.9 }}
                                    className="absolute bottom-20 right-0 mb-4"
                                >
                                    <div className="bg-gray-900/90 backdrop-blur-lg border border-emerald-900/30 rounded-2xl p-4 shadow-2xl shadow-emerald-900/20 w-64">
                                        <div className="text-center mb-4">
                                            <h4 className="font-bold text-white mb-1">Contact Options</h4>
                                            <p className="text-sm text-gray-300">Get in touch instantly</p>
                                        </div>

                                        <div className="space-y-3">
                                            {contactOptions.map((option, index) => (
                                                <motion.a
                                                    key={index}
                                                    href={option.action}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className={`flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r ${option.color} text-white font-medium shadow-lg hover:shadow-xl transition-all`}
                                                >
                                                    <div className="bg-white/20 p-2 rounded-lg">
                                                        {option.icon}
                                                    </div>
                                                    <span>{option.label}</span>
                                                </motion.a>
                                            ))}
                                        </div>

                                        <div className="mt-4 pt-4 border-t border-emerald-900/30">
                                            <div className="text-xs text-gray-400 text-center">
                                                {whatsapp.replyTime}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Arrow pointer */}
                                    <div className="absolute -bottom-2 right-6 w-4 h-4 bg-gray-900/90 border-r border-b border-emerald-900/30 transform rotate-45"></div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Main Button */}
                        <motion.button
                            onClick={() => {
                                setIsOpen(!isOpen);
                                setHasInteracted(true);
                                setIsVisible(true);
                            }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className={`relative ${isOpen ? 'bg-gradient-to-r from-emerald-600 to-teal-600' : 'bg-gradient-to-r from-green-500 to-emerald-500'} text-white p-4 rounded-full shadow-2xl shadow-emerald-900/30 hover:shadow-emerald-900/50 transition-all`}
                        >
                            <div className="flex items-center justify-center">
                                {isOpen ? (
                                    <FaTimes className="text-2xl" />
                                ) : (
                                    <>
                                        <FaWhatsapp className="text-2xl" />
                                        {/* Notification dot */}
                                        {!hasInteracted && (
                                            <motion.div
                                                animate={{
                                                    scale: [1, 1.2, 1],
                                                    opacity: [1, 0.5, 1],
                                                }}
                                                transition={{
                                                    duration: 2,
                                                    repeat: Infinity,
                                                }}
                                                className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-gray-900"
                                            >
                                                <div className="absolute inset-0 animate-ping bg-red-400 rounded-full"></div>
                                            </motion.div>
                                        )}
                                    </>
                                )}
                            </div>

                            {/* Pulse effect */}
                            {!isOpen && (
                                <>
                                    <motion.div
                                        animate={{
                                            scale: [1, 1.5, 1],
                                            opacity: [0.5, 0, 0.5],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                        }}
                                        className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                                    />
                                    <motion.div
                                        animate={{
                                            scale: [1, 2, 1],
                                            opacity: [0.3, 0, 0.3],
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                        }}
                                        className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                                    />
                                </>
                            )}
                        </motion.button>

                        {/* Chat bubble when closed */}
                        {!isOpen && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="absolute bottom-1/2 right-20 transform translate-y-1/2"
                            >
                                <div className="bg-gray-900/90 backdrop-blur-sm text-white px-4 py-2 rounded-xl rounded-br-none border border-emerald-900/30 shadow-lg">
                                    <div className="text-sm font-medium">{whatsapp.chatPrompt}</div>
                                    <div className="text-xs text-gray-300">Click to chat!</div>
                                </div>
                                <div className="absolute right-0 bottom-0 w-3 h-3 bg-gray-900/90 border-r border-b border-emerald-900/30 transform translate-x-1/2 rotate-45"></div>
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Show button if hidden */}
            {!isVisible && (
                <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    onClick={() => {
                        setIsVisible(true);
                        setHasInteracted(true);
                    }}
                    className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-3 rounded-full shadow-2xl shadow-emerald-900/30 hover:shadow-emerald-900/50 transition-all"
                >
                    <FaWhatsapp className="text-xl" />
                </motion.button>
            )}
        </>
    );
};

export default FloatingWhatsApp;