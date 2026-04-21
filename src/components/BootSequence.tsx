"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const bootLines = [
  "[  0.000] Initializing portfolio system...",
  "[  0.142] Loading JetBrains Mono font pack...",
  "[  0.287] Mounting component tree...",
  "[  0.445] Compiling TypeScript modules...",
  "[  0.612] Connecting to GitHub API...",
  "[  0.789] Rendering terminal interface...",
  "[  0.901] All systems operational.",
  "",
  "Welcome to shubh@portfolio v1.0.0",
];

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [visible, setVisible] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    if (visible < bootLines.length) {
      const timer = setTimeout(() => setVisible((v) => v + 1), 150);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setDone(true), 400);
      return () => clearTimeout(timer);
    }
  }, [visible, onComplete]);

  useEffect(() => {
    if (done) onComplete();
  }, [done, onComplete]);

  const handleSkip = () => {
    setDone(true);
    onComplete();
  };

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[200] bg-bg-primary flex flex-col items-center justify-center p-8"
          onClick={handleSkip}
          role="status"
          aria-label="Loading"
        >
          <div className="max-w-lg w-full font-mono text-sm">
            {bootLines.slice(0, visible).map((line, i) => (
              <div
                key={i}
                className={`${
                  line.startsWith("Welcome")
                    ? "text-accent-green font-bold mt-2"
                    : line.includes("operational")
                    ? "text-accent-green"
                    : "text-text-muted"
                }`}
              >
                {line || "\u00a0"}
              </div>
            ))}
            {visible < bootLines.length && (
              <span className="inline-block w-2 h-4 bg-accent-green animate-blink" />
            )}
          </div>
          <button
            onClick={handleSkip}
            className="mt-8 text-xs text-text-muted hover:text-text-primary transition-colors"
          >
            Click anywhere or press any key to skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
