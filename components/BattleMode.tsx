
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Swords, Trophy } from "lucide-react";
import { calculateAdvancedEntropy } from "@/lib/cryptoMath";
import { generateStrongPassword } from "@/lib/cryptoMath";

interface BattleModeProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function BattleMode({ isOpen, onClose }: BattleModeProps) {
    const [p1, setP1] = useState("");
    const [p2, setP2] = useState("");

    const stats1 = calculateAdvancedEntropy(p1);
    const stats2 = calculateAdvancedEntropy(p2);

    const winner = stats1.finalEntropy > stats2.finalEntropy ? 1 : stats2.finalEntropy > stats1.finalEntropy ? 2 : 0;
    const maxEntropy = Math.max(stats1.finalEntropy, stats2.finalEntropy, 100); // Scale base

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[50] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="w-full max-w-5xl bg-[#0a0a0a] border border-red-500/30 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(239,68,68,0.2)] flex flex-col max-h-[90vh]"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-red-500/20 flex justify-between items-center bg-red-900/10">
                            <div className="flex items-center space-x-3">
                                <div className="bg-red-500/20 p-2 rounded-lg">
                                    <Swords size={24} className="text-red-500" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Password Arena</h2>
                                    <p className="text-red-400 text-xs font-mono uppercase tracking-widest">Player vs Player Entropy Combat</p>
                                </div>
                            </div>
                            <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Arena Content */}
                        <div className="flex-1 p-8 grid grid-cols-1 md:grid-cols-2 gap-8 overflow-y-auto relative">

                            {/* VS Badge */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:flex flex-col items-center justify-center">
                                <div className="w-16 h-16 bg-black border-4 border-red-600 rounded-full flex items-center justify-center shadow-[0_0_30px_red]">
                                    <span className="text-2xl font-black text-white italic">VS</span>
                                </div>
                            </div>

                            {/* Player 1 */}
                            <div className={`space-y-4 p-6 rounded-xl border-2 transition-all duration-500 ${winner === 1 ? 'border-cyan-500 bg-cyan-500/5 shadow-[0_0_20px_rgba(6,182,212,0.2)]' : 'border-white/5 bg-white/5'}`}>
                                <h3 className="text-cyan-400 font-bold font-mono text-lg flex items-center gap-2">
                                    {winner === 1 && <Trophy size={16} />} PLAYER 1
                                </h3>
                                <input
                                    type="text"
                                    value={p1}
                                    onChange={(e) => setP1(e.target.value)}
                                    placeholder="Enter Warrior 1..."
                                    className="w-full bg-black/50 border border-white/10 rounded-lg p-4 text-white font-mono focus:outline-none focus:border-cyan-500 transition-colors"
                                    autoComplete="off"
                                />
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs font-mono text-gray-400">
                                        <span>ENTROPY STRENGTH</span>
                                        <span className="text-white">{Math.floor(stats1.finalEntropy)} BITS</span>
                                    </div>
                                    <div className="h-4 bg-black rounded-full overflow-hidden border border-white/10">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(stats1.finalEntropy / maxEntropy) * 100}%` }}
                                            className="h-full bg-cyan-500 shadow-[0_0_10px_cyan]"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 pt-2">
                                        <div>Length: <span className="text-white">{p1.length}</span></div>
                                        <div>Charset: <span className="text-white">{stats1.charsetSize}</span></div>
                                    </div>
                                </div>
                            </div>

                            {/* Player 2 */}
                            <div className={`space-y-4 p-6 rounded-xl border-2 transition-all duration-500 ${winner === 2 ? 'border-purple-500 bg-purple-500/5 shadow-[0_0_20px_rgba(168,85,247,0.2)]' : 'border-white/5 bg-white/5'}`}>
                                <h3 className="text-purple-400 font-bold font-mono text-lg flex items-center gap-2">
                                    {winner === 2 && <Trophy size={16} />} PLAYER 2
                                </h3>
                                <input
                                    type="text"
                                    value={p2}
                                    onChange={(e) => setP2(e.target.value)}
                                    placeholder="Enter Warrior 2..."
                                    className="w-full bg-black/50 border border-white/10 rounded-lg p-4 text-white font-mono focus:outline-none focus:border-purple-500 transition-colors"
                                    autoComplete="off"
                                />
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs font-mono text-gray-400">
                                        <span>ENTROPY STRENGTH</span>
                                        <span className="text-white">{Math.floor(stats2.finalEntropy)} BITS</span>
                                    </div>
                                    <div className="h-4 bg-black rounded-full overflow-hidden border border-white/10">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(stats2.finalEntropy / maxEntropy) * 100}%` }}
                                            className="h-full bg-purple-500 shadow-[0_0_10px_purple]"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 pt-2">
                                        <div>Length: <span className="text-white">{p2.length}</span></div>
                                        <div>Charset: <span className="text-white">{stats2.charsetSize}</span></div>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Footer */}
                        <div className="p-4 bg-black/40 text-center text-xs text-gray-600 font-mono border-t border-white/5">
                            COMBAT LOG: {winner === 0 ? "WAITING FOR DATA..." : winner === 1 ? "PLAYER 1 DOMINATING" : "PLAYER 2 DOMINATING"}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
