
"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import { toPng } from 'html-to-image';

export default function ExportButton() {
    const [loading, setLoading] = useState(false);

    const handleExport = async () => {
        setLoading(true);
        try {
            const element = document.getElementById("results-dashboard-container");
            if (!element) return;

            const dataUrl = await toPng(element, {
                backgroundColor: "#050505", // Match stored background color
                cacheBust: true,
            });

            const link = document.createElement("a");
            link.href = dataUrl;
            link.download = `timetocrack-report-${Date.now()}.png`;
            link.click();
        } catch (err) {
            console.error("Export failed", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleExport}
            disabled={loading}
            className="flex items-center space-x-2 text-xs font-mono text-gray-500 hover:text-cyan-400 transition-colors disabled:opacity-50"
        >
            <Download size={14} />
            <span>{loading ? "GENERATING..." : "EXPORT REPORT"}</span>
        </button>
    );
}
