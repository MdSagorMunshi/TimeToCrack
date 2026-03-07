
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import { Penalty } from "@/lib/cryptoMath";
import MathVisualizer from "./SearchSpaceVisualizer";
import KeyboardHeatmap from "./KeyboardHeatmap";
import SearchSpaceVisualizer from "./SearchSpaceVisualizer";

interface DetailedAnalysisProps {
    baseEntropy: number;
    finalEntropy: number;
    penalties: Penalty[];
    password: string;
    combinations: bigint;
}

export default function DetailedAnalysis({ baseEntropy, finalEntropy, penalties, password, combinations }: DetailedAnalysisProps) {
    return (
        <div className="w-full max-w-2xl mx-auto mt-8 bg-panel-bg border border-white/5 rounded-lg overflow-hidden">
            <div className="p-4 border-b border-white/5 bg-white/5 flex justify-between items-center">
                <h3 className="text-sm font-mono uppercase text-gray-400">Security Analysis</h3>
                <div className="text-xs font-mono text-cyan-400">
                    {Math.round(finalEntropy)} Bits
                </div>
            </div>

            <div className="p-4 space-y-4">
                {/* Base Calculation */}
                <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-300">Base Entropy (Length × Charset)</span>
                    <span className="font-mono text-white">{baseEntropy.toFixed(1)} bits</span>
                </div>

                {/* Penalties */}
                <AnimatePresence>
                    {penalties.length > 0 ? (
                        <div className="space-y-2">
                            <div className="text-xs text-red-400 uppercase font-bold mt-4 mb-2">Weaknesses Detected</div>
                            {penalties.map((p, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="flex justify-between items-center bg-red-500/10 border border-red-500/20 p-2 rounded text-xs"
                                >
                                    <div className="flex items-center space-x-2">
                                        <AlertTriangle size={12} className="text-red-400" />
                                        <span className="text-red-200">{p.description}</span>
                                    </div>
                                    <span className="text-red-400 font-mono">-{p.bitReduction} bits</span>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-4 flex items-center space-x-2 text-emerald-400 text-xs bg-emerald-500/10 p-2 rounded border border-emerald-500/20">
                            <ShieldCheck size={14} />
                            <span>No common patterns detected. Good job.</span>
                        </div>
                    )}
                </AnimatePresence>

                <div className="border-t border-white/10 pt-3 flex justify-between items-center font-bold">
                    <span className="text-cyan-400">Final Effective Entropy</span>
                    <span className="text-cyan-400 font-mono text-lg">{finalEntropy.toFixed(1)} bits</span>
                </div>

                <KeyboardHeatmap password={password} />
                <SearchSpaceVisualizer combinations={combinations} entropy={finalEntropy} />
            </div>
        </div>
    );
}
