"use client";

export default function BlinkingCursor({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block w-[0.6em] h-[1.1em] bg-accent-green animate-blink align-middle ml-0.5 ${className}`}
      aria-hidden="true"
    />
  );
}
