"use client";

import { useState, useCallback } from "react";
import TerminalWindow from "./TerminalWindow";
import TypewriterText from "./TypewriterText";
import BlinkingCursor from "./BlinkingCursor";
import ScrollReveal from "./ScrollReveal";

interface LineConfig {
  prompt: string;
  output: string | JSX.Element;
  delay: number;
}

export default function HeroSection() {
  const [visibleLines, setVisibleLines] = useState(0);

  const advance = useCallback(() => {
    setVisibleLines((prev) => prev + 1);
  }, []);

  const lines: LineConfig[] = [
    {
      prompt: "whoami",
      output: "Shubh Agarwal",
      delay: 200,
    },
    {
      prompt: "cat tagline.txt",
      output: "AI & Backend Engineer building RAG assistants, agents\nand LLM pipelines with Python, Java & Spring Boot",
      delay: 0,
    },
    {
      prompt: "pwd",
      output: "Chennai, India",
      delay: 0,
    },
    {
      prompt: "echo $STATUS",
      output: "Final-year CSE @ SRM · open to full-time roles",
      delay: 0,
    },
    {
      prompt: "ls ./actions",
      output: "",
      delay: 0,
    },
  ];

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 pt-16 pb-8">
      <ScrollReveal className="w-full max-w-3xl">
        <div className="text-center mb-8">
          <pre className="text-accent-green text-xs sm:text-sm leading-tight inline-block text-left" aria-label="SA ASCII art logo">
{` ____    _
/ ___|  / \\
\\___ \\ / _ \\
 ___) / ___ \\
|____/_/   \\_\\`}
          </pre>
        </div>

        <TerminalWindow title="shubh@portfolio: ~">
          <div className="space-y-4">
            {lines.map((line, i) => (
              <div key={i} className={i > visibleLines ? "hidden" : ""}>
                <div className="flex items-center gap-2">
                  <span className="text-accent-green font-bold select-none">$</span>
                  {i <= visibleLines && (
                    <TypewriterText
                      text={line.prompt}
                      delay={i === 0 ? line.delay : 100}
                      speed={35}
                      showCursor={false}
                      onComplete={advance}
                    />
                  )}
                </div>
                {i < visibleLines && line.output && (
                  <div className="mt-1 text-text-bright whitespace-pre-wrap pl-4">
                    {line.output}
                  </div>
                )}
              </div>
            ))}

            {visibleLines >= lines.length && (
              <div className="flex flex-wrap gap-3 mt-4 pl-4">
                <a
                  href="#projects"
                  className="px-4 py-2 text-sm border border-accent-green text-accent-green hover:bg-accent-green hover:text-bg-primary transition-colors rounded"
                >
                  [view_projects]
                </a>
                <a
                  href="#contact"
                  className="px-4 py-2 text-sm border border-accent-green text-accent-green hover:bg-accent-green hover:text-bg-primary transition-colors rounded"
                >
                  [get_in_touch]
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm border border-accent-green text-accent-green hover:bg-accent-green hover:text-bg-primary transition-colors rounded"
                >
                  [download_resume]
                </a>
              </div>
            )}

            {visibleLines >= lines.length && (
              <div className="flex items-center gap-2 mt-2">
                <span className="text-accent-green font-bold select-none">$</span>
                <BlinkingCursor />
              </div>
            )}
          </div>
        </TerminalWindow>
      </ScrollReveal>
    </section>
  );
}
