
# TimeToCrack 🔓

**A brutally honest, client-side password survival simulator.**

![License](https://img.shields.io/badge/license-MIT-blue.svg) ![Next.js](https://img.shields.io/badge/built%20with-Next.js%2014-black) ![TypeScript](https://img.shields.io/badge/language-TypeScript-blue)

TimeToCrack goes beyond simple "strength bars". It calculates the mathematical entropy of your password and simulates how long it would take to crack using scenarios ranging from a teenager's GPU to a nation-state's quantum supercomputer.

**100% Privacy Focused:** No data ever leaves your browser. All calculations are performed locally.

---

## 🚀 Key Features

### Core Analysis
- **Scientific Entropy Calculation**: Determines the exact bit-strength of your password (`L * log2(R)`).
- **Pattern Penalties**: Deducts entropy for repeated characters ("aaaa"), sequential runs ("1234"), and keyboard walks ("qwerty").
- **Quantum Simulation**: Approximates **Grover's Algorithm** to demonstrate how quantum computing halves effective bit security.

### Live Simulations
- **Real-Time Attack Timelines**: From "Instant" to "Heat Death of the Universe".
- **Visual Cracking Terminal**: Watch a brute-force attack run against your input in real-time.
- **Leak Checker**: Uses k-Anonymity (SHA-1 prefixing) to safely check HaveIBeenPwned without revealing your password.

### Immersive UI (God Tier)
- **Audio Engine**: Synthesized mechanical typing sounds, failure buzzers, and success chimes.
- **Sarcastic Response System**: If your password leaks, the app roasts you.
- **Quantum Generator**: A "Matrix-style" tool that decodes a cryptographically strong 20+ character password before your eyes.
- **Consent-First Design**: Omni-directional swipe gestures to agree/disagree with Terms before access is granted.

### Gamification & Utilities
- **⚔️ Battle Mode**: Compare two passwords side-by-side in an entropy "deathmatch" arena.
- **🏆 Hacker Achievements**: Unlock badges for behaviors (e.g., reaching 120 bits entropy, typing "qwerty").
- **📉 Panic Mode**: Double-tap `ESC` to instantly disguise the app as a boring spreadsheet.

---

## 🧠 The Math Behind the Magic

### 1. Entropy Formula
We use the standard Shannon Entropy approximation adjusted for passwords:
$$E = L \times \log_2(R) - P$$
*   **L**: Password Length
*   **R**: Character Set Size (e.g., 62 for Alphanumeric)
*   **P**: Penalty deduction for predictable patterns

### 2. Quantum Threat (Grover's Algorithm)
A classical computer searches a space of size $N$ in $O(N)$ time. A quantum computer using Grover's Algorithm searches in $O(\sqrt{N})$ time.
*   **Implication**: A 128-bit key is effectively reduced to 64-bit security against a quantum adversary.
*   **Assumption**: We model a theoretical quantum attacker capable of $10^{12}$ (1 Trillion) operations per second.

---

## 🛡️ Privacy & Security Architecture

We treat user trust as absolute.

1.  **Zero-Knowledge Architecture**:
    *   The app functions offline (after initial load).
    *   No analytics, no telemetry, no cookies.
2.  **Volatile State**:
    *   Passwords exist only in React component state.
    *   Refreshing the page wipes all data instantly.
3.  **Safe Leak Checking**:
    *   We use the [HaveIBeenPwned API](https://haveibeenpwned.com/API/v3) k-anonymity model.
    *   Only the first 5 chars of the SHA-1 hash make it to the network. The API returns all matches for that prefix, and we find the specific match locally. **Your full hash is never sent.**

---

## 🛠️ Tech Stack

*   **Framework**: Next.js 14 (App Router)
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS (Dark Mode/Cyberpunk Aesthetic)
*   **Animation**: Framer Motion (Physics-based transitions)
*   **Audio**: Web Audio API (Synthesized SFX, no external assets)
*   **Math**: BigInt (For handling permutations $> 2^{64}$)

---

## 🧪 Try It Yourself

Test these passwords to see the logic in action:

| Password | Verdict | Why? |
| :--- | :--- | :--- |
| `password` | **INSTANT DEATH** | Common dictionary word. |
| `Tr0ub4dor&3` | **WEAK** | Substitution patterns (0 for o) are easily guessed. |
| `correct-horse-battery-staple` | **STRONG** | High length, easy to remember (Diceware). |
| `!9x#vK2$mPqL8@zR5` | **QUANTUM SAFE** | High entropy + high complexity. |

---

## ⚖️ Disclaimer

*This tool is for educational purposes only. Do not use it to analyze credentials that do not belong to you. The "Time to Crack" estimates are mathematical approximations based on current hardware capabilities and theoretical quantum limits.*

**Built with paranoia by Ryan Shelby**
