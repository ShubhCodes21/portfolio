"use client";

import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import LeadershipSection from "@/components/LeadershipSection";
import ContactSection from "@/components/ContactSection";
import StatusBar from "@/components/StatusBar";
import CommandPalette from "@/components/CommandPalette";
import BootSequence from "@/components/BootSequence";
import MatrixRain from "@/components/MatrixRain";

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];

export default function Home() {
  const [booted, setBooted] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scanlines, setScanlines] = useState(true);
  const [matrixActive, setMatrixActive] = useState(false);
  const [konamiProgress, setKonamiProgress] = useState(0);

  const handleBootComplete = useCallback(() => setBooted(true), []);

  useEffect(() => {
    console.log(
      "%cThanks for inspecting! If you're hiring, reach me at shubhagarwalval21@gmail.com",
      "color: #39d353; font-size: 16px; font-family: JetBrains Mono, monospace; font-weight: bold;"
    );
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }

      if (e.key === KONAMI[konamiProgress]) {
        const next = konamiProgress + 1;
        if (next === KONAMI.length) {
          setMatrixActive(true);
          setKonamiProgress(0);
        } else {
          setKonamiProgress(next);
        }
      } else {
        setKonamiProgress(e.key === KONAMI[0] ? 1 : 0);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [konamiProgress]);

  return (
    <>
      {!booted && <BootSequence onComplete={handleBootComplete} />}

      {scanlines && <div className="scanline-overlay" aria-hidden="true" />}

      <MatrixRain active={matrixActive} onComplete={() => setMatrixActive(false)} />

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

      <Navbar
        onCommandPalette={() => setPaletteOpen(true)}
        scanlines={scanlines}
        onToggleScanlines={() => setScanlines(!scanlines)}
      />

      <main className="pb-8">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <LeadershipSection />
        <ContactSection />
      </main>

      <StatusBar />
    </>
  );
}
