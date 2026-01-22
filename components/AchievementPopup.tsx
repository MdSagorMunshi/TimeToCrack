
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Achievement } from "@/hooks/useAchievements";
import { Trophy } from "lucide-react";

interface AchievementPopupProps {
    achievement: Achievement | null;
    onClose: () => void;
}

export default function AchievementPopup({ achievement, onClose }: AchievementPopupProps) {
    if (!achievement) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 100, opacity: 0 }}
                className="fixed bottom-4 right-4 z-[9999] bg-[#111] border border-yellow-500/50 rounded-lg p-4 shadow-[0_0_30px_rgba(234,179,8,0.3)] flex items-center space-x-4 max-w-sm"
                onAnimationComplete={() => setTimeout(onClose, 4000)} // Auto dismiss
            >
                <div className="bg-yellow-500/20 p-3 rounded-full border border-yellow-500/20">
                    <span className="text-2xl">{achievement.icon}</span>
                </div>
                <div>
                    <h4 className="text-yellow-400 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                        <Trophy size={12} /> Achievement Unlocked
                    </h4>
                    <p className="text-white font-bold">{achievement.title}</p>
                    <p className="text-gray-400 text-xs">{achievement.description}</p>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
