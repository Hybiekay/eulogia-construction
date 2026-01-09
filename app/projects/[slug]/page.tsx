// app/projects/[slug]/page.tsx - Individual project page with gallery
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
    FaArrowLeft,
    FaMapMarkerAlt,
    FaCalendar,
    FaRulerCombined,
    FaCheckCircle,
    FaClock,
    FaUsers,
    FaDollarSign,
    FaLeaf,
    FaBuilding,
    FaTools,
    FaTrophy,
    FaExpand,
    FaChevronLeft,
    FaChevronRight
} from 'react-icons/fa';
import projectsData from '@/data/projects.json';
import { getGradientClass } from '@/lib/utils';
import ProjectGallery from '@/components/ProjectGallery';

interface ProjectPageProps {
    params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
    const { slug } = await params;
    const project = projectsData.projects.find(p => p.slug === slug);

    if (!project) {
        notFound();
    }

    // Status configuration
    const statusConfig = {
        "Completed": {
            icon: <FaCheckCircle className="text-emerald-400" />,
            color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
            text: "Successfully completed and delivered"
        },
        "In Progress": {
            icon: <FaClock className="text-amber-400" />,
            color: "bg-amber-500/20 text-amber-300 border-amber-500/30",
            text: "Currently under construction"
        },
        "Planning": {
            icon: <FaBuilding className="text-blue-400" />,
            color: "bg-blue-500/20 text-blue-300 border-blue-500/30",
            text: "In planning and design phase"
        }
    };

    return (
        <main className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white pt-20">
            {/* Back Navigation */}
            <div className="container mx-auto px-4 py-6">
                <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 text-emerald-300 hover:text-emerald-400 transition-colors"
                >
                    <FaArrowLeft />
                    Back to Projects
                </Link>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="max-w-6xl mx-auto">
                    {/* Project Hero */}
                    <div className="bg-gray-900/50 backdrop-blur-sm border border-emerald-900/30 rounded-3xl overflow-hidden mb-12">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
                            {/* Left Column - Image & Gallery */}
                            <div className="lg:col-span-2">
                                <div className={`relative h-64 md:h-96 rounded-2xl overflow-hidden mb-6 ${getGradientClass(project.gradient)}`}>
                                    <div className="absolute inset-0 opacity-20"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-8xl font-bold text-white/10">EC</div>
                                    </div>

                                    {/* Badges */}
                                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                                        <span className={`px-4 py-2 rounded-full text-sm font-semibold border flex items-center gap-2 ${statusConfig[project.status].color}`}>
                                            {statusConfig[project.status].icon}
                                            {project.status}
                                        </span>
                                        <span className="px-4 py-2 rounded-full text-sm font-semibold bg-gray-900/90 text-emerald-300 border border-emerald-800/50 backdrop-blur-sm">
                                            {project.category}
                                        </span>
                                    </div>

                                    {/* Gallery Preview */}
                                    {project.gallery && project.gallery.length > 0 && (
                                        <div className="absolute bottom-4 right-4">
                                            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900/90 text-gray-300 backdrop-blur-sm border border-emerald-800/50">
                                                <FaExpand />
                                                <span>{project.gallery.length} photos</span>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Quick Stats */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="p-4 bg-gray-800/50 rounded-xl border border-emerald-900/30">
                                        <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                                            <FaMapMarkerAlt />
                                            Location
                                        </div>
                                        <div className="text-white font-semibold">{project.location}</div>
                                    </div>
                                    <div className="p-4 bg-gray-800/50 rounded-xl border border-emerald-900/30">
                                        <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                                            <FaCalendar />
                                            Year
                                        </div>
                                        <div className="text-white font-semibold">{project.year}</div>
                                    </div>
                                    <div className="p-4 bg-gray-800/50 rounded-xl border border-emerald-900/30">
                                        <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                                            <FaRulerCombined />
                                            Size
                                        </div>
                                        <div className="text-white font-semibold">{project.size}</div>
                                    </div>
                                    <div className="p-4 bg-gray-800/50 rounded-xl border border-emerald-900/30">
                                        <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                                            <FaClock />
                                            Duration
                                        </div>
                                        <div className="text-white font-semibold">{project.duration}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - Details */}
                            <div className="space-y-6">
                                <div>
                                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{project.title}</h1>
                                    <p className="text-gray-300">{project.description}</p>
                                </div>

                                {/* Project Highlights */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4 p-4 bg-gray-800/30 rounded-xl border border-emerald-900/30">
                                        <div className="p-3 rounded-xl bg-emerald-500/20">
                                            <FaUsers className="text-emerald-400 text-xl" />
                                        </div>
                                        <div>
                                            <div className="text-sm text-gray-400">Team Size</div>
                                            <div className="font-bold text-white">{project.teamSize}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 p-4 bg-gray-800/30 rounded-xl border border-emerald-900/30">
                                        <div className="p-3 rounded-xl bg-teal-500/20">
                                            <FaDollarSign className="text-teal-400 text-xl" />
                                        </div>
                                        <div>
                                            <div className="text-sm text-gray-400">Budget</div>
                                            <div className="font-bold text-white">{project.budget}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 p-4 bg-gray-800/30 rounded-xl border border-emerald-900/30">
                                        <div className="p-3 rounded-xl bg-green-500/20">
                                            <FaLeaf className="text-green-400 text-xl" />
                                        </div>
                                        <div>
                                            <div className="text-sm text-gray-400">Client</div>
                                            <div className="font-bold text-white">{project.client}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Project Gallery */}
                    {project.gallery && project.gallery.length > 0 && (
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold text-emerald-300 mb-8">Project Gallery</h2>
                            <ProjectGallery images={project.gallery} projectTitle={project.title} />
                        </div>
                    )}

                    {/* Features & Details */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                        {/* Features */}
                        <div className="bg-gray-900/50 backdrop-blur-sm border border-emerald-900/30 rounded-3xl p-8">
                            <h3 className="text-2xl font-bold text-emerald-300 mb-6">Project Features</h3>
                            <div className="space-y-4">
                                {project.features.map((feature, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-emerald-500/20 mt-1">
                                            <FaCheckCircle className="text-emerald-400" />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-white">{feature}</div>
                                            <div className="text-gray-400 text-sm mt-1">
                                                Enhancing project value and performance
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Challenges & Solutions */}
                        <div className="space-y-8">
                            {/* Challenges */}
                            <div className="bg-gray-900/50 backdrop-blur-sm border border-amber-900/30 rounded-3xl p-8">
                                <h3 className="text-2xl font-bold text-amber-300 mb-6 flex items-center gap-2">
                                    <FaTools />
                                    Challenges
                                </h3>
                                <ul className="space-y-3">
                                    {project.challenges.map((challenge, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <div className="p-2 rounded-lg bg-amber-500/20 mt-1">
                                                <div className="text-amber-400 font-bold">!</div>
                                            </div>
                                            <div className="text-gray-300">{challenge}</div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Solutions */}
                            <div className="bg-gray-900/50 backdrop-blur-sm border border-emerald-900/30 rounded-3xl p-8">
                                <h3 className="text-2xl font-bold text-emerald-300 mb-6 flex items-center gap-2">
                                    <FaCheckCircle />
                                    Our Solutions
                                </h3>
                                <ul className="space-y-3">
                                    {project.solutions.map((solution, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <div className="p-2 rounded-lg bg-emerald-500/20 mt-1">
                                                <div className="text-emerald-400 font-bold">✓</div>
                                            </div>
                                            <div className="text-gray-300">{solution}</div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Related Projects */}
                    <div className="mb-12">
                        <h3 className="text-3xl font-bold text-emerald-300 mb-8">Related Projects</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {projectsData.projects
                                .filter(p => p.category === project.category && p.slug !== project.slug)
                                .slice(0, 3)
                                .map(relatedProject => (
                                    <Link
                                        key={relatedProject.id}
                                        href={`/projects/${relatedProject.slug}`}
                                        className="group block"
                                    >
                                        <div className="bg-gray-900/50 backdrop-blur-sm border border-emerald-900/30 rounded-2xl p-6 hover:border-emerald-500/50 transition-all duration-300 h-full">
                                            <div className="flex items-center justify-between mb-4">
                                                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-900/30 text-emerald-300">
                                                    {relatedProject.category}
                                                </span>
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[relatedProject.status]}`}>
                                                    {relatedProject.status}
                                                </span>
                                            </div>
                                            <h4 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors mb-2">
                                                {relatedProject.title}
                                            </h4>
                                            <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                                                {relatedProject.description}
                                            </p>
                                            <div className="flex items-center gap-2 text-sm text-gray-300">
                                                <FaMapMarkerAlt className="text-emerald-400" />
                                                <span>{relatedProject.location}</span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}