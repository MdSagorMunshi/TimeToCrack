
"use client";

import { useState, useRef } from "react";
import { Sparkles } from "lucide-react";
import { generateStrongPassword } from "@/lib/cryptoMath";
import useAudio from "@/hooks/useAudio";

interface QuantumGeneratorProps {
    onGenerate: (password: string) => void;
    onStart?: () => void;
    onEnd?: () => void;
}

export default function QuantumGenerator({ onGenerate, onStart, onEnd }: QuantumGeneratorProps) {
    const [isGenerating, setIsGenerating] = useState(false);
    const { playType, playSuccess } = useAudio();
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const startGeneration = () => {
        if (isGenerating) return;
        setIsGenerating(true);
        if (onStart) onStart();

        const targetPassword = generateStrongPassword(20);
        const duration = 1500; // Animation duration in ms
        const frameRate = 30; // ms per frame
        const totalFrames = duration / frameRate;

        let frame = 0;
        const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

        if (intervalRef.current) clearInterval(intervalRef.current);

        intervalRef.current = setInterval(() => {
            frame++;
            const progress = frame / totalFrames;
            const charsToLock = Math.floor(progress * targetPassword.length);

            let currentDisplay = "";
            for (let i = 0; i < targetPassword.length; i++) {
                if (i < charsToLock) {
                    currentDisplay += targetPassword[i];
                } else {
                    currentDisplay += charset[Math.floor(Math.random() * charset.length)];
                }
            }

            onGenerate(currentDisplay);
            if (frame % 3 === 0) playType(); // Play sound every few frames to avoid spamming

            if (frame >= totalFrames) {
                if (intervalRef.current) clearInterval(intervalRef.current);
                onGenerate(targetPassword);
                setIsGenerating(false);
                playSuccess();
                if (onEnd) onEnd();
            }
        }, frameRate);
    };

    return (
        <button
            onClick={startGeneration}
            disabled={isGenerating}
            className={`p-2 rounded-md transition-all duration-300 ${isGenerating ? 'text-cyan-400 bg-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.4)]' : 'text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10'}`}
            title="Generate Quantum-Safe Password"
        >
            <Sparkles size={20} className={isGenerating ? "animate-spin-slow" : ""} />
        </button>
    );
}
