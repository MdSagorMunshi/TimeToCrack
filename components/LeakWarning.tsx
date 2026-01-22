
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Skull } from "lucide-react";

interface LeakWarningProps {
    leakCount: number | null;
    loading: boolean;
}

export default function LeakWarning({ leakCount, loading }: LeakWarningProps) {
    if (loading) {
        return (
            <div className="flex items-center space-x-2 text-xs font-mono text-gray-500 animate-pulse mt-2 justify-center">
                <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
                <span>CHECKING BREACH DATABASES...</span>
            </div>
        );
    }

    return (
        <AnimatePresence>
            {leakCount !== null && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden mt-4"
                >
                    {leakCount > 0 ? (
                        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 flex items-center space-x-3 text-red-200">
                            <Skull size={24} className="text-red-500" />
                            <div className="flex-1">
                                <div className="font-bold text-sm uppercase text-red-400">Publicly Leaked Password</div>
                                <div className="text-xs">Seen in <span className="font-mono font-bold text-white">{leakCount.toLocaleString()}</span> known data breaches.</div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-2 flex items-center space-x-2 justify-center text-emerald-400/80 text-xs">
                            <ShieldCheck size={14} />
                            <span>Not found in public breach databases (yet).</span>
                        </div>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
