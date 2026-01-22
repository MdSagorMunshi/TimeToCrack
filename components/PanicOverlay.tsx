
"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PanicOverlay() {
    const [isPanic, setIsPanic] = useState(false);

    // Double tap ESC detection
    const [lastPress, setLastPress] = useState(0);

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === "Escape") {
            const now = Date.now();
            if (now - lastPress < 300) { // 300ms threshold for double tap
                setIsPanic(prev => !prev);
            }
            setLastPress(now);
        }
    }, [lastPress]);

    useEffect(() => {
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [handleKeyDown]);

    if (!isPanic) return null;

    // A boring, fake spreadsheet UI
    return (
        <div className="fixed inset-0 z-[10000] bg-white text-black font-sans text-sm cursor-default overflow-hidden">
            {/* Fake Toolbar */}
            <div className="bg-[#f3f3f3] border-b border-[#e1e1e1] p-2 flex items-center space-x-4 select-none">
                <div className="w-8 h-8 bg-[#107c41] flex items-center justify-center rounded text-white font-bold">X</div>
                <div className="space-y-1">
                    <div className="text-xs text-gray-500">Quarterly_Report_Q3_Final_v2.xlsx - Excel</div>
                    <div className="flex space-x-3 text-xs text-black">
                        <span>File</span>
                        <span>Home</span>
                        <span>Insert</span>
                        <span>Layout</span>
                        <span>Formulas</span>
                        <span>Data</span>
                        <span>Review</span>
                        <span>View</span>
                    </div>
                </div>
            </div>

            {/* Fake Formula Bar */}
            <div className="flex items-center border-b border-[#e1e1e1] p-1 bg-white">
                <div className="w-10 text-center text-gray-500 border-r text-xs">A1</div>
                <div className="flex-1 px-2 italic text-gray-400">fx</div>
            </div>

            {/* Fake Grid */}
            <div className="grid grid-cols-12 auto-rows-[24px] w-full h-full bg-white overflow-auto">
                {/* Headers */}
                {Array.from({ length: 12 }).map((_, i) => (
                    <div key={`head-${i}`} className="bg-[#f3f3f3] border-b border-r border-[#e1e1e1] text-center font-bold text-gray-600 flex items-center justify-center">
                        {String.fromCharCode(65 + i)}
                    </div>
                ))}

                {/* Rows */}
                {Array.from({ length: 200 }).map((_, i) => (
                    <div key={`cell-${i}`} className="border-b border-r border-[#e1e1e1] px-2 flex items-center whitespace-nowrap overflow-hidden text-gray-800">
                        {Math.random() > 0.8 ? (Math.random() * 10000).toFixed(2) : ""}
                    </div>
                ))}
            </div>

            {/* Tooltip hint to exit */}
            <div className="absolute bottom-2 right-2 text-gray-300 text-[10px] select-none">
                Press ESC x2 to restore
            </div>
        </div>
    );
}
