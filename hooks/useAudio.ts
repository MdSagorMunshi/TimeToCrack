
"use client";

import { useCallback, useRef, useEffect } from "react";

export default function useAudio() {
    const audioCtxRef = useRef<AudioContext | null>(null);

    useEffect(() => {
        // Initialize AudioContext on first user interaction or mount (browser policy)
        // We try to init immediately, but it might be suspended until interaction
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioContextClass) {
            audioCtxRef.current = new AudioContextClass();
        }

        return () => {
            audioCtxRef.current?.close();
        }
    }, []);

    const resumeContext = useCallback(async () => {
        if (audioCtxRef.current?.state === 'suspended') {
            await audioCtxRef.current.resume();
        }
    }, []);

    const playType = useCallback(() => {
        if (!audioCtxRef.current) return;
        resumeContext();

        const ctx = audioCtxRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Mechanical Switch Sound: Short, sharp burst
        osc.type = "square";
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.05);

        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.05);

        // Slight noise layer for "click" texture (optional, simplified to just osc for now for performance)
    }, [resumeContext]);

    const playFail = useCallback(() => {
        if (!audioCtxRef.current) return;
        resumeContext();
        const ctx = audioCtxRef.current;

        // "Access Denied" Buzzer: Sawtooth, discordant
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.type = "sawtooth";
        osc1.frequency.setValueAtTime(150, ctx.currentTime);
        osc1.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.3);

        osc2.type = "sawtooth";
        osc2.frequency.setValueAtTime(145, ctx.currentTime); // Slight detune for harshness
        osc2.frequency.linearRampToValueAtTime(95, ctx.currentTime + 0.3);

        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.3);
        osc2.stop(ctx.currentTime + 0.3);
    }, [resumeContext]);

    const playSuccess = useCallback(() => {
        if (!audioCtxRef.current) return;
        resumeContext();
        const ctx = audioCtxRef.current;

        // High Tech Chime: Sine arpeggio
        const gain = ctx.createGain();
        gain.connect(ctx.destination);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);

        const notes = [880, 1108, 1318]; // A5, C#6, E6 (Major Triad)
        notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.05);
            osc.connect(gain);
            osc.start(ctx.currentTime + i * 0.05);
            osc.stop(ctx.currentTime + 0.6);
        });
    }, [resumeContext]);

    const playHover = useCallback(() => {
        if (!audioCtxRef.current) return;
        resumeContext();
        const ctx = audioCtxRef.current;

        // Very subtle high tick
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(2000, ctx.currentTime);

        gain.gain.setValueAtTime(0.02, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.03);
    }, [resumeContext]);


    return { playType, playFail, playSuccess, playHover };
}
