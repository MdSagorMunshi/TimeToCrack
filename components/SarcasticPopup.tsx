
"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Skull, XCircle } from "lucide-react";
import useAudio from "@/hooks/useAudio";

interface SarcasticPopupProps {
    isOpen: boolean;
    onClose: () => void;
    leakCount: number;
    insult: string;
}

export const INSULTS = [
    "Wow. Very original.",
    "My grandma hacks this in her sleep.",
    "Did you find this on a post-it note?",
    "Hackers love this one simple trick.",
    "I've seen better entropy in a bowl of alphabet soup.",
    "Is your other password 'password'?",
    "Security through obscurity? More like security through comedy.",
    "Brute force? No, just a gentle nudge.",
    "A moment of silence for your digital safety.",
    "Try '123456' next, it matches your vibe.",
    "This password was sponsored by the Dark Web.",
    "I bet you use this for your bank account too.",
    "Even my cat wouldn't type this by accident.",
    "Resetting your password won't fix your creativity.",
    "Congratulations, you just made a hacker's day.",
    "This is why we can't have nice things.",
    "Loading... disappointment.",
    "You call that a password? I call it a welcome mat.",
    "Bold strategy, Cotton. Let's see if it pays off.",
    "Might as well just leave the front door open."
];

export function getRandomInsult() {
    return INSULTS[Math.floor(Math.random() * INSULTS.length)];
}

export default function SarcasticPopup({ isOpen, onClose, leakCount, insult }: SarcasticPopupProps) {
    const { playFail } = useAudio();

    useEffect(() => {
        if (isOpen) {
            playFail();
        }
    }, [isOpen, playFail]);

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 pointer-events-none">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ scale: 0.5, y: 100, rotate: -10, opacity: 0 }}
                        animate={{ scale: 1, y: 0, rotate: 0, opacity: 1 }}
                        exit={{ scale: 0.5, y: 100, rotate: 10, opacity: 0 }}
                        className="bg-[#111] border-2 border-red-500 w-full max-w-sm p-6 rounded-2xl shadow-[0_0_50px_rgba(239,68,68,0.5)] relative pointer-events-auto text-center"
                    >
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-red-600 rounded-full p-3 border-4 border-[#111]">
                            <Skull size={32} className="text-white animate-pulse" />
                        </div>

                        <h3 className="mt-6 text-2xl font-black text-red-500 uppercase italic">
                            SERIOUSLY?
                        </h3>

                        <p className="text-white text-lg font-bold mt-2 mb-4 leading-tight">
                            {insult}
                        </p>

                        <div className="bg-red-900/20 p-3 rounded-lg border border-red-500/30 mb-6">
                            <p className="text-xs text-red-300 uppercase tracking-widest mb-1">LEAK COUNT</p>
                            <p className="text-xl font-mono text-red-400">{leakCount.toLocaleString()}</p>
                        </div>

                        <button
                            onClick={onClose}
                            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center space-x-2"
                        >
                            <span>I ACCEPT MY SHAME</span>
                            <XCircle size={20} />
                        </button>

                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
