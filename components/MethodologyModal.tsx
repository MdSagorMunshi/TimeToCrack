
"use client";

import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface MethodologyModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function MethodologyModal({ isOpen, onClose }: MethodologyModalProps) {
    if (!isOpen) return null;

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
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="relative bg-[#0a0a0a] border border-white/10 w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-xl shadow-2xl p-6"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>

                    <h2 className="text-2xl font-bold text-cyan-400 mb-6 font-mono">How We Calculate Risk</h2>

                    <div className="space-y-6 text-gray-300 text-sm leading-relaxed">
                        <section>
                            <h3 className="text-white font-bold text-lg mb-2">1. Entropy (Information Density)</h3>
                            <p>
                                We calculate entropy bits using $E = L \times \log_2(N)$, where $L$ is password length and $N$ is the size of the character set used (e.g., lowercase + digits = 36).
                                We then <strong>penalize</strong> this score for predicted human patterns (repeats, keyboard rows, sequences).
                            </p>
                        </section>

                        <section>
                            <h3 className="text-white font-bold text-lg mb-2">2. Classical Attacks (Brute Force)</h3>
                            <p>
                                We assume attackers try every possible combination. Modern GPUs (e.g., RTX 4090) can test billions of hashes per second.
                                Nation-state supercomputers reach quadrillions. If your entropy is low (~40 bits), you are cracked instantly.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-white font-bold text-lg mb-2">3. The Quantum Threat (Grover&apos;s Algorithm)</h3>
                            <p>
                                Quantum computers use qubits to search unsorted databases quadratically faster.
                                Effectively, a quantum attacker cuts your security in half.
                                <br />
                                {`$EffectiveSpace \\approx \\sqrt{ClassicalSpace}$`}
                                <br /><br />
                                A 60-bit password (strong today) becomes 30-bit (trivial) to a quantum computer.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-white font-bold text-lg mb-2">4. Privacy Guarantee</h3>
                            <p className="text-emerald-400">
                                All math happens in your browser. No data is sent to any server. Check the network tab to verify.
                            </p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
