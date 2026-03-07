"use client";

import { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { motion } from 'framer-motion';

export interface EntropyDataPoint {
    attempt: number;
    entropy: number;
}

interface EntropyHistoryProps {
    history: EntropyDataPoint[];
}

export default function EntropyHistory({ history }: EntropyHistoryProps) {
    // Only display if we have at least 2 attempts to draw a line
    if (history.length < 2) return null;

    const maxEntropy = useMemo(() => Math.max(...history.map(h => h.entropy), 120), [history]);

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full mt-6 bg-[#0a0a0a] rounded-xl border border-white/5 p-4"
        >
            <div className="flex justify-between items-center mb-4 px-2">
                <h3 className="text-gray-400 font-mono text-xs tracking-wider">ENTROPY HISTORY (SESSION)</h3>
                <span className="text-cyan-400 font-mono text-xs">{history.length} ATTEMPTS</span>
            </div>
            
            <div className="h-48 w-full font-mono text-xs">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={history} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorEntropy" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <XAxis 
                            dataKey="attempt" 
                            stroke="#333" 
                            tick={{ fill: '#666', fontSize: 10 }}
                            tickLine={false}
                            axisLine={{ stroke: '#333' }}
                        />
                        <YAxis 
                            stroke="#333" 
                            tick={{ fill: '#666', fontSize: 10 }}
                            tickLine={false}
                            axisLine={false}
                            domain={[0, maxEntropy + 20]} // give some headroom
                        />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#000', borderColor: '#22d3ee', color: '#fff' }}
                            itemStyle={{ color: '#22d3ee' }}
                            labelStyle={{ display: 'none' }}
                            formatter={(value: any) => [`${Number(value).toFixed(1)} bits`, 'Entropy']}
                        />
                        <ReferenceLine y={120} stroke="#ef4444" strokeDasharray="3 3" opacity={0.5} label={{ position: 'insideTopLeft', value: 'Quantum Safe Threshold', fill: '#ef4444', fontSize: 10, offset: 5 }} />
                        <Area 
                            type="monotone" 
                            dataKey="entropy" 
                            stroke="#22d3ee" 
                            strokeWidth={2}
                            fillOpacity={1} 
                            fill="url(#colorEntropy)" 
                            isAnimationActive={true}
                            animationDuration={300}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}
