"use client";

import TerminalWindow from "./TerminalWindow";
import ScrollReveal from "./ScrollReveal";

export default function EducationSection() {
  return (
    <section id="education" className="px-4 py-16 max-w-4xl mx-auto" aria-label="Education">
      <ScrollReveal>
        <TerminalWindow title="shubh@portfolio: ~/education">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-accent-green font-bold">$</span>
              <span className="text-text-primary">git log --education</span>
            </div>

            <div className="pl-0 sm:pl-4 space-y-1">
              <div>
                <span className="text-syntax-type">commit </span>
                <span className="text-syntax-string">a1b2c3d</span>
                <span className="text-text-primary"> (</span>
                <span className="text-accent-green">HEAD -&gt; main</span>
                <span className="text-text-primary">)</span>
              </div>
              <div>
                <span className="text-text-muted">Author: </span>
                <span className="text-text-primary">Shubh Agarwal</span>
              </div>
              <div>
                <span className="text-text-muted">Date:   </span>
                <span className="text-text-primary">Aug 2023 &ndash; May 2027</span>
              </div>
              <div className="mt-3 pl-4">
                <div className="text-text-bright font-bold">B.Tech in Computer Science &amp; Engineering</div>
                <div className="text-text-muted">SRM Institute of Science &amp; Technology, KTR, Chennai</div>
                <div className="text-text-primary mt-1">
                  <span className="text-text-muted">CGPA: </span>
                  <span className="text-syntax-number">7.9/10</span>
                </div>
                <div className="text-text-primary mt-1">
                  <span className="text-text-muted">Coursework: </span>
                  Data Structures &amp; Algorithms, Database Management Systems, Operating Systems, Computer Networks, Machine Learning
                </div>
              </div>
            </div>
          </div>
        </TerminalWindow>
      </ScrollReveal>
    </section>
  );
}
