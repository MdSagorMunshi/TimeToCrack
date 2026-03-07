
import { zxcvbn, zxcvbnOptions } from '@zxcvbn-ts/core';
import * as zxcvbnCommonPackage from '@zxcvbn-ts/language-common';
import * as zxcvbnEnPackage from '@zxcvbn-ts/language-en';

const options = {
    translations: zxcvbnEnPackage.translations,
    graphs: zxcvbnCommonPackage.adjacencyGraphs,
    dictionary: {
        ...zxcvbnCommonPackage.dictionary,
        ...zxcvbnEnPackage.dictionary,
    },
};
zxcvbnOptions.setOptions(options);

/**
 * TimeToCrack - Core Cryptographic Mathematics
 * 
 * Provides utilities for:
 * - Character set detection
 * - Entropy calculation (bits)
 * - Guess space calculation (BigInt)
 * - Time duration formatting
 */

export type CharsetAnalysis = {
    hasLower: boolean;
    hasUpper: boolean;
    hasDigits: boolean;
    hasSymbols: boolean;
    charsetSize: number;
};

export type Penalty = {
    type: 'REPEAT' | 'SEQUENCE' | 'KEYBOARD' | 'COMMON' | 'CONTEXT' | 'ZXCVBN';
    description: string;
    bitReduction: number;
};

export type AnalysisResult = {
    baseEntropy: number;
    finalEntropy: number;
    penalties: Penalty[];
    charsetSize: number;
};

const LOWER_SIZE = 26;
const UPPER_SIZE = 26;
const DIGIT_SIZE = 10;
const SYMBOL_SIZE = 33; // Standard keyboard symbols

// Detected using regex
const RE_LOWER = /[a-z]/;
const RE_UPPER = /[A-Z]/;
const RE_DIGIT = /\d/;
const RE_SYMBOL = /[^a-zA-Z0-9]/;

/**
 * Detects which character classes are present in the password
 * and calculates the effective character set size.
 */
export function analyzeCharset(password: string): CharsetAnalysis {
    const hasLower = RE_LOWER.test(password);
    const hasUpper = RE_UPPER.test(password);
    const hasDigits = RE_DIGIT.test(password);
    const hasSymbols = RE_SYMBOL.test(password);

    let charsetSize = 0;
    if (hasLower) charsetSize += LOWER_SIZE;
    if (hasUpper) charsetSize += UPPER_SIZE;
    if (hasDigits) charsetSize += DIGIT_SIZE;
    if (hasSymbols) charsetSize += SYMBOL_SIZE;

    // Base case for empty or unseen char types
    if (charsetSize === 0 && password.length > 0) charsetSize = 1;

    return { hasLower, hasUpper, hasDigits, hasSymbols, charsetSize };
}

/**
 * Detects patterns and calculates penalties.
 */
function detectPenalties(password: string, contextWords: string[] = []): Penalty[] {
    const penalties: Penalty[] = [];
    const lower = password.toLowerCase();

    // 1. Repetitive Characters (e.g., "aaaa")
    // Regex: (.)\1{2,} matches same char 3+ times
    const repeatMatch = password.match(/(.)\1{2,}/g);
    if (repeatMatch) {
        repeatMatch.forEach(match => {
            penalties.push({
                type: 'REPEAT',
                description: `Repetitive characters "${match.slice(0, 4)}..."`,
                bitReduction: Math.min(match.length * 2, 10), // Cap penalty
            });
        });
    }

    // 2. Sequential Runs (e.g., "1234", "abcd")
    // Check runs of 3+ characters
    for (let i = 0; i < password.length - 2; i++) {
        const code1 = password.charCodeAt(i);
        const code2 = password.charCodeAt(i + 1);
        const code3 = password.charCodeAt(i + 2);

        if (code2 === code1 + 1 && code3 === code2 + 1) {
            // Check how long this run continues
            let runLen = 3;
            while (i + runLen < password.length && password.charCodeAt(i + runLen) === code1 + runLen) {
                runLen++;
            }
            penalties.push({
                type: 'SEQUENCE',
                description: `Sequential run "${password.slice(i, i + runLen)}"`,
                bitReduction: (runLen - 2) * 3,
            });
            i += runLen - 1; // Skip ahead
        }
    }

    // 3. Keyboard Patterns (Basic Row checks)
    const KEYBOARD_PATTERNS = [
        "qwertyuiop", "asdfghjkl", "zxcvbnm",
        "1234567890", "poiuytrewq", "lkjhgfdsa", "mnbvcxz", "0987654321"
    ];

    KEYBOARD_PATTERNS.forEach(pattern => {
        if (lower.includes(pattern) || (password.length > 3 && pattern.includes(lower))) {
            // Simple substring check for the entire password or significant chunks?
            // Let's iterate chunks of 3 for more sensitivity
            if (password.length < 3) return;
            for (let i = 0; i <= password.length - 3; i++) {
                const chunk = lower.substring(i, i + 3);
                if (pattern.includes(chunk)) {
                    // Check if we haven't already penalized this chunk roughly
                    if (!penalties.some(p => p.type === 'KEYBOARD' && p.description.includes(chunk))) {
                        penalties.push({
                            type: 'KEYBOARD',
                            description: `Keyboard pattern "${chunk}..."`,
                            bitReduction: 5,
                        });
                    }
                }
            }
        }
    });

    // 4. Context words
    if (contextWords.length > 0) {
        // Map common leet speak
        const leetMap: Record<string, string> = {
            '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b', '@': 'a', '$': 's', '!': 'i'
        };
        const normalized = lower.replace(/[0134578@$!]/g, m => leetMap[m] || m);
        
        contextWords.forEach(word => {
            const w = word.toLowerCase().trim();
            if (w.length < 3) return; // Skip very short context words
            
            if (lower.includes(w) || normalized.includes(w)) {
                if (!penalties.some(p => p.type === 'CONTEXT' && p.description.includes(w))) {
                    penalties.push({
                        type: 'CONTEXT',
                        description: `Contains personal context "${w}"`,
                        bitReduction: Math.min(w.length * 4, 30), // Heavy penalty up to 30 bits
                    });
                }
            }
        });
    }

    // 5. Zxcvbn Neural-Net Analysis (Catches human patterns, dates, names, etc.)
    const zxcvbnResult = zxcvbn(password);
    // Zxcvbn gives a score from 0 (terrible) to 4 (great)
    if (zxcvbnResult.score <= 2) {
        // Find the most prominent warning/suggestion if any
        let desc = "Dictionary or predictable human pattern detected";
        if (zxcvbnResult.feedback.warning) {
            desc = zxcvbnResult.feedback.warning;
        }

        // Apply a severe penalty for low zxcvbn scores because this means
        // a smart dictionary attack will crack it instantly, regardless of length
        const zxcvbnPenalty = zxcvbnResult.score === 0 ? 40 : zxcvbnResult.score === 1 ? 25 : 15;
        
        penalties.push({
            type: 'ZXCVBN',
            description: `Zxcvbn Analysis: ${desc}`,
            bitReduction: zxcvbnPenalty,
        });
    }

    return penalties;
}

/**
 * Calculates theoretical entropy in bits with penalty deductions.
 */
export function calculateAdvancedEntropy(password: string, contextWords: string[] = []): AnalysisResult {
    const charsetAnalysis = analyzeCharset(password);
    const { charsetSize } = charsetAnalysis;

    if (!password || charsetSize <= 0) {
        return { baseEntropy: 0, finalEntropy: 0, penalties: [], charsetSize: 0 };
    }

    const baseEntropy = password.length * Math.log2(charsetSize);
    const penalties = detectPenalties(password, contextWords);

    const totalDeduction = penalties.reduce((sum, p) => sum + p.bitReduction, 0);
    const finalEntropy = Math.max(0, baseEntropy - totalDeduction);

    return {
        baseEntropy,
        finalEntropy,
        penalties,
        charsetSize
    };
}

/**
 * Legacy wrapper for backward compatibility if needed, 
 * but better to migrate.
 */
export function calculateEntropy(password: string): number {
    return calculateAdvancedEntropy(password).finalEntropy;
}

/**
 * Calculates the total size of the guess space (combinations).
 * Combinations = CharsetSize ^ Length
 * Returns a BigInt.
 */
export function calculateCombinations(password: string, charsetSize: number): bigint {
    if (!password || charsetSize <= 0) return 0n;
    return BigInt(charsetSize) ** BigInt(password.length);
}

/**
 * Formats a duration in seconds into a human-readable string.
 * Scales from seconds up to millennia.
 */
export function formatDuration(seconds: number): string {
    if (seconds < 1) return "< 1 second";
    if (!Number.isFinite(seconds)) return "Forever";

    const units = [
        { label: "millennia", seconds: 31536000000 }, // 1000 years
        { label: "centuries", seconds: 3153600000 },  // 100 years
        { label: "years", seconds: 31536000 },
        { label: "days", seconds: 86400 },
        { label: "hours", seconds: 3600 },
        { label: "minutes", seconds: 60 },
        { label: "seconds", seconds: 1 },
    ];

    for (const unit of units) {
        const val = seconds / unit.seconds;
        if (val >= 1) {
            // Show one decimal place for roughly < 10 of a unit, integer otherwise
            const formatted = val < 10 && unit.label !== 'seconds'
                ? val.toFixed(1)
                : Math.floor(val).toLocaleString();

            // Handle singular/plural
            const finalLabel = (val >= 1 && val < 2 && unit.label.endsWith('s'))
                ? unit.label.slice(0, -1)
                : unit.label;

            return `${formatted} ${finalLabel}`;
        }
    }

    return Math.floor(seconds) + " seconds";
}

/**
 * Generates a cryptographically strong password.
 * Uses a mix of all character classes.
 */
export const generateStrongPassword = (length: number = 24): string => {
    const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+{}[]|:;<>,.?/~";
    let password = "";

    // Ensure at least one of each type
    password += "ABCDEFGHIJKLMNOPQRSTUVWXYZ".charAt(Math.floor(Math.random() * 26));
    password += "abcdefghijklmnopqrstuvwxyz".charAt(Math.floor(Math.random() * 26));
    password += "0123456789".charAt(Math.floor(Math.random() * 10));
    password += "!@#$%^&*()_+{}[]|:;<>,.?/~".charAt(Math.floor(Math.random() * 26));

    for (let i = 4; i < length; i++) {
        password += charset.charAt(Math.floor(Math.random() * charset.length));
    }

    // Shuffle
    return password.split('').sort(() => 0.5 - Math.random()).join('');
};
