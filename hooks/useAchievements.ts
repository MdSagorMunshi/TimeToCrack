
"use client";

import { useState, useEffect, useCallback } from "react";
import useAudio from "./useAudio";

export type Achievement = {
    id: string;
    title: string;
    description: string;
    icon: string;
    unlockedAt?: number;
};

const ACHIEVEMENT_LIST: Omit<Achievement, "unlockedAt">[] = [
    {
        id: "lazy_dog",
        title: "The Lazy Dog",
        description: "Typed 'qwerty' or similar keyboard walk.",
        icon: "🐕"
    },
    {
        id: "paranoiac",
        title: "The Paranoiac",
        description: "Reached over 120 bits of entropy.",
        icon: "🕵️"
    },
    {
        id: "scholar",
        title: "The Scholar",
        description: "Opened the Methodology tab.",
        icon: "📜"
    },
    {
        id: "clicker",
        title: "Clicker Hero",
        description: "Generated 5 quantum passwords.",
        icon: "🖱️"
    },
    {
        id: "shame",
        title: "I Accept My Shame",
        description: "Dismissed the Sarcastic Popup.",
        icon: "🤡"
    },
    {
        id: "company_man",
        title: "The Company Man",
        description: "Password ends in !2024 or similar.",
        icon: "🏢"
    },
    {
        id: "keyboard_smasher",
        title: "Keyboard Smasher",
        description: "Mashed the keyboard at warp speed.",
        icon: "💥"
    }
];

export default function useAchievements() {
    const [unlocked, setUnlocked] = useState<Achievement[]>([]);
    const [newUnlock, setNewUnlock] = useState<Achievement | null>(null);
    const { playSuccess } = useAudio();

    useEffect(() => {
        const stored = localStorage.getItem("timetocrack_achievements");
        if (stored) {
            setUnlocked(JSON.parse(stored));
        }
    }, []);

    const unlock = useCallback((id: string) => {
        setUnlocked(prev => {
            if (prev.some(a => a.id === id)) return prev;

            const badge = ACHIEVEMENT_LIST.find(a => a.id === id);
            if (!badge) return prev;

            const newBadge = { ...badge, unlockedAt: Date.now() };
            const updated = [...prev, newBadge];

            localStorage.setItem("timetocrack_achievements", JSON.stringify(updated));
            setNewUnlock(newBadge);
            playSuccess(); // Sound effect!

            return updated;
        });
    }, [playSuccess]);

    const clearNotification = () => setNewUnlock(null);

    return { MAX_ACHIEVEMENTS: ACHIEVEMENT_LIST.length, unlocked, unlock, newUnlock, clearNotification };
}
