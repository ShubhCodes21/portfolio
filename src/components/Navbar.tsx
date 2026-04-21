"use client";

import { useState } from "react";
import { Command, Menu, X } from "lucide-react";

const tabs = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  onCommandPalette: () => void;
  scanlines: boolean;
  onToggleScanlines: () => void;
}

export default function Navbar({ onCommandPalette, scanlines, onToggleScanlines }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-tertiary/95 backdrop-blur border-b border-border" role="navigation" aria-label="Main navigation">
      <div className="max-w-6xl mx-auto px-4 flex items-center h-10">
        <div className="hidden md:flex items-center gap-0">
          {tabs.map((tab) => (
            <a
              key={tab.href}
              href={tab.href}
              className="px-3 py-2 text-sm text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors border-r border-border"
            >
              {tab.label}
            </a>
          ))}
        </div>

        <button
          className="md:hidden p-1.5 text-text-muted hover:text-text-primary"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        <div className="flex-1" />

        <button
          onClick={onToggleScanlines}
          className="text-xs text-text-muted hover:text-text-primary px-2 py-1 mr-2 transition-colors"
          aria-label="Toggle scanline effect"
        >
          CRT {scanlines ? "ON" : "OFF"}
        </button>

        <button
          onClick={onCommandPalette}
          className="flex items-center gap-1.5 text-xs text-text-muted hover:text-text-primary px-2 py-1 border border-border rounded hover:border-border-hover transition-colors"
          aria-label="Open command palette"
        >
          <Command size={12} />
          <span className="hidden sm:inline">K</span>
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-bg-tertiary">
          {tabs.map((tab) => (
            <a
              key={tab.href}
              href={tab.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 text-sm text-text-muted hover:text-text-primary hover:bg-bg-secondary border-b border-border transition-colors"
            >
              {tab.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
