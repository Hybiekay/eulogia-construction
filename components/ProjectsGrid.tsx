// components/ProjectsGrid.tsx - Updated with slugs
"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from 'next/link';
import Image from 'next/image';
import { FaMapMarkerAlt, FaCalendar, FaRulerCombined, FaCheckCircle, FaClock, FaSearch, FaFilter } from "react-icons/fa";
import projectsData from '@/data/projects.json';
import { cn } from '@/lib/utils';

const ProjectsGrid = () => {
    const projects = projectsData.projects;
    const [searchTerm, setSearchTerm] = useState("");
    const [filterCategory, setFilterCategory] = useState("All");
    const [filterStatus, setFilterStatus] = useState("All");

    // Get unique categories and statuses
    const categories = ["All", ...Array.from(new Set(projects.map(p => p.category)))];
    const statuses = ["All", ...Array.from(new Set(projects.map(p => p.status)))];

    // Filter projects
    const filteredProjects = projects.filter(project => {
        const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.location.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory = filterCategory === "All" || project.category === filterCategory;
        const matchesStatus = filterStatus === "All" || project.status === filterStatus;

        return matchesSearch && matchesCategory && matchesStatus;
    });

    // Status color mapping
    const statusColors: { [key: string]: string } = {
        "Completed": "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
        "In Progress": "bg-amber-500/20 text-amber-300 border-amber-500/30",
        "Planning": "bg-blue-500/20 text-blue-300 border-blue-500/30",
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
        <div className="max-w-6xl mx-auto">
            {/* Filters */}
            <div className="mb-12">
                <div className="bg-gray-900/50 backdrop-blur-sm border border-emerald-900/30 rounded-2xl p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        {/* Search */}
                        <div className="relative">
                            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search projects..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-emerald-900/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500/50"
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="relative">
                            <FaFilter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-emerald-900/30 rounded-xl text-white appearance-none focus:outline-none focus:border-emerald-500/50"
                            >
                                {categories.map(category => (
                                    <option key={category} value={category}>
                                        {category === "All" ? "All Categories" : category}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Status Filter */}
                        <div className="relative">
                            <FaFilter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-emerald-900/30 rounded-xl text-white appearance-none focus:outline-none focus:border-emerald-500/50"
                            >
                                {statuses.map(status => (
                                    <option key={status} value={status}>
                                        {status === "All" ? "All Statuses" : status}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Filter Results */}
                    <div className="flex flex-wrap items-center justify-between">
                        <div className="text-gray-300">
                            Showing {filteredProjects.length} of {projects.length} projects
                        </div>
                        <div className="flex gap-2 mt-4 md:mt-0">
                            {(filterCategory !== "All" || filterStatus !== "All") && (
                                <button
                                    onClick={() => {
                                        setFilterCategory("All");
                                        setFilterStatus("All");
                                        setSearchTerm("");
                                    }}
                                    className="px-4 py-2 text-sm bg-gray-800 text-gray-300 rounded-lg border border-emerald-900/30 hover:border-emerald-500/50 transition-all"
                                >
                                    Clear Filters
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Projects Grid */}
            {filteredProjects.length > 0 ? (
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {filteredProjects.map((project) => (
                        <motion.div
                            key={project.id}
                            variants={itemVariants}
                            whileHover={{ y: -5 }}
                            className="group"
                        >
                            <Link href={`/projects/${project.slug}`}>
                                <div className="bg-gray-900/50 backdrop-blur-sm border border-emerald-900/30 rounded-2xl overflow-hidden shadow-2xl shadow-emerald-900/5 h-full transition-all duration-300 group-hover:border-emerald-500/50 group-hover:shadow-emerald-900/20">
                                    {/* Project Image */}
                                    <div className="relative h-48 overflow-hidden">
                                        <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-20`}></div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="text-5xl font-bold text-white/10">EC</div>
                                        </div>

                                        {/* Status Badge */}
                                        <div className="absolute top-4 right-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[project.status]}`}>
                                                {project.status}
                                            </span>
                                        </div>

                                        {/* Category Badge */}
                                        <div className="absolute top-4 left-4">
                                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-900/80 text-emerald-300 border border-emerald-800/50">
                                                {project.category}
                                            </span>
                                        </div>

                                        {/* Gallery Count */}
                                        {project.gallery && project.gallery.length > 0 && (
                                            <div className="absolute bottom-4 right-4">
                                                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-gray-900/80 text-gray-300 text-sm backdrop-blur-sm">
                                                    <span>{project.gallery.length}</span>
                                                    <span>photos</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Project Content */}
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="text-gray-400 mb-6 line-clamp-2">
                                            {project.description}
                                        </p>

                                        {/* Project Details */}
                                        <div className="grid grid-cols-2 gap-4 mb-6">
                                            <div className="flex items-center gap-2 text-sm text-gray-300">
                                                <FaMapMarkerAlt className="text-emerald-400" />
                                                <span className="truncate">{project.location}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-gray-300">
                                                <FaCalendar className="text-teal-400" />
                                                <span>{project.year}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-gray-300">
                                                <FaRulerCombined className="text-green-400" />
                                                <span className="truncate">{project.size}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-gray-300">
                                                {project.status === "Completed" ? (
                                                    <FaCheckCircle className="text-emerald-400" />
                                                ) : (
                                                    <FaClock className="text-amber-400" />
                                                )}
                                                <span>{project.duration}</span>
                                            </div>
                                        </div>

                                        {/* Features Preview */}
                                        <div className="mb-6">
                                            <h4 className="text-emerald-300 text-sm font-semibold mb-3">Key Features</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {project.features.slice(0, 3).map((feature, index) => (
                                                    <span
                                                        key={index}
                                                        className="px-3 py-1 text-xs rounded-full bg-emerald-900/30 text-emerald-300 border border-emerald-800/50"
                                                    >
                                                        {feature}
                                                    </span>
                                                ))}
                                                {project.features.length > 3 && (
                                                    <span className="px-3 py-1 text-xs rounded-full bg-gray-800 text-gray-400">
                                                        +{project.features.length - 3} more
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* View Details Button */}
                                        <div className="pt-4 border-t border-emerald-900/30">
                                            <button className="w-full px-4 py-3 rounded-xl bg-gray-800 text-gray-300 font-semibold border border-emerald-900/30 hover:border-emerald-500/50 hover:text-emerald-300 transition-all flex items-center justify-center gap-2">
                                                View Project Details
                                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            ) : (
                <div className="text-center py-16">
                    <div className="text-6xl mb-4">🔍</div>
                    <h3 className="text-2xl font-bold text-gray-300 mb-2">No Projects Found</h3>
                    <p className="text-gray-400">Try adjusting your search or filters</p>
                </div>
            )}
        </div>
    );
};

export default ProjectsGrid;