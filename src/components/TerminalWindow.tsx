"use client";

import { ReactNode } from "react";

interface TerminalWindowProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export default function TerminalWindow({ title, children, className = "" }: TerminalWindowProps) {
  return (
    <div className={`rounded-lg border border-border overflow-hidden bg-bg-secondary ${className}`}>
      <div className="flex items-center gap-2 px-4 py-2.5 bg-bg-tertiary border-b border-border">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="text-sm text-text-muted ml-2 flex-1 text-center">{title}</span>
      </div>
      <div className="p-4 md:p-6 overflow-x-auto">{children}</div>
    </div>
  );
}
