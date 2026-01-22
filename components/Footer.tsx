
"use client";

import { Heart } from "lucide-react";

interface FooterProps {
    onOpenLegal: (tab: 'privacy' | 'terms') => void;
}

export default function Footer({ onOpenLegal }: FooterProps) {
    return (
        <footer className="w-full max-w-4xl mx-auto mt-20 pb-8 text-center text-gray-500 text-xs font-mono">
            <div className="flex justify-center items-center space-x-2 mb-4">
                <span>Built with</span>
                <Heart size={10} className="text-red-500 fill-red-500" />
                <span>by <strong className="text-gray-300">Ryan Shelby</strong></span>
            </div>

            <div className="flex justify-center space-x-6">
                <button
                    onClick={() => onOpenLegal('privacy')}
                    className="hover:text-cyan-400 transition-colors uppercase tracking-wider"
                >
                    Privacy Policy
                </button>
                <button
                    onClick={() => onOpenLegal('terms')}
                    className="hover:text-cyan-400 transition-colors uppercase tracking-wider"
                >
                    Terms & Conditions
                </button>
            </div>

            <div className="mt-4 opacity-50">
                &copy; 2026 All systems operational.
            </div>
        </footer>
    );
}
