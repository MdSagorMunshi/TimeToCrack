
"use client";

import { useState, useEffect } from "react";
import InputPanel from "@/components/InputPanel";
import ResultsDashboard from "@/components/ResultsDashboard";
import CrackTimeline from "@/components/CrackTimeline";
import DetailedAnalysis from "@/components/DetailedAnalysis";
import EntropyHistory, { EntropyDataPoint } from "@/components/EntropyHistory";
import PasskeyDemo from "@/components/PasskeyDemo";
import DicewareGenerator from "@/components/DicewareGenerator";
import MethodologyModal from "@/components/MethodologyModal";
import ExportButton from "@/components/ExportButton";
import LeakWarning from "@/components/LeakWarning";
import SarcasticPopup, { getRandomInsult } from "@/components/SarcasticPopup";
import HashcatSimulator from "@/components/HashcatSimulator";

// Phase 5 & 6 & 7 Components
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LegalModal from "@/components/LegalModal";
import ConsentModal from "@/components/ConsentModal"; // Phase 6
import SecurityTipsModal from "@/components/SecurityTipsModal"; // Phase 7
import PanicOverlay from "@/components/PanicOverlay"; // Phase 10
import AchievementPopup from "@/components/AchievementPopup";
import useAchievements from "@/hooks/useAchievements";
import BattleMode from "@/components/BattleMode";

import {
  analyzeCharset,
  calculateAdvancedEntropy,
  calculateCombinations
} from "@/lib/cryptoMath";
import {
  calculateQuantumTime,
  getRiskLevel,
  getVerdict
} from "@/lib/attackModels";
import { checkPasswordLeak } from "@/lib/leakChecker";
import { motion, AnimatePresence } from "framer-motion";
import { Info, Lock, Lightbulb } from "lucide-react";

export default function Home() {
  const [password, setPassword] = useState("");
  const [showMethodology, setShowMethodology] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [showBattle, setShowBattle] = useState(false); // Battle Mode State
  const [contextWords, setContextWords] = useState<string[]>([]);
  const [entropyHistory, setEntropyHistory] = useState<EntropyDataPoint[]>([]);
  const [attemptCount, setAttemptCount] = useState(0);

  // Leak Checker State
  const [leakCount, setLeakCount] = useState<number | null>(null);
  const [leakLoading, setLeakLoading] = useState(false);

  // Sarcasm State
  const [showSarcasm, setShowSarcasm] = useState(false);
  const [activeInsult, setActiveInsult] = useState("");

  // Typing tracking (For achievement)
  const [lastTyped, setLastTyped] = useState(0);
  const [fastKeystrokes, setFastKeystrokes] = useState(0);

  // Legal Modal State
  const [showLegal, setShowLegal] = useState(false);
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms'>('privacy');

  // Consent State (Phase 6)
  const [hasConsented, setHasConsented] = useState<boolean | null>(null); // null = check pending
  const [accessDenied, setAccessDenied] = useState(false);

  useEffect(() => {
    // Check local storage on mount
    const consent = localStorage.getItem("timetocrack_consent");
    if (consent === "true") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHasConsented(true);
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHasConsented(false);
    }
  }, []);

  const handleConsent = () => {
    localStorage.setItem("timetocrack_consent", "true");
    setHasConsented(true);
  };

  const handleDeny = () => {
    setAccessDenied(true);
  };

  const handlePasswordChange = (val: string) => {
    const now = Date.now();
    if (val.length > password.length) {
      if (now - lastTyped < 50) {
        setFastKeystrokes(k => k + 1);
      } else {
        setFastKeystrokes(0);
      }
    }
    setLastTyped(now);

    setPassword(val);
    setLeakCount(null);
    setShowSarcasm(false); // Hide sarcasm when typing starts again

    // Manage loading state directly in handler
    if (val) {
      setLeakLoading(true);
    } else {
      setLeakLoading(false);
    }
  };

  const openLegal = (tab: 'privacy' | 'terms') => {
    setLegalTab(tab);
    setShowLegal(true);
  };

  // Real-time analysis with advanced penalty logic
  const analysis = analyzeCharset(password);
  const advanced = calculateAdvancedEntropy(password, contextWords);

  // Debounce for Leak Checker
  useEffect(() => {
    if (!password) return;

    const timeoutId = setTimeout(async () => {
      const count = await checkPasswordLeak(password);
      setLeakCount(count);
      setLeakLoading(false);

      // Trigger Sarcasm if leaked
      if (count && count > 0) {
        setActiveInsult(getRandomInsult()); // Generate insult here
        setShowSarcasm(true);
      }
    }, 2000); // 2000ms debounce (User request)

    return () => clearTimeout(timeoutId);
  }, [password]);

  // Debounce for Entropy History
  useEffect(() => {
    if (!password) {
      setEntropyHistory([]);
      setAttemptCount(0);
      return;
    }

    const timeoutId = setTimeout(() => {
      setAttemptCount((prev: number) => {
        const next = prev + 1;
        setEntropyHistory((curr: EntropyDataPoint[]) => {
          // Avoid recording duplicate sequential scores
          if (curr.length > 0 && curr[curr.length - 1].entropy === advanced.finalEntropy) {
            return curr;
          }
          const newHistory = [...curr, { attempt: next, entropy: advanced.finalEntropy }];
          // Keep last 15
          if (newHistory.length > 15) return newHistory.slice(newHistory.length - 15);
          return newHistory;
        });
        return next;
      });
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [password, advanced.finalEntropy]);

  const combinations = calculateCombinations(password, analysis.charsetSize);
  const quantumTime = calculateQuantumTime(combinations);

  const risk = getRiskLevel(advanced.finalEntropy);
  const verdict = getVerdict(advanced.finalEntropy);

  // Achievements Hook
  const { unlock, newUnlock, clearNotification } = useAchievements();

  // Watch for triggers
  useEffect(() => {
    if (advanced.finalEntropy > 120) unlock("paranoiac");
    if (password === "qwerty" || password === "123456") unlock("lazy_dog");
    if (password.endsWith("!2024") || password.endsWith("!2025")) unlock("company_man");
    if (fastKeystrokes > 10) unlock("keyboard_smasher");
  }, [advanced.finalEntropy, password, fastKeystrokes, unlock]);

  const toggleMethodology = () => {
    setShowMethodology(true);
    unlock("scholar");
  };

  // Access Denied View
  if (accessDenied) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center p-4">
        <Lock size={48} className="text-red-500 mb-4" />
        <h1 className="text-3xl font-bold text-white mb-2">ACCESS DENIED</h1>
        <p className="text-gray-500 max-w-md">
          You have declined the Terms of Service. For legal and ethical reasons, we cannot allow access to these security tools without your consent.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-8 text-cyan-400 hover:text-cyan-300 underline text-sm"
        >
          Start Over
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen flex flex-col relative overflow-hidden text-white selection:bg-cyan-500/30">

      <AnimatePresence>
        {hasConsented === false && (
          <div className="fixed inset-0 z-[9999] backdrop-blur-md bg-black/50">
            <ConsentModal
              onConsent={handleConsent}
              onDeny={handleDeny}
              onOpenLegal={openLegal} // Pass handler
            />
          </div>
        )}
      </AnimatePresence>

      {/* Background Ambience - Always visible for aesthetics */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-cyan-500/5 to-transparent blur-3xl" />
      </div>

      {/* GAME OVER SCREEN */}
      <AnimatePresence>
        {leakCount !== null && leakCount >= 1000000 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, filter: ['invert(0)', 'invert(0.1)', 'invert(0)'] }}
            transition={{ duration: 0.1, repeat: Infinity }}
            className="fixed inset-0 z-[10000] bg-red-950 flex flex-col items-center justify-center text-white p-4"
          >
            <motion.h1 
              animate={{ x: [-2, 2, -2], y: [1, -1, 1] }} 
              transition={{ duration: 0.1, repeat: Infinity }}
              className="text-6xl md:text-9xl font-black mb-4 text-red-500 mix-blend-screen"
            >
              GAME OVER
            </motion.h1>
            <p className="text-xl md:text-2xl font-mono text-center">
              YOUR PASSWORD WAS FOUND OVER {leakCount.toLocaleString()} TIMES.
            </p>
            <p className="text-lg font-mono mt-4 text-red-400">PWNED. COMPROMISED. DESTROYED.</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-12 px-8 py-4 bg-black text-white text-xl font-bold border-2 border-red-500 hover:bg-red-500 hover:text-black transition-colors"
            >
              REBOOT SYSTEM
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECURE CONTENT: Only rendered if consent is explicitly TRUE */}
      {/* This prevents bypassing the modal by deleting HTML elements */}
      {hasConsented === true && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col min-h-screen w-full"
        >
          <Header />

          <div className="flex-1 w-full max-w-5xl mx-auto px-4 md:px-8 py-8 flex flex-col items-center">

            <div className="w-full flex justify-end space-x-4 mb-4">
              <button
                onClick={() => setShowTips(true)}
                className="flex items-center space-x-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <Lightbulb size={14} />
                <span>SECURITY TIPS</span>
              </button>
              <button
                onClick={toggleMethodology}
                className="flex items-center space-x-2 text-xs font-mono text-gray-500 hover:text-white transition-colors"
              >
                <Info size={14} />
                <span>METHODOLOGY</span>
              </button>
              <button
                onClick={() => setShowBattle(true)}
                className="flex items-center space-x-2 text-xs font-mono text-red-500 hover:text-red-400 transition-colors border border-red-500/20 px-2 py-1 rounded bg-red-500/10"
              >
                <span className="font-black italic">VS</span>
                <span>BATTLE</span>
              </button>
            </div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-2">
                TIME TO <span className="text-cyan-400">CRACK</span>
              </h1>
              <p className="text-gray-500 font-mono text-sm tracking-widest uppercase">
                Quantum Resistance Simulator
              </p>
            </motion.div>

            <PasskeyDemo />
            
            <DicewareGenerator onSelect={setPassword} />

            <InputPanel
              password={password}
              onChange={handlePasswordChange}
              onClear={() => handlePasswordChange("")}
              contextWords={contextWords}
              onContextChange={setContextWords}
            />

            <HashcatSimulator password={password} entropy={advanced.finalEntropy} />

            {/* Only show results if password has length */}
            {password.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full mt-8"
                id="results-dashboard-container" // ID for html2canvas
              >
                {/* Controls Bar for Report */}
                <div className="flex justify-end mb-2 px-1">
                  <ExportButton />
                </div>

                <div className="bg-[#0a0a0a] p-2 rounded-xl border border-white/5"> {/* Container background for screenshot */}

                  {/* Leak Warning */}
                  <div className="px-4 mb-4 mt-2">
                    <LeakWarning leakCount={leakCount} loading={leakLoading} />
                  </div>

                  <ResultsDashboard
                    entropy={advanced.finalEntropy}
                    length={password.length}
                    charsetSize={analysis.charsetSize}
                    combinations={combinations}
                    quantumTime={quantumTime}
                    risk={risk}
                    verdict={verdict}
                    leakCount={leakCount}
                  />

                  <CrackTimeline combinations={combinations} />

                  <DetailedAnalysis
                    baseEntropy={advanced.baseEntropy}
                    finalEntropy={advanced.finalEntropy}
                    penalties={advanced.penalties}
                    password={password}
                    combinations={combinations}
                  />

                  <EntropyHistory history={entropyHistory} />
                </div>
              </motion.div>
            )}
          </div>

          <Footer onOpenLegal={openLegal} />

          {/* Modals that require context of the app */}
          <MethodologyModal
            isOpen={showMethodology}
            onClose={() => setShowMethodology(false)}
          />

          <SecurityTipsModal
            isOpen={showTips}
            onClose={() => setShowTips(false)}
          />

          <SarcasticPopup
            isOpen={showSarcasm}
            onClose={() => setShowSarcasm(false)}
            leakCount={leakCount || 0}
            insult={activeInsult}
          />

          <LegalModal
            isOpen={showLegal}
            initialTab={legalTab}
            onClose={() => setShowLegal(false)}
          />
        </motion.div>
      )}

      <PanicOverlay />

      <AchievementPopup
        achievement={newUnlock}
        onClose={clearNotification}
      />

      <BattleMode
        isOpen={showBattle}
        onClose={() => setShowBattle(false)}
      />
    </main>
  );
}
