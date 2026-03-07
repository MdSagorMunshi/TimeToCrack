"use client";

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HashcatSimulatorProps {
    password: string;
    entropy: number;
}

export default function HashcatSimulator({ password, entropy }: HashcatSimulatorProps) {
    const [cracking, setCracking] = useState(false);
    const [cracked, setCracked] = useState(false);
    const [currentGuess, setCurrentGuess] = useState('');
    const [logs, setLogs] = useState<string[]>([]);

    // Only simulate brute force if entropy is dangerously low (< 50) and password exists
    const isVulnerable = password.length > 0 && entropy < 50;

    useEffect(() => {
        if (!isVulnerable) {
            setCracking(false);
            setCracked(false);
            setLogs([]);
            return;
        }

        setCracking(true);
        setCracked(false);
        setLogs([
            "hashcat (v6.2.6) starting...",
            "OpenCL API (OpenCL 3.0) - Platform #1 [NVIDIA]",
            "=============================================",
            "* Device #1: NVIDIA GeForce RTX 4090, 24158 MB",
            "Dictionary cache built:",
            "* Dicts: 1",
            "Initializing dictionary attack...",
        ]);

        let interval: NodeJS.Timeout;
        let crackTimeout: NodeJS.Timeout;

        // Visual hacking effect
        interval = setInterval(() => {
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
            let guess = '';
            for (let i = 0; i < password.length; i++) {
                // If it's about to be cracked, show the real letters, otherwise scramble
                guess += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            setCurrentGuess(guess);
        }, 50);

        // Calculate a fake crack time based on entropy. 
        // 50 bits = ~5 seconds. 10 bits = ~0.5 seconds.
        const fakeCrackTimeMs = Math.max(500, (entropy / 50) * 5000);

        crackTimeout = setTimeout(() => {
            clearInterval(interval);
            setCurrentGuess(password);
            setCracked(true);
            setCracking(false);
            setLogs(prev => [
                ...prev,
                "Dictionary target matched!",
                `STATUS: CRACKED`,
                `RECOVERED: ${password}`
            ]);
        }, fakeCrackTimeMs);

        return () => {
            clearInterval(interval);
            clearTimeout(crackTimeout);
        };
    }, [password, entropy, isVulnerable]);

    if (!isVulnerable && password.length > 0) return null; // Hide if strong

    return (
        <AnimatePresence>
            {isVulnerable && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="w-full mt-6 bg-black border border-green-500/30 rounded-lg p-4 font-mono text-xs text-green-500 overflow-hidden relative shadow-lg shadow-green-900/20"
                >
                    <div className="flex items-center space-x-2 mb-2 pb-2 border-b border-green-900/50">
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                        <div className="w-2 h-2 rounded-full bg-yellow-500" />
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <span className="ml-2 text-green-700 font-bold">root@kali:~/hashcat</span>
                    </div>

                    <div className="space-y-1 h-32 overflow-y-auto custom-scrollbar flex flex-col justify-end">
                        {logs.map((log, i) => (
                            <div key={i} className="opacity-80">
                                {log.includes('CRACKED') ? (
                                    <span className="text-red-500 font-bold bg-red-950/50 px-1">{log}</span>
                                ) : (
                                    log
                                )}
                            </div>
                        ))}
                        {cracking && (
                            <div className="flex items-center space-x-2 mt-2">
                                <span className="animate-pulse">Running:</span>
                                <span className="text-white bg-green-900 px-1 tracking-widest">{currentGuess}</span>
                            </div>
                        )}
                        {cracked && (
                            <div className="text-red-500 mt-2 font-bold animate-pulse">
                                [!] PASSWORD COMPROMISED
                            </div>
                        )}
                    </div>
                    {/* Scanline overlay */}
                    <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-20" />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
