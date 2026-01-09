// components/ProjectsShowcase.tsx - Updated to use JSON
"use client";

import { motion } from "framer-motion";
import Link from 'next/link';
import { FaMapMarkerAlt, FaCalendar, FaArrowRight } from "react-icons/fa";
import projectsData from '@/data/projects.json';
import content from '@/data/content.json';

const ProjectsShowcase = () => {
    const projects = projectsData.projects.slice(0, 3); // Show only 3 on homepage
    const { buttons, homepage } = content;

    // Status color mapping
    const statusColors: { [key: string]: string } = {
        "Completed": "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
        "In Progress": "bg-amber-500/20 text-amber-300 border-amber-500/30",
        "Planning": "bg-blue-500/20 text-blue-300 border-blue-500/30",
    };

    return (
        <section id="projects" className="py-20 px-4 bg-gradient-to-b from-gray-900 to-gray-950">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        <span className="bg-gradient-to-r from-teal-400 to-emerald-300 bg-clip-text text-transparent">
                            {homepage.sections.projects.title}
                        </span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        {homepage.sections.projects.description}
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    {projects.map((project) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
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
                                    </div>

                                    {/* Project Content */}
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-sm font-semibold text-emerald-400">
                                                {project.category}
                                            </span>
                                            <span className="text-sm text-gray-400">{project.year}</span>
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-4 group-hover:text-emerald-300 transition-colors">
                                            {project.title}
                                        </h3>

                                        <p className="text-gray-400 mb-6 line-clamp-2">{project.description}</p>

                                        {/* Project Details */}
                                        <div className="grid grid-cols-2 gap-4 mb-6">
                                            <div className="flex items-center gap-2 text-sm text-gray-300">
                                                <FaMapMarkerAlt className="text-emerald-400" />
                                                <span className="truncate">{project.location}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-gray-300">
                                                <FaCalendar className="text-teal-400" />
                                                <span>{project.duration}</span>
                                            </div>
                                        </div>

                                        {/* Features Preview */}
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {project.features.slice(0, 2).map((feature, index) => (
                                                <span
                                                    key={index}
                                                    className="px-3 py-1 text-xs rounded-full bg-emerald-900/30 text-emerald-300 border border-emerald-800/50"
                                                >
                                                    {feature}
                                                </span>
                                            ))}
                                        </div>

                                        {/* View Button */}
                                        <div className="pt-4 border-t border-emerald-900/30">
                                            <button className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-600/10 to-teal-600/10 text-emerald-300 font-semibold border border-emerald-900/30 hover:border-emerald-500/50 hover:bg-emerald-600/20 transition-all flex items-center justify-center gap-2">
                                                {buttons.viewProjectDetails}
                                                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center">
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold text-lg hover:shadow-2xl hover:shadow-emerald-900/30 transition-all"
                    >
                        {buttons.viewAllProjects}
                        <FaArrowRight />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ProjectsShowcase;