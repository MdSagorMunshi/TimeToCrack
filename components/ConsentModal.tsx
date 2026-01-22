
"use client";

import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { ShieldCheck, Ban, Check, ChevronRight, ChevronLeft, ChevronUp, ChevronDown } from "lucide-react";

interface ConsentModalProps {
    onConsent: () => void;
    onDeny: () => void;
    onOpenLegal: (tab: 'privacy' | 'terms') => void;
}

export default function ConsentModal({ onConsent, onDeny, onOpenLegal }: ConsentModalProps) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Transform drag values to opacity for cues
    // X-axis: Left (Terms) <-> Right (Privacy)
    const rightOpacity = useTransform(x, [50, 150], [0, 1]); // Dragging right shows Privacy (Right side)
    const leftOpacity = useTransform(x, [-50, -150], [0, 1]); // Dragging left shows Terms (Left side)

    // Y-axis: Up (Disagree) <-> Down (Agree)
    const downOpacity = useTransform(y, [50, 150], [0, 1]); // Dragging down shows Agree (Bottom)
    const upOpacity = useTransform(y, [-50, -150], [0, 1]); // Dragging up shows Disagree (Top)

    // Scale card slightly when dragging
    const cardScale = useTransform(useMotionValue(0), [0, 1], [1, 0.95]);

    const SWIPE_THRESHOLD = 100;

    const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        const offsetX = info.offset.x;
        const offsetY = info.offset.y;

        // Prioritize the axis with larger movement
        if (Math.abs(offsetX) > Math.abs(offsetY)) {
            // Horizontal Swipe
            if (offsetX > SWIPE_THRESHOLD) {
                onOpenLegal('privacy');
            } else if (offsetX < -SWIPE_THRESHOLD) {
                onOpenLegal('terms');
            }
        } else {
            // Vertical Swipe
            if (offsetY > SWIPE_THRESHOLD) {
                onConsent(); // Swipe Down = Agree
            } else if (offsetY < -SWIPE_THRESHOLD) {
                onDeny(); // Swipe Up = Disagree
            }
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black overflow-hidden">
            {/* Background Directions - Fixed behind the card */}
            <div className="absolute inset-0 pointer-events-none flex flex-col justify-between items-center p-8 text-gray-700 font-bold uppercase tracking-widest text-xs">
                <div className="mt-10 flex flex-col items-center animate-pulse">
                    <ChevronUp size={24} className="text-red-900" />
                    <span className="text-red-900">Disagree</span>
                </div>
                <div className="flex w-full justify-between items-center px-4 opacity-30">
                    {/* Horizontal spacers if needed */}
                </div>
                <div className="mb-10 flex flex-col items-center animate-pulse">
                    <span className="text-cyan-900">Agree</span>
                    <ChevronDown size={24} className="text-cyan-900" />
                </div>
            </div>

            <div className="absolute inset-0 pointer-events-none flex justify-between items-center p-4 text-gray-700 font-bold uppercase tracking-widest text-xs">
                <div className="flex flex-col items-center animate-pulse ml-2">
                    <ChevronLeft size={24} className="text-cyan-900" />
                    <span className="text-cyan-900 rotate-[-90deg] mt-4">Terms</span>
                </div>
                <div className="flex flex-col items-center animate-pulse mr-2">
                    <span className="text-cyan-900 rotate-[90deg] mb-4">Privacy</span>
                    <ChevronRight size={24} className="text-cyan-900" />
                </div>
            </div>


            <motion.div
                style={{ x, y, scale: cardScale }}
                drag
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                className="w-full max-w-lg bg-[#0a0a0a] border border-cyan-500/30 rounded-2xl shadow-[0_0_100px_rgba(6,182,212,0.15)] overflow-hidden cursor-grab active:cursor-grabbing relative z-10"
            >
                {/* Dynamic Overlays on the Card itself for Feedback */}

                {/* Right Overlay (Privacy) */}
                <motion.div style={{ opacity: rightOpacity }} className="absolute inset-0 z-20 bg-gradient-to-l from-cyan-900/50 to-transparent flex items-center justify-end px-8 pointer-events-none">
                    <span className="text-2xl font-black text-cyan-400 uppercase tracking-tighter transform rotate-3">PRIVACY &gt;</span>
                </motion.div>

                {/* Left Overlay (Terms) */}
                <motion.div style={{ opacity: leftOpacity }} className="absolute inset-0 z-20 bg-gradient-to-r from-cyan-900/50 to-transparent flex items-center justify-start px-8 pointer-events-none">
                    <span className="text-2xl font-black text-cyan-400 uppercase tracking-tighter transform -rotate-3">&lt; TERMS</span>
                </motion.div>

                {/* Bottom Overlay (Agree) */}
                <motion.div style={{ opacity: downOpacity }} className="absolute inset-0 z-20 bg-gradient-to-t from-cyan-900/50 to-transparent flex items-end justify-center py-8 pointer-events-none">
                    <div className="flex flex-col items-center">
                        <span className="text-3xl font-black text-cyan-400 uppercase tracking-tighter mb-2">I AGREE</span>
                        <Check size={48} className="text-cyan-400" />
                    </div>
                </motion.div>

                {/* Top Overlay (Disagree) */}
                <motion.div style={{ opacity: upOpacity }} className="absolute inset-0 z-20 bg-gradient-to-b from-red-900/50 to-transparent flex items-start justify-center py-8 pointer-events-none">
                    <div className="flex flex-col items-center">
                        <Ban size={48} className="text-red-400 mb-2" />
                        <span className="text-3xl font-black text-red-400 uppercase tracking-tighter">DISAGREE</span>
                    </div>
                </motion.div>


                <div className="p-8 text-center relative z-10">
                    <div className="w-16 h-16 bg-cyan-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-cyan-500/20 pointer-events-none">
                        <ShieldCheck size={32} className="text-cyan-400" />
                    </div>

                    <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight pointer-events-none select-none">
                        Welcome to TimeToCrack
                    </h2>
                    <p className="text-gray-400 text-sm mb-6 pointer-events-none select-none">
                        Professional Quantum Resistance Simulator
                    </p>

                    <div className="text-left bg-white/5 rounded-lg p-4 text-xs text-gray-400 border border-white/5 h-48 overflow-y-auto mb-8 space-y-3" onPointerDownCapture={(e) => e.stopPropagation()}>
                        {/* Stop propagation on scrollable area so it can be scrolled without dragging the modal */}
                        <p>Before proceeding, you must agree to our usage policies:</p>
                        <ul className="list-disc pl-4 space-y-1">
                            <li>This tool is for <strong>educational purposes only</strong>.</li>
                            <li>We do not store or transmit your passwords. Analysis is client-side.</li>
                            <li>Leak checks use k-Anonymity (hashing) to protect your privacy.</li>
                            <li>Estimates are theoretical and do not guarantee real-world security.</li>
                            <li>The developers assume no liability for misuse of this tool.</li>
                        </ul>

                        <div className="mt-4 pt-4 border-t border-white/10 text-center text-xs text-gray-500 italic">
                            Swipe card to navigate
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={onDeny}
                            className="py-3 px-4 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors font-bold text-sm flex items-center justify-center space-x-2"
                        >
                            <Ban size={16} />
                            <span>DISAGREE</span>
                        </button>
                        <button
                            onClick={onConsent}
                            className="py-3 px-4 rounded-xl bg-cyan-500 text-black hover:bg-cyan-400 transition-colors font-bold text-sm flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/20"
                        >
                            <Check size={16} />
                            <span>I AGREE</span>
                        </button>
                    </div>
                    <div className="flex justify-between mt-3 px-2">
                        <button onClick={() => onOpenLegal('terms')} className="text-[10px] text-cyan-500 hover:text-white uppercase tracking-wider"> &lt; Terms</button>
                        <button onClick={() => onOpenLegal('privacy')} className="text-[10px] text-cyan-500 hover:text-white uppercase tracking-wider">Privacy &gt; </button>
                    </div>
                </div>

                <div className="bg-black/30 p-3 text-center pointer-events-none select-none">
                    <p className="text-[10px] text-gray-600 font-mono">
                        SWIPE: UP (DENY) • DOWN (AGREE) • LEFT (TERMS) • RIGHT (PRIVACY)
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
