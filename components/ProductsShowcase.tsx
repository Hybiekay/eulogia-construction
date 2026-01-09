// components/ProductsShowcase.tsx - Fixed version
"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FaShoppingCart, FaStar, FaTag, FaCheck, FaThermometerHalf, FaBolt, FaTint, FaLeaf, FaShieldAlt } from "react-icons/fa";
import productsData from '@/data/products.json';
import { getGradientClass, cn } from '@/lib/utils';

const ProductsShowcase = () => {
    const products = productsData.products;
    const categories = productsData.categories;
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

    const filteredProducts = selectedCategory === "All"
        ? products
        : products.filter(product => product.category === selectedCategory);

    // Icon mapping for features
    const featureIcons: { [key: string]: React.ReactNode } = {
        "Energy Efficient": <FaBolt className="text-emerald-400" />,
        "Fire Resistant": <FaThermometerHalf className="text-amber-400" />,
        "Solar Generation": <FaBolt className="text-yellow-400" />,
        "Water Recycling": <FaTint className="text-blue-400" />,
        "Sustainable Materials": <FaLeaf className="text-green-400" />,
        "HEPA Filtration": <FaShieldAlt className="text-teal-400" />,
        "Moisture Resistant": <FaTint className="text-blue-400" />,
        "Easy Installation": <FaCheck className="text-emerald-400" />,
        "Weather Resistant": <FaThermometerHalf className="text-sky-400" />,
        "50-year Warranty": <FaShieldAlt className="text-amber-400" />,
        "Aesthetic Design": <FaStar className="text-purple-400" />,
        "Auto-Tinting": <FaBolt className="text-indigo-400" />,
        "Thermal Insulation": <FaThermometerHalf className="text-orange-400" />,
        "UV Protection": <FaShieldAlt className="text-violet-400" />,
        "Smart Home Integration": <FaBolt className="text-cyan-400" />,
        "Leak Detection": <FaTint className="text-blue-400" />,
        "Low Flow": <FaTint className="text-emerald-400" />,
        "Smart Monitoring": <FaBolt className="text-teal-400" />,
        "Water Resistant": <FaTint className="text-blue-400" />,
        "Easy Maintenance": <FaCheck className="text-green-400" />,
        "Non-Toxic": <FaLeaf className="text-emerald-400" />,
        "Energy Star Rated": <FaStar className="text-green-400" />,
        "Zone Control": <FaThermometerHalf className="text-teal-400" />,
        "Wi-Fi Enabled": <FaBolt className="text-blue-400" />,
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
            },
        },
    };

    return (
        <section id="products" className="py-20 px-4 bg-gradient-to-b from-gray-950/50 to-gray-900">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                            Premium Building Materials
                        </span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                        High-quality, sustainable construction materials for every project need.
                    </p>

                    {/* Category Filters */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {categories.map((category) => (
                            <motion.button
                                key={category}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setSelectedCategory(category)}
                                className={cn(
                                    "px-6 py-3 rounded-full border transition-all duration-300 flex items-center gap-2",
                                    selectedCategory === category
                                        ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-transparent shadow-lg shadow-emerald-900/30"
                                        : "bg-gray-900/50 border-emerald-900/30 text-gray-300 hover:border-emerald-500/50"
                                )}
                            >
                                {category === "All" && <FaTag className="text-sm" />}
                                {category}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>

                {/* Products Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {filteredProducts.map((product) => (
                        <motion.div
                            key={product.id}
                            variants={itemVariants}
                            onMouseEnter={() => setHoveredProduct(product.id)}
                            onMouseLeave={() => setHoveredProduct(null)}
                            className="group relative"
                        >
                            {/* Popular Badge */}
                            {product.popular && (
                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                                    <div className="flex items-center gap-1 px-4 py-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-white text-sm font-semibold shadow-lg">
                                        <FaStar className="text-xs" />
                                        <span>Popular</span>
                                    </div>
                                </div>
                            )}

                            {/* Product Card */}
                            <div className="bg-gray-900/50 backdrop-blur-sm border border-emerald-900/30 rounded-2xl overflow-hidden shadow-2xl shadow-emerald-900/5 h-full transition-all duration-300 group-hover:border-emerald-500/50 group-hover:shadow-emerald-900/20">
                                {/* Product Image */}
                                <div className="relative h-48 overflow-hidden">
                                    <div className={`absolute inset-0 ${getGradientClass(product.gradient)} opacity-20`}></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-5xl font-bold text-white/10">EC</div>
                                    </div>
                                    {/* Category Badge */}
                                    <div className="absolute top-4 left-4">
                                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-900/80 text-emerald-300 border border-emerald-800/50">
                                            {product.category}
                                        </span>
                                    </div>
                                </div>

                                {/* Product Content */}
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                                            {product.name}
                                        </h3>
                                        <div className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                                            {product.price}
                                        </div>
                                    </div>

                                    <p className="text-gray-400 mb-6">{product.description}</p>

                                    {/* Features */}
                                    <div className="mb-6">
                                        <h4 className="text-emerald-300 text-sm font-semibold mb-3 flex items-center gap-2">
                                            <FaCheck className="text-emerald-400" />
                                            Key Features
                                        </h4>
                                        <div className="grid grid-cols-2 gap-2">
                                            {product.features.slice(0, 4).map((feature, index) => (
                                                <div key={index} className="flex items-center gap-2 text-sm text-gray-300">
                                                    {featureIcons[feature] || <FaCheck className="text-emerald-400 text-xs" />}
                                                    <span className="truncate">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Specifications */}
                                    <div className="mb-6 pt-6 border-t border-emerald-900/30">
                                        <h4 className="text-emerald-300 text-sm font-semibold mb-3">Specifications</h4>
                                        <div className="grid grid-cols-2 gap-3">
                                            {Object.entries(product.specs).map(([key, value]) => (
                                                <div key={key} className="text-sm">
                                                    <div className="text-gray-500 uppercase text-xs font-semibold truncate">
                                                        {key}
                                                    </div>
                                                    <div className="text-gray-300 font-medium truncate">{value}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-3">
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-emerald-900/30 transition-all"
                                        >
                                            <FaShoppingCart />
                                            Add to Quote
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="px-4 py-3 rounded-xl bg-gray-800 text-gray-300 font-semibold border border-emerald-900/30 hover:border-emerald-500/50 transition-all"
                                        >
                                            Details
                                        </motion.button>
                                    </div>
                                </div>

                                {/* Hover Effect Overlay */}
                                {hoveredProduct === product.id && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent pointer-events-none rounded-2xl"
                                    />
                                )}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Empty State */}
                {filteredProducts.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-16"
                    >
                        <div className="text-6xl mb-4">🏗️</div>
                        <h3 className="text-2xl font-bold text-gray-300 mb-2">No Products Found</h3>
                        <p className="text-gray-400">We're expanding our product range. Check back soon!</p>
                    </motion.div>
                )}

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mt-20 text-center"
                >
                    <div className="bg-gradient-to-r from-emerald-900/20 to-teal-900/20 border border-emerald-800/30 rounded-3xl p-8 md:p-12">
                        <h3 className="text-3xl font-bold mb-6">
                            <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                                Need Custom Solutions?
                            </span>
                        </h3>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
                            We provide custom material solutions for unique project requirements.
                            Our experts will help you select the perfect materials for your specific needs.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold text-lg shadow-2xl shadow-emerald-900/30 hover:shadow-emerald-900/50 transition-all"
                            >
                                Request Custom Quote
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 rounded-xl bg-gray-800 text-gray-300 font-semibold text-lg border border-emerald-900/30 hover:border-emerald-500/50 transition-all"
                            >
                                Download Catalog
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProductsShowcase;