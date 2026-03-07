"use client";

import { useMemo } from 'react';
import { motion } from 'framer-motion';

const KEYBOARD_ROWS = [
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', '\''],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/']
];

interface KeyboardHeatmapProps {
    password: string;
}

export default function KeyboardHeatmap({ password }: KeyboardHeatmapProps) {
    const activeKeys = useMemo(() => {
        const keys = new Set<string>();
        for (const char of password.toLowerCase()) {
            keys.add(char);
        }
        return keys;
    }, [password]);

    return (
        <div className="w-full flex flex-col items-center mt-4 border-t border-white/5 pt-4">
            <h4 className="text-gray-400 font-mono text-xs mb-3 text-center tracking-wider">KEYBOARD HEATMAP (SPATIAL DISTRIBUTION)</h4>
            <div className="bg-[#0a0a0a] p-4 rounded-xl border border-white/5 flex flex-col space-y-1.5 overflow-x-auto w-full max-w-[600px]">
                {KEYBOARD_ROWS.map((row, rIdx) => (
                    <div key={rIdx} className="flex justify-center space-x-1.5 min-w-max" style={{ marginLeft: `${rIdx * 14}px` }}>
                        {row.map(key => {
                            const isActive = activeKeys.has(key);
                            return (
                                <motion.div
                                    key={key}
                                    initial={false}
                                    animate={{ 
                                        backgroundColor: isActive ? 'rgba(34, 211, 238, 0.4)' : 'rgba(255, 255, 255, 0.05)',
                                        borderColor: isActive ? 'rgba(34, 211, 238, 0.8)' : 'rgba(255, 255, 255, 0.1)',
                                        color: isActive ? '#fff' : '#666',
                                        scale: isActive ? 1.1 : 1,
                                        zIndex: isActive ? 10 : 1
                                    }}
                                    className="w-8 h-8 md:w-10 md:h-10 rounded border flex items-center justify-center font-mono text-xs md:text-sm relative shadow-sm transition-shadow duration-300"
                                >
                                    {key}
                                </motion.div>
                            );
                        })}
                    </div>
                ))}
            </div>
            <p className="text-gray-500 text-[10px] sm:text-xs mt-3 font-mono text-center max-w-sm">
                Passwords tightly clustered or tracing straight lines are highly vulnerable to spatial pattern attacks. Broad distribution increases physical entropy.
            </p>
        </div>
    );
}
