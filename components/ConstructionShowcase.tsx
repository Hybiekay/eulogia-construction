// components/ConstructionShowcase.tsx
"use client";

import { motion } from "framer-motion";
import { FaBuilding, FaHome, FaTree, FaTools, FaIndustry, FaClipboardCheck } from "react-icons/fa";
import servicesData from '@/data/services.json';

const ConstructionShowcase = () => {
    const services = servicesData.services;

    // Icon mapping
    const iconMap: { [key: string]: React.ReactNode } = {
        FaBuilding: <FaBuilding className="text-3xl" />,
        FaHome: <FaHome className="text-3xl" />,
        FaTree: <FaTree className="text-3xl" />,
        FaTools: <FaTools className="text-3xl" />,
        FaIndustry: <FaIndustry className="text-3xl" />,
        FaClipboardCheck: <FaClipboardCheck className="text-3xl" />,
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
            },
        },
    };

    return (
        <section className="py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                            Our Services
                        </span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Comprehensive construction solutions tailored to meet your specific needs,
                        delivered with excellence and precision.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
                >
                    {services.map((service) => (
                        <motion.div
                            key={service.id}
                            variants={itemVariants}
                            whileHover={{ y: -10, transition: { duration: 0.3 } }}
                            className="bg-gray-900/50 backdrop-blur-sm border border-emerald-900/30 rounded-2xl p-6 shadow-xl shadow-emerald-900/5 hover:shadow-emerald-900/20 transition-all duration-300 group"
                        >
                            <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${service.gradient} mb-6`}>
                                {iconMap[service.icon]}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                            <p className="text-gray-400 mb-4">{service.description}</p>

                            {/* Features */}
                            <div className="mb-4">
                                <h4 className="text-emerald-300 text-sm font-semibold mb-2">Key Features:</h4>
                                <ul className="space-y-1">
                                    {service.features.map((feature, index) => (
                                        <li key={index} className="text-sm text-gray-400 flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Duration */}
                            <div className="pt-4 border-t border-emerald-900/30">
                                <div className="text-sm text-emerald-300">
                                    <span className="font-medium">Typical Duration:</span> {service.duration}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-emerald-900/20 to-teal-900/20 border border-emerald-800/30 rounded-3xl p-8 md:p-12 mb-20"
                >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { value: "500+", label: "Projects Completed" },
                            { value: "25+", label: "Years Experience" },
                            { value: "100%", label: "Client Satisfaction" },
                            { value: "50+", label: "Awards Won" },
                        ].map((stat, index) => (
                            <div key={index} className="text-center">
                                <motion.div
                                    initial={{ scale: 0.5, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                    viewport={{ once: true }}
                                    className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent mb-2"
                                >
                                    {stat.value}
                                </motion.div>
                                <div className="text-gray-300 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ConstructionShowcase;