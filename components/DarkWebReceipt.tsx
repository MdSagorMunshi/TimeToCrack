"use client";

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Skull, Tag, AlertTriangle } from 'lucide-react';

interface DarkWebReceiptProps {
    entropy: number;
    leakCount: number | null;
}

export default function DarkWebReceipt({ entropy, leakCount }: DarkWebReceiptProps) {
    const { price, formattedPrice, description, color, title } = useMemo(() => {
        // If it's leaked heavily, it's sold in bulk logs for fractions of a penny
        if (leakCount !== null && leakCount > 1000) {
            return {
                price: 0.0001,
                formattedPrice: "$0.0001",
                description: "Available in bulk credential stuffing lists. Used by botnets.",
                color: "text-red-500",
                title: "COMMODITY SALE"
            };
        }

        // If it's weak but not widely leaked (yet)
        if (entropy < 40) {
            return {
                price: 0.50,
                formattedPrice: "$0.50",
                description: "Easily cracked by amateur hackers using basic GPU rigs.",
                color: "text-orange-500",
                title: "LOW EFFORT TARGET"
            };
        }

        if (entropy < 70) {
            return {
                price: 50.00,
                formattedPrice: "$50.00",
                description: "Requires dedicated cloud computing time to crack. Moderate value.",
                color: "text-yellow-500",
                title: "MID-TIER TARGET"
            };
        }

        if (entropy < 100) {
            return {
                price: 15000.00,
                formattedPrice: "$15,000+",
                description: "Requires botnet coordination or state-sponsored resources to crack.",
                color: "text-cyan-400",
                title: "HIGH VALUE TARGET"
            };
        }

        // Extremely high entropy
        return {
            price: 500000.00,
            formattedPrice: "$500,000+",
            description: "Uncrackable by brute force. Attackers would need to purchase a zero-day exploit or bribe an employee to bypass this.",
            color: "text-emerald-400",
            title: "ZERO-DAY REQUIRED"
        };

    }, [entropy, leakCount]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full mt-4 bg-black/80 border border-gray-800 rounded-lg p-4 font-mono text-sm shadow-xl relative overflow-hidden group hover:border-gray-600 transition-colors"
        >
            {/* receipt edges styling */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(255,255,255,0.1)_4px,rgba(255,255,255,0.1)_8px)]" />
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-[repeating-linear-gradient(-45deg,transparent,transparent_4px,rgba(255,255,255,0.1)_4px,rgba(255,255,255,0.1)_8px)]" />

            <div className="flex items-center space-x-2 text-gray-500 mb-4 border-b border-gray-800 pb-2">
                <Skull size={16} />
                <span className="tracking-widest font-bold">DARK_WEB_MARKETPLACE</span>
                <span className="text-xs ml-auto">EST. VALUE</span>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
                <div className="space-y-1">
                    <p className="text-xs text-gray-400">{title}</p>
                    <p className="text-gray-300 max-w-sm text-xs leading-relaxed">
                        {description}
                    </p>
                </div>

                <div className={`flex items-baseline space-x-2 ${color}`}>
                    <Tag size={18} className={price < 1 ? "animate-pulse" : ""} />
                    <span className="text-2xl md:text-3xl font-black tracking-tighter shadow-sm">
                        {formattedPrice}
                    </span>
                </div>
            </div>

            {price < 1 && (
                <div className="mt-4 pt-4 border-t border-red-900/30 flex items-start space-x-2 text-red-400 text-xs bg-red-950/20 p-2 rounded">
                    <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                    <span>Your password is practically free for cybercriminals to access and abuse. Change it immediately.</span>
                </div>
            )}
        </motion.div>
    );
}
