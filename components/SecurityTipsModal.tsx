
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Shield, RefreshCw, Layers, Lock, Lightbulb, FileKey } from "lucide-react";

interface SecurityTipsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SecurityTipsModal({ isOpen, onClose }: SecurityTipsModalProps) {
    if (!isOpen) return null;

    const tips = [
        {
            icon: <Layers size={20} className="text-cyan-400" />,
            title: "Entropy > Complexity",
            desc: "Forget `P@ssw0rd1`. A 4-word random Diceware passphrase (e.g., 'correct-horse-battery-staple') provides ~50+ bits of entropy and is mathematically harder to brute-force than complex gibberish."
        },
        {
            icon: <Shield size={20} className="text-purple-400" />,
            title: "2FA is Mandatory",
            desc: "A strong password is not enough. Enable 2FA everywhere. Hierarchy of safety: Hardware Keys (YubiKey) > TOTP Apps (Aegis/Authy) > SMS (Vulnerable to SIM Swapping)."
        },
        {
            icon: <RefreshCw size={20} className="text-emerald-400" />,
            title: "Isolation Strategy",
            desc: "Stop using your real email for everything. Use email aliases (e.g., SimpleLogin, AnonAddy) to isolate accounts. If one service leaks, your main identity remains secure."
        },
        {
            icon: <Lock size={20} className="text-pink-400" />,
            title: "Zero-Knowledge Managers",
            desc: "Use a password manager (Bitwarden, 1Password) that encrypts data locally. You should not know your own passwords—only your Master Password."
        },
        {
            icon: <FileKey size={20} className="text-orange-400" />,
            title: "Cold Storage Backups",
            desc: "Cloud backups can be hacked. Store your Master Password and 2FA Recovery Codes on paper or a metal seed plate, kept in a physical safe."
        }
    ];

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                />

                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="relative bg-[#0a0a0a] border border-cyan-500/20 w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
                >
                    <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
                        <div className="flex items-center space-x-3">
                            <div className="bg-yellow-500/10 p-2 rounded-lg">
                                <Lightbulb size={24} className="text-yellow-400" />
                            </div>
                            <h2 className="text-xl font-bold text-white tracking-tight">Security Tips</h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-white transition-colors"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                        {tips.map((tip, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex space-x-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-colors"
                            >
                                <div className="mt-1 min-w-[32px]">{tip.icon}</div>
                                <div>
                                    <h3 className="text-white font-bold mb-1">{tip.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{tip.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="p-4 bg-black/40 text-center border-t border-white/10">
                        <p className="text-xs text-gray-500 font-mono">
                            STAY SAFE • STAY SECURE
                        </p>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
