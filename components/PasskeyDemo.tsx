"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Fingerprint, CheckCircle2, XCircle } from 'lucide-react';

export default function PasskeyDemo() {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleCreatePasskey = async () => {
        try {
            setStatus('loading');
            
            const challenge = new Uint8Array(32);
            crypto.getRandomValues(challenge);
            const userId = new Uint8Array(32);
            crypto.getRandomValues(userId);

            // Options properly formatted for modern Passkeys
            const publicKeyCredentialCreationOptions: PublicKeyCredentialCreationOptions = {
                challenge: challenge,
                rp: {
                    name: "TimeToCrack Security Demo",
                    id: window.location.hostname
                },
                user: {
                    id: userId,
                    name: "demo@timetocrack.app",
                    displayName: "Demo User"
                },
                pubKeyCredParams: [
                    { alg: -7, type: "public-key" },
                    { alg: -257, type: "public-key" }
                ],
                authenticatorSelection: {
                    authenticatorAttachment: "platform",
                    residentKey: "preferred",
                    requireResidentKey: false,
                    userVerification: "preferred"
                },
                timeout: 60000,
                attestation: "none"
            };

            const credential = await navigator.credentials.create({
                publicKey: publicKeyCredentialCreationOptions
            });

            if (credential) {
                setStatus('success');
            } else {
                setStatus('error');
            }
        } catch (err) {
            console.error(err);
            // Will throw error if user cancels, which is normal.
            setStatus('error');
        }
    };

    return (
        <div className="w-full max-w-3xl mx-auto mb-8 flex justify-center h-24 items-center">
            <AnimatePresence mode="wait">
                {status === 'idle' && (
                    <motion.button
                        key="idle"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        onClick={handleCreatePasskey}
                        className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-4 py-2 text-sm font-mono text-gray-400 hover:text-cyan-400 transition-all group"
                    >
                        <Fingerprint size={16} className="group-hover:animate-pulse" />
                        <span>TIRED OF PASSWORDS? TRY PASSKEYS</span>
                    </motion.button>
                )}
                
                {status === 'loading' && (
                    <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center space-x-2 text-cyan-400 font-mono text-sm"
                    >
                        <Fingerprint size={16} className="animate-ping" />
                        <span>AWAITING BIOMETRICS...</span>
                    </motion.div>
                )}

                {status === 'success' && (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center p-4 bg-cyan-950/30 border border-cyan-500/30 rounded-lg top-0 relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-cyan-500/10 animate-pulse"></div>
                        <div className="flex items-center space-x-2 text-cyan-400 mb-2 relative z-10">
                            <CheckCircle2 size={24} />
                            <span className="font-bold text-lg">PASSKEY CREATED</span>
                        </div>
                        <p className="font-mono text-xs text-gray-400 text-center relative z-10">
                            Entropy: <span className="text-white font-black text-xl ml-1 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">∞ INFINITE ∞</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-2 max-w-sm text-center relative z-10">
                            A quantum computer could run until the heat death of the universe and still not guess a cryptographic key pair it doesn't possess.
                        </p>
                        <button 
                            onClick={() => setStatus('idle')}
                            className="mt-4 text-xs text-cyan-500 underline hover:text-cyan-400 relative z-10"
                        >
                            Reset Demo
                        </button>
                    </motion.div>
                )}

                {status === 'error' && (
                    <motion.div
                        key="error"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center space-x-2 text-red-500 font-mono text-sm"
                    >
                        <XCircle size={16} />
                        <span>BIOMETRIC AUTHENTICATION FAILED OR CANCELLED</span>
                        <button 
                            onClick={() => setStatus('idle')}
                            className="ml-4 text-xs underline text-red-400 hover:text-red-300"
                        >
                            Retry
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
