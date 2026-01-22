
"use client";

import { Github } from "lucide-react";
import Link from "next/link";

export default function Header() {
    return (
        <header className="w-full max-w-7xl mx-auto p-6 flex justify-between items-center z-10 relative">
            <div className="flex items-center space-x-2">
                {/* Logo mark could go here */}
                <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)] animate-pulse" />
                <span className="font-bold text-lg tracking-tighter text-white">
                    TIMETO<span className="text-cyan-400">CRACK</span>
                </span>
            </div>

            <Link
                href="https://github.com/MdSagorMunshi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors group"
            >
                <span className="hidden md:inline text-xs font-mono uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0">
                    MdSagorMunshi
                </span>
                <Github size={20} />
            </Link>
        </header>
    );
}
