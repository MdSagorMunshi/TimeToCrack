"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dices, Copy, CheckCircle2 } from 'lucide-react';

// A subset of the EFF short wordlist for demonstration (to keep file size small).
// In a full production app, this would be an external JSON file or API fetch of the full 7776 words.
const EFF_BETA_WORDLIST = [
    "acid", "acorn", "acre", "acts", "afar", "affair", "after", "age",
    "agile", "aging", "agony", "ahead", "aid", "aim", "air", "ajar",
    "alarm", "algae", "alias", "alibi", "alien", "alike", "alive", "alley",
    "allow", "aloe", "alone", "alpaca", "alpha", "always", "amber", "ambush",
    "amend", "amino", "ammo", "among", "amount", "ample", "amulet", "angel",
    "anger", "angle", "ankle", "apple", "area", "arena", "arise", "arm",
    "armor", "army", "aroma", "array", "arrow", "art", "ash", "aside",
    "ask", "asleep", "asset", "assist", "assume", "atom", "attach", "attend",
    "attic", "audio", "audit", "aura", "author", "auto", "avalon", "avenge",
    "avenue", "award", "aware", "awful", "awhile", "awkward", "awning", "axis",
    "baboon", "bacon", "badge", "baffle", "bag", "bail", "bait", "bake",
    "bald", "ball", "bamboo", "banjo", "bank", "bar", "bash", "basic",
    "bat", "battery", "battle", "beach", "bean", "bear", "beat", "beef",
    "beer", "belt", "bench", "best", "bird", "birth", "bite", "black",
    "blade", "blame", "blank", "blast", "blend", "blind", "block", "blood",
    "blue", "board", "boat", "body", "boil", "bone", "book", "boot",
    "border", "boss", "bottle", "bound", "bow", "bowl", "box", "boy",
    "brain", "branch", "brave", "bread", "break", "breeze", "brick", "bridge",
    "brief", "bright", "bring", "brisk", "broad", "broken", "bronze", "broom",
    "brother", "brown", "brush", "bucket", "budget", "build", "bulb", "bulk",
    "bullet", "bunch", "burger", "bus", "butter", "button", "buyer", "buzz",
    "correct", "horse", "battery", "staple"
];

export default function DicewareGenerator({ onSelect }: { onSelect: (pass: string) => void }) {
    const [passphrase, setPassphrase] = useState<string>('');
    const [copied, setCopied] = useState(false);
    const [wordCount, setWordCount] = useState(4);

    const generatePassphrase = () => {
        const words: string[] = [];
        const cryptoObj = window.crypto || (window as any).msCrypto; // fallback

        // Securely select words
        for (let i = 0; i < wordCount; i++) {
            const randomBuffer = new Uint32Array(1);
            cryptoObj.getRandomValues(randomBuffer);
            // Map random number to dictionary index
            const index = randomBuffer[0] % EFF_BETA_WORDLIST.length;
            words.push(EFF_BETA_WORDLIST[index]);
        }

        const newPassphrase = words.join('-');
        setPassphrase(newPassphrase);
        onSelect(newPassphrase);
        setCopied(false);
    };

    const handleCopy = () => {
        if (!passphrase) return;
        navigator.clipboard.writeText(passphrase);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="w-full max-w-4xl mx-auto px-4 mt-8 flex justify-center">
            <div className="bg-gradient-to-r from-cyan-900/40 to-black border border-cyan-500/30 rounded-xl p-6 w-full shadow-lg shadow-cyan-900/20">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    
                    {/* Left: Info */}
                    <div className="flex-1 space-y-2 text-center md:text-left">
                         <div className="flex items-center justify-center md:justify-start space-x-2 text-cyan-400">
                            <Dices size={20} />
                            <h3 className="font-bold tracking-widest text-sm uppercase">Diceware Passphrase</h3>
                        </div>
                        <p className="text-gray-400 text-xs font-mono max-w-md">
                            Humans are terrible at randomness. Instead of complex symbols, try mathematically random words. They are easy to remember, hard to crack.
                        </p>
                    </div>

                    {/* Middle: Controls & Output */}
                    <div className="flex-1 w-full flex flex-col items-center">
                        <AnimatePresence mode="wait">
                            {passphrase ? (
                                <motion.div
                                    key="passphrase"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex w-full items-center justify-between bg-black/60 border border-cyan-500/50 rounded-lg p-3 font-mono text-cyan-300 font-bold tracking-wider"
                                >
                                    <span className="truncate mr-4 flex-1 text-center">{passphrase}</span>
                                    <button 
                                        onClick={handleCopy}
                                        className="text-gray-500 hover:text-white transition-colors"
                                        title="Copy to clipboard"
                                    >
                                        {copied ? <CheckCircle2 size={18} className="text-green-500" /> : <Copy size={18} />}
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.div key="empty" className="h-12 w-full flex items-center justify-center border border-dashed border-gray-700 rounded-lg text-gray-600 text-sm font-mono">
                                    [ GENERATE PASSPHRASE ]
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="flex items-center space-x-4 mt-3">
                            <select 
                                value={wordCount}
                                onChange={(e) => setWordCount(Number(e.target.value))}
                                className="bg-black border border-gray-700 text-gray-400 text-xs rounded px-2 py-1 outline-none"
                            >
                                <option value={4}>4 Words</option>
                                <option value={5}>5 Words</option>
                                <option value={6}>6 Words</option>
                                <option value={7}>7 Words</option>
                            </select>

                            <button
                                onClick={generatePassphrase}
                                className="bg-cyan-950/50 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-400 px-4 py-1 text-xs font-mono rounded transition-colors"
                            >
                                ROLL DICE
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
