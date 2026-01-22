
"use client";

import { useState } from "react";
import { Eye, EyeOff, ShieldAlert, KeyRound } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { analyzeCharset } from "@/lib/cryptoMath";
import useAudio from "@/hooks/useAudio";
import QuantumGenerator from "./QuantumGenerator";

interface InputPanelProps {
    password: string;
    onChange: (value: string) => void;
    onClear: () => void;
}

export default function InputPanel({ password, onChange, onClear }: InputPanelProps) {
    const { playType } = useAudio();
    const [showPassword, setShowPassword] = useState(false);
    const analysis = analyzeCharset(password);

    // Indicators mapping
    const indicators = [
        { key: "hasLower", label: "a-z", active: analysis.hasLower },
        { key: "hasUpper", label: "A-Z", active: analysis.hasUpper },
        { key: "hasDigits", label: "0-9", active: analysis.hasDigits },
        { key: "hasSymbols", label: "#$!", active: analysis.hasSymbols },
    ];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        playType();
        onChange(e.target.value);
    };

    return (
        <div className="w-full max-w-3xl mx-auto mb-8">
            {/* Input Container */}
            <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                <div className="relative bg-panel-bg border border-white/10 rounded-lg p-1 flex items-center">

                    <div className="pl-4 pr-2 text-gray-500">
                        <KeyRound size={20} />
                    </div>

                    <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={handleChange}
                        placeholder="Type a password to test..."
                        className="w-full bg-transparent text-white text-xl p-4 focus:outline-none font-mono placeholder-gray-600"
                        spellCheck={false}
                        autoComplete="off"
                    />

                    <div className="flex items-center space-x-2 pr-2">
                        <button
                            onClick={() => setShowPassword(!showPassword)}
                            className="p-2 text-gray-400 hover:text-white transition-colors rounded-md hover:bg-white/5"
                            title={showPassword ? "Hide" : "Show"}
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>

                        <QuantumGenerator
                            onGenerate={onChange}
                            onStart={() => setShowPassword(true)}
                        />

                        <button
                            onClick={onClear}
                            className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-md hover:bg-red-500/10"
                            title="Clear & Reset"
                        >
                            <ShieldAlert size={20} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Indicators */}
            <div className="mt-3 flex space-x-3 justify-end h-6">
                <AnimatePresence>
                    {password.length > 0 && indicators.map((ind) => (
                        <motion.div
                            key={ind.key}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: ind.active ? 1 : 0.2, y: 0 }}
                            exit={{ opacity: 0 }}
                            className={`text-xs px-2 py-1 rounded border border-white/10 font-mono ${ind.active ? 'bg-white/10 text-cyan-400 border-cyan-500/30' : 'text-gray-600'}`}
                        >
                            {ind.label}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}
