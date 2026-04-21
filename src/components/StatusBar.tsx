"use client";

import { GitBranch } from "lucide-react";

export default function StatusBar() {
  return (
    <footer
      className="fixed bottom-0 left-0 right-0 z-50 h-6 bg-bg-tertiary border-t border-border flex items-center justify-between px-3 text-xs text-text-muted"
      role="contentinfo"
    >
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1">
          <GitBranch size={12} />
          main*
        </span>
        <span className="hidden sm:inline">&bull; 3 files modified</span>
      </div>

      <span className="hidden md:inline text-text-muted">
        Shubh Agarwal &mdash; Portfolio v1.0.0
      </span>

      <div className="flex items-center gap-3">
        <span className="hidden sm:inline">Ln 42, Col 7</span>
        <span className="hidden md:inline">UTF-8</span>
        <span className="hidden md:inline">TypeScript</span>
        <span className="hidden lg:inline">Prettier</span>
      </div>
    </footer>
  );
}
