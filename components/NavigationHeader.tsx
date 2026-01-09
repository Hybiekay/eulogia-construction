// components/NavigationHeader.tsx
import Link from 'next/link';
import { FaHome, FaArrowLeft, FaBuilding, FaHammer } from 'react-icons/fa';

interface NavigationHeaderProps {
    title?: string;
    showBack?: boolean;
    showHome?: boolean;
}

const NavigationHeader = ({
    title = "Eulogia Construction",
    showBack = true,
    showHome = true
}: NavigationHeaderProps) => {
    return (
        <div className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-emerald-900/30">
            <div className="container mx-auto px-4 py-3">
                <div className="flex items-center justify-between">
                    {/* Left side - Back button */}
                    {showBack && (
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-emerald-300 hover:text-emerald-400 transition-colors group"
                        >
                            <div className="p-2 rounded-lg bg-emerald-900/30 group-hover:bg-emerald-800/30 transition-colors">
                                <FaArrowLeft className="text-sm" />
                            </div>
                            <span className="hidden sm:inline">Home</span>
                        </Link>
                    )}

                    {/* Center - Title */}
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500">
                            <FaBuilding className="text-white text-lg" />
                        </div>
                        <span className="font-bold text-white">{title}</span>
                    </div>

                    {/* Right side - Home button */}
                    {showHome && (
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-gray-300 hover:text-emerald-300 transition-colors group"
                        >
                            <div className="p-2 rounded-lg bg-gray-800 group-hover:bg-emerald-900/30 transition-colors">
                                <FaHome className="text-lg" />
                            </div>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NavigationHeader;