"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Search, FileText, User, Code, Briefcase, Mail, GraduationCap, Heart } from "lucide-react";

interface Command {
  id: string;
  label: string;
  section: string;
  icon: typeof Search;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: Command[] = [
    { id: "about", label: "Go to About", section: "Navigation", icon: User, action: () => scrollTo("#about") },
    { id: "education", label: "Go to Education", section: "Navigation", icon: GraduationCap, action: () => scrollTo("#education") },
    { id: "skills", label: "Go to Skills", section: "Navigation", icon: Code, action: () => scrollTo("#skills") },
    { id: "projects", label: "Go to Projects", section: "Navigation", icon: Briefcase, action: () => scrollTo("#projects") },
    { id: "leadership", label: "Go to Extracurriculars", section: "Navigation", icon: Heart, action: () => scrollTo("#leadership") },
    { id: "contact", label: "Go to Contact", section: "Navigation", icon: Mail, action: () => scrollTo("#contact") },
    { id: "hero", label: "Go to Top", section: "Navigation", icon: FileText, action: () => scrollTo("#hero") },
    { id: "resume", label: "Download Resume", section: "Actions", icon: FileText, action: () => window.open("/resume.pdf", "_blank") },
    { id: "github", label: "Open GitHub", section: "Actions", icon: Code, action: () => window.open("https://github.com/ShubhCodes21", "_blank") },
  ];

  const scrollTo = useCallback((selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
    onClose();
  }, [onClose]);

  const filtered = query.toLowerCase() === "help"
    ? commands
    : commands.filter((c) =>
        c.label.toLowerCase().includes(query.toLowerCase()) ||
        c.section.toLowerCase().includes(query.toLowerCase())
      );

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const handleSelect = (cmd: Command) => {
    cmd.action();
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh]" role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg mx-4 bg-bg-secondary border border-border rounded-lg shadow-2xl overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
          <Search size={16} className="text-text-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Type a command... (try "help")'
            className="flex-1 bg-transparent text-text-primary text-sm outline-none placeholder:text-text-muted"
            aria-label="Search commands"
          />
          <kbd className="text-xs text-text-muted px-1.5 py-0.5 border border-border rounded">ESC</kbd>
        </div>

        <div className="max-h-72 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="px-4 py-6 text-sm text-text-muted text-center">No commands found</div>
          ) : (
            <div className="py-2">
              {filtered.map((cmd) => {
                const Icon = cmd.icon;
                return (
                  <button
                    key={cmd.id}
                    onClick={() => handleSelect(cmd)}
                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-text-primary hover:bg-bg-tertiary transition-colors text-left"
                  >
                    <Icon size={14} className="text-text-muted shrink-0" />
                    <span className="flex-1">{cmd.label}</span>
                    <span className="text-xs text-text-muted">{cmd.section}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
