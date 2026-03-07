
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
    contextWords: string[];
    onContextChange: (words: string[]) => void;
}

export default function InputPanel({ password, onChange, onClear, contextWords, onContextChange }: InputPanelProps) {
    const { playType } = useAudio();
    const [showPassword, setShowPassword] = useState(false);
    const [showContext, setShowContext] = useState(false);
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

            {/* Context and Indicators Row */}
            <div className="mt-3 flex flex-col md:flex-row justify-between items-start md:items-end space-y-4 md:space-y-0">
                {/* Context Input */}
                <div className="w-full md:w-2/3">
                    <button 
                        onClick={() => setShowContext(!showContext)}
                        className="text-xs text-gray-500 hover:text-cyan-400 font-mono transition-colors flex items-center space-x-1"
                    >
                        <span>{showContext ? "− HIDE PERSONAL CONTEXT" : "+ ADD PERSONAL CONTEXT"}</span>
                    </button>
                    
                    <AnimatePresence>
                        {showContext && (
                            <motion.div 
                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                className="overflow-hidden"
                            >
                                <input
                                    type="text"
                                    placeholder="Pet name, birth year (comma separated)..."
                                    value={contextWords.join(", ")}
                                    onChange={(e) => onContextChange(e.target.value.split(",").map(w => w.trim()).filter(w => w))}
                                    className="w-full bg-black/50 border border-white/10 rounded px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-cyan-500/50 font-mono"
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Indicators */}
                <div className="flex space-x-3 justify-end h-6 w-full md:w-auto">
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
        </div>
    );
}
