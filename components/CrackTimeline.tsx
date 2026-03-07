
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ATTACKERS, calculateCrackTime, calculateQuantumTime } from "@/lib/attackModels";
import { formatDuration } from "@/lib/cryptoMath";
import { Cpu, Server, Globe as GlobeIcon, Zap, Users } from "lucide-react";

interface CrackTimelineProps {
    combinations: bigint;
}

export default function CrackTimeline({ combinations }: CrackTimelineProps) {
    const [year, setYear] = useState<number>(2024);

    // Moore's Law: Computing power roughly doubles every 2 years
    // Multiplier = 2 ^ ((CurrentYear - BaseYear) / 2)
    const hardwareMultiplier = Math.pow(2, (year - 2024) / 2);

    // Define scenarios
    const scenarios = [
        { label: "Hacker with CPU", speed: ATTACKERS.CPU, icon: Cpu, color: "bg-red-500" },
        { label: "RTX 4090 GPU", speed: ATTACKERS.GPU, icon: Server, color: "bg-orange-500" },
        { label: "Criminal Botnet", speed: ATTACKERS.BOTNET, icon: Users, color: "bg-yellow-500" },
        { label: "Nation State Supercomputer", speed: ATTACKERS.NATION_STATE, icon: GlobeIcon, color: "bg-purple-500" },
    ];

    const quantumTime = calculateQuantumTime(combinations);
    const scenariosWithQuantum = [
        ...scenarios.map(s => ({ 
            ...s, 
            time: calculateCrackTime(combinations, s.speed * hardwareMultiplier), 
            isQuantum: false 
        })),
        { 
            label: "Quantum Computer (Grover's)", 
            speed: 0, 
            time: quantumTime / hardwareMultiplier, 
            icon: Zap, 
            color: "bg-cyan-400", 
            isQuantum: true 
        }
    ];

    // Helper to calculate bar width (logarithmic)
    // Target: > 100 years (3e9 seconds) = 100% width
    // Min: < 1 second = 1% width
    const getWidth = (seconds: number) => {
        if (seconds <= 0) return 0;
        // Log scale: log10(seconds). 
        // 0s -> -Infinity. Let's clamp.
        // Range of interest: 10^-3 to 10^12 (trillions of years? 1e12 years is 3e19s).
        // Let's say max safe is 100 years (3.15e9 seconds).

        // Simple linear-ish approach for user perception:
        // < 1s: VERY short
        // 1hr: Short
        // 1 year: Medium
        // 100 years: Long

        // Using log10:
        // log(1) = 0.
        // log(3e9) ~ 9.5
        // width % = (log(s) + offset) * scale

        const logVal = Math.log10(seconds);
        // Map -2 (0.01s) to 10 (10 billion seconds, ~300 years)
        const minLog = -2;
        const maxLog = 12; // 1 trillion seconds -> 30,000 years

        const percent = ((logVal - minLog) / (maxLog - minLog)) * 100;
        return Math.min(Math.max(percent, 2), 100);
    };

    return (
        <div className="w-full max-w-4xl mx-auto px-4 mt-8 space-y-4 bg-black/40 p-6 rounded-xl border border-white/5">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 border-b border-white/10 pb-4">
                <h3 className="text-gray-500 font-mono text-xs uppercase tracking-widest flex items-center space-x-2">
                    <Zap size={14} className="text-cyan-400" />
                    <span>Estimated Crack Times</span>
                </h3>

                {/* Quantum Aging Slider */}
                <div className="flex flex-col items-end mt-4 md:mt-0 w-full md:w-1/2">
                    <div className="flex justify-between w-full text-xs font-mono mb-2">
                        <span className="text-gray-400">Projection Year: <span className="text-white font-bold">{year}</span></span>
                        <span className="text-cyan-500">{hardwareMultiplier >= 1000 ? (hardwareMultiplier/1000).toFixed(1) + 'k' : hardwareMultiplier.toFixed(1)}x Faster</span>
                    </div>
                    <input
                        type="range"
                        min="2024"
                        max="2050"
                        step="1"
                        value={year}
                        onChange={(e) => setYear(Number(e.target.value))}
                        className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                    />
                    <div className="flex justify-between w-full text-[10px] text-gray-600 font-mono mt-1">
                        <span>2024 (Now)</span>
                        <span>2050 (Future)</span>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                {scenariosWithQuantum.map((scenario, idx) => (
                    <div key={scenario.label} className="relative">
                        <div className="flex justify-between items-end mb-1">
                            <div className="flex items-center space-x-2 text-sm text-gray-300">
                                <scenario.icon size={16} className={scenario.isQuantum ? "text-cyan-400" : "text-gray-400"} />
                                <span>{scenario.label}</span>
                            </div>
                            <span className={`font-mono text-sm ${scenario.isQuantum ? 'text-cyan-400 font-bold' : 'text-white'}`}>
                                {formatDuration(scenario.time)}
                            </span>
                        </div>

                        {/* Bar Background */}
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                            {/* Bar Fill */}
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${getWidth(scenario.time)}%` }}
                                transition={{ duration: 1, ease: "easeOut", delay: idx * 0.1 }}
                                className={`h-full rounded-full ${scenario.color} ${scenario.isQuantum ? 'shadow-[0_0_10px_rgba(34,211,238,0.5)]' : ''}`}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="text-[10px] text-gray-600 font-mono text-center pt-4">
                * Estimates assume ideal conditions without network lag or rate limiting (offline hash cracking).
            </div>
        </div>
    );
}
