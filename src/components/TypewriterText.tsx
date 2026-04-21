"use client";

import { useState, useEffect } from "react";
import BlinkingCursor from "./BlinkingCursor";

interface TypewriterTextProps {
  text: string;
  delay?: number;
  speed?: number;
  showCursor?: boolean;
  onComplete?: () => void;
  className?: string;
}

export default function TypewriterText({
  text,
  delay = 0,
  speed = 40,
  showCursor = true,
  onComplete,
  className = "",
}: TypewriterTextProps) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplayed(text);
      setStarted(true);
      setDone(true);
      onComplete?.();
      return;
    }

    const delayTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(delayTimer);
  }, [delay, text, onComplete]);

  useEffect(() => {
    if (!started || done) return;

    if (displayed.length < text.length) {
      const timer = setTimeout(() => {
        setDisplayed(text.slice(0, displayed.length + 1));
      }, speed);
      return () => clearTimeout(timer);
    } else {
      setDone(true);
      onComplete?.();
    }
  }, [started, displayed, text, speed, done, onComplete]);

  if (!started) return null;

  return (
    <span className={className}>
      {displayed}
      {showCursor && !done && <BlinkingCursor />}
    </span>
  );
}
