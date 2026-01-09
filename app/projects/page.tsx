// app/projects/page.tsx - Updated with navigation
import ProjectsGrid from '@/components/ProjectsGrid';
import Link from 'next/link';
import { FaHome, FaArrowLeft } from 'react-icons/fa';

export default function ProjectsPage() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white">
            {/* Navigation Header */}
            <div className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-emerald-900/30">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-emerald-300 hover:text-emerald-400 transition-colors"
                        >
                            <FaArrowLeft />
                            <span>Back to Home</span>
                        </Link>

                        <Link
                            href="/"
                            className="flex items-center gap-2 text-white hover:text-emerald-300 transition-colors"
                        >
                            <FaHome />
                            <span className="hidden sm:inline">Eulogia Construction</span>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 pt-8">
                {/* Hero Section */}
                <div className="max-w-6xl mx-auto mb-12">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 text-center">
                        <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-green-400 bg-clip-text text-transparent">
                            Our Portfolio
                        </span>
                    </h1>
                    <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto">
                        Explore our diverse portfolio of construction projects that showcase innovation,
                        sustainability, and exceptional craftsmanship.
                    </p>
                </div>

                {/* Stats Banner */}
                <div className="max-w-6xl mx-auto mb-16">
                    <div className="bg-gradient-to-r from-emerald-900/20 to-teal-900/20 border border-emerald-800/30 rounded-3xl p-8">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                            <div className="text-center">
                                <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2">156</div>
                                <div className="text-sm text-gray-300">Total Projects</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl md:text-4xl font-bold text-teal-400 mb-2">142</div>
                                <div className="text-sm text-gray-300">Completed</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">14</div>
                                <div className="text-sm text-gray-300">Ongoing</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl md:text-4xl font-bold text-emerald-300 mb-2">$4.2B</div>
                                <div className="text-sm text-gray-300">Total Value</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl md:text-4xl font-bold text-teal-300 mb-2">98.7%</div>
                                <div className="text-sm text-gray-300">Satisfaction</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl md:text-4xl font-bold text-green-300 mb-2">89</div>
                                <div className="text-sm text-gray-300">Green Certified</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Projects Grid */}
                <ProjectsGrid />

                {/* CTA Section */}
                <div className="max-w-6xl mx-auto mt-20">
                    <div className="bg-gradient-to-r from-emerald-900/20 to-teal-900/20 border border-emerald-800/30 rounded-3xl p-8 md:p-12 text-center">
                        <h2 className="text-3xl font-bold text-white mb-6">
                            Ready to Start Your Project?
                        </h2>
                        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                            Join our list of satisfied clients and experience the Eulogia Construction
                            difference. Let's build something exceptional together.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold text-lg hover:shadow-2xl hover:shadow-emerald-900/30 transition-all"
                            >
                                Start Your Project
                            </Link>
                            <Link
                                href="/services"
                                className="px-8 py-4 rounded-xl bg-gray-800 text-gray-300 font-semibold text-lg border border-emerald-900/30 hover:border-emerald-500/50 transition-all"
                            >
                                View Our Services
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Back to Home Button at bottom */}
                <div className="max-w-6xl mx-auto mt-12 text-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-6 py-3 text-emerald-300 hover:text-emerald-400 transition-colors"
                    >
                        <FaArrowLeft />
                        Return to Homepage
                    </Link>
                </div>
            </div>
        </main>
    );
}