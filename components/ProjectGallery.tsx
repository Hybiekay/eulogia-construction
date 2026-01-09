// components/ProjectGallery.tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes, FaExpand } from "react-icons/fa";

interface ProjectGalleryProps {
    images: string[];
    projectTitle: string;
}

const ProjectGallery = ({ images, projectTitle }: ProjectGalleryProps) => {
    const [selectedImage, setSelectedImage] = useState<number | null>(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    const openLightbox = (index: number) => {
        setSelectedImage(index);
        setCurrentIndex(index);
    };

    const closeLightbox = () => {
        setSelectedImage(null);
    };

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    return (
        <>
            {/* Gallery Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {images.map((image, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        onClick={() => openLightbox(index)}
                        className="relative aspect-square cursor-pointer group"
                    >
                        {/* Image Container */}
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 to-teal-900/20 rounded-xl overflow-hidden border border-emerald-900/30">
                            <div className="absolute inset-0 bg-gray-800"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-4xl font-bold text-white/10">IMG</div>
                            </div>

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300"></div>

                            {/* Expand Icon */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="p-4 bg-black/50 rounded-full">
                                    <FaExpand className="text-white text-2xl" />
                                </div>
                            </div>

                            {/* Image Number */}
                            <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/50 rounded text-xs text-white">
                                {index + 1}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
                        onClick={closeLightbox}
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeLightbox}
                            className="absolute top-6 right-6 text-white text-2xl p-2 hover:text-emerald-400 transition-colors z-10"
                        >
                            <FaTimes />
                        </button>

                        {/* Navigation Buttons */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                goToPrevious();
                            }}
                            className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white text-2xl p-4 hover:text-emerald-400 transition-colors z-10"
                        >
                            <FaChevronLeft />
                        </button>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                goToNext();
                            }}
                            className="absolute right-6 top-1/2 transform -translate-y-1/2 text-white text-2xl p-4 hover:text-emerald-400 transition-colors z-10"
                        >
                            <FaChevronRight />
                        </button>

                        {/* Current Image */}
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="relative w-full max-w-4xl h-full max-h-[80vh]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 to-teal-900/10 rounded-xl overflow-hidden">
                                <div className="absolute inset-0 bg-gray-900"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-6xl font-bold text-white/10">IMG</div>
                                </div>
                            </div>

                            {/* Image Info */}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                                <div className="text-white font-semibold">{projectTitle}</div>
                                <div className="text-gray-300 text-sm">
                                    Image {currentIndex + 1} of {images.length}
                                </div>
                            </div>
                        </motion.div>

                        {/* Thumbnail Strip */}
                        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
                            {images.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setCurrentIndex(index);
                                    }}
                                    className={`w-2 h-2 rounded-full transition-all ${currentIndex === index
                                            ? "bg-emerald-500 scale-125"
                                            : "bg-gray-600 hover:bg-gray-400"
                                        }`}
                                />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ProjectGallery;