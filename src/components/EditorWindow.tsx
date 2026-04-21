"use client";

import { ReactNode } from "react";

interface EditorWindowProps {
  filename: string;
  children: ReactNode;
  className?: string;
}

export default function EditorWindow({ filename, children, className = "" }: EditorWindowProps) {
  return (
    <div className={`rounded-lg border border-border overflow-hidden bg-bg-secondary ${className}`}>
      <div className="flex items-center bg-bg-tertiary border-b border-border">
        <div className="flex items-center gap-2 px-4 py-2 border-b-2 border-accent-green bg-bg-secondary">
          <FileIcon filename={filename} />
          <span className="text-sm text-text-primary">{filename}</span>
        </div>
        <div className="flex-1" />
      </div>
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}

function FileIcon({ filename }: { filename: string }) {
  const ext = filename.split(".").pop();
  const colorMap: Record<string, string> = {
    ts: "text-syntax-number",
    tsx: "text-syntax-number",
    json: "text-syntax-type",
    md: "text-syntax-string",
    log: "text-text-muted",
  };
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" className={colorMap[ext || ""] || "text-text-muted"}>
      <path
        fill="currentColor"
        d="M3 1h7l4 4v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zm7 0v4h4"
      />
    </svg>
  );
}
