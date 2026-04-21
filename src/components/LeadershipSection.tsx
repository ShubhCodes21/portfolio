"use client";

import TerminalWindow from "./TerminalWindow";
import ScrollReveal from "./ScrollReveal";

export default function LeadershipSection() {
  return (
    <section id="leadership" className="px-4 py-16 max-w-4xl mx-auto" aria-label="Leadership">
      <ScrollReveal>
        <TerminalWindow title="shubh@portfolio: ~/leadership">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-accent-green font-bold">$</span>
              <span className="text-text-primary">cat leadership.log</span>
            </div>

            <div className="pl-0 sm:pl-4 space-y-3">
              <div className="text-syntax-type font-bold">
                [2023-2025] PAWZZ &mdash; College Student Organization
              </div>
              <div className="space-y-1 text-text-primary">
                <div className="flex items-start gap-2">
                  <span className="text-accent-green select-none">&gt;</span>
                  <span>Organized animal fostering initiatives</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-accent-green select-none">&gt;</span>
                  <span>Led outreach programs and resource negotiation</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-accent-green select-none">&gt;</span>
                  <span>Honed adaptability and stakeholder management</span>
                </div>
              </div>
            </div>
          </div>
        </TerminalWindow>
      </ScrollReveal>
    </section>
  );
}
