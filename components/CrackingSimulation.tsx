
"use client";

import { useState, useEffect, useRef } from "react";
import { Terminal } from "lucide-react";

interface CrackingSimulationProps {
    password: string;
    isCracked: boolean; // Driven by entropy (e.g., if entropy < 50, we say it's easy to crack)
}

export default function CrackingSimulation({ password, isCracked }: CrackingSimulationProps) {
    const [logs, setLogs] = useState<string[]>([]);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLogs([]); // Reset on new password
        const charset = "abcdefghijklmnopqrstuvwxyz0123456789";

        const interval = setInterval(() => {
            const randomAttempt = Array(password.length).fill(0).map(() => charset[Math.floor(Math.random() * charset.length)]).join("");
            const timestamp = new Date().toISOString().split('T')[1].slice(0, 12); // HH:MM:SS.mmm

            const newLog = `[${timestamp}] SCANNING: ${randomAttempt}... FAILED`;

            setLogs(prev => {
                const updated = [...prev, newLog];
                if (updated.length > 8) return updated.slice(1); // Keep last 8 lines
                return updated;
            });

        }, 100);

        return () => clearInterval(interval);
    }, [password]);

    return (
        <div className="mt-6 w-full bg-black/80 border border-green-500/20 rounded-lg overflow-hidden font-mono text-xs shadow-[0_0_20px_rgba(34,197,94,0.1)]">
            <div className="bg-green-900/10 p-2 border-b border-green-500/10 flex items-center space-x-2">
                <Terminal size={12} className="text-green-500" />
                <span className="text-green-600 font-bold uppercase tracking-widest">Brute Force Terminal</span>
                {isCracked && <span className="ml-auto text-red-500 animate-pulse">CRITICAL VULNERABILITY DETECTED</span>}
            </div>
            <div className="p-3 h-32 overflow-hidden flex flex-col justify-end">
                {logs.map((log, i) => (
                    <div key={i} className="text-green-500/60 whitespace-nowrap">
                        {log}
                    </div>
                ))}
                {/* Current Status Line */}
                <div className="text-green-400 font-bold mt-1 animate-pulse">
                    {`root@kali:~$ attacking target "${password.slice(0, 2)}***"...`}
                </div>
                <div ref={bottomRef} />
            </div>
        </div>
    );
}
