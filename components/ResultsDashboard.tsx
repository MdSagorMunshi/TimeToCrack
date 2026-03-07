
"use client";

import { motion } from "framer-motion";
import { formatDuration } from "@/lib/cryptoMath";
import { RiskLevel, getRiskColor } from "@/lib/attackModels";
import { Lock, Hash, Binary, Zap } from "lucide-react";
import CrackingSimulation from "./CrackingSimulation";
import DarkWebReceipt from "./DarkWebReceipt";

interface ResultsDashboardProps {
    entropy: number;
    length: number;
    charsetSize: number;
    combinations: bigint;
    quantumTime: number;
    verdict: string;
    risk: RiskLevel;
    leakCount: number | null;
}

export default function ResultsDashboard({
    entropy,
    length,
    charsetSize,
    combinations,
    quantumTime,
    verdict,
    risk,
    leakCount
}: ResultsDashboardProps) {

    const riskColor = getRiskColor(risk);

    // ... imports fixed separately or kept if needed.
    // actually I should fix imports in a separate call or allow multiple chunks. 
    // Let's fix the ANY first.

    interface StatCardProps {
        label: string;
        value: string | number;
        sub?: string;
        icon: any; // Lucide icons have complex types that conflict with React.ElementType sometimes
        delay: number;
    }

    const StatCard = ({ label, value, sub, icon: Icon, delay }: StatCardProps) => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="bg-panel-bg border border-white/5 rounded-lg p-4 flex flex-col items-center justify-center text-center relative overflow-hidden group"
        >
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-10 transition-opacity" />
            <Icon size={20} className={`mb-2 ${riskColor} opacity-80`} />
            <div className="text-2xl font-bold font-mono text-white mb-1">
                {value}
            </div>
            <div className="text-xs text-gray-400 uppercase tracking-widest">{label}</div>
            {sub && <div className="text-[10px] text-gray-500 mt-1">{sub}</div>}
        </motion.div>
    );

    return (
        <div className="space-y-6 w-full max-w-4xl mx-auto px-4">
            {/* Verdict Header */}
            <motion.div
                key={verdict}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`text-center py-8 border-b border-white/10`}
            >
                <h2 className={`text-3xl md:text-5xl font-black uppercase tracking-tight ${riskColor} neon-text`}>
                    {entropy > 0 ? verdict : "WAITING FOR INPUT..."}
                </h2>
                {entropy > 0 && (
                    <p className="mt-2 text-gray-500 font-mono text-sm">
                        {entropy.toFixed(1)} Bits of Entropy • {risk.replace('_', ' ')}
                    </p>
                )}
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard
                    label="Length"
                    value={length}
                    icon={Hash}
                    delay={0.1}
                />
                <StatCard
                    label="Charset"
                    value={charsetSize}
                    sub="Possible Chars"
                    icon={Binary}
                    delay={0.2}
                />
                <StatCard
                    label="Entropy"
                    value={Math.floor(entropy)}
                    sub="Bits of randomness"
                    icon={Lock}
                    delay={0.3}
                />
                <StatCard
                    label="Quantum Death"
                    value={formatDuration(quantumTime)}
                    sub="Approx. Grover Time"
                    icon={Zap}
                    delay={0.4}
                />
            </div>

            {/* Combinations (Scientific Notation) */}
            <div className="text-center">
                <div className="text-xs text-gray-600 font-mono mt-2">
                    GUESS SPACE: {combinations > 0n ? combinations.toString().length > 15 ? Number(combinations).toExponential(2) : combinations.toString() : "0"}
                </div>
            </div>

            <DarkWebReceipt entropy={entropy} leakCount={leakCount} />

            {/* Cracking Simulation (Visual only) */}
            <CrackingSimulation
                password={"*".repeat(length)}
                isCracked={entropy < 50}
            />
        </div>
    );
}
