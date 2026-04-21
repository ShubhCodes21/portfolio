"use client";

import TerminalWindow from "./TerminalWindow";
import ScrollReveal from "./ScrollReveal";

export default function LeadershipSection() {
  return (
    <section id="leadership" className="px-4 py-16 max-w-4xl mx-auto" aria-label="Extracurricular Activities">
      <ScrollReveal>
        <TerminalWindow title="shubh@portfolio: ~/extracurricular">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-accent-green font-bold">$</span>
              <span className="text-text-primary">cat extracurricular.log</span>
            </div>

            <div className="pl-0 sm:pl-4 space-y-3">
              <div className="text-syntax-type font-bold">
                [Activities] Beyond the Terminal
              </div>
              <div className="space-y-1 text-text-primary">
                <div className="flex items-start gap-2">
                  <span className="text-accent-green select-none">&gt;</span>
                  <span>Table tennis (districts qualified) and football</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-accent-green select-none">&gt;</span>
                  <span>Fitness training &mdash; gym &amp; running</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-accent-green select-none">&gt;</span>
                  <span>Reading &mdash; non-fiction, sci-fi &amp; self-development</span>
                </div>
              </div>
            </div>
          </div>
        </TerminalWindow>
      </ScrollReveal>
    </section>
  );
}
