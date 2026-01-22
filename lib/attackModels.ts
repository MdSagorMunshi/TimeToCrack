


/**
 * Attacker capabilities in guesses per second.
 */
export const ATTACKERS = {
    CPU: 1e6,            // 1 million/sec (Basic script kiddie)
    GPU: 1e10,           // 10 billion/sec (High-end RTX rig)
    BOTNET: 1e12,        // 1 trillion/sec (Large botnet or cluster)
    NATION_STATE: 1e15,  // 1 quadrillion/sec (Supercomputer / Massive infrastructure)
} as const;

export const QUANTUM_OPS_PER_SEC = 1e12; // Speculative: 1 Trillion ops/sec

export type RiskLevel = 'CATASTROPHIC' | 'WEAK' | 'MODERATE' | 'STRONG' | 'QUANTUM_RESISTANT';

/**
 * Calculates time to crack in seconds.
 * Time = Combinations / Speed
 */
export function calculateCrackTime(combinations: bigint, speed: number): number {
    if (speed <= 0) return Infinity;
    // Convert BigInt to Number for division (approximation is fine for time)
    // Warning: heavy loss of precision for massive numbers, but 
    // we only need order of magnitude for UI.

    // Safe way: if combinations is too large for number, we handle separately?
    // Actually, Number.MAX_VALUE is approx 1.8e308. 
    // A 100-char password with 94 charset is 94^100 ≈ 2e197. Fits in number.

    const combosNum = Number(combinations);
    if (!Number.isFinite(combosNum)) return Infinity; // Truly massive

    return combosNum / speed;
}

/**
 * Approximates Quantum Grover's Algorithm time.
 * Quantum effective space = sqrt(Classical space)
 */
export function calculateQuantumTime(combinations: bigint): number {
    // Using BigInt sqrt approximation if needed, or just Math.sqrt(Number)
    // For massive numbers, Math.sqrt(Number(combinations)) works well enough up to 1e308.
    const combosNum = Number(combinations);

    if (!Number.isFinite(combosNum)) {
        // Fallback for massive numbers beyond double precision
        // Just return a very large number
        return 1e100;
    }

    const effectiveSpace = Math.sqrt(combosNum);
    return effectiveSpace / QUANTUM_OPS_PER_SEC;
}

export function getRiskLevel(entropy: number): RiskLevel {
    if (entropy < 40) return 'CATASTROPHIC';
    if (entropy < 60) return 'WEAK';
    if (entropy < 80) return 'MODERATE';
    if (entropy < 100) return 'STRONG';
    return 'QUANTUM_RESISTANT';
}

export function getVerdict(entropy: number): string {
    if (entropy < 35) return "Dead on arrival. Instant crack.";
    if (entropy < 50) return "Broken before lunch by a teenager.";
    if (entropy < 60) return "Safe today, obsolete tomorrow.";
    if (entropy < 80) return "Survives classical attacks, but quantum kills it.";
    if (entropy < 100) return "Strong, but a nation-state is watching.";
    return "Quantum-resistant for decades. Sleep tight.";
}

export function getRiskColor(level: RiskLevel): string {
    switch (level) {
        case 'CATASTROPHIC': return 'text-red-500';
        case 'WEAK': return 'text-orange-500';
        case 'MODERATE': return 'text-yellow-400';
        case 'STRONG': return 'text-emerald-400';
        case 'QUANTUM_RESISTANT': return 'text-cyan-400';
    }
}
