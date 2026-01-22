
"use client";

import { X, Shield, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface LegalModalProps {
    isOpen: boolean;
    initialTab: 'privacy' | 'terms';
    onClose: () => void;
}

export default function LegalModal({ isOpen, initialTab, onClose }: LegalModalProps) {
    const [activeTab, setActiveTab] = useState<'privacy' | 'terms'>(initialTab);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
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
                    className="relative bg-[#0a0a0a] border border-white/10 w-full max-w-2xl max-h-[85vh] flex flex-col rounded-xl shadow-2xl overflow-hidden"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5">
                        <div className="flex space-x-4">
                            <button
                                onClick={() => setActiveTab('privacy')}
                                className={`flex items-center space-x-2 text-sm font-bold uppercase tracking-wider px-3 py-1 rounded-md transition-colors ${activeTab === 'privacy' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-gray-500 hover:text-gray-300'}`}
                            >
                                <Shield size={16} />
                                <span>Privacy Policy</span>
                            </button>
                            <button
                                onClick={() => setActiveTab('terms')}
                                className={`flex items-center space-x-2 text-sm font-bold uppercase tracking-wider px-3 py-1 rounded-md transition-colors ${activeTab === 'terms' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-gray-500 hover:text-gray-300'}`}
                            >
                                <FileText size={16} />
                                <span>Terms of Use</span>
                            </button>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6 text-gray-400 text-sm leading-relaxed space-y-6">
                        {activeTab === 'privacy' ? (
                            <div className="space-y-4">
                                <h3 className="text-xl text-white font-bold mb-4 border-b border-white/10 pb-2">Privacy Policy</h3>
                                <p className="italic text-xs">Last Updated: {new Date().toLocaleDateString()}</p>

                                <section>
                                    <h4 className="text-cyan-400 font-bold uppercase tracking-wider text-xs mb-2">1. Data Minimization & Client-Side Processing</h4>
                                    <p>
                                        &quot;TimeToCrack&quot; is architected as a static, client-side application. <strong>We do not collect, log, store, or transmit your personal data, passwords, or keystroke dynamics to any central server.</strong> All entropy calculations and pattern analyses are performed locally within your browser&apos;s runtime environment.
                                    </p>
                                </section>

                                <section>
                                    <h4 className="text-cyan-400 font-bold uppercase tracking-wider text-xs mb-2">2. Third-Party Interactions (Leak Check)</h4>
                                    <p>
                                        To provide the optional &quot;Password Leak Check&quot; feature, this application interfaces with the <em>Have I Been Pwned</em> (HIBP) API. To ensure user privacy, we strictly adhere to the <strong>k-Anonymity</strong> protocol:
                                    </p>
                                    <ul className="list-disc pl-5 space-y-1 mt-2">
                                        <li>Your input is hashed using the SHA-1 cryptographic algorithm on your device.</li>
                                        <li>Only the first 5 characters (prefix) of this hash are transmitted to the API endpoint.</li>
                                        <li>The API returns a list of suffix matches, which are compared locally.</li>
                                    </ul>
                                    <p className="mt-2 text-emerald-400/80 text-xs border-l-2 border-emerald-500 pl-2">
                                        At no point is your plaintext password or full hash transmitted over the network.
                                    </p>
                                </section>

                                <section>
                                    <h4 className="text-cyan-400 font-bold uppercase tracking-wider text-xs mb-2">3. Local Storage Usage</h4>
                                    <p>
                                        We use your browser&apos;s LocalStorage solely to persist your &quot;Consent Status&quot; (acceptance of these terms). No analytics or tracking cookies are employed.
                                    </p>
                                </section>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <h3 className="text-xl text-white font-bold mb-4 border-b border-white/10 pb-2">Terms & Conditions</h3>
                                <p className="italic text-xs">Version 1.0</p>

                                <section>
                                    <h4 className="text-cyan-400 font-bold uppercase tracking-wider text-xs mb-2">1. Educational Purpose Disclaimer</h4>
                                    <p>
                                        The TimeToCrack platform is a simulation tool designed exclusively for educational and security awareness purposes. The &quot;Time to Crack&quot; estimates are theoretical approximations based on speculative hardware capabilities (e.g., standard GPUs, hypothetical quantum processors). They do not constitute a guarantee of security.
                                    </p>
                                </section>

                                <section>
                                    <h4 className="text-cyan-400 font-bold uppercase tracking-wider text-xs mb-2">2. No Warranty (AS-IS)</h4>
                                    <p className="uppercase text-xs font-bold text-gray-500">
                                        THE SOFTWARE IS PROVIDED &quot;AS IS&quot;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
                                    </p>
                                </section>

                                <section>
                                    <h4 className="text-cyan-400 font-bold uppercase tracking-wider text-xs mb-2">3. Limitation of Liability</h4>
                                    <p>
                                        In no event shall the authors (Ryan Shelby, MdSagorMunshi) or copyright holders be liable for any claim, damages, or other liability, whether in an action of contract, tort or otherwise, arising from, out of or in connection with the software or the use or other dealings in the software.
                                    </p>
                                </section>

                                <section>
                                    <h4 className="text-cyan-400 font-bold uppercase tracking-wider text-xs mb-2">4. User Responsibility</h4>
                                    <p>
                                        By using this tool, you agree not to use it for malicious purposes, including but not limited to analyzing passwords that do not belong to you or facilitating unauthorized access to systems.
                                    </p>
                                </section>

                                <section>
                                    <h4 className="text-cyan-400 font-bold uppercase tracking-wider text-xs mb-2">5. International Use & Local Compliance</h4>
                                    <p>
                                        This application is decentralized and accessible globally. We make no representation that the content is appropriate or available for use in every location. Users are responsible for complying with all local laws and regulations regarding encryption tools and security auditing in their respective jurisdictions.
                                    </p>
                                </section>

                                <section>
                                    <h4 className="text-cyan-400 font-bold uppercase tracking-wider text-xs mb-2">6. Severability</h4>
                                    <p>
                                        If any provision or part of a provision of these Terms is determined to be unlawful, void, or unenforceable, that provision is deemed severable from these Terms and does not affect the validity and enforceability of any remaining provisions.
                                    </p>
                                </section>
                            </div>
                        )}
                    </div>

                    <div className="p-4 border-t border-white/10 bg-black/20 text-center text-xs text-gray-600">
                        &copy; 2026 TimeToCrack Project. All rights reserved.
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
